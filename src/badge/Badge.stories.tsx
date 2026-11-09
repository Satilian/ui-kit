import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '../index';
const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
} satisfies Meta<typeof Badge>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return <Badge>New</Badge>;
  },
};
