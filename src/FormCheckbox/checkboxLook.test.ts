import { checkboxLookBox, checkboxLookTick, CHECKBOX_TEXT_COLUMN } from './checkboxLook';

describe('checkboxLookBox', () => {
  it('with the compact look, returns a 16 px box with a 1.5 px border', () => {
    const look = 'compact';

    const box = checkboxLookBox(look);

    expect(box).toEqual({ width: 16, height: 16, borderRadius: 4, borderWidth: 1.5 });
  });

  it('with the default look, returns no override so the 20 px box stays', () => {
    const look = 'default';

    const box = checkboxLookBox(look);

    expect(box).toBeUndefined();
  });
});

describe('CHECKBOX_TEXT_COLUMN', () => {
  it('with an auto basis, sizes the label column from its text so it is not clipped', () => {
    const column = CHECKBOX_TEXT_COLUMN;

    const basis = column.flexBasis;

    expect({ basis, grow: column.flexGrow, flex: column.flex }).toEqual({ basis: undefined, grow: 1, flex: undefined });
  });
});

describe('CHECKBOX_TEXT_COLUMN width', () => {
  it('with a zero min width, lets the column shrink below its text so the row stays inside its card', () => {
    const column = CHECKBOX_TEXT_COLUMN;

    expect(column.minWidth).toBe(0);
  });

  it('wraps an unbroken label anywhere rather than clipping it', () => {
    const column = CHECKBOX_TEXT_COLUMN as Record<string, unknown>;

    expect(column.overflowWrap).toBe('anywhere');
  });
});

describe('checkboxLookBox medium', () => {
  it('with the medium look, returns an 18 px box with a 2 px border', () => {
    const look = 'medium';

    const box = checkboxLookBox(look);

    expect(box).toEqual({ width: 18, height: 18, borderRadius: 4, borderWidth: 2 });
  });
});

describe('checkboxLookTick', () => {
  it('with the medium look, returns a 5 x 9 px tick that fits the 18 px box', () => {
    const look = 'medium';

    const tick = checkboxLookTick(look);

    expect(tick).toEqual({ width: 5, height: 9 });
  });

  it('with the default look, returns no override so the 6 x 10 px tick stays', () => {
    const look = 'default';

    const tick = checkboxLookTick(look);

    expect(tick).toBeUndefined();
  });
});
