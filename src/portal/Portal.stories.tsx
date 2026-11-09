import type { Meta, StoryObj } from '@storybook/react';
import { Portal } from '../index';
const meta = {
  title: 'Components/Portal',
  component: Portal,
  tags: ['autodocs'],
} satisfies Meta<typeof Portal>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return (
      <Portal>
        <span>Portal content</span>
      </Portal>
    );
  },
};
