import type { Meta, StoryObj } from '@storybook/react';
import { Notification } from './Notification';
const meta = {
  title: 'Components/Notification',
  component: Notification,
  tags: ['autodocs'],
  args: {
    title: 'New message',
    description: 'A persistent notification',
    variant: 'info',
  },
} satisfies Meta<typeof Notification>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
