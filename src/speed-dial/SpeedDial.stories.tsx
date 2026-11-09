import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { SpeedDial } from './SpeedDial';
const meta = {
  title: 'Components/SpeedDial',
  component: SpeedDial,
  tags: ['autodocs'],
  args: {
    label: 'Actions',
    actions: [
      { key: 'copy', label: 'Copy' },
      { key: 'share', label: 'Share' },
      { key: 'disabled', label: 'Disabled', disabled: true },
    ],
  },
} satisfies Meta<typeof SpeedDial>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Demo(args) {
    const [selected, setSelected] = useState('');
    return (
      <>
        <SpeedDial {...args} onAction={setSelected} />
        <output>{selected}</output>
      </>
    );
  },
};
