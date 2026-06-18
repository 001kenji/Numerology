// Master Number & Repeating Number Descriptions — from "Glynis Has Your Number" by Glynis McCants
// "Being a Master Number means you have the power to make a difference and your
//  time on this earth can be used for a higher purpose." — Glynis McCants

export const masterNumberInfo = {
  11: {
    title: 'Master Number 11',
    description:
      'The 11 is a Master Number — the most intuitive, spiritually-attuned number in Numerology. Being a Master Number means you have the power to make a difference and your time on this earth can be used for a higher purpose. This is a powerful number for intuition and is good for anything to do with spiritual healing. Master Numbers can heal people. The 11 is also about developing your excellence — picking your focus and achieving it.',
    keyTraits: ['Heightened intuition', 'Spiritual healing ability', 'Power to inspire others', 'Excellence through focus'],
    caution: 'Leave materialism behind. Do not force anything, and be silent. Make an effort to keep the peace.',
  },
  22: {
    title: 'Master Number 22',
    description:
      'The 22 is the Master Builder — a powerful number for mental mastery. Being a Master Number means you should not kick back and relax in this lifetime; you have work to do. All the study and knowledge that comes through you must be used. If you are a writer and you complete a major work under this number\'s influence, chances are it will find real success. The 22 is about perfecting your physical, emotional, and mental health, and building things on a grand scale.',
    keyTraits: ['Mental mastery', 'Ability to build on a grand scale', 'Turns visions into practical reality', 'High personal responsibility'],
    caution: 'Forget yourself and your own interests. Strive to make a positive difference for everyone — the bigger your generous gesture, the more you will be rewarded karmically.',
  },
}

// Repeating Number Descriptions — from "Glynis Has Your Number"
// "Here are the numbers 1 through 9, and what each number means when it
//  repeats itself in your Numerology chart." — Glynis McCants
export const repeatingNumberData = {
  1: 'It means you must strive to be the best at everything you do. You must overcome the little voice in your head that repeats "Not good enough."',
  2: 'It means you need to love and be loved in order to be happy. You must overcome being too sensitive. It is okay not to feel everybody\'s pain.',
  3: 'It means you must find ways to communicate, whether it is through speaking or writing. Do what it takes to keep your wonderful sense of humor, and always believe in magic.',
  4: 'It means you must find ways to continue learning, and stop letting great ideas live and die in your head. Take a chance! Just do it! You will be pleasantly surprised.',
  5: 'It means you must find ways to celebrate your life, and never let someone else control you. Go out and explore the world. Experience all that is new and exciting. Establish balance to avoid falling into a depression.',
  6: 'It means you must nurture and take care of the people in your life, starting with yourself. Overcome your pride and let people know when you need help. It is okay to let down your guard.',
  7: 'It means you must have your time alone with nature in order to find your true spiritual self where there is no hypocrisy. You must overcome your constant need to escape and find healthier outlets such as keeping a journal, going on a cruise, or perhaps exploring the Seven Wonders of the World.',
  8: 'It means you must occasionally allow others to help you instead of always doing it yourself. You have the ability to be a great success or a great failure. There is no gray area for you. Life is a state of mind. Put out positive energy and it will come back to you.',
  9: 'It means you must let go of all the old pain from your childhood. Share your responsibilities instead of taking on the whole burden yourself. No one can read your mind. Let others know what your needs are so that they can give back to you.',
}

// Helper: count letter-value occurrences in a name to find Intensity Number(s)
import { LETTER_VALUES } from './pythagorean.js'

export function calcIntensityNumbers(fullName) {
  const name = fullName.replace(/[^a-zA-Z]/g, '').toUpperCase()
  const counts = {}
  for (const ch of name) {
    const val = LETTER_VALUES[ch]
    if (val) counts[val] = (counts[val] || 0) + 1
  }
  const max = Math.max(...Object.values(counts))
  const dominant = Object.keys(counts)
    .filter(k => counts[k] === max)
    .map(Number)
    .sort((a, b) => a - b)
  return { counts, dominant, max }
}
