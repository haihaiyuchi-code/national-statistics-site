// NationAtlas — views. One function per hash route; each returns the page's
// HTML string. All figures come from data.js; every figure on screen names
// its source and year in the page footer or beside the figure (see Sources).
import {
  COUNTRIES,
  REGIONS,
  WORLD,
  atlasTotals,
  barWidth,
  byCode,
  fmtArea,
  fmtGdp,
  fmtLife,
  fmtMoney,
  fmtPop,
  rankOf,
  sortedBy,
} from './data.js';

const SRC_NOTE = 'Population: UN WPP 2024 · GDP: IMF WEO Oct 2024 · Life expectancy: World Bank WDI 2023 · Area: World Bank WDI';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function countryLink(c) {
  return `<a href="#/country/${c.code}">${esc(c.name)}</a>`;
}

function barRows(list, key, format, max) {
  const top = max || list[0][key];
  return list
    .map(
      (c, i) => `<li class="bar-row"><span class="bar-rank">${i + 1}</span>
        <span class="bar-name">${countryLink(c)}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${barWidth(c[key], top).toFixed(1)}%"></span></span>
        <span class="bar-value">${format(c[key])}</span></li>`,
    )
    .join('');
}

function statCard(label, value, sub) {
  return `<div class="stat-card"><div class="stat-label">${label}</div>
    <div class="stat-value">${value}</div><div class="stat-sub">${sub}</div></div>`;
}

export function overview() {
  const t = atlasTotals();
  const topPop = sortedBy('pop').slice(0, 10);
  const topGdp = sortedBy('gdp').slice(0, 10);
  const richest = sortedBy('gdpPc').slice(0, 5);
  const longest = sortedBy('life').slice(0, 5);
  return `
  <section class="hero">
    <h1>Every country, in numbers.</h1>
    <p class="lede">NationAtlas puts the national statistics that matter — population, GDP,
    income per person, life expectancy and land area — for ${t.countries} countries
    on one site, with every figure sourced and dated. No sign-up, no tracking,
    everything runs in your browser.</p>
    <form class="hero-search" id="hero-search" action="#/countries">
      <label for="hero-q">Find a country</label>
      <input id="hero-q" name="q" type="search" placeholder="Try “Japan”, “Kenya” or “Brazil”…" autocomplete="off">
      <button type="submit">Search</button>
    </form>
    <div class="hero-stats">
      ${statCard('World population', `${WORLD.populationBillion.toFixed(2)} bn`, 'UN WPP 2024')}
      ${statCard('World GDP', `$${WORLD.gdpTrillion.toFixed(1)} tn`, 'IMF WEO Oct 2024')}
      ${statCard('Countries in this atlas', String(t.countries), `${(t.popShare * 100).toFixed(0)}% of all people on Earth`)}
      ${statCard('World life expectancy', fmtLife(WORLD.lifeExpectancy), 'World Bank WDI 2023')}
    </div>
  </section>
  <section class="panel-grid">
    <div class="panel">
      <h2>Most people <span class="panel-sub">Population, 2024 · UN</span></h2>
      <ol class="bars">${barRows(topPop, 'pop', fmtPop)}</ol>
      <p class="panel-link"><a href="#/countries?sort=pop">See all ${t.countries} countries →</a></p>
    </div>
    <div class="panel">
      <h2>Biggest economies <span class="panel-sub">GDP, 2024 · IMF</span></h2>
      <ol class="bars">${barRows(topGdp, 'gdp', fmtGdp)}</ol>
      <p class="panel-link"><a href="#/countries?sort=gdp">See all ${t.countries} countries →</a></p>
    </div>
  </section>
  <section class="panel-grid">
    <div class="panel">
      <h2>Richest per person <span class="panel-sub">GDP per capita, 2024 · IMF</span></h2>
      <ol class="bars">${barRows(richest, 'gdpPc', fmtMoney)}</ol>
    </div>
    <div class="panel">
      <h2>Longest lives <span class="panel-sub">Life expectancy, 2023 · World Bank</span></h2>
      <ol class="bars">${barRows(longest, 'life', fmtLife)}</ol>
    </div>
  </section>
  <section class="panel">
    <h2>Compare any two countries</h2>
    <p>India vs China? Norway vs the United States? Pick two countries and see
    population, GDP, income, life expectancy and area side by side.</p>
    <p class="panel-link"><a href="#/compare">Open the comparison tool →</a></p>
  </section>
  <p class="src-line">${SRC_NOTE}. Figures rounded; see <a href="#/sources">Sources &amp; method</a>.</p>`;
}

