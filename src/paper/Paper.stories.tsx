import type { Meta, StoryObj } from '@storybook/react';
import { Paper } from './Paper';
const meta = {
  title: 'Components/Paper',
  component: Paper,
  tags: ['autodocs'],
  args: { children: 'Paper' },
} satisfies Meta<typeof Paper>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
