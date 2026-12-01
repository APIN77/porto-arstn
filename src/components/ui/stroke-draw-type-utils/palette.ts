export type BjorkTone = 'light' | 'dark' | 'cobalt'

export interface BjorkPaletteEntry {
  bg: string
  text: string
  accentInk: string
}

export const BJORK_PALETTE: Record<BjorkTone, BjorkPaletteEntry> = {
  light: {
    bg: '#FFFFFF',
    text: '#0A0F1D',
    accentInk: '#0052FF',
  },
  dark: {
    bg: '#070D1E',
    text: '#F8FAFC',
    accentInk: '#38BDF8',
  },
  cobalt: {
    bg: '#0052FF',
    text: '#FFFFFF',
    accentInk: '#FEF08A',
  },
}
