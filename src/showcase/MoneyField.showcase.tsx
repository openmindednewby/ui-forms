import React, { useState } from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { MoneyField } from '../MoneyField/MoneyField';

const GAP = 16;
const UNIT_PRICE_PLACES = 4;

export interface MoneyFieldShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: MoneyField with two places, four places (unit price), error and read-only. */
export const MoneyFieldShowcase = ({ theme }: MoneyFieldShowcaseProps): React.ReactElement => {
  const [amount, setAmount] = useState('1250.00');
  const [unitPrice, setUnitPrice] = useState('1.7500');
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <View style={{ gap: GAP }} testID="showcase-money-field">
        <MoneyField accessibilityHint="showcase.money.hint" accessibilityLabel="showcase.money.amount" testID="money-amount" value={amount} onChange={setAmount} />
        <MoneyField accessibilityHint="showcase.money.hint" accessibilityLabel="showcase.money.unitPrice" places={UNIT_PRICE_PLACES} testID="money-unit-price" value={unitPrice} onChange={setUnitPrice} />
        <MoneyField hasError accessibilityHint="showcase.money.hint" accessibilityLabel="showcase.money.error" testID="money-error" value="" onChange={setAmount} />
        <MoneyField accessibilityHint="showcase.money.hint" accessibilityLabel="showcase.money.readOnly" editable={false} testID="money-read-only" value="99.90" onChange={setAmount} />
      </View>
    </UiProvider>
  );
};
