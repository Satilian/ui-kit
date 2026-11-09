import type { Meta, StoryObj } from '@storybook/react';
import { AppBar } from './index';
const meta = {
  title: 'Components/AppBar',
  component: AppBar,
  tags: ['autodocs'],
  args: {
    children: (
      <>
        <strong>Application</strong>
        <a href="#account">Account</a>
      </>
    ),
  },
} satisfies Meta<typeof AppBar>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
