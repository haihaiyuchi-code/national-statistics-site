// NationAtlas — data. Every figure is a real published statistic, rounded for
// display. Population: United Nations World Population Prospects 2024.
// GDP (nominal, US$): IMF World Economic Outlook, October 2024. Life
// expectancy at birth: World Bank World Development Indicators 2023. Land
// area: World Bank WDI (km²). GDP per capita is computed here from GDP and
// population so the three figures always agree; density is computed the same
// way. Figures are rounded estimates — see #/sources for the full notes.
//
// Row: [ISO code, name, region, capital, population (millions, 2024),
//       GDP (US$ billions, 2024), life expectancy (years, 2023),
//       land area (km²)]
export const RAW = [
  ['IND', 'India', 'Asia', 'New Delhi', 1450.9, 3889, 67.7, 3287263],
  ['CHN', 'China', 'Asia', 'Beijing', 1419.0, 18743, 78.7, 9596961],
  ['USA', 'United States', 'North America', 'Washington, D.C.', 340.1, 29168, 78.4, 9833517],
  ['IDN', 'Indonesia', 'Asia', 'Jakarta', 283.5, 1402, 67.9, 1904569],
  ['PAK', 'Pakistan', 'Asia', 'Islamabad', 251.3, 373, 66.1, 881913],
  ['NGA', 'Nigeria', 'Africa', 'Abuja', 232.7, 199, 54.6, 923768],
  ['BRA', 'Brazil', 'South America', 'Brasília', 216.4, 2171, 75.9, 8514877],
  ['BGD', 'Bangladesh', 'Asia', 'Dhaka', 173.6, 437, 73.6, 147570],
  ['RUS', 'Russia', 'Europe', 'Moscow', 144.8, 2173, 72.5, 17098246],
  ['MEX', 'Mexico', 'North America', 'Mexico City', 131.9, 1848, 75.4, 1964375],
  ['ETH', 'Ethiopia', 'Africa', 'Addis Ababa', 129.7, 205, 66.9, 1104300],
  ['JPN', 'Japan', 'Asia', 'Tokyo', 124.5, 4026, 84.0, 377975],
  ['PHL', 'Philippines', 'Asia', 'Manila', 114.9, 461, 71.9, 300000],
  ['EGY', 'Egypt', 'Africa', 'Cairo', 113.0, 380, 70.7, 1010408],
  ['COD', 'DR Congo', 'Africa', 'Kinshasa', 109.3, 74, 62.4, 2344858],
  ['VNM', 'Vietnam', 'Asia', 'Hanoi', 100.7, 476, 74.6, 331212],
  ['IRN', 'Iran', 'Asia', 'Tehran', 90.6, 434, 75.1, 1648195],
  ['TUR', 'Türkiye', 'Asia', 'Ankara', 85.7, 1344, 77.2, 783562],
  ['DEU', 'Germany', 'Europe', 'Berlin', 84.6, 4659, 80.7, 357588],
  ['THA', 'Thailand', 'Asia', 'Bangkok', 71.7, 529, 76.4, 513120],
  ['GBR', 'United Kingdom', 'Europe', 'London', 69.2, 3565, 79.6, 242495],
  ['FRA', 'France', 'Europe', 'Paris', 66.5, 3052, 82.6, 551695],
  ['TZA', 'Tanzania', 'Africa', 'Dodoma', 66.1, 79, 66.7, 945087],
  ['ZAF', 'South Africa', 'Africa', 'Pretoria', 64.0, 404, 65.8, 1221037],
  ['ITA', 'Italy', 'Europe', 'Rome', 59.0, 2376, 83.1, 302073],
  ['KEN', 'Kenya', 'Africa', 'Nairobi', 55.3, 115, 62.5, 580876],
  ['MMR', 'Myanmar', 'Asia', 'Naypyidaw', 54.5, 72, 66.9, 676578],
  ['COL', 'Colombia', 'South America', 'Bogotá', 52.3, 417, 76.9, 1141748],
  ['KOR', 'South Korea', 'Asia', 'Seoul', 51.7, 1713, 83.5, 100210],
  ['SDN', 'Sudan', 'Africa', 'Khartoum', 50.5, 21, 65.9, 1886068],
  ['ESP', 'Spain', 'Europe', 'Madrid', 47.9, 1731, 84.0, 505992],
  ['DZA', 'Algeria', 'Africa', 'Algiers', 46.4, 263, 75.7, 2381741],
  ['ARG', 'Argentina', 'South America', 'Buenos Aires', 45.7, 632, 77.2, 2780400],
  ['CAN', 'Canada', 'North America', 'Ottawa', 40.1, 2242, 81.6, 9984670],
  ['UKR', 'Ukraine', 'Europe', 'Kyiv', 37.9, 190, 69.4, 603550],
  ['POL', 'Poland', 'Europe', 'Warsaw', 37.5, 915, 77.9, 312679],
  ['PER', 'Peru', 'South America', 'Lima', 34.3, 282, 75.7, 1285216],
  ['SAU', 'Saudi Arabia', 'Asia', 'Riyadh', 34.1, 1068, 78.7, 2149690],
  ['AUS', 'Australia', 'Oceania', 'Canberra', 26.7, 1789, 83.2, 7741220],
  ['CHL', 'Chile', 'South America', 'Santiago', 20.1, 330, 78.9, 756102],
  ['NLD', 'Netherlands', 'Europe', 'Amsterdam', 18.0, 1157, 81.9, 41865],
  ['NZL', 'New Zealand', 'Oceania', 'Wellington', 5.3, 259, 82.2, 270467],
  ['NOR', 'Norway', 'Europe', 'Oslo', 5.6, 579, 83.4, 323802],
  ['SGP', 'Singapore', 'Asia', 'Singapore', 6.0, 530, 83.9, 734],
  ['CHE', 'Switzerland', 'Europe', 'Bern', 8.9, 942, 84.2, 41277],
  ['QAT', 'Qatar', 'Asia', 'Doha', 3.0, 222, 79.5, 11586],
  ['LUX', 'Luxembourg', 'Europe', 'Luxembourg City', 0.7, 93, 82.6, 2586],
  ['ISL', 'Iceland', 'Europe', 'Reykjavík', 0.4, 33, 83.6, 103000],
];

