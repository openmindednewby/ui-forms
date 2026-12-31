import { listboxTriggerAria } from '../../SelectControl/listboxTriggerAria';

import type { MultiSelect } from '../hooks/useMultiSelect';
import type { PressableProps } from 'react-native';

/** The state, combobox attributes and keys of the button that opens the menu of a multi select. */
export function addTriggerProps(select: MultiSelect, testID: string): PressableProps {
  const { isOpen, canAdd, listbox, toggle, close } = select;
  const web: Record<string, unknown> = {
    ...listboxTriggerAria(testID, isOpen, listbox.highlighted),
    'aria-haspopup': 'listbox',
    onKeyDownCapture: canAdd ? listbox.onKeyDown : undefined,
  };
  return {
    ...web,
    accessibilityState: { expanded: isOpen, disabled: !canAdd },
    'aria-expanded': isOpen,
    disabled: !canAdd,
    testID: `${testID}-trigger`,
    onBlur: close,
    onPress: toggle,
  };
}
