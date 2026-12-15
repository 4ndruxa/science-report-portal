/** Дата YYYY-MM-DD → 15.12.2026. Без Date, щоб часовий пояс не зсував день */
export const formatDate = (iso: string) => iso.slice(0, 10).split('-').reverse().join('.')
