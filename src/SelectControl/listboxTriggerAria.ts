import { listboxDomId, optionDomId } from '../AnchoredMenu/components/OptionRow';

import type { ControlOption } from '../controls/controlTypes';

/** The combobox attributes of a trigger that keeps the focus while its list is open. */
export function listboxTriggerAria(testID: string, hasList: boolean, highlighted: ControlOption | undefined): Record<string, string | undefined> {
  return {
    role: 'combobox',
    'aria-controls': hasList ? listboxDomId(testID) : undefined,
    'aria-activedescendant': highlighted !== undefined ? optionDomId(testID, highlighted.value) : undefined,
  };
}
