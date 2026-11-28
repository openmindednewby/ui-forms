import { fireEvent, render, screen } from '@testing-library/react';

import { TimeTierSlider } from './TimeTierSlider';
import { moveHandle, pixelsToValue, tierSpans, valueToRatio } from './timeTierSliderModel';

const limits = { max: 100, min: 0, minGap: 5 };

const renderSlider = (onChange: (values: number[]) => void): void => {
  render(
    <TimeTierSlider
      formatValue={(value) => `at ${String(value)}`}
      handleHint="Drag to move the switch"
      handleLabel={(index) => `Switch ${String(index + 1)}`}
      max={100}
      min={0}
      step={5}
      testID="slider"
      values={[30, 60]}
      onChange={onChange}
    />
  );
};

describe('valueToRatio', () => {
  it('with a value past max, returns 1', () => {
    const ratio = valueToRatio(150, limits);

    expect(ratio).toBe(1);
  });

  it('with an empty range, returns 0', () => {
    const ratio = valueToRatio(10, { max: 10, min: 10, minGap: 0 });

    expect(ratio).toBe(0);
  });
});

describe('moveHandle', () => {
  it('with a target past the next handle, stops minGap before it', () => {
    const moved = moveHandle([30, 60], 0, 90, limits);

    expect(moved).toEqual([55, 60]);
  });

  it('with a target below min on the first handle, stops at min', () => {
    const moved = moveHandle([30, 60], 0, -20, limits);

    expect(moved).toEqual([0, 60]);
  });

  it('with a target inside the free range, places the handle there and keeps the others', () => {
    const moved = moveHandle([30, 60, 80], 1, 70, limits);

    expect(moved).toEqual([30, 70, 80]);
  });
});

describe('tierSpans', () => {
  it('with two handles, returns three spans covering the whole track', () => {
    const spans = tierSpans([25, 75], limits);

    expect(spans).toEqual([
      { end: 0.25, start: 0 },
      { end: 0.75, start: 0.25 },
      { end: 1, start: 0.75 },
    ]);
  });
});

describe('pixelsToValue', () => {
  it('with a zero-width track, returns 0', () => {
    const value = pixelsToValue(40, 0, limits);

    expect(value).toBe(0);
  });

  it('with half the track width, returns half the range', () => {
    const value = pixelsToValue(150, 300, limits);

    expect(value).toBe(50);
  });
});

describe('TimeTierSlider', () => {
  it('when ArrowRight is pressed on a handle, reports that handle one step later', () => {
    const onChange = jest.fn();
    renderSlider(onChange);

    fireEvent.keyDown(screen.getByTestId('slider-handle-0'), { key: 'ArrowRight' });

    expect(onChange).toHaveBeenCalledWith([35, 60]);
  });

  it('when ArrowLeft is pressed on the second handle, reports it one step earlier', () => {
    const onChange = jest.fn();
    renderSlider(onChange);

    fireEvent.keyDown(screen.getByTestId('slider-handle-1'), { key: 'ArrowLeft' });

    expect(onChange).toHaveBeenCalledWith([30, 55]);
  });

  it('when another key is pressed, reports nothing', () => {
    const onChange = jest.fn();
    renderSlider(onChange);

    fireEvent.keyDown(screen.getByTestId('slider-handle-0'), { key: 'Enter' });

    expect(onChange).not.toHaveBeenCalled();
  });
});
