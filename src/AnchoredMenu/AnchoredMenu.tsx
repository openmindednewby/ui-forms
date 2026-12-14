/**
 * `AnchoredMenu` — the floating option list shared by `SelectControl` and `TypeaheadControl`.
 *
 * By DEFAULT (web) it renders in a PORTAL to `document.body` with `position: fixed` at the trigger's
 * measured rect: that escapes react-native-web's trapped `z-index: 0` stacking contexts and any
 * ancestor `overflow: hidden`, so the menu is never painted under / clipped by later siblings (a
 * table, a card, the next filter field). On native, and when {@link AnchoredMenuProps.usePortal} is
 * explicitly `false`, it renders an in-tree, absolutely-positioned popover under its anchor
 * (`position:absolute; top:100%; zIndex; elevation`) — which is exactly what left `SelectControl`'s
 * menu hidden behind the attendee table until the default flipped. See {@link menuPortal}.
 * On web it dismisses on outside-click / Escape; on native the caller closes it on blur/select.
 * Purely presentational + theme-flat, so it stays reusable.
 *
 * Promoted verbatim out of `@dloizides/ui-tables`' private `Filters/components/AnchoredMenu`.
 *
 * Deliberately no `ui-layout` dependency: `ui-forms` is a low-level primitive and must not take a
 * runtime dependency on the higher-level `ui-layout` `ModalDropdown` — that would invert the graph
 * for every consumer. The portal mechanism therefore lives locally in {@link menuPortal}.
 */
import React, { useEffect } from 'react';

import { createPortal } from 'react-dom';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';

import { controlStyles as s } from '../controls/controlStyles';
import type { ControlOption } from '../controls/controlTypes';
import { listboxDomId, optionDomId, OptionRow } from './components/OptionRow';
import { buildPortalPopoverStyle, scrollNodeIntoView, useAnchorRect, useVisualViewportBottom } from './menuPortal';

const IS_WEB = typeof document !== 'undefined';
const ESCAPE_KEY = 'Escape';
const LISTBOX_ROLE: Readonly<Record<string, string>> = { role: 'listbox' };
const KEEP_FIELD_FOCUS = { onMouseDown: (event: { preventDefault: () => void }): void => event.preventDefault() };

/** The four theme colours the menu paints with — passed in, so the menu stays theme-flat. */
export interface AnchoredMenuColors {
  text: string;
  textSecondary?: string;
  border: string;
  surface: string;
  brand: string;
}

export interface AnchoredMenuListbox {
  highlightedValue?: string;
  statusText?: string;
}

/** Web: keeps the portalled menu on screen, lined up with positionRef when given, else with anchorRef. */
export interface AnchoredMenuPlacement {
  positionRef?: React.RefObject<View | null>;
}

export interface AnchoredMenuProps {
  options: readonly ControlOption[];
  /** The currently-selected value, highlighted in the list ('' = none). */
  selectedValue: string;
  onSelect: (value: string) => void;
  onDismiss: () => void;
  colors: AnchoredMenuColors;
  /** PRE-LOCALIZED accessibility hint applied to every option. */
  optionHint: string;
  /**
   * PRE-LOCALIZED accessible NAME for the menu container itself (e.g. "Recent values"). Optional and
   * additive — omitted, the menu keeps only its `role="menu"` as before, so existing callers are
   * unaffected. Supplied, a screen reader announces the list's purpose, not just "menu".
   */
  accessibilityLabel?: string;
  /** Base testID: the menu is `${testID}-menu`, each option `${testID}-option-${value}`. */
  testID: string;
  /** Node whose clicks count as "inside" (the anchor) so its own press doesn't self-dismiss. */
  anchorRef: React.RefObject<View | null>;
  /**
   * On web, render the popover in a portal to `document.body` with `position: fixed` at the anchor's
   * measured rect, so it escapes react-native-web's trapped stacking contexts and any ancestor
   * `overflow: hidden` (the fix for a menu that paints under / is clipped by the content below it).
   * No effect on native (the `IS_WEB` guard keeps native in-tree regardless).
   *
   * Default `true` — portalling is the CORRECT default: an in-tree popover is always at risk of
   * being painted under a later-painting sibling (a table, a card, the next filter field). The old
   * default was `false`, which silently left `SelectControl`'s menu hidden behind the attendee table
   * (a recurrence of the exact bug this mechanism fixed for `TypeaheadControl`). Pass `usePortal={false}`
   * only for the rare case that genuinely wants the menu clipped to its container.
   */
  usePortal?: boolean;
  listbox?: AnchoredMenuListbox;
  placement?: AnchoredMenuPlacement;
}