export const REGIONS = ['All regions', 'Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'];

// World reference figures (same sources as above, same years).
export const WORLD = {
  populationBillion: 8.16, // UN WPP 2024
  gdpTrillion: 111.3, // IMF WEO Oct 2024
  lifeExpectancy: 73.3, // World Bank WDI 2023
  countries: 195, // UN member states
};

export const COUNTRIES = RAW.map(([code, name, region, capital, pop, gdp, life, area]) => ({
  code,
  name,
  region,
  capital,
  pop, // millions, 2024
  gdp, // US$ billions, 2024
  life, // years, 2023
  area, // km²
  gdpPc: Math.round((gdp * 1000) / pop), // US$ per person, computed
  density: Math.round((pop * 1e6) / area), // people per km², computed
}));

export function byCode(code) {
  return COUNTRIES.find((c) => c.code === (code || '').toUpperCase()) || null;
}

export function sortedBy(key, desc = true) {
  const list = [...COUNTRIES];
  list.sort((a, b) => (desc ? b[key] - a[key] : a[key] - b[key]));
  return list;
}

export function rankOf(code, key) {
  return sortedBy(key).findIndex((c) => c.code === code) + 1;
}

export function atlasTotals() {
  const pop = COUNTRIES.reduce((s, c) => s + c.pop, 0);
  const gdp = COUNTRIES.reduce((s, c) => s + c.gdp, 0);
  return {
    countries: COUNTRIES.length,
    popBillion: pop / 1000,
    popShare: pop / (WORLD.populationBillion * 1000),
    gdpTrillion: gdp / 1000,
    gdpShare: gdp / (WORLD.gdpTrillion * 1000),
  };
}

// ---- formatting ----
export function fmtPop(millions) {
  if (millions >= 1000) return `${(millions / 1000).toFixed(2)} bn`;
  if (millions >= 100) return `${Math.round(millions)} m`;
  if (millions >= 10) return `${millions.toFixed(1)} m`;
  return `${millions.toFixed(2)} m`;
}

export function fmtGdp(billions) {
  if (billions >= 1000) return `$${(billions / 1000).toFixed(2)} tn`;
  return `$${Math.round(billions)} bn`;
}

export function fmtMoney(n) {
  return `$${Math.round(n).toLocaleString('en-US')}`;
}

export function fmtArea(km2) {
  return `${Math.round(km2).toLocaleString('en-US')} km²`;
}

export function fmtLife(years) {
  return `${years.toFixed(1)} yrs`;
}

export function barWidth(value, max) {
  return Math.max(1.5, (value / max) * 100);
}
