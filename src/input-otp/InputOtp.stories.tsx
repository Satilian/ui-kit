import type { Meta, StoryObj } from '@storybook/react';
import { InputOtp } from './index';
const meta = {
  title: 'Components/InputOtp',
  component: InputOtp,
  tags: ['autodocs'],
  args: { 'aria-label': 'Verification code', length: 6 },
} satisfies Meta<typeof InputOtp>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
