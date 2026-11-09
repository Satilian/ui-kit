import type { Meta, StoryObj } from '@storybook/react';
import { Link } from './Link';
const meta = {
  title: 'Components/Link',
  component: Link,
  tags: ['autodocs'],
  args: { children: 'Link', href: '#example' },
} satisfies Meta<typeof Link>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
