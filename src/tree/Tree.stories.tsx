import type { Meta, StoryObj } from '@storybook/react';
import { Tree } from './Tree';
const meta = {
  title: 'Components/Tree',
  component: Tree,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Files',
    nodes: [
      {
        key: 'docs',
        label: 'Documents',
        children: [
          { key: 'alpha', label: 'Alpha' },
          { key: 'beta', label: 'Beta' },
        ],
      },
      {
        key: 'images',
        label: 'Images',
        children: [{ key: 'photo', label: 'Photo' }],
      },
      { key: 'locked', label: 'Locked', disabled: true },
    ],
  },
} satisfies Meta<typeof Tree>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Checkable: StoryObj<typeof meta> = {
  args: {
    checkable: true,
    multiple: true,
    defaultExpandedKeys: ['docs'],
    defaultCheckedKeys: ['alpha'],
  },
};
export const Loading: StoryObj<typeof meta> = { args: { loading: true } };
export const Failure: StoryObj<typeof meta> = {
  args: { error: 'Unable to load nodes' },
};
export const Disabled: StoryObj<typeof meta> = { args: { disabled: true } };
