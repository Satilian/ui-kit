import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../index';
const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    const [value, setValue] = useState('one');
    return (
      <Tabs value={value} onValueChange={setValue}>
        <TabsList aria-label="Example tabs">
          <TabsTrigger value="one">First</TabsTrigger>
          <TabsTrigger value="two">Second</TabsTrigger>
          <TabsTrigger value="three" disabled>
            Disabled
          </TabsTrigger>
        </TabsList>
        <TabsContent value="one">First panel</TabsContent>
        <TabsContent value="two">Second panel</TabsContent>
      </Tabs>
    );
  },
};
