/** The five stripes of the first screen and of the header, left to right (on phones: top to bottom). */
export const TONES = ['pistachio', 'chocolate', 'vanilla', 'apricot', 'raspberry'] as const;

interface Share {
  /** Where the stripe starts and how much it takes, as fractions of the whole. */
  at: number;
  size: number;
}

const starts = (sizes: number[]): Share[] => sizes.map((size, i) => ({ at: sizes.slice(0, i).reduce((a, b) => a + b, 0), size }));
const LAST = TONES.length - 1;

/** Side by side (wide screens): equal at rest; the open one takes a third. */
export const columns = (open: number | null): Share[] => starts(TONES.map((_, i) => (open === null ? 0.2 : i === open ? 0.36 : 0.16)));

/** Stacked (phones): the last one is a little taller, because it carries the Book button. */
export const rows = (open: number | null): Share[] => {
  if (open === null) return starts(TONES.map((_, i) => (i === LAST ? 0.284 : 0.179)));
  const last = open === LAST ? 0.52 : 0.19;
  const big = open === LAST ? 0 : 0.43;
  const rest = open === LAST ? (1 - last) / LAST : (1 - last - big) / (LAST - 1);
  return starts(TONES.map((_, i) => (i === LAST ? last : i === open ? big : rest)));
};

/** Breaks a headline into the fewest balanced lines of about `max` letters. */
export function headlineLines(title: string, max: number): string[] {
  const words = title.trim().split(/\s+/);
  for (let count = 1; count <= words.length; count++) {
    // The narrowest measure that still fits this many lines.
    for (let measure = Math.ceil(title.length / count); measure <= max; measure++) {
      const lines: string[] = [];
      for (const w of words) {
        const last = lines[lines.length - 1];
        if (last !== undefined && `${last} ${w}`.length <= measure) lines[lines.length - 1] = `${last} ${w}`;
        else lines.push(w);
      }
      if (lines.length <= count && lines.every((l) => l.length <= max)) return lines;
    }
  }
  return words;
}
