import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Avatar, AvatarGroup } from './index';
const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: { alt: 'Ada Lovelace' },
} satisfies Meta<typeof Avatar>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Group: StoryObj<typeof meta> = {
  render: () => (
    <AvatarGroup max={2} aria-label="Team">
      <Avatar alt="Ada Lovelace" />
      <Avatar alt="Grace Hopper" />
      <Avatar alt="Alan Turing" />
    </AvatarGroup>
  ),
};
export const Recovery: StoryObj<typeof meta> = {
  render: function Demo() {
    const [src, setSrc] = useState('data:image/png;base64,broken');
    return (
      <>
        <Avatar alt="Ada Lovelace" src={src} />
        <button
          onClick={() =>
            setSrc(
              'data:image/svg+xml,' +
                encodeURIComponent(
                  '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="orange"/></svg>',
                ),
            )
          }
        >
          Change image
        </button>
      </>
    );
  },
};
