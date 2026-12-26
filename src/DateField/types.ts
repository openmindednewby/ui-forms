import type { FieldChildContext } from '../Field/Field';

export interface DateFieldProps {
  /** PRE-LOCALIZED label; also the accessible name. */
  label: string;
  /** `YYYY-MM-DD` for `DateField`, `YYYY-MM-DDTHH:mm` for `DateTimeField`; empty is `''`. */
  value: string;
  onChange: (value: string) => void;
  /** Runs on Enter. */
  onSubmit?: () => void;
  accessibilityHint: string;
  testID: string;
  required?: boolean;
  hint?: string;
  error?: string;
  disabled?: boolean;
  min?: string;
  max?: string;
  /** True while the typed text is no usable date (a part missing, a year below 1000, out of bounds), so `onChange` did not get it. */
  onIncompleteChange?: (incomplete: boolean) => void;
}

export type DateTimeFieldProps = DateFieldProps;

export interface DateInputProps {
  /** The same props a `DateField` takes; `label` is the accessible name only. */
  fieldProps: DateFieldProps;
  /** The context `Field` hands its render-prop child. */
  context: FieldChildContext;
  /** Gets the error of a refused date, or `undefined` once it is put right; without it the control draws the error itself. */
  onTypedError?: (message: string | undefined) => void;
}
