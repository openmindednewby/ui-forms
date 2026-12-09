import { render, screen } from '@testing-library/react';

import { ChoiceCards, type ChoiceCardOption } from './ChoiceCards';

const OPTIONS: ReadonlyArray<ChoiceCardOption<'real' | 'test'>> = [
  { value: 'real', title: 'Real', line: '', accessibilityHint: 'Starts a real applicant' },
  { value: 'test', title: 'Test', line: 'Specimen files.', accessibilityHint: 'Starts a test applicant' },
];

describe('ChoiceCards density', () => {
  it('with no density, keeps the 88 px card and the 15 px title', () => {
    render(<ChoiceCards accessibilityLabel="Run as" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const card = screen.getByTestId('kind-test');

    expect(getComputedStyle(card).minHeight).toBe('88px');
    expect(getComputedStyle(screen.getByText('Test')).fontSize).toBe('15px');
  });

  it('with compact density, draws a 44 px card with 13 px text', () => {
    render(<ChoiceCards accessibilityLabel="Run as" density="compact" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const card = screen.getByTestId('kind-test');

    expect(getComputedStyle(card).minHeight).toBe('44px');
    expect(getComputedStyle(screen.getByText('Test')).fontSize).toBe('13px');
    expect(getComputedStyle(screen.getByText('Specimen files.')).fontSize).toBe('13px');
  });

  it('with compact density, pads the card 12 px top and bottom', () => {
    render(<ChoiceCards accessibilityLabel="Run as" density="compact" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const card = screen.getByTestId('kind-test');

    expect(getComputedStyle(card).paddingTop).toBe('12px');
    expect(getComputedStyle(card).paddingBottom).toBe('12px');
  });

  it('with compact density and the card selected, pads 11 px inside the 2 px border', () => {
    render(<ChoiceCards accessibilityLabel="Run as" density="compact" options={OPTIONS} testID="kind" value="test" onChange={jest.fn()} />);

    const card = screen.getByTestId('kind-test');

    expect(getComputedStyle(card).paddingTop).toBe('11px');
  });

  it('with compact density, sets the title and line heights of the 46.3 and 67.7 px cards', () => {
    render(<ChoiceCards accessibilityLabel="Run as" density="compact" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const title = screen.getByText('Test');

    expect(getComputedStyle(title).lineHeight).toBe('20.3px');
    expect(getComputedStyle(screen.getByText('Specimen files.')).lineHeight).toBe('17.4px');
  });

  it('with compact density, spaces the cards 12 px apart', () => {
    render(<ChoiceCards accessibilityLabel="Run as" density="compact" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const group = screen.getByTestId('kind');

    expect(getComputedStyle(group).getPropertyValue('gap')).toBe('12px');
  });

  it('with no density, keeps the 10 px gap and the 12 px card padding', () => {
    render(<ChoiceCards accessibilityLabel="Run as" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const group = screen.getByTestId('kind');

    expect(getComputedStyle(group).getPropertyValue('gap')).toBe('10px');
    expect(getComputedStyle(screen.getByTestId('kind-test')).paddingTop).toBe('12px');
  });

  it('with compact density and an empty line, renders the title only', () => {
    render(<ChoiceCards accessibilityLabel="Run as" density="compact" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const card = screen.getByTestId('kind-real');

    expect(card.textContent).toBe('Real');
  });

  it('with stacked, lays the cards out in one column', () => {
    render(<ChoiceCards stacked accessibilityLabel="Run as" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const group = screen.getByTestId('kind');

    expect(getComputedStyle(group).flexDirection).toBe('column');
    expect(getComputedStyle(screen.getByTestId('kind-test')).flexGrow).toBe('0');
  });

  it('with no stacked, keeps the cards side by side', () => {
    render(<ChoiceCards accessibilityLabel="Run as" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const group = screen.getByTestId('kind');

    expect(getComputedStyle(group).flexDirection).toBe('row');
  });
});
