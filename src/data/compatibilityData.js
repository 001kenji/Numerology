// Compatibility Descriptions — from "Glynis Has Your Number" by Glynis McCants
// Relationship descriptions for every Life Path pairing (1-1 through 9-9).
// Natural Match / Compatible / Challenge / Toxic classifications per the book.

export const COMPATIBILITY_LEVEL = {
  NATURAL_MATCH: 'Natural Match',
  COMPATIBLE:    'Compatible',
  CHALLENGE:     'Challenge',
  TOXIC:         'Toxic',
}

// Natural Match / Compatible / Challenge / Toxic lookup per Life Path (from book ch. 3)
const LP_RELATIONS = {
  1: { naturalMatch:[1,5,7], compatible:[2,3,9], challenge:[4,6,8], toxic:[] },
  2: { naturalMatch:[2,4,8], compatible:[1,3,6,9], challenge:[5,7], toxic:[] },
  3: { naturalMatch:[3,6,9], compatible:[1,2,5], challenge:[4,7,8], toxic:[] },
  4: { naturalMatch:[2,4,8], compatible:[6,7], challenge:[1,3,5,9], toxic:[] },
  5: { naturalMatch:[1,5,7], compatible:[3,9], challenge:[2,4], toxic:[6] },
  6: { naturalMatch:[3,6,9], compatible:[2,4,8], challenge:[1,5,7], toxic:[5] },
  7: { naturalMatch:[1,5,7], compatible:[4], challenge:[2,3,6,8], toxic:[9] },
  8: { naturalMatch:[2,4,8], compatible:[6], challenge:[1,3,5,7], toxic:[9] },
  9: { naturalMatch:[3,6,9], compatible:[1,2,5], challenge:[4,7], toxic:[7,8] },
}

export function getCompatLevel(a, b) {
  const rel = LP_RELATIONS[a]
  if (!rel) return COMPATIBILITY_LEVEL.CHALLENGE
  if (rel.naturalMatch.includes(b)) return COMPATIBILITY_LEVEL.NATURAL_MATCH
  if (rel.compatible.includes(b))   return COMPATIBILITY_LEVEL.COMPATIBLE
  if (rel.toxic.includes(b))         return COMPATIBILITY_LEVEL.TOXIC
  return COMPATIBILITY_LEVEL.CHALLENGE
}

