import { Descendant } from 'slate';
import { Text } from 'slate';
import { safeUrl } from './serialize-html';

export function deserializeHtml(html: string): Descendant[] {
  if (typeof DOMParser === 'undefined')
    return [{ type: 'paragraph', children: [{ text: '' }] }];

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const body = doc.body;

  const children: Descendant[] = Array.from(body.childNodes)
    .map(deserializeNode)
    .flat();

  const blocks = children.map((node) =>
    Text.isText(node) || ('type' in node && node.type === 'link')
      ? { type: 'paragraph' as const, children: [node] }
      : node,
  );
  return blocks.length > 0
    ? blocks
    : [{ type: 'paragraph', children: [{ text: '' }] }];
}

function deserializeNode(node: Node): Descendant[] {
  if (node.nodeType === Node.TEXT_NODE) {
    return [{ text: node.textContent ?? '' }];
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return [];
  }

  const el = node as HTMLElement;
  const children = Array.from(el.childNodes).map(deserializeNode).flat();

  if (
    ['script', 'style', 'iframe', 'object'].includes(el.tagName.toLowerCase())
  )
    return [];
  if (children.length === 0) children.push({ text: '' });
  switch (el.tagName.toLowerCase()) {
    case 'strong':
    case 'b':
      return children.map((child) => addMark(child, 'bold'));
    case 'em':
    case 'i':
      return children.map((child) => addMark(child, 'italic'));
    case 'u':
      return children.map((child) => addMark(child, 'underline'));

    case 'h1':
      return [{ type: 'heading-one', children }];
    case 'h2':
      return [{ type: 'heading-two', children }];
    case 'h3':
      return [{ type: 'heading-three', children }];

    case 'ul':
      return [{ type: 'bulleted-list', children }];
    case 'ol':
      return [{ type: 'numbered-list', children }];
    case 'li':
      return [{ type: 'list-item', children }];

    case 'a':
      return [
        { type: 'link', url: safeUrl(el.getAttribute('href') || ''), children },
      ];

    case 'img': {
      const src = safeUrl(el.getAttribute('src') || '');
      const style = el.getAttribute('style') || '';
      // try to extract width from inline style (e.g. width:50% or width:300px)
      const widthMatch = style.match(/width\s*:\s*([^;]+)\s*;?/i);
      const width = widthMatch ? widthMatch[1].trim() : undefined;
      return [
        {
          type: 'image',
          url: src,
          width,
          children: [{ text: '' }],
        },
      ];
    }

    case 'br':
      return [{ text: '\n' }];

    case 'p':
    default:
      return [{ type: 'paragraph', children }];
  }
}

function addMark(
  node: Descendant,
  mark: 'bold' | 'italic' | 'underline',
): Descendant {
  if ('text' in node) {
    return { ...node, [mark]: true };
  }
  return {
    ...node,
    children: node.children.map((child) => addMark(child, mark)),
  };
}
