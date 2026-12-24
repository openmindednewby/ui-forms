import { CONTROL_HEIGHT_PX } from '@dloizides/design-tokens';
import { render, screen } from '@testing-library/react';
import { useWindowDimensions } from 'react-native';

import { FormField } from '../FormField/FormField';
import { SelectLookProvider, selectLookMetrics } from '../SelectControl/selectLook';

import { FieldLookProvider } from './fieldLook';

jest.mock('react-native', () => ({
  ...jest.requireActual<Record<string, unknown>>('react-native'),
  useWindowDimensions: jest.fn(),
}));

const DESKTOP = 1280;
const PHONE = 360;
const CONTROL = { look: 'field' as const, phoneHeight: 'control' as const };

function renderReasonAt(width: number): CSSStyleDeclaration {
  jest.mocked(useWindowDimensions).mockReturnValue({ width, height: 800, scale: 1, fontScale: 1 });
  render(
    <SelectLookProvider look="field" phoneHeight="control">
      <FieldLookProvider labelVariant="caption" size="compact">
        <FormField label="Reason" value="" />
      </FieldLookProvider>
    </SelectLookProvider>,
  );
  return getComputedStyle(screen.getByTestId('form-field-input'));
}

describe('selectLookMetrics touch height', () => {
  it('with the field look and a control phone height at 360 px, draws a 44 px box', () => {
    const width = PHONE;

    const metrics = selectLookMetrics(CONTROL, width);

    expect(metrics?.height).toBe(44);
  });

  it('with the field look and a control phone height at 1280 px, keeps the compact desktop box', () => {
    const width = DESKTOP;

    const metrics = selectLookMetrics(CONTROL, width);

    expect(metrics?.height).toBe(CONTROL_HEIGHT_PX);
  });
});

describe('FormField touch height', () => {
  it.each([[PHONE, '44px'], [DESKTOP, `${CONTROL_HEIGHT_PX}px`]])('under the console field look at %i px, draws a single-line input %s tall', (width, height) => {
    const input = renderReasonAt(width);

    const box = { height: input.height, minHeight: input.minHeight };

    expect(box).toEqual({ height, minHeight: height });
  });
});