export function countriesPage(query, region, sortKey) {
  const q = (query || '').trim().toLowerCase();
  let list = [...COUNTRIES];
  if (q) list = list.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase() === q || c.capital.toLowerCase().includes(q));
  if (region && region !== 'All regions') list = list.filter((c) => c.region === region);
  const desc = sortKey !== 'name' && sortKey !== 'region';
  list.sort((a, b) => {
    if (sortKey === 'name') return a.name.localeCompare(b.name);
    if (sortKey === 'region') return a.region.localeCompare(b.region) || b.pop - a.pop;
    return desc ? b[sortKey] - a[sortKey] : a[sortKey] - b[sortKey];
  });
  const regionOptions = REGIONS.map((r) => `<option${r === region ? ' selected' : ''}>${r}</option>`).join('');
  const sorts = [
    ['pop', 'Population'],
    ['gdp', 'GDP'],
    ['gdpPc', 'GDP per capita'],
    ['life', 'Life expectancy'],
    ['area', 'Land area'],
    ['name', 'Name A–Z'],
  ];
  const sortOptions = sorts.map(([k, label]) => `<option value="${k}"${k === sortKey ? ' selected' : ''}>${label}</option>`).join('');
  const rows = list
    .map(
      (c, i) => `<tr>
        <td class="num">${i + 1}</td>
        <td class="country-cell"><a href="#/country/${c.code}"><strong>${esc(c.name)}</strong></a><span class="code">${c.code}</span></td>
        <td>${c.region}</td>
        <td class="num">${fmtPop(c.pop)}</td>
        <td class="num">${fmtGdp(c.gdp)}</td>
        <td class="num">${fmtMoney(c.gdpPc)}</td>
        <td class="num">${fmtLife(c.life)}</td>
        <td class="num">${fmtArea(c.area)}</td>
      </tr>`,
    )
    .join('');
  return `
  <h1>All countries</h1>
  <p class="lede">${COUNTRIES.length} countries, one table. Search, filter by region, or sort
  by any indicator. Click a country for its full page.</p>
  <div class="controls">
    <label>Search <input id="ct-q" type="search" value="${esc(query || '')}" placeholder="Country or capital…" autocomplete="off"></label>
    <label>Region <select id="ct-region">${regionOptions}</select></label>
    <label>Sort by <select id="ct-sort">${sortOptions}</select></label>
  </div>
  <p class="count-line" id="ct-count">Showing ${list.length} of ${COUNTRIES.length} countries</p>
  <div class="table-wrap"><table class="data-table">
    <thead><tr><th>#</th><th>Country</th><th>Region</th><th>Population ’24</th><th>GDP ’24</th><th>GDP / person ’24</th><th>Life exp. ’23</th><th>Land area</th></tr></thead>
    <tbody>${rows || `<tr><td colspan="8" class="empty">No country matches “${esc(query || '')}”. Try another spelling.</td></tr>`}</tbody>
  </table></div>
  <p class="src-line">${SRC_NOTE}. GDP per capita is computed from GDP and population.</p>`;
}

