import type { Meta, StoryObj } from '@storybook/react';
import { Icon } from '../index';
const meta = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
} satisfies Meta<typeof Icon>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return (
      <>
        <svg style={{ display: 'none' }}>
          <symbol id="icon-check" viewBox="0 0 24 24">
            <path
              d="m5 12 4 4L19 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </symbol>
        </svg>
        <Icon name="check" size={24} />
      </>
    );
  },
};
