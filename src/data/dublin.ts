/**
 * Dublin Summer 2027 — single source of truth.
 *
 * Immersion English is a BOOKING AGENT for MLA (Move Language Ahead) and
 * accompanies its own group to MLA's summer centre at the National College of
 * Ireland. It does not run, teach, or accommodate the programme.
 *
 * RULES FOR THIS FILE
 * 1. `null` means MLA has not confirmed the 2027 value. Templates must render a
 *    TODO comment for a null field — never a placeholder, never `0`, never an
 *    empty string that leaves a dangling label, and never a carried-over
 *    UCD-era figure.
 * 2. Do not populate a null field from the 2026 catalogue, from the old UCD
 *    programme, or from an estimate. It gets filled in from MLA's written 2027
 *    confirmation or it stays null.
 */

export interface Excursion {
  title: string;
  description: string;
  /** 'full-day' | 'half-day' — per MLA's published programme, not ours. */
  duration: 'full-day' | 'half-day';
  /** Which stay lengths (days) include this excursion. MLA's 2027 brochure
   *  gives the 10-day and 14-day stays different excursion lists. */
  stays: number[];
  image?: string;
}

export interface DublinProgramme {
  year: number;
  provider: {
    brand: string;
    legalEntity: string;
    termsUrl: string | null;
    safeguardingUrl: string | null;
  };
  venue: {
    name: string;
    shortName: string;
    city: string;
    area: string;
    street: string;
    postcode: string;
    country: string;
    /** Luas stop serving the campus. */
    transit: string;
    /** Query string for a Google Maps embed. No API key needed. */
    mapsQuery: string;
  };
  ages: { min: number; max: number };
  classSize: { average: number; maximum: number };
  lessonsPerWeek: number;
  hoursPerWeek: number;
  /** Fixed-length options (10 and 14 days since 23 Oct 2026; a 7-day option was dropped).
   *  Each carries its own retail price and its own 2027 start dates — MLA
   *  prices and dates both vary by length, so they can't be shared fields. */
  durations: {
    days: number;
    nights: number;
    /** Retail price per student, EUR. Immersion English's own decision —
     *  separate from MLA's net rate, which never appears publicly. */
    price: number;
    /** DD/MM, 2027. Source: MLA's NCI centre start-date schedule, Oct 2026. */
    startDates: string[];
    /** Family payment schedule, EUR. Deposit (non-refundable, at booking) and
     *  second instalment; the balance is price minus both (see paymentPlan). */
    deposit: number;
    secondInstalment: number;
  }[];
  price: {
    currency: string;
    /** ISO dates. Deposit is due at booking. */
    secondInstalmentDue: string;
    balanceDue: string;
  };
  securityDeposit: { currency: string; amount: number };
  /** Family cancellation terms. Day counts are before the student's start
   *  date, set five days earlier than MLA's own 60/30-day charges so a
   *  cancellation can be passed on to MLA before its charge rises. */
  cancellation: {
    halfChargeFromDays: number;
    fullChargeFromDays: number;
    substitutionBy: string;      // ISO
    refundWithinDays: number;
    latePaymentGraceDays: number;
  };
  /**
   * Applies to Bulgarian passport holders only. Bulgaria is an EU member
   * state; Ireland grants free movement to EU citizens for tourism and
   * short study stays, so no visa applies to this group. MLA's own T&Cs
   * reference a C-Visa (Ireland) process, but that applies to non-EU
   * nationals — do not imply it's relevant to our students.
   */
  visaRequired: boolean;
  /** "DD/MM" start of a second group that opens only if the advertised
   *  one fills; shown as a "places are limited" note. null = no note. */
  secondGroupStart: string | null;
  /** Sourced from MLA's price list T&Cs: "Medical Staff provided with a minimum
   *  of 200 students on site." Applies to the centre overall, not exclusively
   *  to our group — phrase copy accordingly. */
  medicalStaff: string;
  included: string[];
  notIncluded: string[];
  excursions: Excursion[] | null;
  groupLeader: {
    name: string;
    role: string;
    credential: string | null;
    teaches: boolean;
    /** Where the group leader joins the students, when travelsFromSofia is
     *  false. Unused while travelsFromSofia is true — kept for if that ever
     *  changes back. */
    meetsAt: string;
    /** True: the group leader(s) fly out from Sofia with the students and
     *  fly home with them too. Confirmed by the site owner, 13 Oct 2026 —
     *  this is how the trip actually runs. Render via groupLeaderTravelPhrase
     *  / groupLeaderTravelPhraseGerund rather than hardcoding either claim. */
    travelsFromSofia: boolean;
  };
  /** The second adult with the group in Dublin. Name withheld by design —
   *  described by role only. Null if no second chaperone is confirmed. */
  secondChaperone: { name: string | null; role: string } | null;
  /** Confirmed to cover classes. Residence + evening activities NOT yet confirmed. */
  ageGroupingScope: {
    classes: boolean;
    residence: boolean | null;
    eveningActivities: boolean | null;
  };
}

