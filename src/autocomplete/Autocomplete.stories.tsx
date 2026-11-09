import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useRef, useState } from 'react';
import { Autocomplete, type AutocompleteOption } from './index';
import {
  Cascader,
  Transfer,
  Tree,
  Mentions,
  ColorPicker,
  Upload,
  Button,
} from '../index';
const options: AutocompleteOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'pear', label: 'Pear' },
  { value: 'peach', label: 'Peach', disabled: true },
];
const meta = {
  title: 'Components/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
  args: { 'aria-label': 'Fruit', options, name: 'fruit' },
} satisfies Meta<typeof Autocomplete>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Multiple: Story = {
  args: { multiple: true, defaultValue: ['apple'] },
};
export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'apple' },
};
export const Loading: Story = {
  args: { loading: true, defaultOpen: true, options: [] },
};
export const Failure: Story = {
  args: { error: 'Unable to load options', defaultOpen: true, options: [] },
};
export const Async: Story = {
  render: function Demo(args) {
    const [data, setData] = useState(options);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>();
    const request = useRef<AbortController | null>(null);
    useEffect(() => () => request.current?.abort(), []);
    const search = async (query: string) => {
      request.current?.abort();
      const controller = new AbortController();
      request.current = controller;
      setLoading(true);
      setError(undefined);
      try {
        const result = await new Promise<AutocompleteOption[]>(
          (resolve, reject) => {
            const timer = setTimeout(
              () =>
                resolve(
                  query
                    ? [{ value: query, label: 'Result ' + query }]
                    : options,
                ),
              query === 'a' ? 250 : 30,
            );
            controller.signal.addEventListener(
              'abort',
              () => {
                clearTimeout(timer);
                reject(new DOMException('Canceled', 'AbortError'));
              },
              { once: true },
            );
          },
        );
        if (!controller.signal.aborted) setData(result);
      } catch (cause) {
        if (!controller.signal.aborted)
          setError(cause instanceof Error ? cause.message : 'Request failed');
      } finally {
        if (request.current === controller) setLoading(false);
      }
    };
    return (
      <Autocomplete
        {...args}
        options={data}
        loading={loading}
        error={error}
        filterOption={false}
        onInputValueChange={(query) => {
          void search(query);
        }}
      />
    );
  },
};
export const FormIntegration: Story = {
  render: function Demo() {
    const [result, setResult] = useState('');
    return (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setResult(
            JSON.stringify(
              Array.from(new FormData(event.currentTarget).entries()).map(
                ([key, value]) => [
                  key,
                  typeof value === 'string' ? value : value.name,
                ],
              ),
            ),
          );
        }}
        onReset={() => setResult('reset')}
        style={{ display: 'grid', gap: 16 }}
      >
        <Autocomplete
          aria-label="Fruit"
          options={options}
          multiple
          defaultValue={['apple']}
          name="fruit"
        />
        <Cascader
          options={[
            {
              value: 'eu',
              label: 'Europe',
              children: [
                {
                  value: 'de',
                  label: 'Germany',
                  children: [{ value: 'berlin', label: 'Berlin' }],
                },
                {
                  value: 'fr',
                  label: 'France',
                  children: [{ value: 'paris', label: 'Paris' }],
                },
              ],
            },
          ]}
          defaultValue={['eu', 'de', 'berlin']}
          name="path"
        />
        <Tree
          aria-label="Files"
          nodes={[
            {
              key: 'root',
              label: 'Documents',
              children: [
                { key: 'alpha', label: 'Alpha' },
                { key: 'beta', label: 'Beta' },
              ],
            },
          ]}
          defaultExpandedKeys={['root']}
          checkable
          defaultCheckedKeys={['alpha']}
          name="checked"
        />
        <Transfer
          items={[
            { key: 'alpha', label: 'Alpha item' },
            { key: 'beta', label: 'Beta item' },
            { key: 'delta', label: 'Delta item' },
          ]}
          defaultValue={['beta']}
          name="target"
        />
        <Mentions
          aria-label="Message"
          options={[
            { value: 'alice', label: 'Alice' },
            { value: 'bob', label: 'Bob' },
          ]}
          defaultValue="Hello "
          name="message"
        />
        <ColorPicker aria-label="Color" defaultValue="#ea580c" name="color" />
        <Upload label="Files" name="files" accept=".txt" maxFiles={2} />
        <div>
          <Button type="submit">Submit</Button>
          <Button type="reset">Reset</Button>
        </div>
        <output>{result}</output>
      </form>
    );
  },
};

export const Required: Story = {
  render: function Demo(args) {
    const [count, setCount] = useState(0);
    return (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setCount(count + 1);
        }}
      >
        <Autocomplete {...args} required />
        <Button type="submit">Submit</Button>
        <output>{count}</output>
      </form>
    );
  },
};

export const ExternalForm: Story = {
  render: function Demo(args) {
    const [owner, setOwner] = useState('left-form');
    return (
      <>
        <Autocomplete {...args} form={owner} defaultValue="apple" />
        <form id="left-form" />
        <form id="right-form" />
        <Button
          type="button"
          onClick={() =>
            setOwner(owner === 'left-form' ? 'right-form' : 'left-form')
          }
        >
          Switch form
        </Button>
        <Button type="reset" form="left-form">
          Reset left
        </Button>
        <Button type="reset" form="right-form">
          Reset right
        </Button>
        <output>{owner}</output>
      </>
    );
  },
};
