export const formatSAR = (n: number): string =>
  new Intl.NumberFormat('ar-SA', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n) + ' ر.س'

export const formatNum = (n: number): string =>
  new Intl.NumberFormat('ar-SA').format(n)

export const formatDate = (d: Date = new Date()): string =>
  d.toLocaleDateString('ar-SA')

export const generateQuoteRef = (): string =>
  `QUO-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`

export const clsx = (...classes: (string | false | null | undefined)[]): string =>
  classes.filter(Boolean).join(' ')
