import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Wysiwyg } from './wysiwyg';
const meta = {
  title: 'Components/Wysiwyg',
  component: Wysiwyg,
  tags: ['autodocs'],
} satisfies Meta<typeof Wysiwyg>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    const [value, setValue] = useState('<p>Hello <strong>world</strong></p>');
    return (
      <div style={{ maxWidth: 640 }}>
        <Wysiwyg value={value} onChange={setValue} />
        <pre>{value}</pre>
        <button onClick={() => setValue('<p>External value</p>')}>
          Replace value
        </button>
      </div>
    );
  },
};
