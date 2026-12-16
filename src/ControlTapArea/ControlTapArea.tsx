import React, { type MouseEvent } from 'react';

import { Platform, StyleSheet, View, type ViewProps, type ViewStyle } from 'react-native';

const TAP_AREA_ID = 'control-tap-area';
const BORDER_PX = 1;
const CONTROL_SELECTOR = 'input, select';
const IS_WEB = Platform.OS === 'web';

const styles = StyleSheet.create({ overlay: { position: 'absolute', left: -BORDER_PX, right: -BORDER_PX } });

function openPicker(control: HTMLElement): void {
  if (!(control instanceof HTMLSelectElement) || typeof control.showPicker !== 'function') return;
  try {
    control.showPicker();
  } catch {
    control.focus();
  }
}

function pressControl(event: MouseEvent<HTMLElement>): void {
  if (event.target !== event.currentTarget) return;
  const control = event.currentTarget.querySelector<HTMLElement>(CONTROL_SELECTOR);
  if (control === null) return;
  control.focus();
  openPicker(control);
}

interface ControlTapAreaProps {
  slop: number | undefined;
  style?: ViewStyle;
  children: React.ReactElement;
}

/** Web padding around a native input or select that takes no layout room; a press on it reaches the control. */
export function ControlTapArea({ slop, style, children }: ControlTapAreaProps): React.ReactElement {
  if (slop === undefined || !IS_WEB) return children;
  const press = { onClick: pressControl } as unknown as ViewProps;
  return <View {...press} style={[style, { marginVertical: -slop, paddingVertical: slop }]} testID={TAP_AREA_ID}>{children}</View>;
}

/** A transparent layer past the top and bottom edges of a pressable trigger, so a press there reaches it. */
export function TriggerTapArea({ slop }: { slop: number | undefined }): React.ReactElement | null {
  if (slop === undefined || slop === 0) return null;
  return <View aria-hidden style={[styles.overlay, { top: -slop - BORDER_PX, bottom: -slop - BORDER_PX }]} testID={TAP_AREA_ID} />;
}
