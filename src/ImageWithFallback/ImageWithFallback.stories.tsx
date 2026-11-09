import type { Meta, StoryObj } from '@storybook/react';
import { ImageWithFallback } from '../index';
const meta = {
  title: 'Components/ImageWithFallback',
  component: ImageWithFallback,
  tags: ['autodocs'],
} satisfies Meta<typeof ImageWithFallback>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return (
      <ImageWithFallback
        src="data:image/png;base64,broken"
        alt="Example image"
        width={100}
        height={100}
      />
    );
  },
};
