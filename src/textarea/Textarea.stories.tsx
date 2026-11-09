import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from '../index';
const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
} satisfies Meta<typeof Textarea>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return <Textarea aria-label="Description" placeholder="Description" />;
  },
};

export const Autosize: StoryObj<typeof meta> = {
  args: {
    autoSize: true,
    minRows: 2,
    maxRows: 6,
    'aria-label': 'Autosize notes',
  },
};
