import type { Meta, StoryObj } from '@storybook/react';
import { ButtonGroup } from './ButtonGroup';
const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  args: { children: 'ButtonGroup' },
} satisfies Meta<typeof ButtonGroup>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
