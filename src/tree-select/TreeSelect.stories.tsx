import type { Meta, StoryObj } from '@storybook/react';
import { TreeSelect } from '../index';
const meta = {
  title: 'Components/TreeSelect',
  component: TreeSelect,
  tags: ['autodocs'],
} satisfies Meta<typeof TreeSelect>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return (
      <TreeSelect
        multiSelect
        data={[
          {
            id: 1,
            value: 'fruit',
            label: 'Fruit',
            children: [
              { id: 2, parentId: 1, value: 'apple', label: 'Apple' },
              { id: 3, parentId: 1, value: 'pear', label: 'Pear' },
            ],
          },
        ]}
      />
    );
  },
};
