/* ============================================================
   PATRICK SUSIC LAB — app.js
   Main application logic: routing, rendering, i18n
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────
   CONFIG
───────────────────────────────────────── */
const WHATSAPP_URL = 'https://wa.me/491625120625';

const CAT_ORDER = [
  'haarschnitte', 'farbe', 'fohnen', 'farbpakete',
  'balayage', 'airtouch', 'locken', 'keratin',
  'extensions', 'specials', 'trainee', 'beratung'
];

const HOME_CATS = [
  'haarschnitte', 'farbe', 'balayage',
  'airtouch', 'extensions', 'keratin'
];

const TRANSLATIONS = { en: LANG_EN, de: LANG_DE };

/* ─────────────────────────────────────────
   STATE
───────────────────────────────────────── */
let currentLang = 'en';
let currentPage = 'home';
let currentCat  = null;

/* ─────────────────────────────────────────
   UTILITIES
───────────────────────────────────────── */

/** Get current translation object */
const t = () => TRANSLATIONS[currentLang];

/** Navigate to a URL safely */
const navigate = (url) => window.open(url, '_blank');

/* ─────────────────────────────────────────
   ROUTING — showPage / showDetail
───────────────────────────────────────── */

function showPage(pageId) {
  /* hide all pages */
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  /* deactivate all nav links */
  document.querySelectorAll('.nav__link').forEach(a => a.classList.remove('active'));

  /* show target page */
  const page = document.getElementById('page-' + pageId);
  if (!page) return;
  page.classList.add('active');
  currentPage = pageId;

  /* activate correct nav link */
  const navTarget = pageId === 'detail' ? 'services' : pageId;
  const navLink = document.querySelector(`.nav__link[data-page="${navTarget}"]`);
  if (navLink) navLink.classList.add('active');

  window.scrollTo(0, 0);
}

function showDetail(catKey) {
  currentCat = catKey;
  renderDetailPage(catKey);
  showPage('detail');
}

/* ─────────────────────────────────────────
   LANGUAGE SWITCHING
───────────────────────────────────────── */

function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;

  /* update lang button states */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  renderAll();

  /* re-render detail if it's open */
  if (currentPage === 'detail' && currentCat) {
    renderDetailPage(currentCat);
  }
}

/* ─────────────────────────────────────────
   RENDER ALL — called on init + lang change
───────────────────────────────────────── */

function renderAll() {
  renderI18nText();
  renderReviews();
  renderHomePrev();
  renderCatList();
  renderContactItems();
  renderAllFooters();
}

/* ─────────────────────────────────────────
   i18n TEXT — elements with data-i attr
───────────────────────────────────────── */

function renderI18nText() {
  const tr = t();
  document.querySelectorAll('[data-i]').forEach(el => {
    const key = el.dataset.i;
    if (tr[key] !== undefined) {
      el.innerHTML = tr[key];
    }
  });
}

/* ─────────────────────────────────────────
   REVIEWS
───────────────────────────────────────── */

function renderReviews() {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;

  grid.innerHTML = t().reviews.map(r => `
    <div class="rev-card">
      <div class="rev-stars">★ ★ ★ ★ ★</div>
      <p class="rev-text">${r.text}</p>
      <p class="rev-author">${r.author}</p>
    </div>
  `).join('');
}

/* ─────────────────────────────────────────
   HOME PREVIEW GRID (6 cards)
───────────────────────────────────────── */

function renderHomePrev() {
  const grid = document.getElementById('home-prev-grid');
  if (!grid) return;

  const tr  = t();
  const lbl = currentLang === 'de' ? 'Details →' : 'Learn more →';

  grid.innerHTML = HOME_CATS.map((key, i) => {
    const cat = tr.cats[key];
    return `
      <div class="prev-card" data-detail="${key}">
        <div class="prev-card__img">
          <!--
            REPLACE PHOTO — remove .photo-ph, add:
            <img src="photos/${key}.jpg" alt="${cat.name}" />
          -->
          <div class="photo-ph">
            <span>✦</span>
            <p>${cat.p1}</p>
          </div>
        </div>
        <div class="prev-card__body">
          <p class="prev-num">0${i + 1}</p>
          <h3 class="prev-name">${cat.name}</h3>
          <p class="prev-price">${cat.price}</p>
          <p class="prev-arrow">${lbl}</p>
        </div>
      </div>
    `;
  }).join('');

  /* attach click handlers */
  grid.querySelectorAll('.prev-card').forEach(card => {
    card.addEventListener('click', () => showDetail(card.dataset.detail));
  });
}

/* ─────────────────────────────────────────
   FULL CATEGORY LIST (12 rows)
───────────────────────────────────────── */

