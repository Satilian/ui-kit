import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from '../index';
const meta = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
} satisfies Meta<typeof Switch>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return <Switch aria-label="Notifications" defaultChecked />;
  },
};
