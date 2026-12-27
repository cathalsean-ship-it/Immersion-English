/**
 * Duolingo English Test (DET) page – the facts and figures, in one place.
 *
 * Every number on /duolingo-english-test and /bg/duolingo-english-test renders
 * from here, so the two language versions cannot disagree. Do not type a
 * figure into either template.
 *
 * Sources, checked November 2026:
 *  - Duolingo's "Top Accepting Programs" PDF (checked 27 Dec 2026): ~6,500 accepting
 *    programmes in more than 100 countries; 14 of 18 institutions in Ireland.
 *    Say programmes, not institutions, with this figure.
 *  - DET Global Partner Network brochure (Apr 2026): results within 2 days, unlimited free score sending. Free 24-hour priority
 *    results for invite-code students start at Member level; Immersion English
 *    is at Starter level (Lina, 13 Nov 2026), so the site does not promise them.
 *  - englishtest.duolingo.com security page: session recorded via computer,
 *    phone camera, microphone, keyboard and mouse; human proctors with AI
 *    review every session; test cancelled if another app is opened.
 *  - DET blog, "How is the Duolingo English Test scored": 10–160 in 5-point
 *    steps, subscores for reading, writing, listening and speaking.
 *  - DET blog, secondary camera set-up: a smartphone is required.
 *  - britishcouncil.bg (12 Nov 2026): IELTS Academic €271, Cambridge C1
 *    Advanced €248, IELTS results 1–5 days on computer, 6–8 days online.
 *    The comparison does not name the provider, on the site owner's instruction.
 */

export const det = {
  /** Official price, the same in every country (tax may be added at checkout). */
  priceUsd: 70,
  /** Rounded euro equivalent shown on the page. */
  priceEurApprox: 60,
  programmes: '6,500',
  programmesBg: '6500',
  countries: 100,
  irelandAccepting: 14,
  irelandTotal: 18,
  resultsDays: 2,
  testMinutes: 60,
  daysToTakeAfterPurchase: 21,
  scoreMin: 10,
  scoreMax: 160,
  validityYears: 2,
  ukUniversities: '130',
  /** Our DET Global Partner Network invite link. Tests bought through it count as our referrals. */
  inviteCode: 'PI5DQQ5K',
  inviteUrl: 'https://englishtest.duolingo.com/invite/PI5DQQ5K',
  appDownloadUrl: 'https://englishtest.duolingo.com/mdownload',
  /** Our GPN tier is Starter (<10 referrals a year), so no free priority results or referral coupons – those start at Member. We may still use the Member network badge (Lina, 13 Nov 2026). */
  partnerLevel: 'Starter',
  /** Test structure, from Duolingo's official test taker guide (Nov 2026). */
  format: { setupMin: 5, adaptiveMin: 45, samplesMin: 10, writingSampleMin: '3–5', speakingSampleMin: '1–3' },
  /** Question types by skill, as named in the official guide. English names on both pages – that is what students see on screen. */
  questionTypes: {
    reading: ['Read and Select', 'Fill in the Blanks', 'Read and Complete', 'Interactive Reading'],
    listening: ['Listen and Type', 'Interactive Listening'],
    writing: ['Write About the Photo', 'Interactive Writing', 'Writing Sample'],
    speaking: ['Speak About the Photo', 'Read, Then Speak', 'Interactive Speaking', 'Speaking Sample'],
  },
  /**
   * Roughly how many of each question type a test taker sees, from the Official
   * Guide for Test Takers 2026 and the DET Handbook (Part 1, test structure). Every test is
   * different, so these are typical ranges, not fixed numbers.
   */
  questionCounts: {
    'Read and Select': { en: '15–18 words', bg: '15–18 думи' },
    'Fill in the Blanks': { en: '6–9 sentences', bg: '6–9 изречения' },
    'Read and Complete': { en: '3–6 passages', bg: '3–6 текста' },
    'Interactive Reading': { en: '2 sets of 6 questions', bg: '2 серии по 6 въпроса' },
    'Listen and Type': { en: '6–9 sentences', bg: '6–9 изречения' },
    'Interactive Listening': { en: '2 sets of 8–10 questions + a summary (only the Listen and Respond questions adapt)', bg: '2 серии по 8–10 въпроса + резюме (адаптивни са само въпросите Listen and Respond)' },
    'Write About the Photo': { en: '3 photos', bg: '3 снимки' },
    'Interactive Writing': { en: '1 set of 2 questions', bg: '1 серия от 2 въпроса' },
    'Writing Sample': { en: '1 longer answer', bg: '1 по-дълъг отговор' },
    'Speak About the Photo': { en: '1 photo', bg: '1 снимка' },
    'Read, Then Speak': { en: '1 prompt', bg: '1 тема' },
    'Interactive Speaking': { en: '1 set of 6–8 questions', bg: '1 серия от 6–8 въпроса' },
    'Speaking Sample': { en: '1 longer answer', bg: '1 по-дълъг отговор' },
  } as Record<string, { en: string; bg: string }>,
  /** Question types whose difficulty adapts to the test taker (DET Handbook, Part 1).
   *  Interactive Listening is left out: per the DET Scoring Guide for Teachers (2026),
   *  only its Listen and Respond questions adapt; Listen and Complete and Summarize
   *  the Conversation do not. Its count line below says so. */
  adaptiveTypes: ['Read and Select', 'Fill in the Blanks', 'Read and Complete', 'Listen and Type', 'Interactive Reading', 'Interactive Speaking'],
  /**
   * DET score against IELTS Academic and CEFR, from Duolingo's official score
   * comparison chart (englishtest.duolingo.com/prepare/scores, Nov 2026).
   * `typical` marks the range many universities ask for (105–125).
   */
  concordance: [
    { det: '160', ielts: '8.5–9', cefr: 'C2' },
    { det: '155', ielts: '8', cefr: 'C2' },
    { det: '150', ielts: '8', cefr: 'C1' },
    { det: '140–145', ielts: '7.5', cefr: 'C1' },
    { det: '130–135', ielts: '7', cefr: 'C1' },
    { det: '120–125', ielts: '6.5', cefr: 'B2', typical: true },
    { det: '105–115', ielts: '6', cefr: 'B2', typical: true },
    { det: '100', ielts: '5.5', cefr: 'B2' },
    { det: '95', ielts: '5.5', cefr: 'B1' },
    { det: '80–90', ielts: '5', cefr: 'B1' },
    { det: '65–75', ielts: '4.5', cefr: 'B1' },
    { det: '60', ielts: '4', cefr: 'B1' },
    { det: '10–55', ielts: '0–4', cefr: 'A1–A2' },
  ],
  /** Typical university requirement. A guide only – each programme sets its own. */
  typicalAsk: '105–125',
  scoresUrl: 'https://englishtest.duolingo.com/prepare/scores',
  // Lenny's title as confirmed by Lina (17 Nov 2026), on both language versions.
  trainerTitle: { en: 'Certified Duolingo English Test (DET) trainer', bg: 'Сертифициран обучител за Duolingo English Test (DET)' },
};

/** The other tests in the comparison table. Prices are this provider's in Sofia. */
export const otherTests = {
  ieltsAcademicEur: 271,
  cambridgeC1Eur: 248,
};
