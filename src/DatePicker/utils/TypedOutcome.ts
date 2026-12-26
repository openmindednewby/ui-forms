/** What a check of the typed date found; `Expanded` means a two-digit year was just completed and emitted. */
export const enum TypedOutcome {
  Ready = 'ready',
  Expanded = 'expanded',
  Refused = 'refused',
}
