import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from '../index';
const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
} satisfies Meta<typeof Checkbox>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return <Checkbox label="Accept terms" defaultChecked />;
  },
};
