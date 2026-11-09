import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Collapse } from './Collapse';
import { Button } from '../button/Button';
const meta = {
  title: 'Components/Collapse',
  component: Collapse,
  tags: ['autodocs'],
} satisfies Meta<typeof Collapse>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button
          aria-expanded={open}
          aria-controls="collapse-example"
          onClick={() => setOpen(!open)}
        >
          Toggle content
        </Button>
        <Collapse open={open} id="collapse-example">
          <input aria-label="Hidden control" />
        </Collapse>
      </>
    );
  },
};
