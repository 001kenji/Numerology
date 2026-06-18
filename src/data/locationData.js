// Home Address, Phone Number, and Hotel Room Vibrations
// from "Glynis Has Your Number" by Glynis McCants

export const houseEnergyData = {
  1: {
    summary: 'A place to establish independence.',
    description:
      'A 1-vibration home means you would be motivated. If you\'re living somewhere now where you feel none of your dreams are happening, it would be time to move into a 1 home, because that means you become the best at what you do and you forge ahead. You don\'t necessarily need help; you have a vision and you achieve it. This is not necessarily a home to be involved with someone else — if you are looking for love, you would not necessarily want to move into a 1 home, because that wouldn\'t encourage a partnership.',
  },
  2: {
    summary: 'A house of love and partnership.',
    description:
      'The 2 home encourages love. If you\'re about to get married, to ensure that the relationship would be stable and long-lasting, it wouldn\'t hurt to move into a 2 home, because the energy of the home is encouraging love, harmony, and partnership. This is a place to tap into your psychic ability and trust your inner voice. The down side: you have to be careful not to be too enmeshed in your partner\'s problems, and not let the relationship become so all-encompassing that other people don\'t feel welcome.',
  },
  3: {
    summary: 'A house of laughter and communication.',
    description:
      'The 3 house is all about communication and self-expression. There should be plenty of laughter here and enjoyment of the people in it. Everyone can come here, no matter how eccentric, and feel welcome. This is a great place to have parties and entertain — and there\'s passion here too. You have to be careful about money, because 3 energy is so much fun that "play now, pay later" can lead to debt. Use the affirmation: "From the ocean of abundance, money always comes to me."',
  },
  4: {
    summary: 'A house of security and a place of safety.',
    description:
      'The 4 home represents security. If you\'re living somewhere right now where you feel insecure, move into the 4 home because there\'s a sense of peace and a feeling of "I\'m okay." The 4 house is grounded — it\'s all about the earth, so a garden or plants suit it well. It\'s a home to seek knowledge and become better at your career; also a house of service. If you don\'t loosen up in a 4 house, it can become too intense, so make sure to enjoy yourself from time to time.',
  },
  5: {
    summary: 'A great house for parties, entertainment, and drama.',
    description:
      'If you live in a 5 house, it\'s just nonstop — vibrant, alive. People here are involved in all kinds of activity: meetings, charities, extracurriculars. The house of 5 is about celebrating holidays and a place to party. You need to be careful not to get involved in some type of scandal, like an affair with a neighbor. If you\'re in a partnership, converse about your feelings so your needs are met. Your instincts can ultimately be good in a house of 5, but don\'t move too fast or make drastic decisions.',
  },
  6: {
    summary: 'A house of beauty and warmth, and a magnet for children.',
    description:
      'The house of 6 is striking, and if you lived there as a husband and wife starting a family, this would be a terrific place to raise children. It\'s also a great place to run a company from home — counseling, aromatherapy, massage, or anything helping people feel better. When people walk into a house of 6, they feel taken care of. Caution: don\'t give so much that you\'re eventually exhausted and drained. Also don\'t fall into thinking "it\'s too good to be true" — embrace the peacefulness.',
  },
  7: {
    summary: 'A house of study and intellectual development.',
    description:
      'The house of 7 is a home where you should be contemplating life and looking deep inside yourself. There will be a real need to start investigating and reading different books. This is a great place for a doctor, a scientist, or a student becoming an expert in their field. You have to be careful not to escape through sex, drugs, alcohol, or food — instead, write, keep a journal. You do have a tendency to feel like a loner in a house of 7, so if you\'re in a relationship, make an extra effort to communicate with your partner.',
  },
  8: {
    summary: 'A house that encourages financial achievement.',
    description:
      'The 8 house represents abundance in all areas of your life. You can have many friends, make money, be materially prosperous, and come into your feeling of power — but while living in your house of 8, some people can perceive you as ruthless in how you go about your business. This is a powerful house, ideal for a politician or anyone dealing with people who needs them to respect what they have to say. If you have children or a spouse, make sure they feel appreciated, or resentment can build.',
  },
  9: {
    summary: 'The house of the extrovert — all are welcome.',
    description:
      'The house of 9 is the house of the humanitarian. If you live in a house of 9, people look to you for advice or counsel because it is a very evolved house. It\'s a selfless vibration where you feel the need to give to others while living there. This is not a house to have clutter, but a place to make room for new things coming in. You might also be visited by people from your past — this can be a good time to write letters of forgiveness and tie up loose ends.',
  },
  11: {
    summary: 'A powerful house for intuition and spiritual healing.',
    description:
      'If you live in a house that is the Master Number 11, know that this is a powerful house for intuition. This is good for anything to do with spiritual healing — Master Numbers can heal people. It\'s also about developing your excellence; picking your focus and achieving it.',
  },
  22: {
    summary: 'A house of mental mastery and grand achievement.',
    description:
      'The 22 house is about mental mastery. All this study and knowledge will come through you, and then you\'ve got to use it. If you are a writer and you write a book in this house, chances are the book will be published. In the house of 22, you will be perfecting your physical, emotional, and mental health.',
  },
}

// Reduce helper that preserves Master Numbers 11/22 (used for address/phone/hotel breakdowns)
function reducePreserveMaster(n) {
  while (n > 9 && n !== 11 && n !== 22) {
    n = String(n).split('').reduce((a, b) => a + parseInt(b), 0)
  }
  return n
}

import { LETTER_VALUES } from './pythagorean.js'

