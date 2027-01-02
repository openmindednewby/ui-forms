import { createContext, useContext } from 'react';

/** What the field around a select knows of its check: whether it failed, and the ids of the hint and error lines. */
export interface SelectValidation {
  hasError: boolean;
  describedById?: string;
}

const NO_VALIDATION: SelectValidation = { hasError: false };

const SelectValidationContext = createContext<SelectValidation>(NO_VALIDATION);

/** Tells the `SelectControl` inside a field that its value is refused; without it a select looks as it always did. */
export const SelectValidationProvider = SelectValidationContext.Provider;

export function useSelectValidation(): SelectValidation {
  return useContext(SelectValidationContext);
}
