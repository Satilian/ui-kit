import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '../index';
const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
} satisfies Meta<typeof Input>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return <Input aria-label="Name" placeholder="Name" />;
  },
};
