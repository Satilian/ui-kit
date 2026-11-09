import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Tag } from './Tag';
const meta = {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
  args: { children: 'React' },
} satisfies Meta<typeof Tag>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Interactive: StoryObj<typeof meta> = {
  render: function Demo() {
    const [selected, setSelected] = useState(false);
    const [visible, setVisible] = useState(true);
    return (
      <>
        <Tag selected={selected} onSelectedChange={setSelected}>
          Selectable
        </Tag>
        {visible && (
          <Tag closeLabel="Remove tag" onClose={() => setVisible(false)}>
            Removable
          </Tag>
        )}
        <Tag disabled onSelectedChange={() => {}} onClose={() => {}}>
          Disabled
        </Tag>
      </>
    );
  },
};
