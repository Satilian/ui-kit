import type { Meta, StoryObj } from '@storybook/react';
import { PasswordInput } from './index';
const meta = {
  title: 'Components/PasswordInput',
  component: PasswordInput,
  tags: ['autodocs'],
  args: { 'aria-label': 'Password', defaultValue: 'secret' },
} satisfies Meta<typeof PasswordInput>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
