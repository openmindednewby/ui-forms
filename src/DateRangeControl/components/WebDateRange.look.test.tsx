import { render, screen } from '@testing-library/react';
import { Dimensions } from 'react-native';

import { SelectLookProvider, selectLookMetrics } from '../../SelectControl/selectLook';
import { DateRangeControl } from '../DateRangeControl';

const TID = 'wdr-look';

function renderInFieldLook(): void {
  render(
    <SelectLookProvider look="field">
      <DateRangeControl fromLabel="From" testID={TID} toLabel="To" value={{ from: '', to: '' }} onChange={jest.fn()} />
    </SelectLookProvider>,
  );
}

describe('WebDateRange look box', () => {
  it('inside the field look, the range box takes the select height of its neighbours', () => {
    renderInFieldLook();

    const lookHeight = `${selectLookMetrics({ look: 'field' }, Dimensions.get('window').width)?.height}px`;
    const box = screen.getByTestId(`${TID}-from`).parentElement as HTMLElement;

    expect({ height: box.style.height, minHeight: box.style.minHeight }).toEqual({ height: lookHeight, minHeight: lookHeight });
  });
});

describe('WebDateRange segment width', () => {
  it('with the dd/mm/yyyy placeholder, each end is at least one character wider than the placeholder', () => {
    renderInFieldLook();

    const widths = [screen.getByTestId(`${TID}-from`).style.minWidth, screen.getByTestId(`${TID}-to`).style.minWidth];

    expect(widths).toEqual(['11ch', '11ch']);
  });
});
