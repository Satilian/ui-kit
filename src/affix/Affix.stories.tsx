import type { Meta, StoryObj } from '@storybook/react';
import { Affix } from './index';
const meta = {
  title: 'Components/Affix',
  component: Affix,
  tags: ['autodocs'],
  args: { offset: 0, children: <button>Sticky action</button> },
} satisfies Meta<typeof Affix>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Scrolling: StoryObj<typeof meta> = {
  render: (args) => (
    <div style={{ height: 240, overflow: 'auto', border: '1px solid #ccc' }}>
      <Affix {...args} />
      <div style={{ height: 800 }}>Scroll content</div>
    </div>
  ),
};
