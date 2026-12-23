/**
 * The three surfaces the owner's accent colour has to work on (src/lib/accent.ts measures it at run time):
 * the darkest PALE surface that carries small accent text (pistachio), the DARK surface that carries it
 * (chocolate), and the two text colours a filled accent surface may carry (the more readable one is used).
 */
export const PALETTE = {
  pale: '#cde0b0',
  dark: '#3a1d12',
  onAccent: ['#3a1d12', '#fff3d6'],
} as const;
