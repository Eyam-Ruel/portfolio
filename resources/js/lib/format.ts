const monthYear = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' })

/** « 2026-04 » → « avril 2026 ». */
export function formatMonth(value: string): string {
  const [year, month] = value.split('-').map(Number)
  return monthYear.format(new Date(year, month - 1, 1))
}

/** Période d'un projet : « avril 2026 – juin 2026 » ou « Depuis avril 2026 ». */
export function formatPeriod(start: string, end: string | null): string {
  return end ? `${formatMonth(start)} – ${formatMonth(end)}` : `Depuis ${formatMonth(start)}`
}

const dateTime = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

/** Date ISO → « 19 oct. 2026, 20:15 ». */
export function formatDateTime(value: string): string {
  return dateTime.format(new Date(value))
}
