// Core Numerology Calculation Engine
// Based on the Pythagorean system as taught in "Glynis Has Your Number"

import { LETTER_VALUES, isVowel } from '../data/pythagorean.js'

// ─── Reduce a number to a single digit (preserving 11 and 22 as Master Numbers) ───
export function reduceNumber(n, preserveMaster = true) {
  if (preserveMaster && (n === 11 || n === 22)) return n
  while (n > 9) {
    n = String(n)
      .split('')
      .reduce((sum, d) => sum + parseInt(d, 10), 0)
    if (preserveMaster && (n === 11 || n === 22)) return n
  }
  return n
}

// ─── Get numeric value of a single letter ────────────────────────────────────────
function letterValue(char) {
  return LETTER_VALUES[char.toUpperCase()] || 0
}

// ─── Clean name: strip non-alpha characters ───────────────────────────────────────
function cleanName(name) {
  return name.replace(/[^a-zA-Z\s]/g, '').trim()
}

// ─── SOUL NUMBER — sum of vowels in all name parts ───────────────────────────────
export function calcSoulNumber(fullName) {
  const name = cleanName(fullName)
  let sum = 0
  for (let i = 0; i < name.length; i++) {
    const c = name[i]
    if (c === ' ') continue
    if (isVowel(c, name, i)) {
      sum += letterValue(c)
    }
  }
  return reduceNumber(sum)
}

// ─── PERSONALITY NUMBER — sum of consonants in all name parts ────────────────────
export function calcPersonalityNumber(fullName) {
  const name = cleanName(fullName)
  let sum = 0
  for (let i = 0; i < name.length; i++) {
    const c = name[i]
    if (c === ' ') continue
    if (!isVowel(c, name, i)) {
      sum += letterValue(c)
    }
  }
  return reduceNumber(sum)
}

// ─── POWER NAME NUMBER — sum of all letters (Soul + Personality) ─────────────────
export function calcPowerNameNumber(fullName) {
  const name = cleanName(fullName)
  let sum = 0
  for (let i = 0; i < name.length; i++) {
    const c = name[i]
    if (c === ' ') continue
    sum += letterValue(c)
  }
  return reduceNumber(sum)
}

// ─── LIFE PATH NUMBER — sum of all digits in date of birth ───────────────────────
// Formula: reduce(month) + reduce(day) + reduce(year) → reduce total
export function calcLifePath(month, day, year) {
  const m   = reduceNumber(month)
  const d   = reduceNumber(day)
  const y   = reduceNumber(
    String(year).split('').reduce((s, n) => s + parseInt(n), 0)
  )
  return reduceNumber(m + d + y)
}

// ─── BIRTH DAY NUMBER — the day of birth reduced ─────────────────────────────────
export function calcBirthDay(day) {
  return reduceNumber(day)
}

// ─── ATTITUDE NUMBER — month + day reduced ────────────────────────────────────────
export function calcAttitude(month, day) {
  return reduceNumber(month + day)
}

// ─── COMPLETE CHART — all 6 primary numbers ───────────────────────────────────────
export function calcFullChart(fullName, month, day, year) {
  return {
    soul:        calcSoulNumber(fullName),
    personality: calcPersonalityNumber(fullName),
    powerName:   calcPowerNameNumber(fullName),
    lifePath:    calcLifePath(month, day, year),
    birthDay:    calcBirthDay(day),
    attitude:    calcAttitude(month, day),
  }
}

// ─── Number color themes ──────────────────────────────────────────────────────────
export const numberColors = {
  1:  { from: '#f59e0b', to: '#ef4444', glow: 'rgba(245,158,11,0.5)',  text: '#fbbf24' },
  2:  { from: '#38bdf8', to: '#6366f1', glow: 'rgba(56,189,248,0.5)',  text: '#7dd3fc' },
  3:  { from: '#facc15', to: '#f97316', glow: 'rgba(250,204,21,0.5)',  text: '#fde68a' },
  4:  { from: '#4ade80', to: '#14b8a6', glow: 'rgba(74,222,128,0.5)',  text: '#86efac' },
  5:  { from: '#22d3ee', to: '#06b6d4', glow: 'rgba(34,211,238,0.5)',  text: '#67e8f9' },
  6:  { from: '#f472b6', to: '#e879f9', glow: 'rgba(244,114,182,0.5)', text: '#f9a8d4' },
  7:  { from: '#a78bfa', to: '#818cf8', glow: 'rgba(167,139,250,0.5)', text: '#c4b5fd' },
  8:  { from: '#94a3b8', to: '#64748b', glow: 'rgba(148,163,184,0.5)', text: '#cbd5e1' },
  9:  { from: '#e879f9', to: '#8b5cf6', glow: 'rgba(232,121,249,0.5)', text: '#f0abfc' },
  11: { from: '#fbbf24', to: '#f59e0b', glow: 'rgba(251,191,36,0.7)',  text: '#fde68a' },
  22: { from: '#c084fc', to: '#a21caf', glow: 'rgba(192,132,252,0.7)', text: '#e9d5ff' },
}

export function getNumberColor(n) {
  return numberColors[n] || numberColors[1]
}

// ─── Master Number helpers ────────────────────────────────────────────────────
// Master Numbers 11 and 22 are preserved by reduceNumber(), but most data
// tables in this app are only written for base digits 1-9 (as in the book,
// which explains "the 11 breaks down to a 2, but is also a Master Number").
// reduceToBaseNumber() collapses 11 -> 2 and 22 -> 4 for data lookups,
// while isMasterNumber() lets the UI show the extra Master Number callout.

export function isMasterNumber(n) {
  return n === 11 || n === 22
}

export function reduceToBaseNumber(n) {
  if (n === 11) return 2
  if (n === 22) return 4
  return n
}

// Safely look up a value in a data table keyed 1-9 (plus optionally 11/22).
// Falls back to the reduced base number if no dedicated Master Number entry exists.
export function lookupByNumber(dataObj, num) {
  if (!dataObj) return null
  if (dataObj[num] !== undefined) return dataObj[num]
  const base = reduceToBaseNumber(num)
  return dataObj[base] !== undefined ? dataObj[base] : null
}

// Count how many times each base digit (1-9) appears across an array of
// chart numbers (Master Numbers reduced first), per the book's concept of
// "Repeating Numbers" — when a number recurs across your chart it intensifies.
export function findRepeatingNumbers(numbersArray) {
  const counts = {}
  numbersArray.forEach(n => {
    const base = reduceToBaseNumber(n)
    counts[base] = (counts[base] || 0) + 1
  })
  return Object.entries(counts)
    .filter(([, count]) => count >= 2)
    .map(([num, count]) => ({ number: parseInt(num), count }))
    .sort((a, b) => b.count - a.count)
}
