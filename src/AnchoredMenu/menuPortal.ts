/**
 * menuPortal — web-only stacking/positioning geometry for {@link AnchoredMenu}.
 *
 * WHY THIS EXISTS (the bug it fixes): react-native-web renders EVERY `View` with
 * `position: relative; z-index: 0`, so every View is its own stacking context. An in-tree
 * `position:absolute` popover therefore has its `zIndex` trapped inside its anchor's (and the
 * app's field-wrapper's) `z-index: 0` context — it can never rise above later-painting sibling
 * Views (the adjacent filter fields, the PEP-class guide, the results table/card). That is why the
 * Country typeahead menu painted UNDERNEATH the content below it ("hidden below").
 *
 * THE FIX: on web the menu is rendered in a PORTAL to `document.body` with `position: fixed` at the
 * trigger's measured viewport rect and a high `zIndex`. A portal escapes every ancestor stacking
 * context AND every ancestor `overflow: hidden`, so the menu always paints on top and is never
 * clipped. {@link useAnchorRect} keeps the fixed coordinate glued to the trigger as the page
 * scrolls / resizes / reflows. On native the menu stays in-tree (`position:absolute` + `elevation`).
 *
 * DUPLICATION NOTE: `@dloizides/ui-layout`'s `ModalDropdown`/`InlineMenu` and `@dloizides/ui-tables`'
 * `SizeDropdown` already carry the same portal mechanism. It is NOT shared from there because
 * `ui-forms` is the LOWEST-level UI primitive and must not depend on those higher packages (that
 * would invert the dependency graph). The proper DRY home is `ui-forms` itself; unifying the three
 * copies onto this one (ui-layout/ui-tables importing it from here) is a tracked follow-up, kept out
 * of this change so the proven ModalDropdown is not disturbed while fixing the typeahead.
 */
import { useLayoutEffect, useState } from 'react';
import type { RefObject } from 'react';

import { Platform, type ViewStyle } from 'react-native';
import type { View as RNView } from 'react-native';

import { Z_INDEX } from '@dloizides/design-tokens';

import { MENU_MAX_HEIGHT, MENU_MIN_WIDTH } from '../controls/controlStyles';

const IS_WEB = Platform.OS === 'web';

/**
 * z-index for the open popover: the shared `popover` layer, above RN-web's body-level `Modal`
 * (9999) so a menu opened inside a dialog paints and clicks on top of it, and below toasts.
 */
export const MENU_PORTAL_Z_INDEX = Z_INDEX.popover;
/** Gap between the trigger's bottom edge and the popover's top edge. */
const MENU_TOP_GAP = 4;
const MENU_MIN_HEIGHT = 96;
const VIEWPORT_MARGIN = 8;

/** The trigger's viewport-space rect (from `getBoundingClientRect`) needed to place a fixed menu. */
export interface AnchorRect {
  top: number;
  left: number;
  width: number;
  bottom: number;
}

/** The RN-web `View` ref is an `HTMLElement` at runtime; native refs are not. */
function toDomNode(ref: RefObject<RNView | null>): HTMLElement | null {
  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- RN web ref is an HTMLElement at runtime
  const node = ref.current as unknown as HTMLElement | null;
  if (node === null || typeof node.getBoundingClientRect !== 'function') return null;
  return node;
}

/** Read the anchor's viewport rect (web only). Returns null when unavailable (native / no node). */
export function readAnchorRect(ref: RefObject<RNView | null>): AnchorRect | null {
  if (!IS_WEB) return null;
  const node = toDomNode(ref);
  if (node === null) return null;
  const r = node.getBoundingClientRect();
  return { top: r.top, left: r.left, width: r.width, bottom: r.bottom };
}

/**
 * Web portal popover style: `position: fixed` at the trigger rect with a high `zIndex`. Portalled to
 * `document.body`, so `fixed` positions it against the viewport and it tracks the trigger via the
 * measured rect (recomputed on scroll/resize/reflow) — clipped by nothing, above everything.
 */
export function buildPortalPopoverStyle(rect: AnchorRect, viewportBottom?: number, viewportWidth?: number, layoutHeight?: number): ViewStyle {
  return {
    ...verticalPlacement(rect, viewportBottom, layoutHeight ?? viewportBottom),
    // RN's ViewStyle union omits 'fixed', but react-native-web honours it at runtime.
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- web-only position value
    position: 'fixed' as unknown as ViewStyle['position'],
    ...horizontalPlacement(rect, viewportWidth),
    zIndex: MENU_PORTAL_Z_INDEX,
  };
}

interface VerticalPlacement {
  top?: number | 'auto';
  bottom?: number;
  maxHeight?: number;
}

function verticalPlacement(rect: AnchorRect, viewportBottom: number | undefined, layoutHeight: number | undefined): VerticalPlacement {
  const under = rect.bottom + MENU_TOP_GAP;
  if (viewportBottom === undefined || layoutHeight === undefined) return { top: under };
  const roomUnder = roomUnderAnchor(rect.bottom, viewportBottom);
  const roomAbove = rect.top - MENU_TOP_GAP - VIEWPORT_MARGIN;
  if (roomUnder >= MENU_MIN_HEIGHT || roomUnder >= roomAbove) return { top: under, maxHeight: menuMaxHeight(rect.bottom, viewportBottom) };
  const menuBottomEdge = Math.min(rect.top - MENU_TOP_GAP, viewportBottom - VIEWPORT_MARGIN);
  return {
    top: 'auto',
    bottom: layoutHeight - menuBottomEdge,
    maxHeight: Math.min(MENU_MAX_HEIGHT, Math.max(MENU_MIN_HEIGHT, menuBottomEdge - VIEWPORT_MARGIN)),
  };
}

