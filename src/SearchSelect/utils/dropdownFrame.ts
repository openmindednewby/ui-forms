import { DropdownPlacement } from '../DropdownPlacement';

const MIN_PANEL_WIDTH = 240;
const EDGE = 8;

export interface AnchorRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DropdownFrame {
  placement: DropdownPlacement;
  left: number;
  width: number;
  top?: number;
  bottom?: number;
  maxHeight?: number;
}

/** Opens below when the list fits there, else on whichever side has more room. */
export function placeDropdown(anchor: AnchorRect, panelHeight: number, viewportHeight: number): DropdownPlacement {
  const roomBelow = viewportHeight - (anchor.y + anchor.height);
  if (roomBelow >= panelHeight) return DropdownPlacement.Below;
  return anchor.y > roomBelow ? DropdownPlacement.Above : DropdownPlacement.Below;
}

function roomAbove(anchor: AnchorRect): number {
  return anchor.y - EDGE;
}

function roomBelow(anchor: AnchorRect, viewportHeight: number): number {
  return viewportHeight - (anchor.y + anchor.height) - EDGE;
}

function placeBelowFirst(anchor: AnchorRect, panelHeight: number, viewportHeight: number): DropdownPlacement {
  const below = viewportHeight - (anchor.y + anchor.height);
  if (below >= panelHeight) return DropdownPlacement.Below;
  if (roomAbove(anchor) >= panelHeight) return DropdownPlacement.Above;
  return roomAbove(anchor) > roomBelow(anchor, viewportHeight) ? DropdownPlacement.Above : DropdownPlacement.Below;
}

function clampTop(top: number, panelHeight: number, viewportHeight: number): number {
  return Math.max(EDGE, Math.min(top, viewportHeight - panelHeight - EDGE));
}

function belowFirstFrame(anchor: AnchorRect, panelHeight: number, viewportHeight: number): DropdownFrame {
  const placement = placeBelowFirst(anchor, panelHeight, viewportHeight);
  const base = { placement, left: anchor.x, width: anchor.width };
  if (placement === DropdownPlacement.Above) {
    const maxHeight = roomAbove(anchor);
    return { ...base, bottom: viewportHeight - anchor.y, maxHeight };
  }
  return { ...base, top: anchor.y + anchor.height, maxHeight: Math.max(0, roomBelow(anchor, viewportHeight)) };
}

/** The window frame for the list next to `anchor`, kept inside the viewport; `preferBelow` opens under the field, else above, else on the roomier side capped by `maxHeight`, never over the field. */
export function dropdownFrame(anchor: AnchorRect, panelHeight: number, viewportHeight: number, preferBelow = false): DropdownFrame {
  if (preferBelow) return belowFirstFrame(anchor, panelHeight, viewportHeight);
  const placement = placeDropdown(anchor, panelHeight, viewportHeight);
  const base = { placement, left: anchor.x, width: anchor.width };
  if (placement === DropdownPlacement.Above) return { ...base, bottom: viewportHeight - clampTop(anchor.y - panelHeight, panelHeight, viewportHeight) - panelHeight };
  return { ...base, top: clampTop(anchor.y + anchor.height, panelHeight, viewportHeight) };
}

/** Widens a narrow anchor's list to `minWidth` (default a readable width) and keeps it inside the viewport. */
export function fitDropdownWidth(frame: DropdownFrame, viewportWidth: number, minWidth = MIN_PANEL_WIDTH): DropdownFrame {
  const width = Math.max(frame.width, Math.min(minWidth, viewportWidth - EDGE - EDGE));
  const left = Math.max(EDGE, Math.min(frame.left, viewportWidth - width - EDGE));
  return { ...frame, width, left: frame.width >= width ? frame.left : left };
}
