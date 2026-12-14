export interface OpsiAksara {
  /** Pakai aksara murda untuk huruf kapital (N, K, T, S, P, G, B). Bawaan: false. */
  murda?: boolean;
  /** Pakai aksara swara untuk vokal di awal kata. Bawaan: false. */
  swara?: boolean;
}
/** Alih aksara Latin -> Aksara Jawa (Unicode U+A980–U+A9DF). */
export function keAksara(teks: string, opsi?: OpsiAksara): string;
/** Alih aksara Aksara Jawa -> Latin (e = pepet, é = taling). */
export function keLatin(teks: string): string;
export const version: string;
