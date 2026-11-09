import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ImageUpload, type ImageUploadValue } from '../index';
const meta = {
  title: 'Components/ImageUpload',
  component: ImageUpload,
  tags: ['autodocs'],
} satisfies Meta<typeof ImageUpload>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    const [value, setValue] = useState<ImageUploadValue>([]);
    return <ImageUpload value={value} onValueChange={setValue} maxFiles={3} />;
  },
};