function renderCatList() {
  const list = document.getElementById('cat-list');
  if (!list) return;

  const tr = t();

  list.innerHTML = CAT_ORDER.map((key, i) => {
    const cat = tr.cats[key];
    return `
      <div class="cat-row" data-detail="${key}">
        <div class="cat-row__l">
          <span class="cat-num">0${i + 1}</span>
          <span class="cat-name">${cat.name}</span>
        </div>
        <div class="cat-row__r">
          <span class="cat-price">${cat.price}</span>
          <span class="cat-arr">→</span>
        </div>
      </div>
    `;
  }).join('');

  list.querySelectorAll('.cat-row').forEach(row => {
    row.addEventListener('click', () => showDetail(row.dataset.detail));
  });
}

/* ─────────────────────────────────────────
   DETAIL PAGE
───────────────────────────────────────── */

function renderDetailPage(key) {
  const tr  = t();
  const cat = tr.cats[key];
  if (!cat) return;

  document.getElementById('d-title').textContent   = cat.name;
  document.getElementById('d-tagline').textContent = cat.tagline;
  document.getElementById('d-intro').textContent   = cat.intro;
  document.getElementById('d-body').textContent    = cat.body;
  document.getElementById('d-p1').textContent      = cat.p1;
  document.getElementById('d-p2').textContent      = cat.p2;
  document.getElementById('d-p3').textContent      = cat.p3;

  /* features list */
  document.getElementById('d-features').innerHTML = cat.features
    .map(([label, val]) => `
      <li>
        ${label}
        ${val ? `<span class="fp">${val}</span>` : ''}
      </li>
    `)
    .join('');

  /* re-render includes label (may have changed lang) */
  const inclLabel = document.querySelector('#page-detail .feat-title');
  if (inclLabel) inclLabel.textContent = tr.includes_label;

  /* re-render book strip text */
  const bookQ   = document.querySelector('.book-strip__text');
  const bookSub = document.querySelector('.book-strip__sub');
  if (bookQ)   bookQ.textContent   = tr.book_q;
  if (bookSub) bookSub.textContent = tr.book_sub;
}

/* ─────────────────────────────────────────
   CONTACT ITEMS
───────────────────────────────────────── */

function renderContactItems() {
  const container = document.getElementById('contact-items');
  if (!container) return;

  container.innerHTML = t().contact_items.map(item => `
    <div class="contact-item">
      <p class="contact-label">${item.label}</p>
      <p class="contact-value">${item.value}</p>
    </div>
  `).join('');
}

/* ─────────────────────────────────────────
   FOOTERS (one per page)
───────────────────────────────────────── */

function renderAllFooters() {
  const tr = t();
  const ids = ['home', 'services', 'detail', 'contact'];

  const linksHtml = tr.footer_links.map(link => {
    if (link.action === 'whatsapp') {
      return `<li><a data-action="whatsapp">${link.label}</a></li>`;
    }
    return `<li><a data-page="${link.page}">${link.label}</a></li>`;
  }).join('');

  const html = `
    <div class="footer__logo">Patrick Susic Lab</div>
    <ul class="footer__links">${linksHtml}</ul>
    <div class="footer__info">${tr.footer_info}</div>
  `;

  ids.forEach(id => {
    const el = document.getElementById(`footer-${id}`);
    if (el) el.innerHTML = html;
  });

  /* attach footer link handlers */
  document.querySelectorAll('.footer__links a').forEach(a => {
    a.addEventListener('click', () => {
      if (a.dataset.action === 'whatsapp') navigate(WHATSAPP_URL);
      else if (a.dataset.page) showPage(a.dataset.page);
    });
  });
}

/* ─────────────────────────────────────────
   GLOBAL EVENT DELEGATION
   Handles nav links, buttons, back-btns
───────────────────────────────────────── */

document.addEventListener('click', e => {
  const target = e.target.closest('[data-page],[data-lang],[data-action]');
  if (!target) return;

  /* lang switch */
  if (target.dataset.lang) {
    setLang(target.dataset.lang);
    return;
  }

  /* whatsapp */
  if (target.dataset.action === 'whatsapp') {
    navigate(WHATSAPP_URL);
    return;
  }

  /* page navigation */
  if (target.dataset.page) {
    showPage(target.dataset.page);
    return;
  }
});

/* ─────────────────────────────────────────
   SCROLL — compact nav on scroll
───────────────────────────────────────── */

window.addEventListener('scroll', () => {
  document.getElementById('main-nav')
    .classList.toggle('scrolled', window.scrollY > 60);
});

/* ─────────────────────────────────────────
   INIT
───────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  showPage('home');
});
