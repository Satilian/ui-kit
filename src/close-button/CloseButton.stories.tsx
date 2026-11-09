import type { Meta, StoryObj } from '@storybook/react';
import { CloseButton } from './CloseButton';
const meta = {
  title: 'Components/CloseButton',
  component: CloseButton,
  args: {},
} satisfies Meta<typeof CloseButton>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
