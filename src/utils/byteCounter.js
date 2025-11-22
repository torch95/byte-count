
/**
 * Calculates the byte size of a string in UTF-8.
 * @param {string} str 
 * @returns {number}
 */
export const getByteCount = (str) => {
  return new Blob([str]).size;
};

/**
 * Analyzes the text and returns byte counts for different categories.
 * @param {string} text 
 * @returns {object} { total, korean, english, symbols, whitespace, other }
 */
export const getByteStats = (text) => {
  let stats = {
    total: 0,
    korean: 0,
    english: 0,
    symbols: 0,
    whitespace: 0,
    other: 0
  };

  stats.total = getByteCount(text);

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const code = char.charCodeAt(0);
    const charBytes = getByteCount(char);

    // Check for Whitespace
    if (/\s/.test(char)) {
      stats.whitespace += charBytes;
      continue;
    }

    // Check for Korean (Hangul Syllables and Jamo)
    // Hangul Syllables: AC00-D7A3
    // Hangul Jamo: 1100-11FF
    // Hangul Compatibility Jamo: 3130-318F
    // Hangul Jamo Extended-A: A960-A97F
    // Hangul Jamo Extended-B: D7B0-D7FF
    if (
      (code >= 0xAC00 && code <= 0xD7A3) ||
      (code >= 0x1100 && code <= 0x11FF) ||
      (code >= 0x3130 && code <= 0x318F) ||
      (code >= 0xA960 && code <= 0xA97F) ||
      (code >= 0xD7B0 && code <= 0xD7FF)
    ) {
      stats.korean += charBytes;
      continue;
    }

    // Check for English (Basic Latin letters)
    if (/[a-zA-Z]/.test(char)) {
      stats.english += charBytes;
      continue;
    }

    // Check for Symbols (Punctuation, etc.)
    // We can loosely define symbols as anything that is not a letter or number
    // But let's be more specific if possible, or just catch-all non-alphanumeric
    if (/[^\w\s]|_/.test(char)) { // Matches anything that is not a word char (alphanumeric + underscore) or whitespace. Underscore is \w but usually considered symbol.
       // Wait, \w includes [a-zA-Z0-9_]. So [^\w] matches symbols.
       // But we already handled Korean (which is not \w usually, wait. \w is [a-zA-Z0-9_] in JS regex? Yes.)
       // Korean is not \w. So Korean would fall here if not caught above.
       // So order matters.
       stats.symbols += charBytes;
       continue;
    }
    
    // Numbers
    if (/[0-9]/.test(char)) {
        // We can count numbers as "english" or "other" or "symbols". 
        // User asked for "language-specific" and "symbols". 
        // Usually numbers are 1 byte. Let's put them in 'other' or just 'english' as they are ASCII.
        // Let's add a 'number' category or group with English? 
        // Let's group with English/ASCII for now or just 'other'. 
        // Actually, let's make a specific 'number' category if needed, but for now 'other' is fine.
        stats.other += charBytes;
        continue;
    }

    // Fallback
    stats.other += charBytes;
  }

  return stats;
};
