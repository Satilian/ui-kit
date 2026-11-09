import { expect, test } from '@rstest/core';
import { render, screen } from '@testing-library/react';
import { Button } from '../src/button';

test('The button should have correct background color', async () => {
  render(<Button style={{ backgroundColor: '#ccc' }}>Demo Button</Button>);
  const button = screen.getByText('Demo Button');
  expect(button).toHaveStyle({
    backgroundColor: '#ccc',
  });
});
