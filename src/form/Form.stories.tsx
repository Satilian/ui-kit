import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Form, FormGroup } from './index';
import {
  Input,
  RadioGroup,
  InputNumber,
  InputOtp,
  NativeSelect,
  Slider,
  Rating,
  ToggleButtonGroup,
  Segmented,
  Button,
  Textarea,
  SearchInput,
} from '../index';
const meta = {
  title: 'Components/Form',
  component: Form,
  tags: ['autodocs'],
} satisfies Meta<typeof Form>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    const [result, setResult] = useState('');
    return (
      <Form
        onSubmit={(event) => {
          event.preventDefault();
          setResult(
            JSON.stringify(
              Array.from(new FormData(event.currentTarget).entries()),
            ),
          );
        }}
        onReset={() => setResult('reset')}
      >
        <FormGroup label="Name" hint="Contact name" required>
          <Input name="name" defaultValue="Ada" />
        </FormGroup>
        <FormGroup label="Quantity">
          <InputNumber name="quantity" defaultValue={2} min={0} max={10} />
        </FormGroup>
        <FormGroup label="Code">
          <InputOtp name="code" length={6} />
        </FormGroup>
        <RadioGroup
          label="Plan"
          name="plan"
          defaultValue="basic"
          options={[
            { value: 'basic', label: 'Basic' },
            { value: 'pro', label: 'Pro' },
          ]}
        />
        <NativeSelect name="fruit" aria-label="Fruit" defaultValue="apple">
          <option value="apple">Apple</option>
          <option value="pear">Pear</option>
        </NativeSelect>
        <Slider name="volume" aria-label="Volume" defaultValue={40} />
        <Rating label="Rating" name="rating" defaultValue={3} />
        <ToggleButtonGroup
          name="format"
          label="Formatting"
          multiple
          defaultValue={['bold']}
          options={[
            { value: 'bold', label: 'Bold' },
            { value: 'italic', label: 'Italic' },
          ]}
        />
        <Segmented
          name="view"
          label="View"
          defaultValue="list"
          options={[
            { value: 'list', label: 'List' },
            { value: 'grid', label: 'Grid' },
          ]}
        />
        <Textarea
          aria-label="Notes"
          name="notes"
          autoSize
          minRows={2}
          maxRows={6}
          defaultValue="Note"
        />
        <SearchInput
          aria-label="Search query"
          onSearch={(value) => setResult('search:' + value)}
        />
        <div>
          <Button type="submit">Submit</Button>
          <Button type="reset">Reset</Button>
        </div>
        <output>{result}</output>
      </Form>
    );
  },
};
export const Invalid: StoryObj<typeof meta> = {
  render: () => (
    <Form>
      <FormGroup label="Email" error="Invalid email" required>
        <Input type="email" defaultValue="broken" name="email" />
      </FormGroup>
      <Button type="submit">Submit</Button>
    </Form>
  ),
};
