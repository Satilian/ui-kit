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
