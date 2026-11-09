import type { Meta, StoryObj } from '@storybook/react';
import { ImageList, ImageListItem } from './index';
const meta = {
  title: 'Components/ImageList',
  component: ImageList,
  tags: ['autodocs'],
  args: {
    columns: 3,
    children: Array.from({ length: 6 }, (_, index) => (
      <ImageListItem key={index}>
        <img
          src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22100%22%3E%3Crect%20width%3D%22160%22%20height%3D%22100%22%20fill%3D%22%23ea580c%22%2F%3E%3C%2Fsvg%3E"
          alt={'Image ' + (index + 1)}
        />
      </ImageListItem>
    )),
  },
} satisfies Meta<typeof ImageList>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
