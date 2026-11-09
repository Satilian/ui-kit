import type { Meta, StoryObj } from '@storybook/react';
import { Box, Div, Flex, Grid } from '../index';
const meta = {
  title: 'Components/Box',
  component: Box,
  tags: ['autodocs'],
} satisfies Meta<typeof Box>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return (
      <Box as="section">
        <Flex>
          <Div>Flex one</Div>
          <Div>Flex two</Div>
        </Flex>
        <Grid>
          <Div>Grid one</Div>
          <Div>Grid two</Div>
        </Grid>
      </Box>
    );
  },
};

export const Responsive: StoryObj<typeof meta> = {
  render: () => (
    <Grid
      columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 6 }}
      gap={{ base: 4, md: 16 }}
      aria-label="Responsive grid"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <Div key={index}>Item {index + 1}</Div>
      ))}
    </Grid>
  ),
};
