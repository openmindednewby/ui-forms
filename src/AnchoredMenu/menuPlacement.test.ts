import { StyleSheet, type ViewStyle } from 'react-native';

import { controlStyles } from '../controls/controlStyles';
import { buildPortalPopoverStyle } from './menuPortal';

const EDGE_TRIGGER = { top: 60, left: 248, width: 96, bottom: 104 };
const SCREEN_WIDTH = 360;

describe('buildPortalPopoverStyle', () => {
  it('with a trigger narrower than the menu minimum at the right edge, moves the menu left to fit', () => {
    const { left, width } = buildPortalPopoverStyle(EDGE_TRIGGER, undefined, SCREEN_WIDTH);

    expect({ left, width }).toEqual({ left: 192, width: 160 });
  });

  it('with an anchor wider than the screen, shrinks the menu to the screen less its margins', () => {
    const wideAnchor = { ...EDGE_TRIGGER, left: 0, width: 500 };

    const { left, width } = buildPortalPopoverStyle(wideAnchor, undefined, SCREEN_WIDTH);

    expect({ left, width }).toEqual({ left: 8, width: 344 });
  });

  it('with an anchor that already fits, keeps its left and width', () => {
    const fittingAnchor = { ...EDGE_TRIGGER, left: 16, width: 328 };

    const { left, width } = buildPortalPopoverStyle(fittingAnchor, undefined, SCREEN_WIDTH);

    expect({ left, width }).toEqual({ left: 16, width: 328 });
  });

  it('with no viewport width, keeps the left and width of the trigger', () => {
    const { left, width } = buildPortalPopoverStyle(EDGE_TRIGGER);

    expect({ left, width }).toEqual({ left: 248, width: 96 });
  });
});

describe('buildPortalPopoverStyle vertical placement', () => {
  const VIEWPORT_BOTTOM = 800;

  it('with the trigger measured below the viewport bottom, pins the menu inside the viewport', () => {
    const belowFold = { top: 1170, left: 283, width: 300, bottom: 1210 };

    const { top, bottom, maxHeight } = buildPortalPopoverStyle(belowFold, VIEWPORT_BOTTOM);

    expect({ top, bottom, maxHeight }).toEqual({ top: 'auto', bottom: 8, maxHeight: 260 });
  });

  it('with too little room under the trigger and more above it, opens the menu above the trigger', () => {
    const nearBottom = { top: 700, left: 16, width: 300, bottom: 740 };

    const { top, bottom, maxHeight } = buildPortalPopoverStyle(nearBottom, VIEWPORT_BOTTOM);

    expect({ top, bottom, maxHeight }).toEqual({ top: 'auto', bottom: 104, maxHeight: 260 });
  });

  it('with room under the trigger, opens the menu under it', () => {
    const roomy = { top: 100, left: 16, width: 300, bottom: 140 };

    const { top, bottom, maxHeight } = buildPortalPopoverStyle(roomy, VIEWPORT_BOTTOM);

    expect({ top, bottom, maxHeight }).toEqual({ top: 144, bottom: undefined, maxHeight: 260 });
  });

  it('with the menu pinned to the viewport bottom over the in-tree menu style, drops the in-tree top of 100%', () => {
    const belowFold = { top: 1170, left: 283, width: 300, bottom: 1210 };

    const merged: ViewStyle = StyleSheet.flatten([controlStyles.menu, buildPortalPopoverStyle(belowFold, VIEWPORT_BOTTOM)]);

    expect({ top: merged.top, bottom: merged.bottom }).toEqual({ top: 'auto', bottom: 8 });
  });
});
