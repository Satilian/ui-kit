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

export const Counter: StoryObj<typeof meta> = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Badge count={120}>Inbox</Badge>
      <Badge dot>Updates</Badge>
      <Badge count={0}>Hidden zero</Badge>
      <Badge count={0} showZero>
        Zero
      </Badge>
    </div>
  ),
};
