import type { Meta, StoryObj } from '@storybook/react';
import { Rating } from './index';
const meta = {
  title: 'Components/Rating',
  component: Rating,
  tags: ['autodocs'],
  args: { label: 'Rating', name: 'rating', defaultValue: 3, max: 5 },
} satisfies Meta<typeof Rating>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
