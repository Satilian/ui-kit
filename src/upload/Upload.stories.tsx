import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useRef, useState } from 'react';
import { Upload, type UploadItem } from './index';
const meta = {
  title: 'Components/Upload',
  component: Upload,
  tags: ['autodocs'],
  args: { label: 'Files', accept: '.txt', maxFiles: 2, maxSize: 1024 },
} satisfies Meta<typeof Upload>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Disabled: StoryObj<typeof meta> = { args: { disabled: true } };
function delay(signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Canceled', 'AbortError'));
      return;
    }
    const abort = () => {
      clearTimeout(timer);
      reject(new DOMException('Canceled', 'AbortError'));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort);
      resolve();
    }, 100);
    signal.addEventListener('abort', abort, { once: true });
  });
}
export const Async: StoryObj<typeof meta> = {
  render: function Demo(args) {
    const [items, setItems] = useState<UploadItem[]>([]);
    const jobs = useRef(new Map<string, AbortController>());
    const attempts = useRef(new Map<string, number>());
    useEffect(() => {
      const active = jobs.current;
      return () => active.forEach((controller) => controller.abort());
    }, []);
    const upload = async (item: UploadItem) => {
      jobs.current.get(item.id)?.abort();
      const controller = new AbortController();
      jobs.current.set(item.id, controller);
      const attempt = (attempts.current.get(item.id) ?? 0) + 1;
      attempts.current.set(item.id, attempt);
      setItems((previous) =>
        previous.map((entry) =>
          entry.id === item.id
            ? { ...entry, status: 'uploading', progress: 0, error: undefined }
            : entry,
        ),
      );
      try {
        for (let step = 1; step <= 6; step++) {
          await delay(controller.signal);
          if (item.name.includes('fail') && attempt === 1 && step === 2)
            throw new Error('Example upload failure');
          setItems((previous) =>
            previous.map((entry) =>
              entry.id === item.id
                ? { ...entry, progress: Math.round((step / 6) * 100) }
                : entry,
            ),
          );
        }
        setItems((previous) =>
          previous.map((entry) =>
            entry.id === item.id ? { ...entry, status: 'done' } : entry,
          ),
        );
      } catch (cause) {
        if (controller.signal.aborted) {
          setItems((previous) =>
            previous.map((entry) =>
              entry.id === item.id
                ? { ...entry, status: 'ready', progress: undefined }
                : entry,
            ),
          );
          return;
        }
        setItems((previous) =>
          previous.map((entry) =>
            entry.id === item.id
              ? {
                  ...entry,
                  status: 'error',
                  error:
                    cause instanceof Error ? cause.message : 'Upload failed',
                }
              : entry,
          ),
        );
        throw cause;
      } finally {
        if (jobs.current.get(item.id) === controller)
          jobs.current.delete(item.id);
      }
    };
    return (
      <Upload
        {...args}
        value={items}
        onValueChange={setItems}
        onUpload={upload}
        onRetry={upload}
        onCancelUpload={(item) => jobs.current.get(item.id)?.abort()}
      />
    );
  },
};
