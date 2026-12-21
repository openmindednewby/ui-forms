import React from 'react';

import { StyleSheet, View } from 'react-native';

import { SvgIcon } from '@dloizides/ui-icons';

const ICON = 16;
const INSET = 12;
const GAP = 8;

/** The left padding an input needs so its text starts after the search icon. */
export const SEARCH_ICON_ROOM = INSET + ICON + GAP;

const styles = StyleSheet.create({
  icon: { position: 'absolute', left: INSET, top: 0, bottom: 0, justifyContent: 'center', pointerEvents: 'none' },
});

/** Draws a decorative search icon over the left edge of the input inside it; a press on the icon reaches the input. */
export function SearchIconFrame({ color, testID, children }: { color: string; testID: string; children: React.ReactElement }): React.ReactElement {
  return (
    <View>
      {children}
      <View aria-hidden style={styles.icon} testID={testID}>
        <SvgIcon color={color} name="search" size={ICON} />
      </View>
    </View>
  );
}
