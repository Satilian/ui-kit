import type { SuggestionOption } from './suggestions';
export function nextOption(
  options: SuggestionOption[],
  current: number,
  key: string,
): number {
  const enabled = options
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index >= 0);
  if (!enabled.length) return -1;
  if (key === 'Home') return enabled[0];
  if (key === 'End') return enabled[enabled.length - 1];
  const index = enabled.indexOf(current);
  if (index < 0)
    return key === 'ArrowUp' ? enabled[enabled.length - 1] : enabled[0];
  return enabled[
    (index + (key === 'ArrowUp' ? -1 : 1) + enabled.length) % enabled.length
  ];
}
