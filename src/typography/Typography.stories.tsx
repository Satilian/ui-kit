import type { Meta, StoryObj } from '@storybook/react';
import { Typography } from './Typography';
const meta = {
  title: 'Components/Typography',
  component: Typography,
  args: { children: 'Typography' },
} satisfies Meta<typeof Typography>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
