import { CONTROL_HEIGHT_PX } from '@dloizides/design-tokens';
import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';

import { lookInputBox, selectLookMetrics } from '../../SelectControl/selectLook';
import { buildNativeInputStyle } from './WebDateInput';

const DESKTOP_WIDTH = 1280;

describe('buildNativeInputStyle', () => {
  it('with the field look box, returns the CONTROL_HEIGHT_PX select height and no vertical padding', () => {
    const look = lookInputBox(selectLookMetrics({ look: 'field' }, DESKTOP_WIDTH));

    const style = buildNativeInputStyle({}, look);

    expect(style).toMatchObject({ height: CONTROL_HEIGHT_PX, minHeight: CONTROL_HEIGHT_PX, paddingBlock: 0, fontSize: 13, borderRadius: 8 });
  });

  it('without a look, keeps the kit touch-target floor', () => {
    const style = buildNativeInputStyle({});

    expect(style.minHeight).toBe(MIN_TOUCH_TARGET_PX);
  });
});
