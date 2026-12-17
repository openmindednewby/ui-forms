/** The two label voices: `field` is read (sentence case), `control` is scanned (small, upper case). */
import { StyleSheet, type TextStyle } from 'react-native';

/** Which of the two contract voices a field label speaks. */
export type FieldLabelVariant = 'field' | 'control' | 'caption';

/** The historical `Field` label metrics. Changing these moves pixels in every consumer. */
const FIELD_FONT_SIZE = 13;
const FIELD_FONT_WEIGHT = '600';

/** The dense-control metrics, taken verbatim from `ui-tables`' `FieldShell` fork so it can retire. */
const CONTROL_FONT_SIZE = 11;
const CONTROL_FONT_WEIGHT = '700';
const CONTROL_LETTER_SPACING = 0.4;

const CAPTION_FONT_SIZE = 12;
const CAPTION_FONT_WEIGHT = '600';

export const labelVariantStyles = StyleSheet.create({
  field: {
    fontSize: FIELD_FONT_SIZE,
    fontWeight: FIELD_FONT_WEIGHT,
  },
  control: {
    fontSize: CONTROL_FONT_SIZE,
    fontWeight: CONTROL_FONT_WEIGHT,
    letterSpacing: CONTROL_LETTER_SPACING,
    textTransform: 'uppercase',
  },
  caption: {
    fontSize: CAPTION_FONT_SIZE,
    fontWeight: CAPTION_FONT_WEIGHT,
    letterSpacing: CONTROL_LETTER_SPACING,
    textTransform: 'uppercase',
  },
});

/**
 * Resolve a variant name to its style. An unknown/absent variant falls back to `field` — the
 * historical default — so a bad value degrades to "unchanged" rather than to "unstyled".
 */
export function resolveLabelVariantStyle(variant?: FieldLabelVariant): TextStyle {
  return labelVariantStyles[variant ?? 'field'] ?? labelVariantStyles.field;
}
