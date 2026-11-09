import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
  Layout,
  LayoutHeader,
  LayoutFooter,
  LayoutContent,
  LayoutSider,
} from './index';
const meta = {
  title: 'Components/Layout',
  component: Layout,
  tags: ['autodocs'],
} satisfies Meta<typeof Layout>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    const [collapsed, setCollapsed] = useState(false);
    return (
      <Layout>
        <LayoutHeader>
          Header{' '}
          <button onClick={() => setCollapsed(!collapsed)}>
            Toggle sidebar
          </button>
        </LayoutHeader>
        <Layout direction="row">
          <LayoutSider collapsed={collapsed} aria-label="Sidebar">
            Navigation
          </LayoutSider>
          <LayoutContent>Content</LayoutContent>
        </Layout>
        <LayoutFooter>Footer</LayoutFooter>
      </Layout>
    );
  },
};
