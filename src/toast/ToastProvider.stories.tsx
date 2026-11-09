import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider } from './ToastProvider';
import { useToast } from './use-toast';
import { Button } from '../button/Button';
function Controls() {
  const { notify, clear } = useToast();
  return (
    <>
      <Button onClick={() => notify({ title: 'Timed toast', duration: 1000 })}>
        Notify
      </Button>
      <Button
        onClick={() => {
          notify({ title: 'First queued', duration: 0 });
          notify({ title: 'Second queued', duration: 0 });
        }}
      >
        Queue two
      </Button>
      <Button
        onClick={() =>
          notify({
            kind: 'notification',
            title: 'Persistent notification',
            description: 'Requires dismissal',
          })
        }
      >
        Persistent
      </Button>
      <Button onClick={clear}>Clear all</Button>
    </>
  );
}
const meta = {
  title: 'Components/ToastProvider',
  component: ToastProvider,
  tags: ['autodocs'],
  args: { children: <Controls />, maxVisible: 1 },
} satisfies Meta<typeof ToastProvider>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
