import { Button } from '../button/Button';
import { useIsClient } from '../hooks';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createEditor, Descendant, Editor, Transforms } from 'slate';
import { HistoryEditor, withHistory } from 'slate-history';
import {
  Editable,
  Slate,
  withReact,
  type RenderElementProps,
  type RenderLeafProps,
} from 'slate-react';
import {
  Bold,
  Italic,
  Underline,
  Link as LinkIcon,
  Image as ImageIcon,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import ImageInsertModal from './image-insert-modal';
import { deserializeHtml } from './deserialize-html';
import { FormatButton } from './format-button';
import { serializeHtml, safeUrl } from './serialize-html';
import s from './styles.module.css';
import { CustomEditor, ImageElement, LinkElement } from './types';

const isUrl = (string: string): boolean => {
  try {
    const url = new URL(string);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    if (string.startsWith('/images/')) return true;
    return false;
  }
};

// 🎨 Рендеринг кастомных блоков
const Element = ({ attributes, children, element }: RenderElementProps) => {
  switch (element.type) {
    case 'heading-one':
      return <h1 {...attributes}>{children}</h1>;
    case 'heading-two':
      return <h2 {...attributes}>{children}</h2>;
    case 'heading-three':
      return <h3 {...attributes}>{children}</h3>;
    case 'bulleted-list':
      return <ul {...attributes}>{children}</ul>;
    case 'numbered-list':
      return <ol {...attributes}>{children}</ol>;
    case 'list-item':
      return <li {...attributes}>{children}</li>;
    case 'link':
      return (
        <a
          {...attributes}
          href={safeUrl(element.url)}
          target="_blank"
          rel="noreferrer"
        >
          {children}
        </a>
      );
    case 'image':
      return (
        <div {...attributes}>
          {children}
          <img
            contentEditable={false}
            src={safeUrl(element.url)}
            alt=""
            style={{
              maxWidth: '100%',
              height: 'auto',
              width: element.width || 'auto',
            }}
          />
        </div>
      );
    default:
      return <p {...attributes}>{children}</p>;
  }
};

// 🔤 Рендеринг текста
const Leaf = ({ attributes, children, leaf }: RenderLeafProps) => {
  if (leaf.bold) children = <strong>{children}</strong>;
  if (leaf.italic) children = <em>{children}</em>;
  if (leaf.underline) children = <u>{children}</u>;
  return <span {...attributes}>{children}</span>;
};

// 🔧 Вставка элементов
const insertLink = (editor: Editor, url: string) => {
  const link: LinkElement = {
    type: 'link',
    url,
    children: [{ text: url }],
  };
  Transforms.insertNodes(editor, link);
};

const insertImage = (editor: Editor, url: string, width?: string) => {
  const image: ImageElement = {
    type: 'image',
    url,
    width,
    children: [{ text: '' }],
  };
  Transforms.insertNodes(editor, image);
};

// 👇 Добавим плагин для изображений
const withImages = <T extends Editor>(editor: T): T => {
  const { isVoid, isInline } = editor;
  editor.isInline = (element) => element.type === 'link' || isInline(element);
  editor.isVoid = (element) => {
    return element.type === 'image' ? true : isVoid(element);
  };
  return editor;
};

export type WysiwygProps = {
  id?: string;
  value?: string;
  onChange?: (value: string) => void;
};

// 🧩 Основной компонент
const WysiwygEditor = ({ id, value, onChange }: WysiwygProps) => {
  const editor = useMemo(() => {
    const e = withImages(withHistory(withReact(createEditor())));
    return e;
  }, []);

  const [schema, setSchema] = useState<Descendant[]>(() =>
    deserializeHtml(value || ''),
  );
  const currentHtml = useRef(serializeHtml(schema));
  const isApplyingExternalValue = useRef(false);

  useEffect(() => {
    if (typeof value !== 'string') {
      return;
    }

    const nextSchema = deserializeHtml(value);
    const nextHtml = serializeHtml(nextSchema);

    if (currentHtml.current === nextHtml) {
      return;
    }

    isApplyingExternalValue.current = true;
    Transforms.deselect(editor);
    setSchema(nextSchema);
    Editor.withoutNormalizing(editor, () => {
      for (let index = editor.children.length - 1; index >= 0; index--)
        Transforms.removeNodes(editor, { at: [index] });
      Transforms.insertNodes(editor, nextSchema, { at: [0] });
    });
    Editor.normalize(editor, { force: true });
    editor.onChange();
    currentHtml.current = nextHtml;
    isApplyingExternalValue.current = false;
  }, [value, editor]);

  const handleChange = (nextValue: Descendant[]) => {
    const nextHtml = serializeHtml(nextValue);
    currentHtml.current = nextHtml;
    setSchema(nextValue);
    if (isApplyingExternalValue.current) {
      return;
    }
    onChange?.(nextHtml);
  };

  const [modalOpen, setModalOpen] = useState(false);

  const handleInsertImage = () => {
    setModalOpen(true);
  };

  const handleModalInsert = (url: string, width?: string) => {
    if (url && isUrl(url)) insertImage(editor, url, width);
  };

  const handleInsertLink = () => {
    const url = window.prompt('Вставь ссылку:');
    if (url && isUrl(url)) insertLink(editor, url);
  };

  const toggleMark = (
    editor: CustomEditor,
    format: 'bold' | 'italic' | 'underline',
  ) => {
    const marks = Editor.marks(editor) as Record<string, unknown> | null;
    const isActive = marks ? marks[format] === true : false;
    if (isActive) Editor.removeMark(editor, format);
    else Editor.addMark(editor, format, true);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!(event.ctrlKey || event.metaKey)) return;

    switch (event.key.toLowerCase()) {
      case 'b':
        event.preventDefault();
        toggleMark(editor, 'bold');
        break;
      case 'i':
        event.preventDefault();
        toggleMark(editor, 'italic');
        break;
      case 'u':
        event.preventDefault();
        toggleMark(editor, 'underline');
        break;
      default:
        break;
    }
  };

  const renderElement = useCallback(
    (props: RenderElementProps) => <Element {...props} />,
    [],
  );
  const renderLeaf = useCallback(
    (props: RenderLeafProps) => <Leaf {...props} />,
    [],
  );

  return (
    <Slate editor={editor} initialValue={schema} onChange={handleChange}>
      <div className={s.container} id={id}>
        <div className={s.toolbar}>
          <FormatButton format="bold" icon={<Bold size={16} />} />
          <FormatButton format="italic" icon={<Italic size={16} />} />
          <FormatButton format="underline" icon={<Underline size={16} />} />
          <Button
            variant="ghost"
            size="sm"
            iconLeft={<LinkIcon size={16} />}
            aria-label="link"
            onClick={handleInsertLink}
          />
          <Button
            variant="ghost"
            size="sm"
            iconLeft={<ImageIcon size={16} />}
            aria-label="image"
            onClick={handleInsertImage}
          />
          <Button
            variant="ghost"
            size="sm"
            iconLeft={<RotateCcw size={16} />}
            aria-label="undo"
            onClick={() => HistoryEditor.undo(editor)}
          />
          <Button
            variant="ghost"
            size="sm"
            iconLeft={<RotateCw size={16} />}
            aria-label="redo"
            onClick={() => HistoryEditor.redo(editor)}
          />
        </div>
        <div className={s.editorWrapper}>
          {
            <Editable
              renderElement={renderElement}
              renderLeaf={renderLeaf}
              placeholder="Пиши здесь..."
              spellCheck
              className={s.editable}
              onKeyDown={handleKeyDown}
            />
          }
        </div>
      </div>
      {modalOpen && (
        <ImageInsertModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onInsert={handleModalInsert}
        />
      )}
    </Slate>
  );
};

export function Wysiwyg(props: WysiwygProps) {
  const isClient = useIsClient();
  return isClient ? <WysiwygEditor {...props} /> : <div id={props.id} />;
}
