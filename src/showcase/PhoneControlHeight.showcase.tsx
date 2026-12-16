import React from 'react';

import { StyleSheet, View } from 'react-native';

import { CONTROL_GAP_PX } from '@dloizides/design-tokens';
import { Button } from '@dloizides/ui-buttons';

import { FieldLookProvider } from '../FieldLook/fieldLook';
import { SelectControl } from '../SelectControl/SelectControl';
import { SelectLookProvider } from '../SelectControl/selectLook';
import { ThemedTextInput } from '../ThemedTextInput/ThemedTextInput';

const OPTIONS = [{ label: 'showcase.select.passed', value: 'passed' }, { label: 'showcase.select.failed', value: 'failed' }];
const noop = (): void => undefined;
const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: CONTROL_GAP_PX }, fill: { flex: 1 } });

/** Showcase story: a select and an input at the 32 px control height on a phone, with 44 px tap areas. */
export const PhoneControlHeightShowcase = (): React.ReactElement => (
  <SelectLookProvider look="field" phoneHeight="control">
    <FieldLookProvider size="compact">
      <View style={styles.row} testID="phone-control-height">
        <SelectControl accessibilityLabel="showcase.phoneHeight.select" options={OPTIONS} style={styles.fill} testID="phone-height-select" value="passed" onChange={noop} />
        <ThemedTextInput accessibilityHint="showcase.phoneHeight.inputHint" accessibilityLabel="showcase.phoneHeight.input" style={styles.fill} testID="phone-height-input" />
        <Button accessibilityHint="showcase.phoneHeight.confirmHint" accessibilityLabel="showcase.phoneHeight.confirm" label="showcase.phoneHeight.confirm" testID="phone-height-confirm" onPress={noop} />
      </View>
    </FieldLookProvider>
  </SelectLookProvider>
);
