// Pythagorean Numerology Chart — as used in "Glynis Has Your Number"
// Each letter maps to a number 1–9

export const LETTER_VALUES = {
  A:1, B:2, C:3, D:4, E:5, F:6, G:7, H:8, I:9,
  J:1, K:2, L:3, M:4, N:5, O:6, P:7, Q:8, R:9,
  S:1, T:2, U:3, V:4, W:5, X:6, Y:7, Z:8,
}

export const VOWELS = new Set(['A','E','I','O','U'])

// Y rule from the book: Y is a vowel only when there is no other vowel in the syllable
// Simplified implementation: Y is a vowel if it is NOT adjacent to another vowel
export function isYVowel(name, index) {
  const upper = name.toUpperCase()
  const prev  = index > 0               ? upper[index - 1] : null
  const next  = index < upper.length-1  ? upper[index + 1] : null
  const prevIsVowel = prev && VOWELS.has(prev)
  const nextIsVowel = next && VOWELS.has(next)
  return !prevIsVowel && !nextIsVowel
}

export function isVowel(char, fullName, index) {
  const c = char.toUpperCase()
  if (VOWELS.has(c)) return true
  if (c === 'Y') return isYVowel(fullName, index)
  return false
}
