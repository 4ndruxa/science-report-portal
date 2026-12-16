import type { Kpi } from './types'

/** Відсоток виконання. null — плану немає або він нульовий, рахувати нема від чого */
export const kpiPercent = ({ plan, fact }: Pick<Kpi, 'plan' | 'fact'>) =>
  plan ? Math.round((100 * fact) / plan) : null
