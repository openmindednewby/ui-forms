import React, { useCallback, useMemo, type CSSProperties } from 'react';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';
import { Button } from '@dloizides/ui-buttons';

import { PickerFooter } from './PickerFooter';
import { StepHeader } from './StepHeader';
import { YearSelect } from './YearSelect';
import { useDatePickerConfig } from '../hooks/useDatePickerConfig';
import { usePickerColors } from '../hooks/usePickerColors';
import { useRovingFocus } from '../hooks/useRovingFocus';
import { formatMonthYear, monthNames } from '../utils/formatDate';
import { clampToBounds, isWithinBounds, monthStart } from '../utils/isoDate';
import { addMonthSteps, monthOf, nextFocusMonth, quarterRows } from '../utils/isoMonth';
import { pickerCellStyle } from '../utils/pickerCellStyle';

import type { DateBounds } from '../types';

export interface MonthCalendarProps {
  value: string;
  bounds: DateBounds;
  /** The text of the choice that leaves the month empty; without it there is no such choice. */
  emptyChoice?: string;
  testID: string;
  onCommit: (month: string) => void;
}

const MONTHS_IN_YEAR = 12;
const YEAR_LENGTH = 4;
const GAP = 4;
const RADIUS = 8;
const ROW: CSSProperties = { display: 'flex', gap: GAP, marginTop: GAP };
const CELL: CSSProperties = { flex: '1 1 0', minWidth: 0 };
const BOX: CSSProperties = { width: '100%', minHeight: MIN_TOUCH_TARGET_PX, borderRadius: RADIUS };

/** The twelve months of a year as a grid; picking one, or the empty choice, commits at once. */
export function MonthCalendar({ value, bounds, emptyChoice, testID, onCommit }: MonthCalendarProps): React.ReactElement {
  const { labels, locale, today } = useDatePickerConfig();
  const colors = usePickerColors();
  const names = useMemo(() => monthNames(locale, 'short'), [locale]);
  const thisMonth = monthOf(today);
  const domIdOf = useCallback((month: string) => `${testID}-month-${month}`, [testID]);
  const { focused, moveTo, onKey } = useRovingFocus({
    initial: clampToBounds(value !== '' ? value : thisMonth, bounds.min, bounds.max),
    bounds,
    domIdOf,
    nextOf: nextFocusMonth,
    onPick: onCommit,
  });
  const year = focused.slice(0, YEAR_LENGTH);

  return (
    <div>
      <StepHeader hint={labels.yearHint} nextLabel={labels.nextYear} previousLabel={labels.previousYear} testID={testID} onStep={(direction) => moveTo(addMonthSteps(focused, direction * MONTHS_IN_YEAR))}>
        <YearSelect bounds={bounds} hint={labels.yearHint} label={labels.year} testID={`${testID}-year`} year={Number(year)} onPick={(next) => moveTo(addMonthSteps(focused, (next - Number(year)) * MONTHS_IN_YEAR))} />
      </StepHeader>
      <div aria-label={year} role="grid">
        {quarterRows(year).map((row) => (
          <div key={row[0]} role="row" style={ROW}>
            {row.map((month) => {
              const enabled = isWithinBounds(month, bounds.min, bounds.max);
              const isChosen = month === value;
              const isToday = month === thisMonth;
              return (
                <div key={month} aria-selected={isChosen} role="gridcell" style={CELL}>
                  <button
                    aria-current={isToday ? 'date' : undefined}
                    aria-label={formatMonthYear(monthStart(month), locale)}
                    data-testid={domIdOf(month)}
                    disabled={!enabled}
                    id={domIdOf(month)}
                    style={{ ...pickerCellStyle(colors, { isChosen, isToday, enabled }), ...BOX }}
                    tabIndex={month === focused ? 0 : -1}
                    title={labels.pickMonthHint}
                    type="button"
                    onClick={() => onCommit(month)}
                    onKeyDown={(event) => onKey(event, month)}
                  >
                    {names[Number(month.slice(YEAR_LENGTH + 1)) - 1]}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {emptyChoice === undefined ? null : (
        <PickerFooter>
          <Button accessibilityHint={labels.emptyMonthHint} accessibilityLabel={emptyChoice} label={emptyChoice} testID={`${testID}-empty`} variant="ghost" onPress={() => onCommit('')} />
        </PickerFooter>
      )}
    </div>
  );
}
