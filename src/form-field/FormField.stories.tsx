import type { Meta, StoryObj } from '@storybook/react';
import { FormField, Input } from '../index';
const meta = {
  title: 'Components/FormField',
  component: FormField,
  tags: ['autodocs'],
} satisfies Meta<typeof FormField>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return (
      <FormField
        label="Email"
        labelFor="email"
        hint="Your contact email"
        required
      >
        <Input id="email" type="email" required />
      </FormField>
    );
  },
};
