/** Cities suggested in the route boxes, grouped by how busy the market is. */
const LIST = {
  3: ['Toronto, ON', 'Vancouver, BC', 'Calgary, AB', 'Montreal, QC'],
  2: ['Saskatoon, SK', 'Regina, SK', 'Edmonton, AB', 'Winnipeg, MB', 'Ottawa, ON', 'Mississauga, ON', 'Halifax, NS', 'Victoria, BC'],
  1: ['Prince Albert, SK', 'Moose Jaw, SK', 'Swift Current, SK', 'Yorkton, SK', 'North Battleford, SK', 'Red Deer, AB', 'Lethbridge, AB', 'Medicine Hat, AB', 'Fort McMurray, AB', 'Grande Prairie, AB', 'Brandon, MB', 'Kelowna, BC', 'Kamloops, BC', 'Surrey, BC', 'Hamilton, ON', 'London, ON', 'Kitchener, ON', 'Windsor, ON', 'Sudbury, ON', 'Thunder Bay, ON', 'Quebec City, QC', 'Moncton, NB', 'Fredericton, NB', 'Saint John, NB', 'Charlottetown, PE', 'St. John’s, NL', 'Whitehorse, YT', 'Yellowknife, NT'],
};

export const CITY_SUGGESTIONS = [...LIST[3], ...LIST[2], ...LIST[1]];

const tierOf = (city) => Number(Object.keys(LIST).find((t) => LIST[t].some((c) => c.split(',')[0].toLowerCase() === city.trim().toLowerCase())) || 1);

/** "Saskatoon, SK" -> { city: 'Saskatoon', province: 'SK' }. Province is left blank if not recognised. */
export function parsePlace(text, provinceCodes) {
  const [city = '', region = ''] = String(text).split(',').map((s) => s.trim());
  const code = region.toUpperCase();
  return { city, province: provinceCodes.includes(code) ? code : '' };
}

/** Crew set-ups a customer can ask for. These are preferences, not live availability. */
const CREWS = [
  { name: '2 movers + 16 ft truck', best: 'Studios and 1-bedroom homes' },
  { name: '3 movers + 20 ft truck', best: '2–3 bedroom homes' },
  { name: '4 movers + 26 ft truck', best: 'Large homes and offices' },
  { name: 'Packing team + loaders', best: 'We pack, load and unpack' },
  { name: 'Heavy-item crew', best: 'Pianos, safes and gym equipment' },
  { name: 'Move + storage', best: 'Gaps between move-out and move-in' },
  { name: 'Loading help only', best: 'You bring the truck' },
];

/** 3 options for most routes, 5 or 7 when either end is a busier city. */
export function crewOptions(fromCity, toCity) {
  const tier = Math.max(tierOf(fromCity), tierOf(toCity));
  return CREWS.slice(0, tier === 3 ? 7 : tier === 2 ? 5 : 3);
}
