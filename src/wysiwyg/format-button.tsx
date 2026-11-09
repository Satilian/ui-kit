import { Button } from '../button/Button';
import type { JSX } from 'react';
import { Editor } from 'slate';
import { useSlate } from 'slate-react';

type Props = { format: 'bold' | 'italic' | 'underline'; icon: JSX.Element };

export const FormatButton = ({ format, icon }: Props) => {
  const editor = useSlate();
  const isActive = isMarkActive(editor, format);

  return (
    <Button
      size="sm"
      iconLeft={icon}
      aria-label={format}
      aria-pressed={isActive}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => toggleMark(editor, format)}
      style={{ fontWeight: isActive ? 'bold' : 'normal' }}
      variant="ghost"
    />
  );
};

const isMarkActive = (editor: Editor, format: string) => {
  if (!editor.selection) return false;

  const marks = Editor.marks(editor) as Record<string, unknown> | null;
  return marks ? marks[format] === true : false;
};

const toggleMark = (editor: Editor, format: string) => {
  if (!editor.selection) return;

  const isActive = isMarkActive(editor, format);
  if (isActive) Editor.removeMark(editor, format);
  else Editor.addMark(editor, format, true);
};
