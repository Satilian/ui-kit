import { useEffect, useRef, type RefObject } from 'react';
export function useFormReset<T extends HTMLElement>(
  ref: RefObject<T | null>,
  onReset: () => void,
  formId?: string,
): void {
  const latest = useRef(onReset);
  useEffect(() => {
    latest.current = onReset;
  }, [onReset]);
  useEffect(() => {
    const element = ref.current;
    const form =
      element instanceof HTMLInputElement ||
      element instanceof HTMLTextAreaElement ||
      element instanceof HTMLButtonElement
        ? element.form
        : element?.closest('form');
    if (!form) return;
    let mounted = true;
    const timers = new Set<number>();
    const reset = (event: Event) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        if (mounted && !event.defaultPrevented) latest.current();
      }, 0);
      timers.add(timer);
    };
    form.addEventListener('reset', reset);
    return () => {
      mounted = false;
      timers.forEach((timer) => window.clearTimeout(timer));
      form.removeEventListener('reset', reset);
    };
  }, [ref, formId]);
}
