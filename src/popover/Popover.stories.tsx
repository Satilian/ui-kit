import type { Meta, StoryObj } from '@storybook/react';
import { Popover, Button, Input } from '../index';
const meta = {
  title: 'Components/Popover',
  component: Popover,
  tags: ['autodocs'],
} satisfies Meta<typeof Popover>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return (
      <Popover trigger={<Button>Open popover</Button>}>
        <div
          style={{ padding: 16, background: 'white', border: '1px solid #ccc' }}
        >
          <Input aria-label="Popover input" />
          <Button>Popover action</Button>
        </div>
      </Popover>
    );
  },
};
