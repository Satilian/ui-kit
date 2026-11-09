import type { Meta, StoryObj } from '@storybook/react';
import { Navbar } from './index';
const meta = {
  title: 'Components/Navbar',
  component: Navbar,
  tags: ['autodocs'],
  args: {
    brand: <a href="#home">Brand</a>,
    children: (
      <>
        <a href="#catalog">Catalog</a>
        <a href="#contact">Contact</a>
      </>
    ),
  },
} satisfies Meta<typeof Navbar>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
