import type { Meta, StoryObj } from '@storybook/react';
import { List, ListItem } from './index';
const meta = {
  title: 'Components/List',
  component: List,
  tags: ['autodocs'],
  args: {
    children: (
      <>
        <ListItem leading="1" trailing="Ready">
          First item
        </ListItem>
        <ListItem leading="2">Second item</ListItem>
      </>
    ),
  },
} satisfies Meta<typeof List>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
