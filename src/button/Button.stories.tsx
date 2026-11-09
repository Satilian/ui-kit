import type { Meta, StoryObj } from '@storybook/react';
import { useRef, useState } from 'react';
import { Button } from './Button';
import { Input } from '../input';
const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Button' },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'destructive',
        'outline',
        'secondary',
        'ghost',
        'link',
      ],
    },
    size: { control: 'select', options: ['xs', 'sm', 'default', 'lg', 'icon'] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      {(
        [
          'default',
          'destructive',
          'outline',
          'secondary',
          'ghost',
          'link',
        ] as const
      ).map((variant) => (
        <Button key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};
export const InForm: Story = {
  render: function Demo() {
    const [result, setResult] = useState('');
    const ref = useRef<HTMLButtonElement>(null);
    return (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setResult(String(new FormData(event.currentTarget).get('title')));
        }}
        onReset={() => setResult('reset')}
      >
        <Input aria-label="Title" name="title" defaultValue="Example" />
        <Button ref={ref}>Ordinary</Button>
        <Button type="submit">Submit</Button>
        <Button type="reset">Reset</Button>
        <Button onClick={() => ref.current?.focus()}>Focus ordinary</Button>
        <output>{result}</output>
      </form>
    );
  },
};
