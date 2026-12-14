export interface GraphemeChar {
  char: string;
  index: number;
}

export interface GraphemeWord {
  chars: GraphemeChar[];
}

/**
 * Splits a Telugu string into user-perceived grapheme clusters.
 */
export const getGraphemes = (str: string): string[] => {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter('te', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(str), (s) => s.segment);
  }
  return str.split('');
};

/**
 * Splits a string into words of grapheme clusters with running indices so
 * animated characters stay grouped within their word during flex wrapping.
 */
export const getWordGraphemes = (str: string): GraphemeWord[] => {
  let globalIndex = 0;
  return str.split(' ').map((word) => {
    const chars = getGraphemes(word).map((char) => ({
      char,
      index: globalIndex++,
    }));
    globalIndex++;
    return { chars };
  });
};
