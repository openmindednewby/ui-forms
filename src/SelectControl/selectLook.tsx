import React, { createContext, useContext, useMemo } from 'react';

import { useWindowDimensions, type TextStyle, type ViewStyle } from 'react-native';

import { CONTROL_HEIGHT_PX } from '@dloizides/design-tokens';

import { PHONE_MAX_WIDTH } from '../SearchSelect/utils/searchSelectMotion';

/**
 * Select look: `default` = kit box (touch-target floor, 14 px text, glyph chevron); `field` = wide-screen box at the shared `CONTROL_HEIGHT_PX`
 * (44 px on a phone), 13 px text, drawn chevron, one-line ellipsis; `chip` = content-width toolbar chip at `CONTROL_HEIGHT_PX`
 * (44 px on a phone), 13 px text, label and chevron side by side, for a picker sitting in a header or toolbar band.
 */
export type SelectLook = 'default' | 'field' | 'chip';

/** The box height on a phone: `tap` is 44 px; `control` keeps a `field` box at 44 px and a `chip` at `CONTROL_HEIGHT_PX` inside a 44 px tap area. */
export type SelectPhoneHeight = 'tap' | 'control';

const FIELD_DESKTOP_HEIGHT = CONTROL_HEIGHT_PX;
const FIELD_PHONE_HEIGHT = 44;
const FIELD_PAD_H = 10;
const FIELD_FONT = 13;
const FIELD_RADIUS = 8;
const FIELD_CHEVRON_ROOM = 30;
const CHIP_DESKTOP_HEIGHT = CONTROL_HEIGHT_PX;
const CHIP_GAP = 6;
export const CHEVRON_BOX = 16;

/** The box metrics a select look draws with. */
export interface SelectLookMetrics {
  height: number;
  paddingHorizontal: number;
  paddingVertical: number;
  fontSize: number;
  borderRadius: number;
  chevronRoom: number;
  /** `true` when the trigger hugs its label (chevron beside it) instead of filling the row. */
  hug: boolean;
  gap?: number;
  /** Tap padding above and below the box; set only under `phoneHeight` `control`. */
  tapSlop?: number;
  borderColor?: string;
  backgroundColor?: string;
  textColor?: string;
  textWeight?: TextStyle['fontWeight'];
}

/** A select look plus optional theme colours for the box border, fill and ink (text and chevron). */
export interface SelectLookConfig {
  look: SelectLook;
  /** Opt-in phone height of the controls below; unset takes the outer provider's, then `tap`. */
  phoneHeight?: SelectPhoneHeight;
  borderColor?: string;
  backgroundColor?: string;
  textColor?: string;
  /** Weight of the picked label in a `SelectControl`; unset keeps the regular weight. */
  textWeight?: TextStyle['fontWeight'];
}

const DEFAULT_CONFIG: SelectLookConfig = { look: 'default' };

const SelectLookContext = createContext<SelectLookConfig>(DEFAULT_CONFIG);

/** Sets the look of every `SelectControl` and `SelectField` below it; outside one, selects keep the `default` look. */
export function SelectLookProvider({ look, phoneHeight, borderColor, backgroundColor, textColor, textWeight, children }: SelectLookConfig & { children: React.ReactNode }): React.ReactElement {
  const outer = useContext(SelectLookContext).phoneHeight;
  const height = phoneHeight ?? outer;
  const value = useMemo(() => ({ look, phoneHeight: height, borderColor, backgroundColor, textColor, textWeight }), [look, height, borderColor, backgroundColor, textColor, textWeight]);
  return <SelectLookContext.Provider value={value}>{children}</SelectLookContext.Provider>;
}

function phoneSlop(isPhone: boolean, height: number): number {
  return isPhone ? (FIELD_PHONE_HEIGHT - height) / 2 : 0;
}

/**
 * The metrics of a look at a window width.
 * @param config the look and its optional border colour
 * @param windowWidth the current window width in px
 */
