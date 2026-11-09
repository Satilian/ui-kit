import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from './Toast';
const meta = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
  args: { title: 'Saved', description: 'Changes saved', duration: 0 },
} satisfies Meta<typeof Toast>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Error: StoryObj<typeof meta> = {
  args: { variant: 'error', title: 'Unable to save' },
};
