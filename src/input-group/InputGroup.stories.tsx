import type { Meta, StoryObj } from '@storybook/react';
import { InputGroup } from './index';
const meta = {
  title: 'Components/InputGroup',
  component: InputGroup,
  tags: ['autodocs'],
  args: {
    prefix: 'https://',
    suffix: '.com',
    children: <input aria-label="Domain" />,
  },
} satisfies Meta<typeof InputGroup>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