export function countryPage(code) {
  const c = byCode(code);
  if (!c) return notFoundPage(`No country with code “${esc(code || '')}” in this atlas.`);
  const byPop = sortedBy('pop');
  const idx = byPop.findIndex((x) => x.code === c.code);
  const bigger = idx > 0 ? byPop[idx - 1] : null;
  const smaller = idx < byPop.length - 1 ? byPop[idx + 1] : null;
  const worldPopShare = ((c.pop / (WORLD.populationBillion * 1000)) * 100).toFixed(2);
  const worldGdpShare = ((c.gdp / (WORLD.gdpTrillion * 1000)) * 100).toFixed(2);
  const lifeDiff = (c.life - WORLD.lifeExpectancy).toFixed(1);
  return `
  <p class="crumbs"><a href="#/">Overview</a> › <a href="#/countries">Countries</a> › ${esc(c.name)}</p>
  <h1>${esc(c.name)} <span class="code-big">${c.code}</span></h1>
  <p class="lede">Capital ${esc(c.capital)} · ${c.region} · Ranked
  #${rankOf(c.code, 'pop')} by population, #${rankOf(c.code, 'gdp')} by GDP,
  #${rankOf(c.code, 'gdpPc')} by GDP per capita and #${rankOf(c.code, 'life')} by life expectancy
  out of ${COUNTRIES.length} countries in this atlas.</p>
  <div class="hero-stats">
    ${statCard('Population', fmtPop(c.pop), `UN WPP 2024 · ${worldPopShare}% of the world`)}
    ${statCard('GDP', fmtGdp(c.gdp), `IMF WEO Oct 2024 · ${worldGdpShare}% of world GDP`)}
    ${statCard('GDP per person', fmtMoney(c.gdpPc), 'Computed from GDP ÷ population, 2024')}
    ${statCard('Life expectancy', fmtLife(c.life), `World Bank WDI 2023 · ${lifeDiff >= 0 ? '+' : ''}${lifeDiff} yrs vs world`)}
  </div>
  <section class="panel-grid">
    <div class="panel">
      <h2>Land &amp; people</h2>
      <dl class="facts">
        <div><dt>Land area</dt><dd>${fmtArea(c.area)} (World Bank WDI)</dd></div>
        <div><dt>Population density</dt><dd>${c.density.toLocaleString('en-US')} people per km² (computed)</dd></div>
        <div><dt>Capital</dt><dd>${esc(c.capital)}</dd></div>
        <div><dt>Region</dt><dd>${c.region}</dd></div>
      </dl>
    </div>
    <div class="panel">
      <h2>${esc(c.name)} in the world</h2>
      <ol class="bars">
        <li class="bar-row"><span class="bar-name">Share of world population</span>
          <span class="bar-track"><span class="bar-fill" style="width:${Math.max(1.5, (c.pop / 1450.9) * 100).toFixed(1)}%"></span></span>
          <span class="bar-value">${worldPopShare}%</span></li>
        <li class="bar-row"><span class="bar-name">Share of world GDP</span>
          <span class="bar-track"><span class="bar-fill" style="width:${Math.max(1.5, (c.gdp / 29168) * 100).toFixed(1)}%"></span></span>
          <span class="bar-value">${worldGdpShare}%</span></li>
        <li class="bar-row"><span class="bar-name">Life expectancy vs world (${fmtLife(WORLD.lifeExpectancy)})</span>
          <span class="bar-track"><span class="bar-fill" style="width:${Math.max(1.5, (c.life / 84) * 100).toFixed(1)}%"></span></span>
          <span class="bar-value">${fmtLife(c.life)}</span></li>
      </ol>
      <p class="panel-note">Bars are scaled to the largest country in the atlas (India’s population,
      the United States’ GDP, 84 years of life) so countries stay comparable.</p>
    </div>
  </section>
  <section class="panel">
    <h2>Neighbours by population</h2>
    <p>${bigger ? `One place above ${esc(c.name)} sits <a href="#/country/${bigger.code}">${esc(bigger.name)}</a> (${fmtPop(bigger.pop)}).` : `${esc(c.name)} is the most populous country in this atlas.`}
    ${smaller ? ` One place below is <a href="#/country/${smaller.code}">${esc(smaller.name)}</a> (${fmtPop(smaller.pop)}).` : ''}</p>
    <p class="panel-link"><a href="#/compare?a=${c.code}&b=USA">Compare ${esc(c.name)} with the United States →</a>
    · <a href="#/countries">Back to all countries →</a></p>
  </section>
  <p class="src-line">Sources: population — UN World Population Prospects 2024; GDP — IMF World Economic
  Outlook, October 2024; life expectancy and land area — World Bank World Development Indicators
  (life expectancy 2023). Figures rounded; see <a href="#/sources">Sources &amp; method</a>.</p>`;
}

