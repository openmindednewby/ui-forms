import { useCallback, useEffect, useState } from 'react';

import { addValue, remainingOptions, removeValue, selectedOptions } from '../utils/multiSelectValues';

import type { ControlOption } from '../../controls/controlTypes';

export interface MultiSelectInput {
  values: readonly string[];
  options: readonly ControlOption[];
  onChange: (values: string[]) => void;
  disabled?: boolean;
}

export interface MultiSelect {
  chosen: ControlOption[];
  remaining: ControlOption[];
  /** The chosen labels in pick order, for the accessible name. */
  summary: string;
  isOpen: boolean;
  canAdd: boolean;
  toggle: () => void;
  close: () => void;
  add: (value: string) => void;
  remove: (value: string) => void;
}

/** The chosen and remaining options of a multi select plus its menu; disabling it closes the menu. */
export function useMultiSelect({ values, options, onChange, disabled = false }: MultiSelectInput): MultiSelect {
  const [isOpen, setIsOpen] = useState(false);
  const chosen = selectedOptions(options, values);
  const remaining = remainingOptions(options, values);
  const close = useCallback(() => { setIsOpen(false); }, []);
  const toggle = useCallback(() => { setIsOpen((prev) => !prev); }, []);
  const add = useCallback((next: string) => { onChange(addValue(values, next)); setIsOpen(false); }, [onChange, values]);
  const remove = useCallback((value: string) => { onChange(removeValue(values, value)); }, [onChange, values]);
  useEffect(() => {
    if (disabled) setIsOpen(false);
  }, [disabled]);
  return {
    chosen,
    remaining,
    summary: chosen.map((option) => option.label).join(', '),
    isOpen: isOpen && !disabled,
    canAdd: !disabled && remaining.length > 0,
    toggle,
    close,
    add,
    remove,
  };
}
