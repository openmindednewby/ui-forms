import { fireEvent, render, screen } from '@testing-library/react';

import { StepPager } from './StepPager';

const labels = {
  previous: 'Previous',
  previousHint: 'Shows the previous item',
  next: 'Next',
  nextHint: 'Shows the next item',
  position: (place: number, count: number, title: string): string => `${place} of ${count} · ${title}`,
};

describe('StepPager', () => {
  it('with an index, titles the step with its 1-based place, the count and the title', () => {
    render(<StepPager count={4} index={1} labels={labels} onStep={jest.fn()} title="Lineup" testID="p" />);

    const title = screen.getByTestId('p-title');

    expect(title.textContent).toBe('2 of 4 · Lineup');
  });

  it('when next is pressed, reports the following index', () => {
    const onStep = jest.fn();
    render(<StepPager count={4} index={1} labels={labels} onStep={onStep} title="Lineup" testID="p" />);

    fireEvent.click(screen.getByTestId('p-next'));

    expect(onStep).toHaveBeenCalledWith(2);
  });

  it('when previous is pressed, reports the preceding index', () => {
    const onStep = jest.fn();
    render(<StepPager count={4} index={1} labels={labels} onStep={onStep} title="Lineup" testID="p" />);

    fireEvent.click(screen.getByTestId('p-previous'));

    expect(onStep).toHaveBeenCalledWith(0);
  });

  it.each([
    { index: 0, id: 'p-previous' },
    { index: 3, id: 'p-next' },
  ])('at index $index, disables $id and ignores a press', ({ index, id }) => {
    const onStep = jest.fn();
    render(<StepPager count={4} index={index} labels={labels} onStep={onStep} title="Lineup" testID="p" />);

    fireEvent.click(screen.getByTestId(id));

    expect(onStep).not.toHaveBeenCalled();
    expect(screen.getByTestId(id).getAttribute('aria-disabled')).toBe('true');
  });

  it('with a status, shows it under the title', () => {
    render(<StepPager count={4} index={0} labels={labels} onStep={jest.fn()} status="Ready" title="Lineup" testID="p" />);

    const status = screen.getByTestId('p-status');

    expect(status.textContent).toBe('Ready');
  });

  it('without a status, renders no status line', () => {
    render(<StepPager count={4} index={0} labels={labels} onStep={jest.fn()} title="Lineup" testID="p" />);

    const status = screen.queryByTestId('p-status');

    expect(status).toBeNull();
  });
});
