import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Steps } from './index';
const meta = {
  title: 'Components/Steps',
  component: Steps,
  tags: ['autodocs'],
  args: {
    value: 1,
    items: [
      { key: 'one', title: 'Account', description: 'Account details' },
      { key: 'two', title: 'Profile' },
      { key: 'three', title: 'Complete' },
    ],
  },
} satisfies Meta<typeof Steps>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Vertical: StoryObj<typeof meta> = {
  args: { orientation: 'vertical' },
};

export const Interactive: StoryObj<typeof meta> = {
  render: function Demo(args) {
    const [value, setValue] = useState(0);
    return <Steps {...args} value={value} onValueChange={setValue} />;
  },
};