function horizontalPlacement(rect: AnchorRect, viewportWidth: number | undefined): { left: number; width: number } {
  if (viewportWidth === undefined) return { left: rect.left, width: rect.width };
  const width = Math.min(Math.max(rect.width, MENU_MIN_WIDTH), viewportWidth - 2 * VIEWPORT_MARGIN);
  const left = Math.max(VIEWPORT_MARGIN, Math.min(rect.left, viewportWidth - VIEWPORT_MARGIN - width));
  return { left, width };
}

/**
 * Track the anchor's viewport rect while `enabled`. Measures on enable, then re-measures on scroll
 * (capture phase, so a scroll inside ANY ancestor scroll container counts — element `scroll` events
 * do not bubble) + window resize + any layout reflow that moves the trigger without scrolling (an
 * accordion above it expanding, an async list rendering, a font swapping — caught by a
 * `ResizeObserver` on the anchor and `document.body`). Work is coalesced into one
 * `requestAnimationFrame` per frame so a momentum scroll cannot thrash layout. No-op on native
 * (returns null), where the in-tree absolute popover moves with its anchor automatically.
 */
export function useAnchorRect(ref: RefObject<RNView | null>, enabled: boolean): AnchorRect | null {
  const [rect, setRect] = useState<AnchorRect | null>(null);

  useLayoutEffect(() => {
    if (!IS_WEB || !enabled) {
      setRect(null);
      return undefined;
    }
    let frame: number | null = null;
    let disposed = false;

    const apply = (): void => {
      frame = null;
      if (disposed) return;
      setRect(readAnchorRect(ref));
    };
    const schedule = (): void => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(apply);
    };

    apply();
    document.addEventListener('scroll', schedule, true);
    window.addEventListener('resize', schedule);
    const node = toDomNode(ref);
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
    if (observer !== null) {
      if (node !== null) observer.observe(node);
      observer.observe(document.body);
    }

    return () => {
      disposed = true;
      if (frame !== null) window.cancelAnimationFrame(frame);
      document.removeEventListener('scroll', schedule, true);
      window.removeEventListener('resize', schedule);
      if (observer !== null) observer.disconnect();
    };
  }, [ref, enabled]);

  return IS_WEB && enabled ? rect : null;
}

function roomUnderAnchor(anchorBottom: number, viewportBottom: number): number {
  return viewportBottom - anchorBottom - MENU_TOP_GAP - VIEWPORT_MARGIN;
}

export function menuMaxHeight(anchorBottom: number, viewportBottom: number): number {
  return Math.min(MENU_MAX_HEIGHT, Math.max(MENU_MIN_HEIGHT, roomUnderAnchor(anchorBottom, viewportBottom)));
}

/** Where to scroll the field: to the top only when the full list does not fit under it. */
export function anchorScrollBlock(anchorBottom: number, viewportBottom: number): ScrollLogicalPosition {
  return roomUnderAnchor(anchorBottom, viewportBottom) < MENU_MAX_HEIGHT ? 'start' : 'nearest';
}

function readViewportBottom(): number {
  const viewport = window.visualViewport ?? null;
  return viewport === null ? window.innerHeight : viewport.offsetTop + viewport.height;
}

export function useVisualViewportBottom(enabled: boolean): number | null {
  const [bottom, setBottom] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (!IS_WEB || !enabled) {
      setBottom(null);
      return undefined;
    }
    const update = (): void => setBottom(readViewportBottom());
    update();
    const viewport = window.visualViewport ?? null;
    viewport?.addEventListener('resize', update);
    viewport?.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => {
      viewport?.removeEventListener('resize', update);
      viewport?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [enabled]);

  return bottom;
}

export function scrollNodeIntoView(node: HTMLElement | null, block: ScrollLogicalPosition): void {
  if (node !== null && typeof node.scrollIntoView === 'function') node.scrollIntoView({ block });
}

export function scrollAnchorIntoView(ref: RefObject<RNView | null>, marginTop: number): void {
  if (!IS_WEB) return;
  const node = toDomNode(ref);
  if (node === null) return;
  node.style.scrollMarginTop = `${marginTop}px`;
  scrollNodeIntoView(node, anchorScrollBlock(node.getBoundingClientRect().bottom, readViewportBottom()));
}

/** While enabled, keeps room for the list under the field, also when a keyboard shrinks the viewport. */
export function useKeepAnchorInRoom(ref: RefObject<RNView | null>, marginTop: number, enabled: boolean): void {
  useLayoutEffect(() => {
    if (!IS_WEB || !enabled) return undefined;
    const place = (): void => scrollAnchorIntoView(ref, marginTop);
    place();
    const viewport = window.visualViewport ?? null;
    viewport?.addEventListener('resize', place);
    return () => viewport?.removeEventListener('resize', place);
  }, [ref, marginTop, enabled]);
}
