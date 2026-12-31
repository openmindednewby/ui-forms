import { useCallback, useEffect, useState, type RefObject } from 'react';

import type { View } from 'react-native';

import { useSelectListbox, type SelectListbox } from '../../SelectControl/useSelectListbox';
import { addValue, remainingOptions, removeValue, selectedOptions } from '../utils/multiSelectValues';

import type { ControlOption } from '../../controls/controlTypes';

export interface MultiSelectInput {
  values: readonly string[];
  options: readonly ControlOption[];
  onChange: (values: string[]) => void;
  disabled?: boolean;
  /** The button that opens the menu; it has the focus again after a pick. */
  triggerRef: RefObject<View | null>;
}

export interface MultiSelect {
  chosen: ControlOption[];
  remaining: ControlOption[];
  /** The chosen labels in pick order, for the accessible name. */
  summary: string;
  isOpen: boolean;
  canAdd: boolean;
  /** Arrow keys mark an option of the open menu, Enter or Space picks it; the focus stays on the trigger. */
  listbox: SelectListbox;
  toggle: () => void;
  close: () => void;
  add: (value: string) => void;
  remove: (value: string) => void;
}

/** The chosen and remaining options of a multi select plus its menu; disabling it closes the menu. */
export function useMultiSelect({ values, options, onChange, disabled = false, triggerRef }: MultiSelectInput): MultiSelect {
  const [isOpen, setIsOpen] = useState(false);
  const chosen = selectedOptions(options, values);
  const remaining = remainingOptions(options, values);
  const close = useCallback(() => { setIsOpen(false); }, []);
  const open = useCallback(() => { setIsOpen(true); }, []);
  const toggle = useCallback(() => { setIsOpen((prev) => !prev); }, []);
  const add = useCallback((next: string) => {
    onChange(addValue(values, next));
    setIsOpen(false);
    triggerRef.current?.focus();
  }, [onChange, triggerRef, values]);
  const remove = useCallback((value: string) => { onChange(removeValue(values, value)); }, [onChange, values]);
  useEffect(() => {
    if (disabled) setIsOpen(false);
  }, [disabled]);
  const isShown = isOpen && !disabled;
  const listbox = useSelectListbox({ options: remaining, isOpen: isShown, open, toggle, select: add });
  return {
    chosen,
    remaining,
    summary: chosen.map((option) => option.label).join(', '),
    isOpen: isShown,
    canAdd: !disabled && remaining.length > 0,
    listbox,
    toggle,
    close,
    add,
    remove,
  };
}
