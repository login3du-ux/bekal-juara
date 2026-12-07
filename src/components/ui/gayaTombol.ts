const DASAR =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-semibold transition-colors text-center'

export const gayaTombol = {
  emas: `${DASAR} bg-emas text-navy hover:bg-emas-terang`,
  navy: `${DASAR} bg-navy text-krem hover:bg-navy-garis`,
  garis: `${DASAR} border border-navy text-navy hover:bg-krem-tua`,
} as const
