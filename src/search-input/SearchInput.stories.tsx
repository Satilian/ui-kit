import type { Meta, StoryObj } from '@storybook/react';
import { SearchInput } from './index';
const meta = {
  title: 'Components/SearchInput',
  component: SearchInput,
  tags: ['autodocs'],
  args: { 'aria-label': 'Query', placeholder: 'Search records' },
} satisfies Meta<typeof SearchInput>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
