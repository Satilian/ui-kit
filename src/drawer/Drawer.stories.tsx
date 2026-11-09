import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Drawer } from './Drawer';
import { Button } from '../button/Button';
import { Popover } from '../popover';
import { Input } from '../input';
const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  tags: ['autodocs'],
} satisfies Meta<typeof Drawer>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    const [open, setOpen] = useState(false);
    const [nested, setNested] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open drawer</Button>
        <Drawer title="Main drawer" open={open} onOpenChange={setOpen}>
          <Input aria-label="Drawer input" />
          <Popover
            trigger={<Button>Open child popover</Button>}
            positioning={{ strategy: 'fixed' }}
          >
            <Input aria-label="Child input" />
          </Popover>
          <Button onClick={() => setNested(true)}>Open nested drawer</Button>
          <Drawer title="Nested drawer" open={nested} onOpenChange={setNested}>
            <Input aria-label="Nested input" />
          </Drawer>
        </Drawer>
      </>
    );
  },
};
