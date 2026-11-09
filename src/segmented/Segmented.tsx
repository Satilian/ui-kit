import {
  ToggleButtonGroup,
  type ToggleButtonGroupProps,
} from '../toggle-button';
export type SegmentedProps = Omit<
  Extract<ToggleButtonGroupProps, { multiple?: false }>,
  'multiple'
>;
export function Segmented(props: SegmentedProps) {
  return <ToggleButtonGroup {...props} multiple={false} />;
}