/** Web-only outside-click + Escape dismissal (no-op on native). */
function useDismiss(
  anchorRef: React.RefObject<View | null>,
  menuRef: React.RefObject<View | null>,
  onDismiss: () => void,
): void {
  useEffect(() => {
    if (!IS_WEB) return undefined;
    const onMouseDown = (event: MouseEvent): void => {
      // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- RN web refs are HTMLElements at runtime
      const anchorNode = anchorRef.current as unknown as HTMLElement | null;
      // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- RN web refs are HTMLElements at runtime
      const menuNode = menuRef.current as unknown as HTMLElement | null;
      const target = event.target instanceof Node ? event.target : null;
      const insideAnchor = anchorNode !== null && target !== null && anchorNode.contains(target);
      const insideMenu = menuNode !== null && target !== null && menuNode.contains(target);
      if (!insideAnchor && !insideMenu) onDismiss();
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === ESCAPE_KEY) onDismiss();
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [anchorRef, menuRef, onDismiss]);
}

function useKeepHighlightInView(testID: string, highlightedValue: string | undefined): void {
  useEffect(() => {
    if (!IS_WEB || highlightedValue === undefined || highlightedValue === '') return;
    scrollNodeIntoView(document.getElementById(optionDomId(testID, highlightedValue)), 'nearest');
  }, [testID, highlightedValue]);
}

export function AnchoredMenu({
  options,
  selectedValue,
  onSelect,
  onDismiss,
  colors,
  optionHint,
  accessibilityLabel,
  testID,
  anchorRef,
  usePortal = true,
  listbox,
  placement,
}: AnchoredMenuProps): React.ReactElement {
  const menuRef = React.useRef<View>(null);
  useDismiss(anchorRef, menuRef, onDismiss);
  useKeepHighlightInView(testID, listbox?.highlightedValue);
  // Web + usePortal: track the anchor rect so the fixed, portalled menu stays glued to the trigger.
  const rect = useAnchorRect(placement?.positionRef ?? anchorRef, usePortal);
  const viewportBottom = useVisualViewportBottom(usePortal);
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const portalStyle = rect !== null ? buildPortalPopoverStyle(rect, viewportBottom ?? undefined, placement !== undefined ? windowWidth : undefined, windowHeight) : null;
  const menuWidth = rect?.width ?? windowWidth;
  const isListbox = listbox !== undefined;
  const statusText = listbox?.statusText;
  const rows = options.map((option) => (
    <OptionRow
      key={option.value}
      colors={colors}
      hint={optionHint}
      isActive={option.value === selectedValue}
      isHighlighted={option.value === listbox?.highlightedValue}
      isListboxRow={isListbox}
      menuWidth={menuWidth}
      option={option}
      testID={testID}
      onSelect={onSelect}
    />
  ));
  const listboxBody = options.length > 0 ? (
    <View accessibilityLabel={accessibilityLabel} id={listboxDomId(testID)} {...LISTBOX_ROLE} testID={listboxDomId(testID)}>
      {rows}
    </View>
  ) : null;

  const menu = (
    <View
      {...(isListbox ? KEEP_FIELD_FOCUS : null)}
      ref={menuRef}
      accessibilityLabel={isListbox ? undefined : accessibilityLabel}
      accessibilityRole={isListbox ? undefined : 'menu'}
      // `portalStyle` (position:fixed at the measured rect) is appended LAST so it wins over
      // s.menu's default `position:absolute; top:100%` when portalling; null (native / no portal)
      // leaves the in-tree anchored style untouched.
      style={[s.menu, { borderColor: colors.border, backgroundColor: colors.surface }, portalStyle]}
      testID={`${testID}-menu`}
    >
      {isListbox ? (
        <Text role="status" style={statusText !== undefined ? [s.option, s.optionText, { color: colors.text }] : undefined}>{statusText ?? ''}</Text>
      ) : null}
      {/* Scroll the options when they exceed the menu's maxHeight (s.menu). Without this the list was
          clipped by `overflow: hidden` with no way to reach the options below the fold. */}
      <ScrollView keyboardShouldPersistTaps="handled" nestedScrollEnabled>
      {isListbox ? listboxBody : rows}
      </ScrollView>
    </View>
  );

  // Portal to document.body on web so no ancestor stacking context / overflow can trap or clip it.
  if (usePortal && IS_WEB) return createPortal(menu, document.body);
  return menu;
}

export default AnchoredMenu;
