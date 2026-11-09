import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Modal, Button, Input } from '../index';
const meta = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
} satisfies Meta<typeof Modal>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          aria-label="Example modal"
        >
          <h2>Modal</h2>
          <Input aria-label="Modal input" />
          <Button onClick={() => setOpen(false)}>Close modal</Button>
        </Modal>
      </>
    );
  },
};