// Break down any address/string into its house-energy number.
// Numeric portion is summed digit-by-digit; any letters (e.g. apartment "320-B")
// are converted via the Pythagorean chart and added on.
export function calcAddressNumber(input) {
  const cleaned = input.toString().trim()
  let total = 0
  for (const ch of cleaned) {
    if (/[0-9]/.test(ch)) {
      total += parseInt(ch, 10)
    } else if (/[a-zA-Z]/.test(ch)) {
      total += LETTER_VALUES[ch.toUpperCase()] || 0
    }
  }
  return reducePreserveMaster(total)
}

export const phoneNumberData = {
  1: 'It is for independent reasons. A person who is striving to be number one. A perfect phone number for someone who is in competitive sports, in charge of an important fund-raiser, or maybe someone who does top sales.',
  2: 'It is for love, peace, and harmony. It could be a great number for a hospital or for your family\'s home, where you want nothing but love coming through the phone lines.',
  3: 'It is for communication. A perfect number for a company that does high volume in sales or a cell phone where you want a lot of people to call.',
  4: 'It is for a solid business. A phone number where there\'s knowledge: school or a library, etc.',
  5: 'It is for having a good time. A number for constant stimulation with an exciting, busy atmosphere. It would be a great number for a party-planning company, a nightclub, or perhaps a travel agency.',
  6: 'It is magnetic. This number would subconsciously command respect and would be ideal for the owner of a company.',
  7: 'It is for privacy. Ideal for a detective agency, or a place where only authorized people have access to the phone number. Perfect for any private or emergency line.',
  8: 'It is for big business such as betting lines at a racetrack, stock exchange, international business, or where the possibility of increasing your income is involved.',
  9: 'It is for volunteer work or a business taking care of lots of people. The American Red Cross should use this number. It is also a great home phone number because it is all about family.',
}

export const hotelRoomData = {
  1: 'Good for a business trip where you want the competitive edge.',
  2: 'Good if it\'s love and harmony you seek.',
  3: 'The number for humor and laughter — appropriate if you\'re throwing a party in the room, be it bachelor/bachelorette or birthday.',
  4: 'Good for getting away for some quiet time to study or write.',
  5: 'Good if you\'re traveling for romance and excitement.',
  6: 'The right energy if you\'re visiting family or attending a funeral.',
  7: 'Good for getting away for some quiet time to study or write.',
  8: 'A good number for a money-related trip.',
  9: 'The right energy if you\'re visiting family or attending a funeral.',
}

// Location vibration descriptions (countries/states/cities) — Chapter 16
export const locationVibrationData = {
  1: {
    summary: 'A good place to establish your independence and feel like you are in charge. Watch out for being hypercritical.',
    examples: { countries: ['Egypt', 'India', 'Israel', 'Turkey', 'Chile'], states: ['Connecticut', 'Idaho', 'Michigan'], cities: ['Chicago', 'Los Angeles', 'Seattle', 'Washington DC'] },
  },
  2: {
    summary: 'A good place to get in touch with your inner peace and possibly find love. Watch out for being oversensitive.',
    examples: { countries: ['France', 'Germany', 'United Kingdom', 'Portugal'], states: ['Florida', 'Kentucky', 'Ohio'], cities: ['Philadelphia', 'Honolulu', 'Memphis'] },
  },
  3: {
    summary: 'A good place for laughter and communication. Watch out for talking too much. Be open to listening.',
    examples: { countries: ['Australia', 'Denmark', 'Vietnam'], states: ['Arizona', 'New York', 'New Mexico'], cities: ['Hollywood', 'Nashville', 'Austin', 'Santa Fe'] },
  },
  4: {
    summary: 'A good place to educate yourself and gain knowledge. Watch out for being too blunt. Try to be spontaneous.',
    examples: { countries: ['Italy', 'United States', 'South Africa'], states: ['North Carolina', 'Oklahoma'], cities: ['Boston', 'Houston', 'Athens'] },
  },
  5: {
    summary: 'A good place for beauty, adventure, and excitement. Watch out for overindulgence.',
    examples: { countries: ['Brazil', 'Spain', 'Saudi Arabia'], states: ['Utah'], cities: ['Las Vegas', 'San Francisco', 'Tokyo'] },
  },
  6: {
    summary: 'A good place to feel nurtured and protected. Watch out for seeming too in control — let your needs be known.',
    examples: { countries: ['Canada', 'Japan', 'Mexico', 'Russia'], states: ['Texas', 'Massachusetts'], cities: ['New York City', 'Atlanta', 'Rome'] },
  },
  7: {
    summary: 'A good place to spend time alone and get in touch with your inner voice. Watch out for being too antisocial.',
    examples: { countries: ['Greece', 'Switzerland', 'Sweden'], states: ['California', 'New Jersey', 'Maryland'], cities: ['Orlando', 'Reno', 'St. Louis'] },
  },
  8: {
    summary: 'A good place for the aesthetic beauty of the location and possibly to work. Watch out for overreacting to trivial problems.',
    examples: { countries: ['Austria', 'Argentina', 'China'], states: ['Georgia', 'Pennsylvania', 'Virginia'], cities: ['Santa Barbara', 'Vail', 'Yosemite Valley'] },
  },
  9: {
    summary: 'A good place for a humanitarian pursuit and to evolve as a human being. Watch out for feeling lost — don\'t be afraid to ask for help.',
    examples: { countries: ['Bahamas', 'Cuba'], states: ['Alaska', 'Illinois'], cities: ['Paris', 'New Orleans', 'Toronto'] },
  },
}
