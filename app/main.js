// NationAtlas — wiring. Renders the page for the current hash route, then
// wires up that page's controls: the overview search, the countries table's
// search / region / sort, the comparison pickers and the ranking tabs. The
// table's last sort and the last compared pair are remembered in localStorage.
//
//   #/                    Overview
//   #/countries?q=&region=&sort=   Countries table
//   #/country/<CODE>      Country page
//   #/compare?a=<CODE>&b=<CODE>    Compare two countries
//   #/rankings?metric=    Rankings
//   #/sources             Sources & method
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { COUNTRIES, byCode } from './data.js';
import {
  comparePage,
  countriesPage,
  countryPage,
  notFoundPage,
  overview,
  rankingsPage,
  sourcesPage,
} from './views.js';

const app = document.getElementById('app');
window.__shotReady = false;

function readStore(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private mode or disabled storage: the site still works, it just forgets.
  }
}

function parseHash() {
  const raw = location.hash || '#/';
  const [path, queryString] = raw.slice(1).split('?');
  const params = new URLSearchParams(queryString || '');
  return { path, params };
}

function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

function render() {
  window.__shotReady = false;
  const { path, params } = parseHash();
  let html;
  let title = 'NationAtlas — National Statistics';
  if (path === '/' || path === '') {
    html = overview();
    title = 'NationAtlas — National Statistics';
  } else if (path === '/countries') {
    const q = params.get('q') || '';
    const region = params.get('region') || 'All regions';
    const sort = params.get('sort') || readStore('natlas-sort', 'pop');
    html = countriesPage(q, region, sort);
    title = 'All countries — NationAtlas';
  } else if (path.startsWith('/country/')) {
    const code = path.slice('/country/'.length);
    const c = byCode(code);
    html = countryPage(code);
    title = c ? `${c.name} — NationAtlas` : 'Country not found — NationAtlas';
  } else if (path === '/compare') {
    const a = params.get('a') || readStore('natlas-cmp-a', 'USA');
    const b = params.get('b') || readStore('natlas-cmp-b', 'CHN');
    html = comparePage(a, b);
    title = 'Compare countries — NationAtlas';
  } else if (path === '/rankings') {
    const metric = params.get('metric') || 'pop';
    html = rankingsPage(metric);
    title = 'Rankings — NationAtlas';
  } else if (path === '/sources') {
    html = sourcesPage();
    title = 'Sources & method — NationAtlas';
  } else {
    html = notFoundPage();
    title = 'Page not found — NationAtlas';
  }
  app.innerHTML = html;
  document.title = title;
  wire(path, params);
  window.__shotReady = true;
}

function countriesParams() {
  const q = document.getElementById('ct-q');
  const region = document.getElementById('ct-region');
  const sort = document.getElementById('ct-sort');
  return {
    q: q ? q.value : '',
    region: region ? region.value : 'All regions',
    sort: sort ? sort.value : 'pop',
  };
}

function refreshCountries(focusId) {
  const { q, region, sort } = countriesParams();
  writeStore('natlas-sort', sort);
  const next = `#/countries?q=${encodeURIComponent(q)}&region=${encodeURIComponent(region)}&sort=${encodeURIComponent(sort)}`;
  history.replaceState(null, '', next);
  render();
  if (focusId) {
    const el = document.getElementById(focusId);
    if (el) {
      el.focus();
      if (el.type === 'search' || el.tagName === 'INPUT') {
        const len = el.value.length;
        el.setSelectionRange(len, len);
      }
    }
  }
}

function wire(path, params) {
  // Overview search: jump to the countries table with the query applied.
  const heroForm = document.getElementById('hero-search');
  if (heroForm) {
    heroForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const q = document.getElementById('hero-q').value.trim();
      go(`#/countries?q=${encodeURIComponent(q)}&region=All%20regions&sort=pop`);
    });
  }

  // Countries table: live search, region filter, sort — all update the table
  // in place and keep the address bar in sync.
  if (path === '/countries') {
    const q = document.getElementById('ct-q');
    const region = document.getElementById('ct-region');
    const sort = document.getElementById('ct-sort');
    if (q) q.addEventListener('input', () => refreshCountries('ct-q'));
    if (region) region.addEventListener('change', () => refreshCountries('ct-region'));
    if (sort) sort.addEventListener('change', () => refreshCountries('ct-sort'));
  }

  // Compare pickers: changing either side re-renders the comparison.
  if (path === '/compare') {
    const a = document.getElementById('cmp-a');
    const b = document.getElementById('cmp-b');
    const update = () => {
      writeStore('natlas-cmp-a', a.value);
      writeStore('natlas-cmp-b', b.value);
      go(`#/compare?a=${a.value}&b=${b.value}`);
    };
    if (a) a.addEventListener('change', update);
    if (b) b.addEventListener('change', update);
  }

  // Ranking tabs: switch the metric.
  if (path === '/rankings') {
    document.querySelectorAll('.tab').forEach((btn) => {
      btn.addEventListener('click', () => go(`#/rankings?metric=${btn.dataset.metric}`));
    });
  }

  // Mark the current section in the top nav.
  document.querySelectorAll('header nav a').forEach((a) => {
    const href = a.getAttribute('href');
    const on =
      (path === '/' && href === '#/') ||
      (path.startsWith('/countries') && href === '#/countries') ||
      (path.startsWith('/country/') && href === '#/countries') ||
      (path === '/compare' && href === '#/compare') ||
      (path === '/rankings' && href === '#/rankings') ||
      (path === '/sources' && href === '#/sources');
    a.classList.toggle('current', on);
  });
}

window.addEventListener('hashchange', render);
render();
