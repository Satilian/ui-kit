import { Descendant, Text } from 'slate';
import { CustomElement, CustomText } from './types';

export const serializeHtml = (nodes: Descendant[]): string => {
  return nodes.map((n) => NodeToHtml(n)).join('');
};

const NodeToHtml = (node: CustomElement | CustomText): string => {
  if (Text.isText(node)) {
    let text = escapeHtml(node.text);
    if (node.bold) text = `<strong>${text}</strong>`;
    if (node.italic) text = `<em>${text}</em>`;
    if (node.underline) text = `<u>${text}</u>`;
    return text;
  }

  const children = node.children.map(NodeToHtml).join('');
  switch (node.type) {
    case 'heading-one':
      return `<h1>${children}</h1>`;
    case 'heading-two':
      return `<h2>${children}</h2>`;
    case 'heading-three':
      return `<h3>${children}</h3>`;
    case 'bulleted-list':
      return `<ul>${children}</ul>`;
    case 'numbered-list':
      return `<ol>${children}</ol>`;
    case 'list-item':
      return `<li>${children}</li>`;
    case 'link':
      return `<a href="${escapeHtml(safeUrl(node.url))}">${children}</a>`;
    case 'image': {
      // Preserve width as inline style so it survives HTML roundtrip
      const widthStyle =
        node.width && /^(\d+(\.\d+)?(px|%|rem|em)|auto)$/.test(node.width)
          ? `width:${node.width};`
          : '';
      return `<img src="${escapeHtml(safeUrl(node.url))}" alt="" style="${widthStyle}max-width:100%;height:auto;" />`;
    }
    default:
      return `<p>${children}</p>`;
  }
};

const escapeHtml = (value: string): string =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        character
      ] ?? character,
  );
export function safeUrl(value: string): string {
  try {
    const url = new URL(value, 'https://ui-kit.local');
    return ['http:', 'https:'].includes(url.protocol) ? value : '';
  } catch {
    return '';
  }
}
