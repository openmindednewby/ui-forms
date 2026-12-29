import React, { useState } from 'react';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { TypeaheadControl } from '../TypeaheadControl/TypeaheadControl';

const OPTION_COUNT = 20;
const OPTIONS = Array.from({ length: OPTION_COUNT }, (_, index) => ({ label: `showcase.typeahead.option${String(index + 1)}`, value: `o${String(index + 1)}` }));

export interface TypeaheadListAllShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: a minChars 0 TypeaheadControl that lists all 20 options in a scrolling menu on focus. */
export const TypeaheadListAllShowcase = ({ theme }: TypeaheadListAllShowcaseProps): React.ReactElement => {
  const [value, setValue] = useState('');
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <TypeaheadControl accessibilityLabel="showcase.typeahead.listAll" minChars={0} options={OPTIONS} testID="typeahead-list-all" value={value} onChange={setValue} />
    </UiProvider>
  );
};
