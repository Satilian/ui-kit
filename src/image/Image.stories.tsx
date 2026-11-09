import type { Meta, StoryObj } from '@storybook/react';
import { Image } from './index';
const meta = {
  title: 'Components/Image',
  component: Image,
  tags: ['autodocs'],
  args: {
    src: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22100%22%3E%3Crect%20width%3D%22160%22%20height%3D%22100%22%20fill%3D%22%23ea580c%22%2F%3E%3C%2Fsvg%3E',
    alt: 'Orange rectangle',
  },
} satisfies Meta<typeof Image>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

export const WithoutPreview: StoryObj<typeof meta> = {
  args: { preview: false },
};
export const Broken: StoryObj<typeof meta> = {
  args: { src: 'data:image/png;base64,broken' },
};
