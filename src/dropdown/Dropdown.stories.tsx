import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Dropdown } from './Dropdown';
import { Button } from '../button/Button';
const meta = {
  title: 'Components/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  args: {
    trigger: <Button>Open menu</Button>,
    items: [
      { key: 'open', label: 'Open' },
      { key: 'disabled', label: 'Disabled', disabled: true },
      {
        key: 'more',
        label: 'More',
        children: [
          { key: 'copy', label: 'Copy' },
          { key: 'move', label: 'Move' },
        ],
      },
    ],
  },
} satisfies Meta<typeof Dropdown>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: function Demo(args) {
    const [selected, setSelected] = useState('');
    return (
      <>
        <Dropdown {...args} onSelect={setSelected} />
        <output>{selected}</output>
      </>
    );
  },
};
export const ContextMenu: Story = {
  ...Default,
  args: {
    triggerMode: 'contextmenu',
    trigger: <Button>Context target</Button>,
  },
};
