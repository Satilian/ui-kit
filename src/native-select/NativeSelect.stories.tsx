import type { Meta, StoryObj } from '@storybook/react';
import { NativeSelect } from './index';
const meta = {
  title: 'Components/NativeSelect',
  component: NativeSelect,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Fruit',
    name: 'fruit',
    defaultValue: 'pear',
    children: (
      <>
        <option value="apple">Apple</option>
        <option value="pear">Pear</option>
      </>
    ),
  },
} satisfies Meta<typeof NativeSelect>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
