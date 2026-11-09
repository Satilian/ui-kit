import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroup } from './index';
const meta = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    label: 'Plan',
    name: 'plan',
    defaultValue: 'basic',
    options: [
      { value: 'basic', label: 'Basic' },
      { value: 'pro', label: 'Pro' },
      { value: 'disabled', label: 'Disabled', disabled: true },
    ],
  },
} satisfies Meta<typeof RadioGroup>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