/** Shape of one entry in `dublin.durations`. */
export type DurationOption = DublinProgramme['durations'][number];

/**
 * Human-readable list of the available lengths, e.g. "7, 10 or 14 days".
 * Derived here so templates never re-implement it.
 */
export function durationOptionsLabel(durations: DurationOption[]): string {
  const days = durations.map(d => d.days);
  if (days.length === 0) return '';
  if (days.length === 1) return `${days[0]} days`;
  return `${days.slice(0, -1).join(', ')} or ${days[days.length - 1]} days`;
}

/** Deposit, second instalment and balance for one duration option. */
export function paymentPlan(d: DurationOption) {
  const balance = d.price - d.deposit - d.secondInstalment;
  if (balance <= 0) throw new Error(`dublin.ts: payment plan for ${d.days} days does not add up`);
  return { deposit: d.deposit, secondInstalment: d.secondInstalment, balance };
}

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2027-03-01" -> "1 March 2027" */
export function formatIsoDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS_EN[m - 1]} ${y}`;
}

/**
 * For each 2027 start date: the first day the 50% and the 100% cancellation
 * charges apply. Derived from dublin.cancellation so the terms page can never
 * disagree with the day counts.
 */
export function cancellationSchedule(p: DublinProgramme = dublin) {
  const iso = (dt: Date) => dt.toISOString().slice(0, 10);
  const starts = [...new Set(p.durations.flatMap(d => d.startDates))]
    .map(sd => { const [d, m] = sd.split('/').map(Number); return new Date(Date.UTC(p.year, m - 1, d)); })
    .sort((a, b) => a.getTime() - b.getTime());
  const minus = (dt: Date, n: number) => new Date(dt.getTime() - n * 86400000);
  return starts.map(start => ({
    start: iso(start),
    halfFrom: iso(minus(start, p.cancellation.halfChargeFromDays)),
    fullFrom: iso(minus(start, p.cancellation.fullChargeFromDays)),
    days: p.durations.filter(d => d.startDates.some(sd => {
      const [dd, mm] = sd.split('/').map(Number);
      return dd === start.getUTCDate() && mm === start.getUTCMonth() + 1;
    })).map(d => d.days),
  }));
}

/** Lowest and highest retail price across the duration options, e.g. "€1,680–€3,150". */
export function priceRangeLabel(durations: DurationOption[]): string {
  if (durations.length === 0) return '';
  const prices = durations.map(d => d.price);
  const lo = Math.min(...prices);
  const hi = Math.max(...prices);
  const fmt = (n: number) => `€${n.toLocaleString('en-IE')}`;
  return lo === hi ? fmt(lo) : `${fmt(lo)}–${fmt(hi)}`;
}

/** Lowest retail price across the duration options, e.g. "€1,680". */
export function priceFromLabel(durations: DurationOption[]): string {
  if (durations.length === 0) return '';
  return `€${Math.min(...durations.map(d => d.price)).toLocaleString('en-IE')}`;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Month name(s) the start dates fall in, e.g. "July" or "July & August". */
export function startMonthsLabel(durations: DurationOption[]): string {
  const months = [...new Set(durations.flatMap(d => d.startDates).map(sd => Number(sd.split('/')[1])))].sort((a, b) => a - b);
  return months.map(m => MONTH_NAMES[m - 1]).filter(Boolean).join(' & ');
}

/** Formats a "DD/MM" start date as "D Month", e.g. "01/07" -> "1 July". */
export function formatStartDate(date: string): string {
  const [day, month] = date.split('/').map(Number);
  const monthName = MONTH_NAMES[month - 1];
  return monthName ? `${day} ${monthName}` : date;
}

/**
 * Which duration option is the best deal per day — also the one with the
 * strongest margin for us (see the MLA pricing calculator: price-per-day and
 * profit margin both increase with duration under MLA's 2027 net rates, so
 * this one figure honestly serves both purposes). Used to highlight a single
 * card on the pricing section rather than presenting three undifferentiated
 * options.
 */
export function bestValueDuration(durations: DurationOption[]): DurationOption | null {
  // One option on its own isn't a "best value" — only flag one among several.
  if (durations.length < 2) return null;
  return durations.reduce((best, d) => (d.price / d.days < best.price / best.days ? d : best));
}

/** The excursions included in one stay length. */
export function excursionsFor(p: DublinProgramme, days: number): Excursion[] {
  return (p.excursions ?? []).filter(e => e.stays.includes(days));
}

/** True when an excursion is in every offered stay length. */
export function inAllStays(p: DublinProgramme, e: Excursion): boolean {
  return p.durations.every(d => e.stays.includes(d.days));
}

type GroupLeader = DublinProgramme['groupLeader'];

/**
 * How the group leader(s) get the students to Dublin and back, as a finite
 * verb phrase — e.g. "travel with the group from Sofia to Dublin and back".
 * Base form throughout (not "travels"/"meets"), matching the site's existing
 * voice when a second chaperone's name is appended before this phrase.
 */
export function groupLeaderTravelPhrase(groupLeader: GroupLeader): string {
  return groupLeader.travelsFromSofia
    ? 'travels with the group from Sofia to Dublin and back'
    : `meets the group at ${groupLeader.meetsAt}`;
}

/** Gerund form of the above, e.g. "travelling with the group from Sofia to
 *  Dublin and back" — for use mid-sentence ("X, travelling with... and..."). */
export function groupLeaderTravelPhraseGerund(groupLeader: GroupLeader): string {
  return groupLeader.travelsFromSofia
    ? 'travelling with the group from Sofia to Dublin and back'
    : `meeting the group at ${groupLeader.meetsAt}`;
}

export const dublin: DublinProgramme = {
  year: 2027,

  provider: {
    brand: 'MLA – Move Language Ahead',
    // Retained in the data only. Site owner's instruction, Aug 2026: the
    // contracting-entity wording is off the site for now. Nothing renders this.
    legalEntity: 'Vision Language Academy Ltd',
    // TODO: awaiting MLA 2027 confirmation — no URL supplied in the approved copy.
    termsUrl: null,
    // TODO: awaiting MLA 2027 confirmation — no URL supplied in the approved copy.
    safeguardingUrl: null,
  },

  // Address verified against ncirl.ie and the IFSC business directory, Aug 2026.
  // The campus is two buildings — Mayor Square and Spencer Dock — about 300m apart.
  venue: {
    name: 'National College of Ireland',
    shortName: 'NCI',
    city: 'Dublin',
    area: 'Dublin Docklands',
    street: 'Mayor Street, IFSC',
    postcode: 'D01 K6W2',
    country: 'Ireland',
    transit: 'Mayor Square – NCI (Luas Red Line)',
    mapsQuery: 'National College of Ireland, Mayor Street, IFSC, Dublin 1, D01 K6W2',
  },

  // This is the age range of the IMMERSION ENGLISH GROUP, not the centre's limit.
  // MLA's catalogue (Junior Programmes 2026, p.44) lists the NCI centre as taking
  // ages 12-20, and the approved copy said 12-20 as well. Narrowed to 12-17 on the
  // site owner's instruction — a narrower group inside a wider centre is a normal
  // arrangement, but it means copy must describe OUR group and must not state this
  // as the centre's own age limit, which would be false.
  ages: { min: 12, max: 17 },
  classSize: { average: 13, maximum: 18 },
  lessonsPerWeek: 20,
  hoursPerWeek: 15,
  // Replaces the old single fixed two-week stay. MLA's NCI centre sells 1-4
  // weeks; Immersion English offers two of those lengths as fixed packages.
  // Each option's price and 2027 start dates are set here — the two line up
  // with each other, so check both together if either changes.
  //
  // PRICING: retail prices are Immersion English's own cost-plus decision —
  // MLA's 2027 Standard (non-early-bird) net rate per student, plus the paid
  // group-leader surcharge (one of two leaders, 70% of net rate — MLA gives
  // one free place at 12+ students) and return airport transfers for the
  // whole travelling party, marked up to a ~26% target margin at 12 students.
  // Set 13 Oct 2026; 10-day raised to €2,390 on 22 Oct 2026 (14-day
  // unchanged at €3,150). The 7-day option (€1,680) was dropped by site
  // owner's instruction, 23 Oct 2026.
  // Families book and pay for their own flights — not
  // included in these prices; only the two group leaders' flights are an
  // Immersion English cost, already folded into the margin above.
  //
  // DATES: MLA's confirmed NCI start-date schedule for Summer 2027, supplied
  // 13 Oct 2026. The 14-day dates are shared with MLA's 21-day option, which
  // Immersion English does not offer.
  //
  // Narrowed to July-only dates by site owner's instruction, 13 Oct 2026, to
  // keep the group leaders' own flight bookings to one cost-effective month
  // rather than scattering trips across June and August too. MLA's full
  // schedule also included 17/06, 24/06 (14-day only) and 03/08, 10/08
  // (7/10/14-day) — dropped here, not MLA's full offering.
  //
  // Narrowed to 01/07, 14/07 and 21/07 by site owner's instruction, 13 Oct
  // 2026, superseding an intermediate 01/07, 13/07, 22/07 set from earlier
  // the same day — still while the group-leader flight schedule is worked
  // out. 10-day has only 01/07 from this set: MLA's confirmed 2027 10-day
  // start dates are 01/07, 13/07, 22/07 only — 14/07 and 21/07 were never
  // valid 10-day starts, so they're not available here, not just unoffered.
  //
  // Narrowed to a single group, 14-day from 14/07, by site owner's
  // instruction, 7 Dec 2026: one date fills one group to MLA's 12-student
  // free-leader threshold instead of splitting bookings across three dates.
  // A second 14-day group from 21/07 opens only if this one fills — add
  // '21/07' back to startDates then. The 10-day option (€2,390, 01/07 only)
  // goes with the 01/07 date: 14/07 is not a valid MLA 10-day start.
  durations: [
    {
      days: 14,
      nights: 13,
      price: 3150,
      startDates: ['14/07'],
      deposit: 600,
      secondInstalment: 1000,
    },
  ],

  price: {
    currency: 'EUR',
    // Agreed with Lina, 23 Oct 2026. The deposit covers MLA's 20% deposit plus
    // Immersion English's own non-refundable commitments (leader place share,
    // leader flights) even for a small group of 8. 1 May leaves about three
    // weeks before MLA's own final-payment deadlines (20 May / 2 June 2027).
    secondInstalmentDue: '2027-03-01',
    balanceDue: '2027-05-01',
  },

  // Confirmed in the approved copy.
  securityDeposit: { currency: 'EUR', amount: 50 },

  // Site owner, 7 Dec 2026: advertise 14/07 only; open 21/07 if it fills.
  secondGroupStart: '21/07',

  // Agreed with Lina, 24 Oct 2026. MLA 2027 T&Cs: 20% deposit non-refundable,
  // 50% charge 60–31 days before departure, 100% from 30 days. Ours run five
  // days ahead of MLA's so a cancellation reaches MLA before its charge rises.
  cancellation: {
    halfChargeFromDays: 65,
    fullChargeFromDays: 35,
    substitutionBy: '2027-05-01',
    refundWithinDays: 14,
    latePaymentGraceDays: 7,
  },
  visaRequired: false,
  medicalStaff: 'Qualified medical staff on site 24 hours a day.',

  // Order and wording reworked 23 Oct 2026 (owner approved): grouped by theme –
  // learning, care, living, fun. Airport transfers folded into group leaders.
  included: [
    '15 hours of English classes a week – with qualified English teachers, in classes placed by level after an online placement test',
    'Progress you can see – placement test, eBooks and student portfolio, plus an end-of-course report, certificate of attendance and graduation ceremony',
    'Your group leaders, all the way – one of us flies with every group from Sofia, and both of us stay for the whole programme, with return airport transfers included. An Irish teacher who knows Dublin well, and a Bulgarian who speaks your language',
    'Wellbeing on site – a dedicated Welfare Manager and qualified medical staff, on site 24 hours a day, plus student coordinators to keep every day active and friendly',
    'En-suite rooms on a real college campus – single rooms, each with its own bathroom, at the National College of Ireland, ten minutes\' walk from the city centre',
    'Full board – every meal included, plus a prepaid meal card on excursions so they can choose where to eat',
    'Excursions included – the full excursion programme for your length of stay, with transport and tickets covered',
    'Activities, day and night – art, sports, kitchen and magic by day; karaoke, talent shows, discos and an Irish céilí dance by night',
  ],

  notIncluded: [
    'Flights',
    'Travel and medical insurance',
    'Personal spending',
  ],

  // SOURCE: MLA "Junior Programmes 2027 – Dublin | Galway & Dublin" brochure,
  // received 2 Dec 2026 ("Excursions · Dublin"). Supersedes the Oct 2026
  // centre profile. The brochure lists excursions per stay length:
  //   10 days: Howth (full day, public transport) + four half days – Georgian
  //            walking tour, St Patrick's, St Stephen's Green, George's Street
  //            Arcade & Grafton Street.
  //   14 days: all of the above, plus Kilkenny & Kilkenny Castle (full day,
  //            private coach), Temple Bar by night with dinner at the Hard Rock
  //            Cafe, and the EPIC Museum – six half days in all.
  // St Stephen's Green and Temple Bar are now separate half days (they were one
  // in the Oct 2026 profile).
  //
  // Note for anyone tempted to re-add the old cards: Trinity College, the Book of
  // Kells, Dublin Castle, Glendalough, the Wicklow Mountains, Dublin Zoo and
  // Dundrum are NOT on MLA's list.
  excursions: [
    {
      title: 'Kilkenny',
      description:
        'A walking tour of Kilkenny city and Kilkenny Castle, travelling by private coach. Castle entrance ticket included.',
      duration: 'full-day',
      stays: [14],
      image: '/kilkenny.webp',
    },
    {
      title: 'Howth',
      description:
        "Sea cliffs and a working fishing harbour north of Dublin, known for its traditional fish and chips. By public transport, with staff.",
      duration: 'full-day',
      stays: [10, 14],
      image: '/howth-cliff-walk.webp', // Lina's own photo – Baily Lighthouse from the Howth Cliff Walk
    },
    {
      title: 'Georgian Walking Tour',
      description:
        'Discover Georgian Dublin, with its well-preserved architectural heritage.',
      duration: 'half-day',
      stays: [10, 14],
      image: '/georgian-walking-tour.webp',
    },
    {
      title: "St Patrick's Cathedral",
      description:
        "Ireland's largest church and a masterpiece of Irish Gothic, founded near the well where the patron saint of Ireland baptised converts around 450 AD. Entrance ticket included.",
      duration: 'half-day',
      stays: [10, 14],
      image: '/st-patricks-cathedral.webp',
    },
    {
      title: "St Stephen's Green",
      description:
        "Time out in Dublin's best-loved Victorian park, right in the heart of the city.",
      duration: 'half-day',
      stays: [10, 14],
      image: '/st-stephens-green.webp',
    },
    {
      title: "George's Street Arcade & Grafton Street",
      description:
        'The covered Victorian arcade, followed by shopping on Grafton Street.',
      duration: 'half-day',
      stays: [10, 14],
      image: '/grafton-street.webp',
    },
    {
      title: 'Temple Bar by night',
      description:
        "One of Dublin's oldest and liveliest districts, with dinner at the Hard Rock Cafe.",
      duration: 'half-day',
      stays: [14],
      image: '/dublin-street.webp', // city-centre street with bunting; no Temple Bar photo yet
    },
    {
      title: 'EPIC Museum',
      description:
        'The Irish Emigration Museum, which tells the story of the Irish who left and where they went. Entrance ticket included.',
      duration: 'half-day',
      stays: [14],
      image: '/epic-museum.webp',
    },
  ],

  groupLeader: {
    name: 'Lenny',
    role: 'Group leader',
    // Trust/credibility signal only — see `teaches` below. He is Cambridge
    // CELTA-qualified, but that is not the same claim as teaching this
    // programme's classes, which belong to the centre's own teaching team.
    credential: 'Cambridge CELTA-qualified',
    // Immersion English does not teach on this programme. MLA's centre staff do.
    // No template may render a teaching claim for Dublin. This is always false.
    teaches: false,
    // CORRECTED 13 Oct 2026, site owner's instruction: he and the second
    // chaperone DO fly out with the students from Sofia and fly home with
    // them too. This reverses the Aug 2026 note that used to be here — that
    // was wrong. Render via groupLeaderTravelPhrase / groupLeaderTravelPhraseGerund.
    travelsFromSofia: true,
    // Unused while travelsFromSofia is true.
    meetsAt: 'Dublin Airport',
  },

  // Name added by site owner's instruction, 29 Aug 2026, superseding the earlier
  // "withheld — described by role only". Everywhere except the "who do I call"
  // FAQ still renders .role rather than .name, so filling this in changed
  // exactly one sentence. dublin-summer-2027/index.astro also hardcodes "Lenny
  // and Lina" and now agrees with this data; that literal could be interpolated
  // from here rather than typed.
  secondChaperone: {
    name: 'Lina',
    role: 'Native Bulgarian speaker',
  },

  ageGroupingScope: {
    classes: true,
    // TODO: awaiting MLA 2027 confirmation — written confirmation requested that
    // age grouping extends beyond classes.
    residence: null,
    eveningActivities: null,
  },
};

export default dublin;
