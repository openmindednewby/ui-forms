import React, { type CSSProperties, type ReactNode } from 'react';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { IconButton } from '@dloizides/ui-buttons';

import { Glyph } from './Glyph';
import { GlyphName } from './GlyphName';

const FONT = 15;
const BOLD = 700;
const GAP = 4;

/** The borderless month and year menus of a picker header. */
export function headerSelectStyle(color: string): CSSProperties {
  return { minHeight: MIN_TOUCH_TARGET_PX, border: 'none', background: 'transparent', color, fontWeight: BOLD, fontSize: FONT, fontFamily: 'inherit', cursor: 'pointer' };
}

export interface StepHeaderProps {
  previousLabel: string;
  nextLabel: string;
  hint: string;
  testID: string;
  onStep: (direction: number) => void;
  children: ReactNode;
}

/** A picker header: a previous button, its menus, a next button. */
export function StepHeader({ previousLabel, nextLabel, hint, testID, onStep, children }: StepHeaderProps): React.ReactElement {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <IconButton accessibilityHint={hint} accessibilityLabel={previousLabel} appearance="ghost" renderIcon={(color) => <Glyph color={color} name={GlyphName.Previous} />} testID={`${testID}-previous`} onPress={() => onStep(-1)} />
      <div style={{ display: 'flex', gap: GAP }}>{children}</div>
      <IconButton accessibilityHint={hint} accessibilityLabel={nextLabel} appearance="ghost" renderIcon={(color) => <Glyph color={color} name={GlyphName.Next} />} testID={`${testID}-next`} onPress={() => onStep(1)} />
    </div>
  );
}
