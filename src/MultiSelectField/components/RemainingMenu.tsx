import React from 'react';

import type { View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { AnchoredMenu } from '../../AnchoredMenu/AnchoredMenu';

import type { MultiSelect } from '../hooks/useMultiSelect';

export interface RemainingMenuProps {
  select: MultiSelect;
  anchorRef: React.RefObject<View | null>;
  optionHint: string;
  testID: string;
}

/** The open menu of the options not chosen yet; nothing while it is closed. */
export function RemainingMenu({ select, anchorRef, optionHint, testID }: RemainingMenuProps): React.ReactElement | null {
  const { colors, palette } = useUi().theme;
  if (!select.isOpen) return null;
  return (
    <AnchoredMenu
      anchorRef={anchorRef}
      colors={{ text: colors.text, border: colors.border, surface: colors.surface, brand: palette.primary['500'] }}
      optionHint={optionHint}
      options={select.remaining}
      selectedValue=""
      testID={testID}
      onDismiss={select.close}
      onSelect={select.add}
    />
  );
}
