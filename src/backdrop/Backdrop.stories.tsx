import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Backdrop } from './Backdrop';
const meta = {
  title: 'Components/Backdrop',
  component: Backdrop,
  tags: ['autodocs'],
} satisfies Meta<typeof Backdrop>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)}>Show backdrop</button>
        <Backdrop open={open} onClick={() => setOpen(false)} />
      </>
    );
  },
};
