/**
 * Bulgarian wording for the Dublin programme.
 *
 * WORDS ONLY. Every number, date, price, age and name still comes from
 * dublin.ts, so the two languages can never disagree on a fact. If an item is
 * added to or removed from a list in dublin.ts (included, notIncluded,
 * excursions), update the matching list here in the same order – the build
 * fails loudly below if the lengths drift apart.
 */
import { dublin, type DurationOption } from './dublin';

const MONTHS_BG = ['януари', 'февруари', 'март', 'април', 'май', 'юни', 'юли', 'август', 'септември', 'октомври', 'ноември', 'декември'];

/** "7, 10 или 14 дни" */
export function durationOptionsLabelBg(durations: DurationOption[]): string {
  const days = durations.map(d => d.days);
  if (days.length === 0) return '';
  if (days.length === 1) return `${days[0]} дни`;
  return `${days.slice(0, -1).join(', ')} или ${days[days.length - 1]} дни`;
}

/** "юли" or "юли и август" */
export function startMonthsLabelBg(durations: DurationOption[]): string {
  const months = [...new Set(durations.flatMap(d => d.startDates).map(sd => Number(sd.split('/')[1])))].sort((a, b) => a - b);
  return months.map(m => MONTHS_BG[m - 1]).filter(Boolean).join(' и ');
}

/** "юли 2027" -> "Юли 2027", for labels that stand alone. */
export function capitalBg(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** "01/07" -> "1 юли" */
export function formatStartDateBg(date: string): string {
  const [day, month] = date.split('/').map(Number);
  return MONTHS_BG[month - 1] ? `${day} ${MONTHS_BG[month - 1]}` : date;
}

/** "2027-03-01" -> "1 март 2027 г." */
export function formatIsoDateBg(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS_BG[m - 1]} ${y} г.`;
}

/** "€1580", "€12 500" – Bulgarian convention: no separator in 4-digit numbers, a space from 5 digits. */
export function euroBg(n: number): string {
  return `€${n.toLocaleString('bg-BG')}`;
}

export function priceFromLabelBg(durations: DurationOption[]): string {
  return durations.length ? euroBg(Math.min(...durations.map(d => d.price))) : '';
}

const { venue, lessonsPerWeek, hoursPerWeek } = dublin;

/** Bulgarian spelling of a team name from dublin.ts; falls back to the name as written. */
const NAMES_BG: Record<string, string> = { Lenny: 'Лени', Lina: 'Лина' };
export const nameBg = (n?: string | null) => (n ? NAMES_BG[n] ?? n : '');
// One leader flies with the group (either), both stay for the whole programme.

// Same order as dublin.included. Lead – detail, split on " – " by the page.
export const includedBg: string[] = [
  `${hoursPerWeek} часа английски седмично – с квалифицирани преподаватели по английски, в групи по ниво след онлайн тест за определяне на нивото`,
  'Видим напредък – тест за ниво, електронни учебници и ученическо портфолио, плюс доклад в края на курса, сертификат за участие и церемония по завършване',
  `Груповите ръководители са с детето ви през цялото време – един от нас лети с всяка група от София, а двамата оставаме през цялата програма, с включени летищни трансфери в двете посоки. Дъблинчанин, който говори езика на града, и българка, която говори вашия`,
  'Грижа на място – отговорник за благосъстоянието на учениците и квалифициран медицински персонал, на място 24 часа в денонощието, както и координатори, които правят всеки ден активен и приятен',
  `Стаи със самостоятелна баня в истински университетски кампус – единични стаи, всяка със собствена баня, в ${venue.name}, в сърцето на Дъблин`,
  'Пълен пансион – всички хранения са включени, а по време на екскурзиите – предплатена карта за храна, за да избират сами къде да се нахранят',
  'Включени екскурзии – цялата програма от екскурзии за избрания престой, с включени трансфери, транспорт и билети',
  'Занимания през деня и вечерта – изкуство, спорт, кулинария и магии през деня; караоке, вечер на талантите, дискотеки и ирландски танци (céilí) вечер',
];

export const notIncludedBg: string[] = [
  'самолетни билети',
  'туристическа и медицинска застраховка',
  'джобни пари',
];

// Same order as dublin.excursions. Place names stay in English where that is
// what students will see on signs and tickets.
export const excursionsBg: { title: string; description: string }[] = [
  { title: 'Килкени', description: 'Пешеходна обиколка на град Килкени и замъка Килкени, с частен автобус. Входният билет за замъка е включен.' },
  { title: 'Хоут', description: 'Живописно рибарско селище върху ирландските скали, известно с традиционните си fish and chips. С градски транспорт, с придружители.' },
  { title: 'Джорджиански Дъблин', description: 'Пешеходна обиколка на джорджиански Дъблин и неговото добре запазено архитектурно наследство.' },
  { title: 'Катедралата „Св. Патрик"', description: 'Най-голямата църква в Ирландия и шедьовър на ирландската готика, основана до кладенеца, при който покровителят на страната е кръщавал новопокръстени около 450 г. Входният билет е включен.' },
  { title: "St Stephen's Green", description: 'Отдих в най-обичания викториански парк на Дъблин, в самото сърце на града.' },
  { title: "George's Street Arcade и Grafton Street", description: 'Покритата викторианска галерия, последвана от пазаруване на Grafton Street.' },
  { title: 'Temple Bar вечер', description: 'Един от най-старите и колоритни квартали на Дъблин, с вечеря в Hard Rock Cafe.' },
  { title: 'Музеят EPIC', description: 'Музеят на ирландската емиграция – какво всъщност означава да си ирландец. Входният билет е включен.' },
];

// Fail the build rather than show a Bulgarian page that is missing an item,
// or pairs one excursion's photo with another's description.
for (const [name, en, bg] of [
  ['included', dublin.included, includedBg],
  ['notIncluded', dublin.notIncluded, notIncludedBg],
  ['excursions', dublin.excursions ?? [], excursionsBg],
] as const) {
  if (en.length !== bg.length) {
    throw new Error(`dublin-bg.ts: ${name} has ${bg.length} Bulgarian entries but dublin.ts has ${en.length}. Update both together.`);
  }
}
