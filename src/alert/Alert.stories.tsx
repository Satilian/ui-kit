import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from '../index';
const meta = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
} satisfies Meta<typeof Alert>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return <Alert>Saved successfully</Alert>;
  },
};
