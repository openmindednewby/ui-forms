import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { CodeInput } from '../CodeInput/CodeInput';

const GAP = 16;
const SHORT_LENGTH = 4;
const noop = (): void => undefined;
const digitLabel = (position: number, length: number): string => `showcase.code.digit ${position}/${length}`;

export interface CodeInputShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: CodeInput with six boxes at rest, with error, disabled, and with four boxes. */
export const CodeInputShowcase = ({ theme }: CodeInputShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: GAP }} testID="showcase-code-input">
      <CodeInput accessibilityHint="showcase.code.hint" accessibilityLabel="showcase.code.label" digitLabel={digitLabel} testID="code-rest" onComplete={noop} />
      <CodeInput error accessibilityHint="showcase.code.hint" accessibilityLabel="showcase.code.error" digitLabel={digitLabel} testID="code-error" onComplete={noop} />
      <CodeInput disabled accessibilityHint="showcase.code.hint" accessibilityLabel="showcase.code.disabled" digitLabel={digitLabel} testID="code-disabled" onComplete={noop} />
      <CodeInput accessibilityHint="showcase.code.hint" accessibilityLabel="showcase.code.short" digitLabel={digitLabel} length={SHORT_LENGTH} testID="code-short" onComplete={noop} />
    </View>
  </UiProvider>
);