function compareOptions(selected) {
  return COUNTRIES.map((c) => `<option value="${c.code}"${c.code === selected ? ' selected' : ''}>${esc(c.name)}</option>`).join('');
}

function compareBar(label, format, a, b, key, invert = false) {
  const max = Math.max(a[key], b[key]);
  const aWins = invert ? a[key] < b[key] : a[key] > b[key];
  const bWins = invert ? b[key] < a[key] : b[key] > a[key];
  const r = a[key] && b[key] ? Math.max(a[key], b[key]) / Math.min(a[key], b[key]) : 1;
  const leader = aWins ? a.name : bWins ? b.name : 'Tie';
  // A ratio like 1.0× says nothing when the two values are nearly equal, so
  // show the actual gap instead (e.g. life expectancy "China leads · +0.3 yrs").
  const gap = r < 1.05 ? `+${format(Math.abs(a[key] - b[key]))}` : `${r.toFixed(1)}×`;
  return `<div class="cmp-row">
    <div class="cmp-label">${label}<span class="cmp-ratio">${leader === 'Tie' ? 'Equal' : `${leader} leads · ${gap}`}</span></div>
    <div class="cmp-bars">
      <div class="cmp-side"><span class="cmp-name">${esc(a.name)}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${barWidth(a[key], max).toFixed(1)}%"></span></span>
        <span class="cmp-value">${format(a[key])}</span></div>
      <div class="cmp-side"><span class="cmp-name">${esc(b.name)}</span>
        <span class="bar-track"><span class="bar-fill b" style="width:${barWidth(b[key], max).toFixed(1)}%"></span></span>
        <span class="cmp-value">${format(b[key])}</span></div>
    </div>
  </div>`;
}

export function comparePage(aCode, bCode) {
  const a = byCode(aCode) || byCode('USA');
  const b = byCode(bCode) || byCode('CHN');
  const a2 = a.code === b.code ? byCode(a.code === 'USA' ? 'CHN' : 'USA') : b;
  return `
  <h1>Compare countries</h1>
  <p class="lede">Pick any two countries. Every indicator is shown with the same figures
  and sources as the country pages.</p>
  <div class="controls">
    <label>Country A <select id="cmp-a">${compareOptions(a.code)}</select></label>
    <span class="vs">vs</span>
    <label>Country B <select id="cmp-b">${compareOptions(a2.code)}</select></label>
  </div>
  <section class="panel">
    <h2>${esc(a.name)} vs ${esc(a2.name)}</h2>
    ${compareBar('Population (2024 · UN)', fmtPop, a, a2, 'pop')}
    ${compareBar('GDP (2024 · IMF)', fmtGdp, a, a2, 'gdp')}
    ${compareBar('GDP per person (2024 · IMF)', fmtMoney, a, a2, 'gdpPc')}
    ${compareBar('Life expectancy (2023 · World Bank)', fmtLife, a, a2, 'life')}
    ${compareBar('Land area (World Bank WDI)', fmtArea, a, a2, 'area')}
    <p class="panel-note">“Leads” simply means the larger number — for life expectancy, longer is
    better; for the rest it is a fact, not a judgement.</p>
  </section>
  <p class="panel-link"><a href="#/country/${a.code}">Full page: ${esc(a.name)} →</a> ·
  <a href="#/country/${a2.code}">Full page: ${esc(a2.name)} →</a></p>
  <p class="src-line">${SRC_NOTE}. GDP per capita is computed from GDP and population.</p>`;
}

