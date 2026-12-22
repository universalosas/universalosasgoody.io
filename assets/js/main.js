(function () {
  'use strict';

  const S = window.SITE || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ================= Render content from data.js ================= */

  // Browser-window frame around a desktop screenshot
  const browserFrame = (src, url, alt, cls = '', imgAttrs = '') => `
    <div class="browser ${cls}">
      <div class="browser-bar">
        <span class="browser-dots"><i></i><i></i><i></i></span>
        <span class="browser-url"><i class="bi bi-lock-fill"></i><span>${esc(url || '')}</span></span>
      </div>
      <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${imgAttrs}>
    </div>`;

  // Phone frame around a mobile screenshot
  const phoneFrame = (src, alt, cls = '', imgAttrs = '') => `
    <div class="phone ${cls}">
      <span class="phone-notch"></span>
      <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${imgAttrs}>
    </div>`;

  // Projects
  const projectsEl = $('#projects');
  if (projectsEl) (S.projects || []).forEach((p, i) => {
    const el = document.createElement('article');
    el.className = 'project' + (i === 0 ? ' is-feature' : '');
    el.dataset.category = p.category || 'web';
    el.dataset.index = i;
    const isBrowser = p.frame === 'browser';
    const isPhone = p.frame === 'phone' && p.mobile && p.mobile.length;
    const back = isBrowser && p.gallery && p.gallery[1];
    const total = (p.gallery ? p.gallery.length : 0) + (p.mobile ? p.mobile.length : 0);
    const media = isPhone
      ? `<div class="phone-stack n${Math.min(p.mobile.length, 3)}">${p.mobile.slice(0, 3).map((m, k) =>
          phoneFrame(m.src, k ? m.caption || p.title : `${p.title} screenshot`, `phone-${k + 1}`)).join('')}</div>`
      : isBrowser
      ? (back ? browserFrame(back.src, back.url, back.caption || p.title, 'browser-back') : '') +
        browserFrame(p.image, p.url, `${p.title} screenshot`, 'browser-main')
      : `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" decoding="async" class="${p.fit === 'cover' ? 'cover' : ''}">`;
    el.innerHTML = `
      <div class="project-media${isBrowser ? ' is-browser' : ''}${isPhone ? ' is-phone' : ''}" style="--tone:${esc(p.tone || '')}" data-cursor="view" tabindex="0" role="button" aria-label="Open ${esc(p.title)}">
        <span class="project-year">${esc(p.year)}</span>
        ${(isBrowser || isPhone) && total > 1 ? `<span class="project-count"><i class="bi bi-images"></i> ${total} screens</span>` : ''}
        ${media}
        ${isBrowser && p.mobile && p.mobile.length ? `<button type="button" class="project-mobile" data-open-view="mobile" aria-label="See ${esc(p.title)} on mobile"><i class="bi bi-phone"></i><span>Mobile view</span><i class="bi bi-arrow-right"></i></button>` : ''}
        <span class="curtain"></span>
      </div>
      <div class="project-body">
        <h3 class="project-title">${esc(p.title)}</h3>
        <span class="project-role">${esc(p.role)}</span>
        <p class="project-summary">${esc(p.summary)}</p>
        <div class="project-links">
          ${p.code ? `<a class="icon-btn" href="${esc(p.code)}" target="_blank" rel="noopener" aria-label="Source code"><i class="bi bi-github"></i></a>` : ''}
          ${p.live ? `<a class="icon-btn" href="${esc(p.live)}" target="_blank" rel="noopener" aria-label="Live site"><i class="bi bi-arrow-up-right"></i></a>` : ''}
        </div>
        <ul class="tags">${(p.stack || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>`;
    projectsEl.appendChild(el);
  });

  // Experience
  const timeline = $('#timeline');
  if (timeline) (S.experience || []).forEach((job, i) => {
    const el = document.createElement('div');
    el.className = 'job reveal' + (i === 0 ? ' open' : '');
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-expanded', i === 0 ? 'true' : 'false');
    el.innerHTML = `
      <span class="job-years">${esc(job.years)}</span>
      <div>
        <h3 class="job-org">${esc(job.org)}</h3>
        <p class="job-role">${esc(job.role)}</p>
        <ul class="job-points">${(job.points || []).map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>
      </div>
      <span class="job-toggle" aria-hidden="true"><i class="bi bi-plus-lg"></i></span>`;
    const toggle = () => {
      const open = el.classList.toggle('open');
      el.setAttribute('aria-expanded', open);
    };
    el.addEventListener('click', toggle);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    timeline.appendChild(el);
  });

  // Newsletter
  const nl = S.newsletter || {};
  if (nl.name) $$('[data-nl-name]').forEach((el) => { el.textContent = nl.name; });
  const issuesEl = $('#issues');
  const substack = (nl.substackUrl || '').trim().replace(/\/+$/, '');
  const renderIssues = (list) => {
    if (!list.length) {
      issuesEl.innerHTML = `<li class="issue-empty"><i class="bi bi-envelope-paper"></i><span>The first issue is on its way. Subscribe and it lands straight in your inbox.</span></li>`;
      return;
    }
    issuesEl.innerHTML = list.map((it) => `
      <li class="issue"><a href="${esc(it.href || '#')}" ${it.href && it.href !== '#' ? 'target="_blank" rel="noopener"' : ''}>
        <span class="issue-no">${esc(it.no)}</span>
        <span><span class="issue-title">${esc(it.title)}</span><span class="issue-date">${esc(it.date)}</span></span>
        <i class="bi bi-arrow-right"></i>
      </a></li>`).join('');
  };
  if (issuesEl) {
    const manual = nl.issues || [];
    const max = nl.maxIssues || 3;
    if (substack && nl.autoIssues !== false) {
      // Latest posts straight from Substack. Its feed can't be read from a browser
      // directly, so it goes through rss2json. rss2json caches each feed address for
      // about an hour, so a 5-minute stamp on the address keeps new posts fresh.
      issuesEl.setAttribute('aria-busy', 'true');
      issuesEl.innerHTML = '<li class="issue-loading" aria-hidden="true"><span></span><span></span></li>'.repeat(3);
      const stamp = Math.floor(Date.now() / 300000); // changes every 5 minutes
      const feedUrl = (v) => 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(substack + '/feed?v=' + v);
      const getFeed = (v) => fetch(feedUrl(v))
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((d) => (d.status === 'ok' ? d : Promise.reject(d.message)));
      const SAVED = 'og-issues'; // last list that loaded, shown if the feed is down
      getFeed(stamp)
        .catch(() => new Promise((res) => setTimeout(res, 1500)).then(() => getFeed(stamp + '-retry')))
        .then((d) => {
          // Newest first, whatever order the feed uses; the newest is no. 01
          const time = (p) => +new Date(String(p.pubDate).replace(' ', 'T') + 'Z') || 0;
          const items = (d.items || []).slice().sort((a, b) => time(b) - time(a));
          const list = items.slice(0, max).map((p, i) => {
            const when = new Date(time(p));
            return {
              no: String(i + 1).padStart(2, '0'),
              title: p.title.trim(),
              date: time(p) ? when.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '',
              href: p.link
            };
          });
          renderIssues(list);
          try { localStorage.setItem(SAVED, JSON.stringify(list)); } catch (e) { /* private mode */ }
        })
        .catch(() => {
          let saved = [];
          try { saved = JSON.parse(localStorage.getItem(SAVED) || '[]'); } catch (e) { /* ignore */ }
          renderIssues((saved.length ? saved : manual).slice(0, max));
        })
        .finally(() => issuesEl.removeAttribute('aria-busy'));
    } else {
      renderIssues(manual.slice(0, max));
    }
  }
  const archive = $('#nlArchive');
  if (archive) { if (substack) archive.href = substack + '/archive'; else archive.remove(); }

  // Bible verses carousel
  const verses = S.verses || [];
  const versesSection = $('#verses');
  if (!versesSection) {
    // verses live on the Faith page
  } else if (!verses.length) {
    versesSection.remove();
    $$('a[href="#verses"]').forEach((a) => a.remove());
  } else {
    const slidesEl = $('#verseSlides');
    const navEl = $('#verseNav');
    slidesEl.innerHTML = verses.map((v, i) => `
      <blockquote class="verse${i === 0 ? ' is-active' : ''}" id="verse-${i}" role="tabpanel" aria-label="${esc(v.ref)}">
        <p>${esc(v.text)}</p>
        <cite>${esc(v.ref)} (${esc(v.version || 'NIV')})</cite>
      </blockquote>`).join('');
    navEl.innerHTML = verses.map((v, i) => {
      const secs = Math.max(7, Math.round(v.text.split(/\s+/).length * 0.32));
      return `<button class="verse-tab${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" aria-controls="verse-${i}" style="--dur:${secs}s">${esc(v.ref)}<span class="fill"></span></button>`;
    }).join('');

    const slides = $$('.verse', slidesEl);
    const tabs = $$('.verse-tab', navEl);
    let current = 0;
    const show = (i) => {
      current = (i + verses.length) % verses.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === current));
      tabs.forEach((t, k) => {
        t.classList.toggle('is-active', k === current);
        t.setAttribute('aria-selected', k === current);
        const f = $('.fill', t); f.style.animation = 'none'; void f.offsetWidth; f.style.animation = '';
      });
    };
    tabs.forEach((t, k) => t.addEventListener('click', () => show(k)));

    if (!reduceMotion && verses.length > 1) {
      // advance when the active tab's progress line finishes
      navEl.addEventListener('animationend', (e) => { if (e.target.classList.contains('fill')) show(current + 1); });
      // pause while hovered/focused or off-screen
      let hovering = false, visible = false;
      const sync = () => versesSection.classList.toggle('paused', hovering || !visible);
      versesSection.addEventListener('mouseenter', () => { hovering = true; sync(); });
      versesSection.addEventListener('mouseleave', () => { hovering = false; sync(); });
      versesSection.addEventListener('focusin', () => { hovering = true; sync(); });
      versesSection.addEventListener('focusout', () => { hovering = false; sync(); });
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.4 }).observe(versesSection);
      sync();
    } else {
      versesSection.classList.add('paused');
    }
  }

  // Links
  const L = S.links || {};
  const resume = $('#resumeLink');
  if (resume) { if (L.resume) resume.href = L.resume; else resume.remove(); }
  if (L.email) {
    $('#footerEmail').href = 'mailto:' + L.email;
    $('#footerEmailText').textContent = L.email;
  }
  $('#socials').innerHTML = (L.socials || []).map((s) =>
    `<a class="social" href="${esc(s.href)}" target="_blank" rel="noopener"><i class="bi ${esc(s.icon)}"></i>${esc(s.label)}</a>`).join('');
  $('#year').textContent = new Date().getFullYear();

  // Local time in Benin City
  const clock = $('#clock');
  const tick = () => {
    try {
      clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' }).format(new Date()) + ' WAT · Benin City';
    } catch (e) { clock.textContent = 'Benin City, NG'; }
  };
  tick(); setInterval(tick, 30000);

  // Seamless marquee: duplicate the track
  const track = $('.marquee-track');
  if (track) track.innerHTML += track.innerHTML;

  /* ================= Loader ================= */
  const root = document.documentElement;
  const seen = root.classList.contains('seen');
  const start = performance.now();
  let loadDone = false;
  const finishLoad = () => {
    if (loadDone) return; loadDone = true;
    const wait = reduceMotion || seen ? 0 : Math.max(0, 900 - (performance.now() - start));
    setTimeout(() => {
      document.body.classList.add('loaded');
      document.body.classList.remove('is-loading');
      try { sessionStorage.setItem('og-seen', '1'); } catch (e) {}
      if (root.classList.contains('wipe-in')) {
        requestAnimationFrame(() => root.classList.add('wipe-out'));
        setTimeout(() => root.classList.remove('wipe-in', 'wipe-out'), 1200);
      }
      revealHero();
    }, wait);
  };
  if (seen) finishLoad(); // no intro on later visits: start straight away
  if (document.readyState === 'complete') finishLoad();
  else window.addEventListener('load', finishLoad);
  setTimeout(finishLoad, 3500); // safety net on slow networks

  let heroRevealed = false;
  function revealHero() {
    if (heroRevealed) return; heroRevealed = true;
    $$('.hero .reveal').forEach((el, i) => { el.style.setProperty('--d', (0.35 + i * 0.1) + 's'); el.classList.add('in'); });
  }

  /* ================= Scroll reveals ================= */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      // stagger siblings that enter together
      const siblings = $$(':scope > .reveal, :scope > .project', el.parentElement).filter((s) => !s.classList.contains('in'));
      const idx = Math.max(0, siblings.indexOf(el));
      el.style.setProperty('--d', Math.min(idx * 0.08, 0.4) + 's');
      el.classList.add('in');
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal, .project').filter((el) => !el.closest('.hero')).forEach((el) => io.observe(el));

  /* ================= Nav ================= */
  const nav = $('#nav');
  const navToggle = $('#navToggle');
  const navLinks = $('#navLinks');
  const setMenu = (open) => {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open);
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  $$('a', navLinks).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Active section highlight
  const navMap = new Map($$('a[href^="#"]', navLinks).map((a) => [a.getAttribute('href').slice(1), a]));
  const secIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const link = navMap.get(e.target.id);
      if (link && e.isIntersecting) {
        navMap.forEach((l) => l.classList.remove('is-active'));
        if (!link.classList.contains('nav-cta')) link.classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navMap.forEach((_, id) => { const sec = document.getElementById(id); if (sec) secIO.observe(sec); });

  /* ================= Scroll-driven effects ================= */
  const bar = $('#progressBar');
  const processFill = $('#processFill');
  const processEl = $('.process');
  const medias = $$('.project-media');
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    nav.classList.toggle('scrolled', y > 30);
    if (!navLinks.classList.contains('open')) nav.classList.toggle('hidden', y > lastY && y > 500);
    lastY = y;

    if (!reduceMotion) {
      // project image parallax
      medias.forEach((m) => {
        const r = m.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1..1
        m.style.setProperty('--py', (p * -24).toFixed(1) + 'px');
      });
    }

    // process line
    if (processEl && processFill) {
      const r = processEl.getBoundingClientRect();
      const prog = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3)));
      processFill.style.transform = `scaleX(${prog})`;
    }
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ================= Project filters ================= */
  const filters = $$('.filter');
  const filterWrap = $('.filters');
  const pill = document.createElement('span');
  pill.className = 'filter-pill';
  if (filterWrap) filterWrap.prepend(pill);
  const movePill = (btn) => {
    pill.style.width = btn.offsetWidth + 'px';
    pill.style.transform = `translateX(${btn.offsetLeft}px)`;
  };
  // Every project gets its own full-width row
  const layoutRows = () => {
    const visible = $$('.project:not(.is-hidden)');
    visible.forEach((c) => c.classList.toggle('is-wide', !c.classList.contains('is-feature')));
  };
  layoutRows();

  const cats = new Set((S.projects || []).map((p) => p.category));
  filters.forEach((f) => { if (f.dataset.filter !== 'all' && !cats.has(f.dataset.filter)) f.remove(); });
  if (filterWrap && cats.size < 2) filterWrap.remove(); // nothing to filter between
  const activeFilters = $$('.filter');
  const syncPill = () => { const a = $('.filter.is-active'); if (a && filterWrap && filterWrap.isConnected) movePill(a); };
  requestAnimationFrame(syncPill);
  window.addEventListener('resize', syncPill);
  document.fonts && document.fonts.ready.then(syncPill);

  activeFilters.forEach((btn) => btn.addEventListener('click', () => {
    activeFilters.forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('is-active'); btn.setAttribute('aria-selected', 'true');
    movePill(btn);
    const f = btn.dataset.filter;
    const cards = $$('.project');
    cards.forEach((c) => c.classList.add('fading'));
    setTimeout(() => {
      let first = true;
      cards.forEach((c) => {
        const show = f === 'all' || c.dataset.category === f;
        c.classList.toggle('is-hidden', !show);
        c.classList.toggle('is-feature', show && first && f === 'all');
        if (show) first = false;
        c.classList.add('in');
      });
      layoutRows();
      requestAnimationFrame(() => cards.forEach((c) => c.classList.remove('fading')));
      onScroll();
    }, reduceMotion ? 0 : 280);
  }));

  /* ================= Lightbox ================= */
  const lb = $('#lightbox');
  const lbMedia = $('#lbMedia');
  const lbInfo = $('#lbInfo');
  let lastFocus = null;
  let gallery = null;
  let shot = 0;

  function showShot(k) {
    if (!gallery) return;
    shot = (k + gallery.length) % gallery.length;
    const g = gallery[shot];
    const img = $('#lbImg');
    img.classList.add('swap');
    setTimeout(() => {
      img.src = g.src; img.alt = g.caption || '';
      img.onload = () => img.classList.remove('swap');
      if (img.complete) img.classList.remove('swap');
    }, reduceMotion ? 0 : 180);
    const url = $('.lb-browser .browser-url span', lbMedia);
    if (url) url.textContent = g.url || '';
    $('#lbCaption').textContent = `${shot + 1} / ${gallery.length} · ${g.caption || ''}`;
    $$('.lb-thumb', lbMedia).forEach((b, n) => b.classList.toggle('is-active', n === shot));
  }

  // Gallery in the pop-up. view is 'desktop' (browser frame) or 'mobile' (phone frame).
  function renderGallery(p, view) {
    const isMobile = view === 'mobile';
    gallery = isMobile ? p.mobile : p.gallery;
    const hasBoth = p.gallery && p.gallery.length && p.mobile && p.mobile.length;
    const first = gallery[0];
    const frame = isMobile
      ? phoneFrame(first.src, first.caption, 'lb-phone', 'id="lbImg"')
      : p.frame === 'browser'
        ? browserFrame(first.src, first.url, first.caption, 'lb-browser', 'id="lbImg"')
        : `<img id="lbImg" src="${esc(first.src)}" alt="">`;
    lbMedia.classList.add('has-gallery');
    lbMedia.classList.toggle('is-mobile', isMobile);
    lbMedia.innerHTML = `
      <div class="lb-gallery">
        ${hasBoth ? `
        <div class="lb-views" role="tablist" aria-label="Screen size">
          <button role="tab" data-view="desktop" aria-selected="${!isMobile}" class="${isMobile ? '' : 'is-active'}"><i class="bi bi-laptop"></i> Desktop <span>${p.gallery.length}</span></button>
          <button role="tab" data-view="mobile" aria-selected="${isMobile}" class="${isMobile ? 'is-active' : ''}"><i class="bi bi-phone"></i> Mobile <span>${p.mobile.length}</span></button>
        </div>` : ''}
        ${frame}
        <div class="lb-row">
          <button class="lb-arrow" data-step="-1" aria-label="Previous screen"><i class="bi bi-arrow-left"></i></button>
          <p class="lb-caption" id="lbCaption" aria-live="polite"></p>
          <button class="lb-arrow" data-step="1" aria-label="Next screen"><i class="bi bi-arrow-right"></i></button>
        </div>
        <div class="lb-thumbs">${gallery.map((g, k) => `<button class="lb-thumb" data-k="${k}" aria-label="${esc(g.caption)}"><img src="${esc(g.src)}" alt="" loading="lazy"></button>`).join('')}</div>
      </div>`;
    $$('.lb-thumb', lbMedia).forEach((b) => b.addEventListener('click', () => showShot(+b.dataset.k)));
    $$('.lb-arrow', lbMedia).forEach((b) => b.addEventListener('click', () => showShot(shot + +b.dataset.step)));
    $$('.lb-views button', lbMedia).forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.view === view) return;
      renderGallery(p, b.dataset.view);
      const tab = $(`.lb-views [data-view="${b.dataset.view}"]`, lbMedia);
      if (tab) tab.focus();
    }));
    showShot(0);
  }

  function openProject(i, view) {
    const p = S.projects[i];
    if (!p) return;
    lastFocus = document.activeElement;
    lbMedia.style.setProperty('--tone', p.tone || '');
    gallery = null;
    if (view === 'mobile' && p.mobile && p.mobile.length) {
      renderGallery(p, 'mobile');
    } else if (p.gallery && p.gallery.length) {
      renderGallery(p, 'desktop');
    } else if (p.mobile && p.mobile.length) {
      renderGallery(p, 'mobile');
    } else {
      lbMedia.classList.remove('has-gallery');
      lbMedia.innerHTML = `<img src="${esc(p.image)}" alt="${esc(p.title)} full screenshot" class="${p.fit === 'cover' ? 'cover' : ''}">`;
    }
    lbInfo.innerHTML = `
      <span class="mono">${esc(p.year)} · ${esc(p.category)}</span>
      <h3 id="lbTitle">${esc(p.title)}</h3>
      <span class="project-role">${esc(p.role)}</span>
      <p>${esc(p.summary)}</p>
      <ul class="tags">${(p.stack || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="actions">
        ${p.live ? `<a class="btn btn-primary" href="${esc(p.live)}" target="_blank" rel="noopener"><span>Visit live site</span><i class="bi bi-arrow-up-right"></i></a>` : ''}
        ${p.code ? `<a class="btn btn-ghost" href="${esc(p.code)}" target="_blank" rel="noopener"><span>View code</span><i class="bi bi-github"></i></a>` : ''}
        ${!p.live && !p.code ? `<a class="btn btn-ghost" href="#contact" data-close><span>Ask me about this build</span><i class="bi bi-arrow-right"></i></a>` : ''}
      </div>`;
    $$('[data-close]', lbInfo).forEach((el) => el.addEventListener('click', closeProject));
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.lightbox-close').focus();
  }
  function closeProject() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  $$('.project-media').forEach((m) => {
    const i = +m.closest('.project').dataset.index;
    m.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-view]');
      openProject(i, btn ? btn.dataset.openView : 'desktop');
    });
    m.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      const btn = e.target.closest('[data-open-view]');
      openProject(i, btn ? btn.dataset.openView : 'desktop');
    });
  });
  if (lb) $$('[data-close]', lb).forEach((el) => el.addEventListener('click', closeProject));
  document.addEventListener('keydown', (e) => {
    if (lb && lb.classList.contains('open') && gallery && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      showShot(shot + (e.key === 'ArrowRight' ? 1 : -1));
      return;
    }
    if (e.key !== 'Escape') return;
    if (lb && lb.classList.contains('open')) closeProject();
    else if (navLinks.classList.contains('open')) setMenu(false);
  });

  /* ================= Newsletter form ================= */
  const form = $('#nlForm');
  const input = $('#nlEmail');
  const msg = $('#nlMsg');
  const field = $('.nl-field');
  const setMsg = (text, cls) => { msg.textContent = text; msg.className = 'nl-msg ' + (cls || ''); };

  if (form) form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMsg('Please enter a valid email address.', 'err');
      field.classList.remove('shake'); void field.offsetWidth; field.classList.add('shake');
      input.focus();
      return;
    }
    if (substack) {
      // Substack's subscribe page, email pre-filled. Opened synchronously so popup blockers allow it.
      const url = `${substack}/subscribe?email=${encodeURIComponent(email)}`;
      const win = window.open(url, '_blank');
      if (win) win.opener = null; else window.location.href = url;
      form.classList.add('done');
      setMsg('Almost there! Confirm on Substack and the next issue lands in your inbox.', 'ok');
      input.value = '';
    } else {
      // No provider set yet: open an email so the signup still reaches you.
      const to = nl.fallbackEmail || (S.links && S.links.email) || '';
      window.location.href = `mailto:${to}?subject=${encodeURIComponent('Newsletter signup')}&body=${encodeURIComponent('Please add me to ' + (nl.name || 'your newsletter') + ': ' + email)}`;
      form.classList.add('done');
      setMsg('Thanks! Your email app will open to confirm the signup.', 'ok');
    }
  });

  /* ================= Work / Faith switch ================= */
  const MODES = {
    work:  { href: 'index.html', label: 'Work',  bg: '#0b0b0c', text: '#ecebe6' },
    faith: { href: 'faith.html', label: 'Faith', bg: '#f4eee3', text: '#231b11' }
  };
  const here = document.body.dataset.page;
  const switchEl = $('.mode-switch');
  const thumb = $('.mode-thumb');
  const placeThumb = (el) => {
    if (!thumb || !el) return;
    thumb.style.width = el.offsetWidth + 'px';
    thumb.style.transform = `translateX(${el.offsetLeft}px)`;
  };
  const currentMode = () => $('.mode.is-current');
  if (thumb) {
    thumb.style.transition = 'none';
    placeThumb(currentMode());
    requestAnimationFrame(() => { thumb.style.transition = ''; });
    window.addEventListener('resize', () => placeThumb(currentMode()));
    document.fonts && document.fonts.ready.then(() => placeThumb(currentMode()));
  }

  let leaving = false;
  function goToMode(mode, href) {
    if (leaving || mode === here) return;
    leaving = true;
    const m = MODES[mode];
    if (reduceMotion) { location.href = href; return; }
    // 1. slide the switch to the destination
    const target = $(`.mode[data-mode="${mode}"]`);
    if (switchEl && target) { switchEl.classList.add('is-leaving'); target.classList.add('is-target'); placeThumb(target); }
    // 2. sweep the destination's colour up over the page
    const wipe = $('.page-wipe');
    wipe.style.setProperty('--wipe', m.bg);
    wipe.style.setProperty('--wipe-text', m.text);
    $('.wipe-label', wipe).textContent = m.label;
    try { sessionStorage.setItem('og-wipe', mode); } catch (e) {}
    setTimeout(() => root.classList.add('wipe-leave'), 160);
    // 3. go
    setTimeout(() => { location.href = href; }, 860);
  }
  $$('a[data-mode]').forEach((a) => {
    const mode = a.dataset.mode;
    const prefetch = () => {
      if (a.dataset.prefetched || mode === here) return;
      a.dataset.prefetched = '1';
      const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.getAttribute('href');
      document.head.appendChild(l);
    };
    a.addEventListener('pointerenter', prefetch);
    a.addEventListener('focus', prefetch);
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let new-tab clicks through
      e.preventDefault();
      if (mode === here) { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
      goToMode(mode, a.getAttribute('href'));
    });
  });
  // Coming back with the browser's Back button restores a frozen page: reset it
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false;
    root.classList.remove('wipe-leave', 'wipe-in', 'wipe-out');
    if (switchEl) { switchEl.classList.remove('is-leaving'); $$('.mode', switchEl).forEach((x) => x.classList.remove('is-target')); }
    placeThumb(currentMode());
  });

  /* ================= Pointer effects (desktop) ================= */
  if (finePointer && !reduceMotion) {
    // Cursor
    const cursor = $('.cursor');
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', (e) => {
      const view = e.target.closest('[data-cursor="view"]');
      const link = e.target.closest('a, button, [role="button"], input');
      cursor.classList.toggle('is-view', !!view);
      cursor.classList.toggle('is-link', !view && !!link);
    });
    document.addEventListener('mouseleave', () => { tx = ty = -100; });

    // Magnetic buttons
    $$('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });

    // Hero card tilt
    const card = $('[data-tilt]');
    if (card) {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    }

    // Capability spotlight
    $$('.cap').forEach((c) => c.addEventListener('mousemove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }));
  }
})();
