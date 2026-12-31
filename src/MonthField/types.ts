export interface MonthFieldProps {
  /** PRE-LOCALIZED label; also the accessible name. */
  label: string;
  /** `YYYY-MM`; empty is `''`. */
  value: string;
  onChange: (value: string) => void;
  accessibilityHint: string;
  testID: string;
  /** Shown while no month is picked and there is no `emptyChoice`. */
  placeholder?: string;
  /** Makes an empty month a real answer: its text shows in the field and can be picked again. */
  emptyChoice?: string;
  /** Earliest month, `YYYY-MM`. */
  min?: string;
  /** Latest month, `YYYY-MM`. */
  max?: string;
  hint?: string;
  error?: string;
  /** Locks the month: tinted, with a lock instead of the calendar, and the picker does not open. */
  disabled?: boolean;
}
