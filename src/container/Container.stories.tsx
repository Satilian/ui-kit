import type { Meta, StoryObj } from '@storybook/react';
import { Container } from './Container';
const meta = {
  title: 'Components/Container',
  component: Container,
  tags: ['autodocs'],
  args: { children: 'Container' },
} satisfies Meta<typeof Container>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
