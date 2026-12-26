/** What a check of the typed date found; `Expanded` means a date the value did not hold yet was just passed on. */
export const enum TypedOutcome {
  Ready = 'ready',
  Expanded = 'expanded',
  Refused = 'refused',
}