export function selectLookMetrics({ look, phoneHeight, borderColor, backgroundColor, textColor, textWeight }: SelectLookConfig, windowWidth: number): SelectLookMetrics | undefined {
  if (look === 'default') {
    return undefined;
  }
  const isPhone = windowWidth < PHONE_MAX_WIDTH;
  const isChip = look === 'chip';
  const keepsControl = phoneHeight === 'control';
  const desktopHeight = isChip ? CHIP_DESKTOP_HEIGHT : FIELD_DESKTOP_HEIGHT;
  const height = isPhone && (!keepsControl || !isChip) ? FIELD_PHONE_HEIGHT : desktopHeight;
  return {
    height,
    tapSlop: keepsControl ? phoneSlop(isPhone, height) : undefined,
    paddingHorizontal: FIELD_PAD_H,
    paddingVertical: 0,
    fontSize: FIELD_FONT,
    borderRadius: FIELD_RADIUS,
    chevronRoom: FIELD_CHEVRON_ROOM,
    hug: isChip,
    gap: isChip ? CHIP_GAP : undefined,
    borderColor,
    backgroundColor,
    textColor,
    textWeight,
  };
}

/** The theme colours a select box picks its fill and chevron from. */
export interface SelectThemeColors {
  surface: string;
  surfaceElevated: string;
  text: string;
  textSecondary: string;
}

/**
 * The theme fill and chevron ink of a select box: a `field` or `chip` look sits on the card surface with a text-ink
 * chevron, like the typeahead and date inputs beside it; the `default` look keeps the raised fill and the muted chevron.
 * @param m the look metrics; `undefined` is the `default` look
 * @param colors the theme colours
 */
export function selectThemeInk(m: SelectLookMetrics | undefined, colors: SelectThemeColors): { background: string; chevron: string } {
  if (m === undefined) return { background: colors.surfaceElevated, chevron: colors.textSecondary };
  return { background: colors.surface, chevron: colors.text };
}

/** The look of the nearest `SelectLookProvider`; `default` outside one. */
export function useSelectLook(): SelectLook {
  return useContext(SelectLookContext).look;
}

/** The phone height the nearest `SelectLookProvider` asks for. */
export function useSelectPhoneHeight(): SelectPhoneHeight | undefined {
  return useContext(SelectLookContext).phoneHeight;
}

/** The metrics of the nearest provider's look at the current window width; `undefined` for `default`. */
export function useSelectLookMetrics(): SelectLookMetrics | undefined {
  const config = useContext(SelectLookContext);
  const { width } = useWindowDimensions();
  return selectLookMetrics(config, width);
}

/**
 * The text-input box of a look, so an input beside the look's selects shares their height, padding, font and radius.
 * @param m the look metrics; `undefined` (the `default` look) returns no override
 */
export function lookInputBox(m: SelectLookMetrics | undefined): TextStyle | undefined {
  if (m === undefined) return undefined;
  return { minHeight: m.height, height: m.height, paddingHorizontal: m.paddingHorizontal, paddingVertical: m.paddingVertical, fontSize: m.fontSize, borderRadius: m.borderRadius };
}

/** The trigger box of a look, shared by every select that opens a list; `undefined` (the `default` look) returns no override. */
export function lookTriggerBox(m: SelectLookMetrics | undefined): ViewStyle | undefined {
  if (m === undefined) return undefined;
  const hug: ViewStyle | undefined = m.hug ? { justifyContent: 'flex-start', alignSelf: 'flex-start', gap: m.gap } : undefined;
  return { minHeight: m.height, height: m.height, paddingHorizontal: m.paddingHorizontal, paddingVertical: m.paddingVertical, borderRadius: m.borderRadius, ...hug };
}

/**
 * A `<select>` background chevron drawn in the given colour, matching the menu trigger's chevron.
 * @param color a theme colour
 */
export function chevronDataUri(color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
