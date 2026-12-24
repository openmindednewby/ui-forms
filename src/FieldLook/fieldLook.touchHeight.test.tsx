import { render, screen } from '@testing-library/react';

import { FormField } from '../FormField/FormField';
import { SelectLookProvider, selectLookMetrics } from '../SelectControl/selectLook';

import { FieldLookProvider } from './fieldLook';

const DESKTOP = 1280;
const PHONE = 360;
const TOUCH_FLOOR = 44;

describe('selectLookMetrics touch height', () => {
  it.each([DESKTOP, PHONE])('with the field look and a control phone height at %i px, draws a box of at least 44 px', (width) => {
    const config = { look: 'field' as const, phoneHeight: 'control' as const };

    const metrics = selectLookMetrics(config, width);

    expect(metrics?.height).toBeGreaterThanOrEqual(TOUCH_FLOOR);
  });

  it('with the field look on a wide window, draws the same height as on a phone', () => {
    const config = { look: 'field' as const };

    const heights = [selectLookMetrics(config, DESKTOP)?.height, selectLookMetrics(config, PHONE)?.height];

    expect(heights).toEqual([TOUCH_FLOOR, TOUCH_FLOOR]);
  });
});

describe('FormField touch height', () => {
  it('under the compact field look with a control phone height, draws a single-line input 44 px tall', () => {
    render(
      <SelectLookProvider look="field" phoneHeight="control">
        <FieldLookProvider labelVariant="caption" size="compact">
          <FormField label="Reason" value="" />
        </FieldLookProvider>
      </SelectLookProvider>,
    );

    const input = getComputedStyle(screen.getByTestId('form-field-input'));

    expect({ height: input.height, minHeight: input.minHeight }).toEqual({ height: '44px', minHeight: '44px' });
  });
});
