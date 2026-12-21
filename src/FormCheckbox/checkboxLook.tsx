import React, { createContext, useContext } from 'react';

import type { ViewStyle } from 'react-native';

/** Checkbox look: `default` = 20 px box; `medium` = 18 px box with a 2 px edge; `compact` = 16 px box for dense desktop tables and forms. The row keeps its 44 px hit box. */
export type CheckboxLook = 'default' | 'medium' | 'compact';

/** The label column grows from its text width and may shrink to 0, wrapping an unbroken label (inherited `overflowWrap`) instead of clipping it at the card edge (TEXT-FIT-1). */
export const CHECKBOX_TEXT_COLUMN: ViewStyle = { flexGrow: 1, flexShrink: 1, minWidth: 0, overflowWrap: 'anywhere' } as unknown as ViewStyle;

const COMPACT_BOX: ViewStyle = { width: 16, height: 16, borderRadius: 4, borderWidth: 1.5 };
const MEDIUM_BOX: ViewStyle = { width: 18, height: 18, borderRadius: 4, borderWidth: 2 };
const MEDIUM_TICK: ViewStyle = { width: 5, height: 9 };
const LOOK_BOX: Readonly<Record<CheckboxLook, ViewStyle | undefined>> = { default: undefined, medium: MEDIUM_BOX, compact: COMPACT_BOX };

const CheckboxLookContext = createContext<CheckboxLook>('default');

/** Sets the look of every `FormCheckbox` below it; outside one, checkboxes keep the `default` look. */
export function CheckboxLookProvider({ look, children }: { look: CheckboxLook; children: React.ReactNode }): React.ReactElement {
  return <CheckboxLookContext.Provider value={look}>{children}</CheckboxLookContext.Provider>;
}

/** The box style a look lays over the default box; `undefined` for `default`. */
export function checkboxLookBox(look: CheckboxLook): ViewStyle | undefined {
  return LOOK_BOX[look];
}

/** The tick style a look lays over the default 6 x 10 px tick; `undefined` when the default tick fits. */
export function checkboxLookTick(look: CheckboxLook): ViewStyle | undefined {
  return look === 'medium' ? MEDIUM_TICK : undefined;
}

/** The box style of the nearest provider's look. */
export function useCheckboxLookBox(): ViewStyle | undefined {
  return checkboxLookBox(useContext(CheckboxLookContext));
}

/** The tick style of the nearest provider's look. */
export function useCheckboxLookTick(): ViewStyle | undefined {
  return checkboxLookTick(useContext(CheckboxLookContext));
}