// Faithful relationship text from the book, condensed. Key = smaller number first.
export const compatibilityDetails = {
  '1-1': 'When these two join forces, they are dynamite, because both are competitive and both want to be number one. In harmony, they can run a business and turn it into an empire. But the minute they compete with each other, the minute jealousy or conflict rears its ugly head, they are in desperate trouble. My advice: look straight ahead at the vision of what you are creating together, and don\'t lose your real focus.',
  '1-2': 'A 1–2 relationship can be very good. The 1 makes a living and runs the show, while the 2 reminds them to love and keeps the romance alive — the 2 makes their home lovely, warm, and ready for whatever life brings. It can go wrong if the 1 is always working, leaving the 2 feeling abandoned and reaching for more attention, which makes the 1 feel trapped. The partnership can work if each respects the other\'s needs.',
  '1-3': 'This combination can work because the 3 is usually very good at praising and acknowledging the partner — something the 1 definitely needs. The 1 is ambitious and can help the 3 focus and achieve their dreams. The thing to avoid is being too critical of one another, as neither vibration handles criticism well. If they team up, they do extremely well together.',
  '1-4': 'These vibrations tend to do better in business than in love. The 1 is spontaneous and has high energy, while the 4 can feel uneasy in any situation that is out of their control. In business, the 4\'s good idea can be put into action immediately by the 1, who appreciates the 4\'s follow-through. The couple must accept each other\'s differences and compromise.',
  '1-5': 'The 1s and 5s are both mind numbers, with an ability to understand each other and their need for freedom and independence. There can be tremendous compatibility. In the most successful 1–5 couples, both partners work and are "almost too busy for each other" — when they get together it\'s a celebration. Oddly, too much togetherness can destroy their strong bond.',
  '1-6': 'These two can have a power struggle with each other. The 6 needs to feel they are in charge of everything and everybody, while the 1 has a strong desire to be first. These powerful egos will clash. If they have a joint venture in which each plays an important but separate role, this match can work out just fine. The phrase to avoid: "If I don\'t do it myself, it will never get done."',
  '1-7': 'Because 1s and 7s are both mind numbers, the 1–7 couple never stops thinking and processing — the danger is they will dissect their partner until there is nothing left. The 7 needs to be left alone to reflect and regroup; the 1 should not take this personally. The 7 has insights very valuable to the 1, and the 1 is a great motivator, able to turn the 7\'s dreams into practical reality.',
  '1-8': 'The 8 can do well with a 1 because the 1 is ambitious and wants to make money — in business, they are dazzling. In love it\'s extreme: excellent or a disaster. Neither handles criticism well. It is imperative for the 1 to acknowledge all the good the 8 brings, and sometimes the 8 needs to let the 1 win in the relationship. Compromise is the key.',
  '1-9': 'This can be an exciting relationship because, in Numerology, 1 is the beginning number and 9 is the completion number — all the energy contained between them can be experienced. The 1 must avoid thinking the 9 is being superior; the 9 must learn to let go of the past while the 1 lives in the moment. If this couple learns to fully embrace what they have, they will thank the heavens every day.',
  '2-2': 'Above all else, the 2 Vibration needs love, lots and lots of it. There is no greater love than a 2 with a 2 — they both have the same need to give and receive love and great respect for each other. What can go wrong: if one feels under attack they can lash out and deeply wound their partner. I strongly advise the 2 to avoid going to that ugly place, because their love is truly a gift.',
  '2-3': 'The 2–3 combination can work very well together. The 3 is the communicator and entertainer, and the 2 makes an amazing audience — supportive, not craving the spotlight. There will be a lot of laughter and great physical chemistry. The 2 is comfortable being behind the scenes as long as they are appreciated.',
  '2-4': 'The 2–4 combination can be extremely fulfilling. The 2 needs to feel loved and the 4 likes to provide security — when it comes to home and family, this can be the perfect match. The problem: 2s like to know where they stand at all times, and when a 4 is troubled, they retreat within. The 2 should not take the 4\'s silence personally.',
  '2-5': 'The 2–5 combination will definitely take some work. The 2 needs family and home; the 5 needs the freedom to go out and do whatever feels important. If the 2 feels neglected and expresses it, the 5 may feel smothered. The 5 provides excitement and the 2 provides a warm, safe environment — they must celebrate their differences.',
  '2-6': 'The 2–6 is a great pair for love. The 6 represents family and 2 represents love — bringing these energies together can last a lifetime. It is important the 2 praise and acknowledge all the good the 6 does, and the 6 must choose words with care so as not to hurt the easygoing-until-defensive 2\'s feelings.',
  '2-7': 'It is very important for the 2–7 couple to be living in the positive side of their numbers. The 2 and 7 are both naturally psychic, and when in tune with this gift they are a joyous couple. However, 2s like to communicate verbally at all times, and 7s sometimes have nothing to say, which can make the 2 feel very lonely. This is a good couple for working together in healing professions.',
  '2-8': 'The 2–8 partnership can be very effective in business — one number takes care of the family, the other provides the financial security. The 8 must be careful not to treat the 2 like a possession but as someone valued greatly, since 8 is direct and can easily cause pain. The 2 will tolerate a great deal, then suddenly cannot go on — make sure the 2 feels treasured.',
  '2-9': 'This works because the 2 needs love and is open about letting you know how they feel — in a relationship with a 2, the 9 is reminded that someone gives a darn about them. What can go wrong: the 2 hates to be alone, and when 9s are out saving the planet, they must remember to come home and shower love on the 2 who needs them most.',
  '3-3': 'If both 3s are succeeding in a creative way and are financially stable, this can be an incredible relationship. If they meet at the beginning of their careers and are struggling, it is easy for them to escape into each other\'s arms and be irresponsible. The 3s believe in magic, and if they choose to empower each other, they can achieve whatever they desire.',
  '3-4': 'The 3–4 duo can be tricky: the 3 is spontaneous and likes to take chances, whereas the 4 likes to map everything out. The more the 3 talks, the quieter the 4 gets, which drives the 3 crazy. The 4s need to embrace the 3\'s passion and love of life; the 3s need to be grateful for the 4\'s loyalty and the solid base for living they provide.',
  '3-5': 'The 3–5 couple will delight in each other\'s company and be the life of any party. The 5 is the natural detective and the 3 likes to hear every story — these two fascinate each other endlessly. Money can be a problem if they don\'t pay attention to the budget; they should get someone else to manage the money if possible.',
  '3-6': 'This can be a terrific partnership because these two are of like minds (creative). The 3 will enjoy the magnetism of the 6 and encourage them to be strong; the 6 will make the 3 feel taken care of and loved. Sexual chemistry is one thing they will not have to worry about — it\'s always there.',
  '3-7': 'This is a case where opposites attract — the number one thing a 3–7 couple has is phenomenal physical chemistry. The 7s are elusive and won\'t always share thoughts, while the 3s love to say what they\'re thinking at all times. If the 3 can accept the 7\'s need for solitude, all is well; if not, the 3 can feel unloved and rejected.',
  '3-8': 'This relationship takes a bit of work. The 8 can be caught up in goals to the exclusion of all else, making the 3 feel neglected. The key to success: the 3 respects that the 8 is trying to provide security, and the 3 fills their own cup with interesting activities. An 8 living positively is very good with money and provides the partner the finest things.',
  '3-9': 'This can be a relationship filled with laughter and great conversation. It is imperative the 9 not let their old family issues interfere with the relationship. This relationship is based on verbal communication and can lead to huge arguments with passionate reunions in the bedroom. A spiritual base is what will keep this union healthy.',
  '4-4': 'Two 4 Life Paths can do well with each other because they both have a need to feel secure — they need to know the bills are paid. The 4–4 relationship is usually long term because 4s don\'t like to date, and once they make a commitment, they want it to be forever. They also excel in business, sharing work equally.',
  '4-5': 'The 5s are high-energy people who like to create excitement; how the 5 would communicate is not how the 4 would, sometimes causing misinterpretation and hurt feelings. A 4 will stay in an unhealthy relationship just because they don\'t like change; a 5 might feel trapped and want out. Truly respecting and listening to each other is the key.',
  '4-6': 'This combination can be great in a marriage, especially when children are involved, as the home and need for security fulfill both vibrations. The 4 is notoriously blunt and must choose words carefully to avoid battling the 6 partner. This is the kind of union where children (or a shared home/business) make the parents want to keep the family together at any cost.',
  '4-7': 'These two often get together for security, and that\'s what keeps them a couple. Passionate love is often lacking, and 4s and 7s sometimes step outside the marriage emotionally and yet never leave their partner — most are absolutely faithful though. The 4 providing security lets the 7 bring their brilliant ideas to fruition; the 7 brings fascinating insight to the 4.',
  '4-8': 'The 4–8 combination can work because both are business-minded with similar goals in life. The 4 can map out a plan so the 8\'s big dream can be achieved. Perseverance is the key word; the 4 needs to avoid dropping verbal bombs, and the 8 needs to avoid blaming others when something goes wrong. Investing money early in the relationship is wise.',
  '4-9': 'The 4 and 9 handle their lives completely differently. The 9 likes to help the world in a big way and gives so much they sometimes feel no one gives back. The 4 must be sympathetic to the 9\'s humanitarian instincts; the 9 must realize home is the 4\'s sacred space. If they concentrate on each other\'s strengths, the relationship will flourish.',
  '5-5': '"Never a dull moment." Two 5s are like racing cars going 150 miles an hour — with no one having checked the brakes. There will always be some kind of drama coming their way. Sexually, the chemistry is usually wild and explosive. The 5s are not very good at managing money, so a business manager helps. Travel is important to keeping this love affair going strong.',
  '5-6': 'Although technically considered Toxic, the 5–6 combination has surprised Glynis many times. The 5 likes freedom and the 6 likes home — but when both find fulfillment in their own separate pursuits (the 5 traveling for work, the 6 running their own business), the marriage can thrive even though "in Numerology the first thought would be no."',
  '5-7': 'It is imperative that a 5–7 couple travel and enjoy the world together. If they stay in one place too long the 5 will become restless, and because the 7 is psychically in tune with their partner, it will make the 7 uncomfortable. The 5 must adjust to the 7\'s need to be alone; when they do find a place to settle down, make sure it is near a body of water.',
  '5-8': 'The 5–8 combination works because they\'re both dynamic personalities. The 8s are often workaholics, so busy achieving their goal they don\'t stop to smell the roses; put a 5–8 together and they have a blast, both enjoying the luxuries of life. What can go wrong: the 5 can have a wandering eye, and the 8 will not tolerate it.',
  '5-9': 'Empowering each other to achieve greatness is extremely important to both. The 5–9s love being winners and spending time with people who have attained their own goals. The 9 sets out to conquer the world and the 5 turns on the charm to help make it possible. Jealousy has no place here; it can ruin this relationship faster than any other emotion.',
  '6-6': 'Marriage, home, and family may as well have been invented for the 6. The average 6 would not be complete without something to parent. There is a doubting streak in the 6 — "it\'s just too good to be true" is an expression practically invented by the 6, and they have to be careful not to think themselves into misfortune.',
  '6-7': 'This union will take some work but does have possibilities. If living in the positive side of their numbers, the 7 will be spiritual and the 6 will provide a lovely home where they can be together. The 7 needs space but will welcome the 6\'s company so long as the 6 doesn\'t disturb the 7\'s concentration. It is wise for them to live near water because of its calming effect on the 7.',
  '6-8': 'This can be a very good match. The 8s are business-minded and the 6s are magnetic — when this impressive duo strides into view, everyone will notice. The 8s usually have big ideas and the 6 helps turn them into reality. The 8 must try to avoid feeling victimized and blaming other people when things go wrong.',
  '6-9': 'The 6s and 9s are excellent in business and personal relationships because they intuitively know how to give and take with each other on all levels. It\'s hard to impress a 6 Life Path — they\'re easily jaded — but 9 is the highest number, and they are impressive just standing still. A partnership like this can last a lifetime.',
  '7-7': 'Two 7s make great friends — they have a good time together, and it\'s an excellent personal relationship because they know when the other one is stressed. Many other Vibrations have difficulty with the 7\'s need for time alone, but nobody understands this need better than a fellow 7. A perfect vacation would be an ocean cruise or a place where nature\'s beauty is everywhere.',
  '7-8': 'In the beginning of the relationship, the 7-8 will be all over each other, rejuvenating each other in the bedroom. It is important the 8 try not to control the 7\'s life — the 7 needs a lot of sleep just to keep up with the 8. The 7 should leave financial matters to the 8 because this is where they excel. Both must choose their words very carefully, as both are known for being too blunt.',
  '7-9': 'The 7 and the 9 vibrations are considered Toxic to each other. However, when spiritual — when the 7 believes in God but does not act like they are God — the 9 will enjoy their company immensely, sharing a need for intellectual stimulation. When the 7 becomes too cynical, the 9 will become frustrated and eventually want out. Supporting each other and really listening keeps this love strong.',
  '8-8': 'An 8 can do well with another 8 if they treat their relationship like a business — the business of love. It is especially important for the 8–8 couple to remember the definition of insanity is "doing the same thing over and over again, expecting a new result." You must not be critical of each other. Compromise is the key.',
  '8-9': 'Although considered a Toxic combination, it can work if the 8 respects the intelligence and wisdom the 9 is blessed with. If the 8 is living on the negative side of their number, greed can get them into trouble, and the 9 will not tolerate that kind of deception. When at their best, both have a strong desire to improve the world.',
  '9-9': 'A 9 with a 9 is considered an excellent relationship because they are both here to make this a better world, usually involved with humanitarian issues. When they join forces, they are very impressive. What could go wrong: the 9s mirror each other, so if they have a flaw, they magnify it in their partner. They have a chance for a love that runs so deep it transcends the merely physical.',
}

export function getCompatibility(a, b) {
  const key = a <= b ? `${a}-${b}` : `${b}-${a}`
  const level = getCompatLevel(a, b)
  const description = compatibilityDetails[key] || 'These two numbers create a unique dynamic worth exploring together.'
  return { level, description, summary: description.split('.')[0] + '.' }
}

export function getCompatibilityEmoji(level) {
  if (level === COMPATIBILITY_LEVEL.NATURAL_MATCH) return '💜💜💜'
  if (level === COMPATIBILITY_LEVEL.COMPATIBLE)    return '💜💜🤍'
  if (level === COMPATIBILITY_LEVEL.TOXIC)          return '🤍🤍🤍'
  return '💜🤍🤍'
}
