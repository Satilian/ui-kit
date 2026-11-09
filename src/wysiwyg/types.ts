import { BaseEditor } from 'slate';
import { HistoryEditor } from 'slate-history';
import { ReactEditor } from 'slate-react';

export type CustomText = {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
};

export type ParagraphElement = {
  type: 'paragraph';
  children: Array<CustomText | CustomElement>;
};

export type HeadingElement = {
  type: 'heading-one' | 'heading-two' | 'heading-three';
  children: Array<CustomText | CustomElement>;
};

export type ListElement = {
  type: 'bulleted-list' | 'numbered-list' | 'list-item';
  children: Array<CustomText | CustomElement>;
};

export type LinkElement = {
  type: 'link';
  url: string;
  children: Array<CustomText | CustomElement>;
};

export type ImageElement = {
  type: 'image';
  url: string;
  /** CSS width value like '50%', '300px' or '100%' */
  width?: string;
  children: Array<CustomText | CustomElement>;
};

export type CustomElement =
  ParagraphElement | HeadingElement | ListElement | LinkElement | ImageElement;

export type CustomEditor = BaseEditor & ReactEditor & HistoryEditor;

declare module 'slate' {
  interface CustomTypes {
    Editor: CustomEditor;
    Element: CustomElement;
    Text: CustomText;
  }
}
