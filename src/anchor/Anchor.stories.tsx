import type { Meta, StoryObj } from '@storybook/react';
import { Anchor } from './index';
const meta = {
  title: 'Components/Anchor',
  component: Anchor,
  tags: ['autodocs'],
  args: {
    defaultValue: 'one',
    items: [
      { key: 'one', label: 'Overview', href: '#overview' },
      { key: 'two', label: 'Details', href: '#details' },
    ],
  },
} satisfies Meta<typeof Anchor>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Sections: StoryObj<typeof meta> = {
  render: (args) => (
    <div>
      <Anchor {...args} />
      <section id="overview" style={{ minHeight: 500 }}>
        Overview section
      </section>
      <section id="details" style={{ minHeight: 500 }}>
        Details section
      </section>
    </div>
  ),
};
