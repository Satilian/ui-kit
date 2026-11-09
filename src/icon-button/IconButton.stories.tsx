import type { Meta, StoryObj } from '@storybook/react';
import { IconButton } from './IconButton';
const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  args: { 'aria-label': 'More', children: '?' },
} satisfies Meta<typeof IconButton>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