export function rankingsPage(metric) {
  const metrics = [
    ['pop', 'Population', fmtPop, 'UN WPP 2024'],
    ['gdp', 'GDP', fmtGdp, 'IMF WEO Oct 2024'],
    ['gdpPc', 'GDP per capita', fmtMoney, 'IMF WEO Oct 2024'],
    ['life', 'Life expectancy', fmtLife, 'World Bank WDI 2023'],
  ];
  const active = metrics.find(([k]) => k === metric) || metrics[0];
  const tabs = metrics
    .map(([k, label]) => `<button type="button" class="tab${k === active[0] ? ' on' : ''}" data-metric="${k}">${label}</button>`)
    .join('');
  const list = sortedBy(active[0]).slice(0, 20);
  return `
  <h1>Rankings</h1>
  <p class="lede">The top 20 countries in this atlas for each indicator. Switch the tab to
  re-rank the list.</p>
  <div class="tabs" role="tablist">${tabs}</div>
  <section class="panel">
    <h2>Top 20 by ${active[1]} <span class="panel-sub">${active[3]}</span></h2>
    <ol class="bars">${barRows(list, active[0], active[2])}</ol>
  </section>
  <p class="src-line">${SRC_NOTE}. Rankings cover the ${COUNTRIES.length} countries in this atlas.</p>`;
}

export function sourcesPage() {
  return `
  <h1>Sources &amp; method</h1>
  <p class="lede">Every figure on NationAtlas comes from a public statistical source, and
  every page names the source and the year. Nothing here is estimated by us,
  and nothing is fetched from the internet at run time — the figures are
  stored in this site’s own files.</p>
  <section class="panel">
    <h2>Where each figure comes from</h2>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Indicator</th><th>Source</th><th>Year</th><th>Notes</th></tr></thead>
      <tbody>
        <tr><td>Population</td><td>United Nations, World Population Prospects</td><td>2024</td><td>Mid-year estimates, millions</td></tr>
        <tr><td>GDP (nominal)</td><td>IMF, World Economic Outlook</td><td>2024</td><td>Current US dollars, billions</td></tr>
        <tr><td>GDP per capita</td><td>Computed from GDP ÷ population</td><td>2024</td><td>Current US dollars per person</td></tr>
        <tr><td>Life expectancy at birth</td><td>World Bank, World Development Indicators</td><td>2023</td><td>Years; latest year published for most countries</td></tr>
        <tr><td>Land area</td><td>World Bank, World Development Indicators</td><td>—</td><td>km², excluding inland water where the source does</td></tr>
        <tr><td>Population density</td><td>Computed from population ÷ land area</td><td>2024</td><td>People per km²</td></tr>
      </tbody>
    </table></div>
  </section>
  <section class="panel">
    <h2>How to read the figures</h2>
    <ul class="notes">
      <li>Figures are rounded for display: populations to 0.1 million, GDP to whole billions, life expectancy to 0.1 years.</li>
      <li>GDP is nominal (current US dollars), not adjusted for purchasing power — that is why small rich countries top the per-person ranking.</li>
      <li>Ranks are computed inside this atlas of ${COUNTRIES.length} countries, not among all 195 countries in the world.</li>
      <li>Country names follow the UN short names used by the sources (e.g. Türkiye, DR Congo, United States).</li>
      <li>World totals shown on the overview (8.16 billion people, $111.3 trillion GDP) are the same UN and IMF 2024 figures.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>About this site</h2>
    <p>NationAtlas is an original site built for the make.fun “best national statistics site”
    bounty. Its design, text and charts are its own; the figures are public statistics,
    credited above. It is a static site: it works offline, stores nothing about you, and
    sends no data anywhere.</p>
  </section>`;
}

export function notFoundPage(message) {
  return `
  <h1>Page not found</h1>
  <p class="lede">${message || 'That page does not exist in this atlas.'}</p>
  <p class="panel-link"><a href="#/">Back to the overview →</a> · <a href="#/countries">Browse all countries →</a></p>`;
}
