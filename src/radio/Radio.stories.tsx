import type { Meta, StoryObj } from '@storybook/react';
import { Radio } from './index';
const meta = {
  title: 'Components/Radio',
  component: Radio,
  tags: ['autodocs'],
  args: { label: 'Accept', name: 'standalone' },
} satisfies Meta<typeof Radio>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
