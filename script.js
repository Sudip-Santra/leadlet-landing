/* Leadlet landing page. No dependencies. Google Tag Manager loads only after cookie consent (see <head>). */
(() => {
  'use strict';

  /* The Chrome Web Store listing. Every "Add to Chrome" button (.js-store) opens it in a new tab.
     If this is ever emptied, the buttons fall back to a "Coming soon" dialog. */
  const STORE_URL = 'https://chromewebstore.google.com/detail/leadlet/oclmnlflpieiibhmcckhckcapfbcinap?utm_source=leadlet.cloud&utm_medium=website&utm_campaign=add_to_chrome';
  const SOURCE_URL = 'https://github.com/Sudip-Santra/leadlet';

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- Store links + year ---------- */
  if (STORE_URL) {
    $$('.js-store').forEach((a) => {
      a.href = STORE_URL;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
  } else {
    const dlg = document.createElement('dialog');
    dlg.className = 'soon';
    dlg.setAttribute('aria-labelledby', 'soonTitle');
    dlg.innerHTML = `
      <button class="soon-x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      <span class="tile soon-tile"><svg><use href="#mark"/></svg></span>
      <p class="mono soon-kick"><i></i>Coming soon</p>
      <h2 class="serif" id="soonTitle">Leadlet is almost here</h2>
      <p class="soon-text">Leadlet isn't on the Chrome Web Store yet. It will be available to add to Chrome soon. Until then, the source code is open on GitHub.</p>
      <div class="soon-actions">
        <a class="btn btn-blue" href="${SOURCE_URL}" target="_blank" rel="noopener noreferrer">View on GitHub <svg class="ico"><use href="#i-arrow"/></svg></a>
        <button class="btn btn-ghost" type="button" data-close autofocus>Got it</button>
      </div>`;
    document.body.append(dlg);
    const close = () => dlg.close();
    $$('.soon-x, [data-close]', dlg).forEach((b) => b.addEventListener('click', close));
    // Clicking the backdrop (outside the panel) closes it too.
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
    $$('.js-store').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      dlg.showModal();
    }));
  }
  $('#year').textContent = String(new Date().getFullYear());

  /* ---------- 404: show the address that wasn't found ---------- */
  const nfPath = $('#nfPath');
  if (nfPath) nfPath.textContent = location.host + location.pathname;

  /* ---------- Cookie consent ---------- */
  const CONSENT_KEY = 'leadlet:consent';
  const readConsent = () => { try { return localStorage.getItem(CONSENT_KEY); } catch { return null; } };
  const saveConsent = (v) => { try { localStorage.setItem(CONSENT_KEY, v); } catch { /* private mode: ask again next visit */ } };
  const dropAnalyticsCookies = () => {
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^(_ga|_gid|_gat)/.test(n)).forEach((n) => {
      const parts = location.hostname.split('.');
      for (let i = 0; i < parts.length - 1; i++) {
        const domain = parts.slice(i).join('.');
        document.cookie = `${n}=; Max-Age=0; path=/; domain=.${domain}`;
      }
      document.cookie = `${n}=; Max-Age=0; path=/`;
    });
  };
  const banner = document.createElement('section');
  banner.className = 'consent';
  banner.setAttribute('aria-label', 'Cookie consent');
  banner.hidden = true;
  banner.innerHTML = `
    <p class="consent-title">Cookies on this website</p>
    <p class="consent-text">We'd like to use analytics cookies to see how people find and use this site. The Leadlet extension itself never tracks you. <a href="/privacy#website">Learn more</a></p>
    <div class="consent-actions">
      <button class="btn btn-blue" type="button" data-consent="granted">Accept</button>
      <button class="btn btn-dark" type="button" data-consent="denied">Decline</button>
    </div>`;
  document.body.append(banner);
  $$('[data-consent]', banner).forEach((btn) => btn.addEventListener('click', () => {
    const choice = btn.dataset.consent;
    saveConsent(choice);
    if (choice === 'granted') {
      window.leadletLoadGtm?.();
    } else {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
      dropAnalyticsCookies();
    }
    banner.hidden = true;
  }));
  if (!readConsent()) banner.hidden = false;
  $$('.js-cookie-settings').forEach((b) => b.addEventListener('click', () => {
    banner.hidden = false;
    $('[data-consent="granted"]', banner).focus();
  }));

  /* ---------- FAQ: smooth open and close ---------- */
  if (!reduceMotion) {
    $$('.faq details').forEach((d) => {
      const sum = $('summary', d);
      const body = $('p', d);
      let anim = null;
      const glide = (from, to, closing) => {
        d.style.overflow = 'hidden';
        anim = d.animate({ height: [`${from}px`, `${to}px`] }, { duration: 340, easing: 'cubic-bezier(.2, .7, .1, 1)' });
        anim.onfinish = () => {
          anim = null;
          d.style.overflow = '';
          if (closing) { d.open = false; d.classList.remove('is-closing'); }
        };
      };
      sum.addEventListener('click', (e) => {
        e.preventDefault();
        const from = d.offsetHeight;
        if (anim) { anim.cancel(); anim = null; }
        const border = d.offsetHeight - d.clientHeight;
        if (!d.open || d.classList.contains('is-closing')) {
          d.classList.remove('is-closing');
          d.open = true;
          glide(from, d.offsetHeight, false);
          body.animate({ opacity: [0, 1], transform: ['translateY(-6px)', 'none'] }, { duration: 300, delay: 60, easing: 'ease-out', fill: 'backwards' });
        } else {
          d.classList.add('is-closing');
          glide(from, sum.offsetHeight + border, true);
        }
      });
    });
  }

  /* ---------- Nav shadow once scrolled ---------- */
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------- Demos: the website capture and the Google Maps capture, side by side ---------- */
  const demos = $$('.demo[data-found]');
  if (!demos.length) return; // pages without demos (e.g. /privacy)

  // Each demo is a fixed 760x500 stage, scaled to its box.
  const fitStage = (box) => {
    const st = $('.stage', box);
    const fit = () => st.style.setProperty('--s', String(box.clientWidth / 760));
    new ResizeObserver(fit).observe(box);
    fit();
  };

  /* ---------- Product cards: still copies of a demo, frozen after the capture ---------- */
  const makeStill = (src, holder, label) => {
    if (!src || !holder) return;
    const copy = src.cloneNode(true);
    copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    copy.removeAttribute('id');
    copy.removeAttribute('data-found');
    copy.setAttribute('aria-label', label);
    $('.cursor', copy).remove();
    $('.popup', copy).classList.add('open', 'filled');
    const st = $('[data-status]', copy);
    st.classList.add('done');
    $('.txt', st).textContent = src.dataset.found;
    holder.append(copy);
    fitStage(copy);
  };
  makeStill($('#demo'), $('#captureStill'), 'The Leadlet popup open on a business website, showing the name, phones, email and social profiles it found');
  makeStill($('#mapsDemo'), $('#mapsStill'), 'The Leadlet popup open on a business in Google Maps, showing its name, website, Maps link, phone, profile and industry');

  /* ---------- One click captures everything ---------- */
  const runDemo = (demo) => {
    const stage = $('.stage', demo);
    const popup = $('.popup', demo);
    const site = $('.site', demo);
    const ext = $('[data-ext]', demo);
    const cursor = $('.cursor', demo);
    const saveBtn = $('[data-save]', demo);
    const readAt = $('[data-read]', site);
    const status = $('[data-status]', popup);
    const statusTxt = $('.txt', status);
    const startTxt = statusTxt.textContent;
    const [cx, cy] = (demo.dataset.cursor || '230,400').split(',');
    $$('.in', popup).forEach((el, i) => el.style.setProperty('--i', String(i)));
    fitStage(demo);

    if (reduceMotion) {
      popup.classList.add('open', 'filled');
      status.classList.add('done');
      statusTxt.textContent = demo.dataset.found;
      cursor.style.display = 'none';
      return;
    }

    let visible = false;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.3 }).observe(demo);
    const ready = async () => { while (!visible || document.hidden) await wait(250); };

    // Cursor coordinates are stage pixels (unscaled), so sum offsets rather than client rects.
    const pointAt = (el, fx = 0.5, fy = 0.5) => {
      let x = 0, y = 0, n = el;
      while (n && n !== stage) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      cursor.style.setProperty('--x', `${x + el.offsetWidth * fx}px`);
      cursor.style.setProperty('--y', `${y + el.offsetHeight * fy}px`);
    };
    const press = async (el) => { el.classList.add('press'); await wait(170); el.classList.remove('press'); };

    const reset = () => {
      popup.classList.remove('open', 'filled', 'saved');
      site.classList.remove('scanning', 'found');
      status.classList.remove('done');
      statusTxt.textContent = startTxt;
      cursor.style.setProperty('--x', `${cx}px`);
      cursor.style.setProperty('--y', `${cy}px`);
    };

    const loop = async () => {
      reset();
      await wait(Number(demo.dataset.delay || 0)); // the second demo starts a beat later
      for (;;) {
        reset();
        await wait(600);
        await ready();

        pointAt(ext, 0.55, 0.6);
        await wait(1050);
        await press(ext);

        // The popup opens on its skeleton while the page is read in a single pass...
        popup.classList.add('open');
        site.classList.add('scanning');
        if (readAt) pointAt(readAt, 0.68, 0.28);
        await wait(620);
        site.classList.add('found');
        await wait(480);

        // ...and every field lands at once.
        popup.classList.add('filled');
        status.classList.add('done');
        statusTxt.textContent = demo.dataset.found;
        await wait(1200);
        site.classList.remove('found');
        await wait(1000);

        await ready();
        pointAt(saveBtn, 0.4, 0.6);
        await wait(1050);
        await press(saveBtn);

        // Saved: the popup switches to the same "Saved to Leads" screen the extension shows.
        popup.classList.add('saved');
        await wait(3400);

        popup.classList.remove('open');
        site.classList.remove('scanning');
        await wait(350);
        popup.classList.remove('saved');
        await wait(600);
      }
    };
    loop();
  };
  demos.forEach(runDemo);
})();
