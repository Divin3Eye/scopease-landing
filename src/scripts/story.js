/* SCOPEASE story engine — Astro port of the original app.js.
   Content + behaviour unchanged. GSAP now comes from npm instead of CDN.
   This module runs only in the browser (loaded via <script> in index.astro). */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { demo } from '../data/demo';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

(function () {
  'use strict';

  var total =
    demo.scope +
    demo.changes
      .filter(function (c) {
        return c.status === 'approved';
      })
      .reduce(function (s, c) {
        return s + c.amount;
      }, 0);
  var invTotalEl = document.getElementById('invTotal');
  var hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desktop = window.matchMedia('(min-width: 900px)').matches;
  var canScrub = hasGsap && !rm && desktop;

  /* ---------- nav ---------- */
  var nav = document.getElementById('nav');
  function navTick() {
    if (nav) nav.classList.toggle('float', window.scrollY > 48);
  }
  window.addEventListener('scroll', navTick, { passive: true });
  navTick();
  var menuBtn = document.getElementById('menuBtn'),
    sheet = document.getElementById('sheet');
  if (menuBtn && sheet) {
    menuBtn.addEventListener('click', function () {
      var open = sheet.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    sheet.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        sheet.classList.remove('open');
      });
    });
  }
  var secLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var linkIO = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          secLinks.forEach(function (a) {
            var hh = (a.getAttribute('href') || '').split('#')[1];
            a.classList.toggle('on', hh === e.target.id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  ['scope', 'formalize', 'approval', 'pricing', 'faq'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) linkIO.observe(el);
  });

  /* ---------- subtle copy reveals (§71) ---------- */
  var rio = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          rio.unobserve(e.target);
        }
      });
    },
    { threshold: 0.35 }
  );
  document.querySelectorAll('.rv').forEach(function (el) {
    rio.observe(el);
  });

  /* ---------- HERO load motion (§19): everything visible at 0ms ---------- */
  if (hasGsap && !rm) {
    gsap
      .timeline({ defaults: { ease: 'power2.out' } })
      .from('#heroH, #hero .lede, #hero .hero-ctas, #hero .hero-micro', { y: 8, opacity: 0.92, duration: 0.45, stagger: 0.05 }, 0.15)
      .from('#heroPhoto', { y: 26, opacity: 0, duration: 0.55 }, 0.2)
      .from('#heroDoc', { y: 16, opacity: 0, duration: 0.45 }, 0.38)
      .from('#reqSlip', { x: 16, opacity: 0, duration: 0.35 }, 0.45)
      .fromTo('#heroPhoto', { scale: 0.985 }, { scale: 1, duration: 0.5, ease: 'power1.inOut' }, 0.6)
      .from('#outsideTab', { scale: 0.9, opacity: 0, duration: 0.25, transformOrigin: 'right center' }, 0.7);
  }

  /* ---------- HERO drag into formalize (§20) + FLIP morph (§21) ---------- */
  var slip = document.getElementById('reqSlip'),
    slot = document.getElementById('formSlot'),
    stage = document.getElementById('heroStage'),
    shell = document.getElementById('heroShell'),
    slipHint = document.getElementById('slipHint'),
    formalized = false;
  function formalize() {
    if (formalized) return;
    formalized = true;
    if (!slip || !slot || !shell) return;
    var r1 = slip.getBoundingClientRect(),
      r2 = slot.getBoundingClientRect();
    var ghost = slip.cloneNode(true);
    var g = ghost;
    g.style.cssText +=
      ';position:fixed;left:' + r1.left + 'px;top:' + r1.top + 'px;width:' + r1.width + 'px;margin:0;z-index:200;pointer-events:none';
    document.body.appendChild(ghost);
    slip.style.visibility = 'hidden';
    var dx = r2.left + r2.width / 2 - (r1.left + r1.width / 2),
      dy = r2.top + r2.height / 2 - (r1.top + r1.height / 2);
    var anim = g.animate(
      [
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.82)', opacity: 0.25 },
      ],
      { duration: 560, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }
    );
    anim.onfinish = function () {
      g.remove();
      shell.classList.add('show');
      if (slipHint) slipHint.textContent = 'FORMALIZED → CHANGE 03 SHELL';
      slot.classList.add('over');
    };
  }
  var formalizeBtn = document.getElementById('formalizeBtn');
  if (formalizeBtn) formalizeBtn.addEventListener('click', formalize);
  if (slip) {
    slip.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        formalize();
      }
    });
  }
  (function drag() {
    if (!slip || !slot || !stage) return;
    if (!desktop || rm) {
      if (slipHint) slipHint.textContent = 'USE THE BUTTON ↓';
      return;
    }
    var sx, sy, ox, oy, on = false;
    slip.addEventListener('pointerdown', function (e) {
      if (formalized) return;
      on = true;
      slip.setPointerCapture(e.pointerId);
      var r = slip.getBoundingClientRect();
      sx = e.clientX;
      sy = e.clientY;
      ox = r.left;
      oy = r.top;
      slip.style.transition = 'none';
    });
    slip.addEventListener('pointermove', function (e) {
      if (!on) return;
      var dx = e.clientX - sx,
        dy = e.clientY - sy;
      var sr = stage.getBoundingClientRect(),
        r = slip.getBoundingClientRect();
      dx = Math.max(sr.left - ox - 20, Math.min(dx, sr.right - ox - r.width + 20));
      /* magnetic resistance toward slot */
      var lr = slot.getBoundingClientRect();
      var cx = ox + dx + r.width / 2,
        cy = oy + dy + r.height / 2;
      var tx = lr.left + lr.width / 2,
        ty = lr.top + lr.height / 2;
      var d = Math.hypot(tx - cx, ty - cy);
      if (d < 170) {
        dx += (tx - cx) * 0.28;
        dy += (ty - cy) * 0.28;
        slot.classList.add('over');
      } else slot.classList.remove('over');
      slip.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(1.2deg)';
      slip._dx = dx;
      slip._dy = dy;
    });
    function up() {
      if (!on) return;
      on = false;
      slip.style.transition = 'transform .35s cubic-bezier(.22,1,.36,1)';
      var lr = slot.getBoundingClientRect(),
        r = slip.getBoundingClientRect();
      var overlap = !(r.right < lr.left || r.left > lr.right || r.bottom < lr.top || r.top > lr.bottom);
      if (overlap) {
        slip.style.transform = '';
        formalize();
      } else {
        slip.style.transform = 'translate(0,0)';
        slot.classList.remove('over');
      }
    }
    slip.addEventListener('pointerup', up);
    slip.addEventListener('pointercancel', up);
  })();

  /* ---------- hero scroll handoff (§22/§23): scrub, no pin ---------- */
  if (canScrub) {
    gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom 45%', scrub: 0.6 } })
      .to('#heroH, #hero .lede, #hero .hero-ctas, #hero .hero-micro', { y: -60, opacity: 0.25, ease: 'none' }, 0)
      .to('#heroDoc', { scale: 0.94, ease: 'none' }, 0)
      .to('#reqSlip', { x: -46, y: 26, ease: 'none' }, 0);
  }

  /* ---------- 01 SCOPE states A→E (pinned, §14) ---------- */
  if (canScrub) {
    var tl = gsap.timeline({ scrollTrigger: { trigger: '#scope', start: 'top top', end: '+=220%', pin: true, anticipatePin: 1, scrub: 0.6 } });
    tl.fromTo('#scopeLink', { y: 26, opacity: 0 }, { y: 0, opacity: 1, ease: 'none', duration: 1 }) /* B */
      .fromTo('#clientLayer', { y: 60, opacity: 0 }, { y: 0, opacity: 1, ease: 'none', duration: 1 }) /* C */
      .to('#clientLayer', { y: -30, opacity: 0, ease: 'none', duration: 0.6 }) /* D */
      .fromTo('#scopeSeal', { scale: 0.7, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 1, ease: 'none', duration: 0.8 })
      .fromTo('#scopeBoundary', { opacity: 0.25 }, { opacity: 1, ease: 'none', duration: 0.6 }, '<') /* E */
      .fromTo('#lockedBand', { y: 20, opacity: 0 }, { y: 0, opacity: 1, ease: 'none', duration: 0.8 }, '<');
  }

  /* ---------- 02 BREACH sequence (pinned canvas, §16/§29) ---------- */
  if (canScrub) {
    var b = gsap.timeline({ scrollTrigger: { trigger: '#breach', start: 'top top', end: '+=260%', pin: true, anticipatePin: 1, scrub: 0.8 } });
    b.fromTo('#breachSlip', { x: 260, y: -190, rotation: 7, opacity: 0 }, { x: 120, y: -90, rotation: 4, opacity: 1, ease: 'none', duration: 1.6 }) /* 0-20 approach */
      .to('#breachSlip', { x: 30, y: -30, rotation: 1.5, ease: 'none', duration: 1 }) /* touch */
      .fromTo('#breachBoundary', { scale: 1, transformOrigin: '70% 30%' }, { scale: 1.012, ease: 'none', duration: 0.6 }, '<') /* flex 6px-ish */
      .fromTo('#breachSlip', { filter: 'grayscale(60%) brightness(1.06)' }, { filter: 'grayscale(0%) brightness(1)', ease: 'none', duration: 0.8 })
      .fromTo('#consTabs span', { x: -18, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.18, ease: 'none', duration: 0.8 }) /* +COST/TIME/WORK */
      .to('#breachSlip', { x: 0, y: 330, rotation: 0, scale: 0.85, ease: 'none', duration: 1.4 }); /* route down */
  }

  /* ---------- tape: seamless CSS loop + center highlight ---------- */
  var tapeTrack = document.getElementById('tapeTrack'),
    tapeSec = document.getElementById('tape');
  var tapeVisible = false;
  if (tapeSec) {
    new IntersectionObserver(
      function (es) {
        tapeVisible = es[0].isIntersecting;
      },
      { threshold: 0.1 }
    ).observe(tapeSec);
  }
  if (!rm && tapeTrack) {
    (function tapeLoop() {
      if (tapeVisible && !document.hidden) {
        var items = tapeTrack.querySelectorAll('.tape-item, .tape-token');
        var cx = window.innerWidth / 2,
          best = null,
          bestD = 1e9;
        for (var i = 0; i < items.length; i++) {
          var r = items[i].getBoundingClientRect();
          if (r.right < -80 || r.left > window.innerWidth + 80) continue;
          var d = Math.abs(r.left + r.width / 2 - cx);
          if (d < bestD) {
            bestD = d;
            best = items[i];
          }
        }
        tapeTrack.querySelectorAll('.caught').forEach(function (el) {
          el.classList.remove('caught');
        });
        if (best && bestD < 220) best.classList.add('caught');
      }
      requestAnimationFrame(tapeLoop);
    })();
  }

  /* ---------- 03 FORMALIZE morph states 1→5 (pinned, §37) ---------- */
  if (canScrub) {
    var f = gsap.timeline({ scrollTrigger: { trigger: '#formalize', start: 'top top', end: '+=200%', pin: true, anticipatePin: 1, scrub: 0.6 } });
    f.fromTo('#coDesc', { opacity: 0, y: 12 }, { opacity: 1, y: 0, ease: 'none', duration: 0.7 }) /* 2 title structure */
      .fromTo('#coCost', { opacity: 0, y: 16 }, { opacity: 1, y: 0, ease: 'none', duration: 0.7 }) /* 3 price */
      .fromTo('#coTime', { opacity: 0, y: 16 }, { opacity: 1, y: 0, ease: 'none', duration: 0.7 }) /* 4 time */
      .fromTo('#coSend', { opacity: 0, y: 14 }, { opacity: 1, y: 0, ease: 'none', duration: 0.6 }) /* 5 ready */
      .fromTo('#coStatus', { opacity: 0.4 }, { opacity: 1, ease: 'none', duration: 0.4 }, '<');
  }
  var coSend = document.getElementById('coSend');
  if (coSend) {
    coSend.addEventListener('click', function () {
      var appr = document.getElementById('approval');
      if (appr) appr.scrollIntoView({ behavior: rm ? 'auto' : 'smooth' });
    });
  }

  /* ---------- deck carousel (§38-§40) ---------- */
  (function () {
    var c = document.getElementById('deck');
    if (!c) return;
    function cardW() {
      var sl = c.querySelector('.sl');
      return sl ? sl.getBoundingClientRect().width + 24 : 480;
    }
    function update() {
      var cards = c.querySelectorAll('.deck-card');
      var ccx = c.getBoundingClientRect().left + c.clientWidth / 2;
      var best = 0,
        bestD = 1e9;
      cards.forEach(function (card, k) {
        var r = card.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - ccx);
        if (d < bestD) {
          bestD = d;
          best = k;
        }
        card.classList.toggle('dim', false);
      });
      cards.forEach(function (card, k) {
        card.classList.toggle('dim', k !== best);
      });
      cards.forEach(function (card, k) {
        card.classList.toggle('hot', k === best);
      });
    }
    var t;
    c.addEventListener(
      'scroll',
      function () {
        cancelAnimationFrame(t);
        t = requestAnimationFrame(update);
        userHold();
      },
      { passive: true }
    );
    c.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') c.scrollBy({ left: cardW(), behavior: 'smooth' });
      if (e.key === 'ArrowLeft') c.scrollBy({ left: -cardW(), behavior: 'smooth' });
    });
    /* gentle auto-drift: pauses on hover / focus / touch / manual scroll, resumes after 4s idle */
    var idle = true,
      holdUntil = 0,
      inView = false;
    void idle;
    function userHold() {
      holdUntil = Date.now() + 4000;
    }
    ['pointerenter', 'focusin', 'touchstart'].forEach(function (ev) {
      c.addEventListener(ev, userHold, { passive: true });
    });
    new IntersectionObserver(
      function (es) {
        inView = es[0].isIntersecting;
      },
      { threshold: 0.3 }
    ).observe(c);
    (function drift() {
      if (
        inView &&
        !rm &&
        !document.hidden &&
        matchMedia('(pointer:fine)').matches &&
        !c.matches(':hover') &&
        Date.now() > holdUntil
      ) {
        if (c.scrollLeft + c.clientWidth >= c.scrollWidth - 4) c.scrollTo({ left: 0, behavior: 'auto' });
        else c.scrollLeft += 0.45;
      }
      requestAnimationFrame(drift);
    })();
    update();
  })();

  /* ---------- 04 APPROVAL demo (§43): press → green → seal → receipt → archive ---------- */
  var apprBtn = document.getElementById('apprBtn'),
    apprStamp = document.getElementById('apprStamp'),
    apprTime = document.getElementById('apprTime'),
    bigSeal = document.getElementById('bigSeal'),
    receipt = document.getElementById('receipt');
  if (canScrub) {
    gsap.fromTo(
      '#approveCard',
      { y: 50 },
      { y: 0, ease: 'none', scrollTrigger: { trigger: '#approval', start: 'top 75%', end: 'top 25%', scrub: 0.6 } }
    );
  }
  if (apprBtn) {
    apprBtn.addEventListener('click', function () {
      if (apprBtn.disabled) return;
      apprBtn.style.transform = 'scale(.985)';
      setTimeout(
        function () {
          apprBtn.style.transform = '';
          apprBtn.disabled = true;
          apprBtn.classList.remove('btn-primary');
          apprBtn.classList.add('btn-green');
          apprBtn.textContent = '✓ Approved';
          if (bigSeal) bigSeal.classList.add('show');
          if (apprTime)
            apprTime.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toUpperCase();
          if (apprStamp) apprStamp.classList.add('show');
          if (receipt) {
            receipt.classList.add('show');
            if (!rm) {
              receipt.animate(
                [
                  { transform: 'translateX(-50%) translateY(0)', opacity: 1 },
                  { transform: 'translateX(-50%) translateY(240px)', opacity: 0 },
                ],
                { duration: 1100, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }
              ).onfinish = function () {
                receipt.style.display = 'none';
              };
            }
          }
        },
        rm ? 0 : 120
      );
    });
  }

  /* ---------- 05 ARCHIVE filters (§24/§48) ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('#archFilters button'));
  var archEvs = Array.prototype.slice.call(document.querySelectorAll('.arch-ev'));
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) {
        b.classList.remove('on');
      });
      btn.classList.add('on');
      var f = btn.getAttribute('data-f');
      archEvs.forEach(function (ev) {
        ev.classList.toggle('hide', f !== 'all' && ev.getAttribute('data-state') !== f);
      });
      ScrollTrigger.refresh();
    });
  });

  /* ---------- shared trace: archive ↔ invoice (§55, data-change-id) ---------- */
  function trace(id, on) {
    document.querySelectorAll('[data-change-id="' + id + '"]').forEach(function (el) {
      el.classList.toggle('lit', on);
    });
  }
  archEvs.forEach(function (ev) {
    var id = ev.getAttribute('data-change-id');
    ev.addEventListener('mouseenter', function () {
      trace(id, true);
    });
    ev.addEventListener('mouseleave', function () {
      trace(id, false);
    });
    ev.addEventListener('focus', function () {
      trace(id, true);
    });
    ev.addEventListener('blur', function () {
      trace(id, false);
    });
  });
  var invSrc = document.getElementById('invSrc');
  var invRows = Array.prototype.slice.call(document.querySelectorAll('.inv-row'));
  invRows.forEach(function (row) {
    function show() {
      var id = row.getAttribute('data-change-id');
      trace(id, true);
      var ev = document.querySelector('.arch-ev[data-change-id="' + id + '"]');
      if (ev && invSrc) {
        var t = ev.querySelector('.t');
        var d = ev.querySelector('.d');
        invSrc.textContent = '← ' + (t ? t.textContent : '') + ' · ' + (d ? d.textContent : '');
        ev.classList.add('lit');
        setTimeout(function () {
          ev.classList.remove('lit');
        }, 1800);
      }
    }
    row.addEventListener('click', show);
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        show();
      }
    });
    row.addEventListener('mouseenter', function () {
      trace(row.getAttribute('data-change-id'), true);
    });
    row.addEventListener('mouseleave', function () {
      if (document.activeElement !== row) trace(row.getAttribute('data-change-id'), false);
    });
  });

  /* ---------- 06 INVOICE assembly (§53/§54): tokens fly in, total steps ---------- */
  var invSec = document.getElementById('invoice');
  function setTotal(v) {
    if (invTotalEl) invTotalEl.textContent = '$' + v.toLocaleString();
  }
  setTotal(total);
  if (canScrub && invSec) {
    invSec.style.minHeight = '210vh';
    var wrap = document.getElementById('invoiceDoc').parentElement;
    wrap.style.position = 'sticky';
    wrap.style.top = '96px';
    wrap.style.paddingBottom = '12vh';
    var rows = {
      'change-01': document.querySelector('[data-change-id="change-01"].inv-row'),
      'change-02': document.querySelector('[data-change-id="change-02"].inv-row'),
      'change-03': document.querySelector('[data-change-id="change-03"].inv-row'),
    };
    var toks = { 'change-01': '#tok1', 'change-02': '#tok2', 'change-03': '#tok3' };
    var steps = [
      ['change-01', 2980, 0.2, 0.48],
      ['change-02', 3200, 0.46, 0.7],
      ['change-03', 3680, 0.68, 0.9],
    ];
    Object.keys(rows).forEach(function (k) {
      rows[k].classList.add('dim');
    });
    setTotal(2800);
    ScrollTrigger.create({
      trigger: invSec,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: function (self) {
        var p = self.progress;
        steps.forEach(function (s) {
          var id = s[0],
            done = p > s[3],
            flying = p > s[2] && p <= s[3];
          rows[id].classList.toggle('dim', !done);
          rows[id].classList.toggle('lit', flying);
          var el = document.querySelector(toks[id]);
          if (flying) {
            var k = (p - s[2]) / (s[3] - s[2]);
            var fromLeft = id !== 'change-02';
            el.style.display = 'block';
            el.style.opacity = String(1 - k * 0.3);
            el.style.transform =
              'translate(' + (fromLeft ? -1 : 1) * 220 * (1 - k) + 'px,' + 40 * (1 - k) + 'px) scale(' + (1 - 0.15 * (1 - k)) + ')';
          } else if (done) {
            el.style.display = 'none';
          } else {
            el.style.display = 'block';
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
        });
        var cur = 2800;
        steps.forEach(function (s) {
          if (p > s[3]) cur = s[1];
        });
        setTotal(cur);
      },
    });
  }

  /* ---------- 08 FOLDERS dossier (§56/§57) ---------- */
  var folderData = {
    dev: { prof: 'Developer', orig: 'Marketing site', req: '“Can users sign in too?”', cost: '+$900', time: '+5 days' },
    des: { prof: 'Designer', orig: 'Website design', req: '“Could you also make the pitch deck?”', cost: '+$350', time: '+2 days' },
    wri: { prof: 'Writer', orig: '5 landing pages', req: '“Can we add the email sequence?”', cost: '+$240', time: '+2 days' },
    mar: { prof: 'Marketer', orig: 'Launch campaign', req: '“Can you manage next month too?”', cost: '+$600', time: '+4 weeks' },
    con: { prof: 'Consultant', orig: 'Audit + recommendations', req: '“Can you join implementation calls?”', cost: '+$400', time: '4 sessions' },
  };
  var fTabs = Array.prototype.slice.call(document.querySelectorAll('.folder-tab'));
  var fSheet = document.getElementById('folderSheet');
  fTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      if (tab.classList.contains('on')) return;
      fTabs.forEach(function (t) {
        t.classList.remove('on');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('on');
      tab.setAttribute('aria-selected', 'true');
      var d = folderData[tab.getAttribute('data-folder')];
      function swap() {
        document.getElementById('fProf').textContent = d.prof;
        document.getElementById('fOrig').textContent = d.orig;
        document.getElementById('fReq').textContent = d.req;
        document.getElementById('fCost').textContent = d.cost;
        document.getElementById('fTime').textContent = d.time;
        ScrollTrigger.refresh();
      }
      if (rm || !fSheet) {
        swap();
        return;
      }
      fSheet.animate(
        [
          { opacity: 1, transform: 'translateY(0)' },
          { opacity: 0, transform: 'translateY(-6px)' },
        ],
        { duration: 140, easing: 'ease-out', fill: 'forwards' }
      ).onfinish = function () {
        swap();
        fSheet.animate(
          [
            { opacity: 0, transform: 'translateY(8px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }
        );
      };
    });
  });

  /* ---------- 03 FORMALIZE steps highlight (rhythm surgery) ---------- */
  var fsteps = Array.prototype.slice.call(document.querySelectorAll('.fstep'));
  function setFstep(n) {
    fsteps.forEach(function (s) {
      s.classList.toggle('on', +s.getAttribute('data-fstep') <= n);
    });
  }
  if (canScrub) {
    ScrollTrigger.create({
      trigger: '#formalize',
      start: 'top top',
      end: '+=200%',
      onUpdate: function (self) {
        var p = self.progress;
        setFstep(p < 0.35 ? 0 : p < 0.65 ? 1 : 2);
      },
    });
  }

  /* ---------- TRAVELER (continuity plan, option B): one token approval → archive → invoice ---------- */
  var traveler = document.getElementById('traveler'),
    travelRail = document.getElementById('travelRail'),
    travelerState = document.getElementById('travelerState'),
    archEv3 = document.querySelector('.arch-ev[data-change-id="change-03"]');
  if (canScrub && traveler && archEv3) {
    ScrollTrigger.create({
      trigger: '#approval',
      start: 'top 55%',
      endTrigger: '#invoice',
      end: 'center 55%',
      scrub: 0.6,
      onToggle: function (self) {
        traveler.classList.toggle('trav-on', self.isActive);
        if (travelRail) travelRail.classList.toggle('trav-on', self.isActive);
      },
      onUpdate: function (self) {
        var p = self.progress,
          vh = window.innerHeight;
        /* path: approval card (62vh) → cruise (38vh) → archive dock (46vh) → invoice (58vh) → dissolve */
        var y;
        if (p < 0.3) {
          y = vh * 0.62 - vh * 0.24 * (p / 0.3);
          travelerState.textContent = 'APPROVED — FILING ↓';
        } else if (p < 0.55) {
          y = vh * 0.38 + vh * 0.08 * ((p - 0.3) / 0.25);
          travelerState.textContent = 'ENTERING ARCHIVE ↓';
        } else if (p < 0.75) {
          y = vh * 0.46;
          travelerState.textContent = '✓ RECORDED · SEP 02';
        } else {
          y = vh * 0.46 + vh * 0.12 * ((p - 0.75) / 0.25);
          travelerState.textContent = '→ INVOICE ROW 04';
        }
        traveler.style.transform = 'translateY(' + y + 'px) scale(' + (p > 0.88 ? 0.7 : 1) + ')';
        traveler.style.opacity = String(p > 0.88 ? 1 - (p - 0.88) / 0.12 : 1);
        archEv3.classList.toggle('lit', p > 0.55 && p < 0.8);
      },
    });
  }

  /* ---------- 10 FINAL drawer breath ---------- */
  if (canScrub) {
    gsap
      .timeline({ scrollTrigger: { trigger: '#final', start: 'top 70%', end: 'center 45%', scrub: 0.6 } })
      .fromTo('.static-next', { y: 0 }, { y: -22, ease: 'none' }, 0)
      .fromTo('#finalSlip', { y: -24, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.3);
  }
  /* ---------- hero atmosphere layered parallax (pointer:fine, motion-safe only) ----------
     glow ±3px · arcs ±5px · fragments ±8px · foreground untouched */
  (function () {
    var hero = document.getElementById('hero');
    if (!hero || !hero.querySelector('.scopeflow') || rm) return;
    if (!window.matchMedia('(pointer:fine)').matches) return;
    var tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      visible = false,
      raf = 0;
    new IntersectionObserver(
      function (es) {
        visible = es[0].isIntersecting;
        if (visible && !raf) loop();
      },
      { threshold: 0 }
    ).observe(hero);
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    hero.addEventListener('pointerleave', function () {
      tx = 0;
      ty = 0;
    });
    function loop() {
      raf = 0;
      if (!visible) return;
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      hero.style.setProperty('--pgx', (cx * 3).toFixed(2) + 'px');
      hero.style.setProperty('--pgy', (cy * 2.5).toFixed(2) + 'px');
      hero.style.setProperty('--pax', (cx * 5).toFixed(2) + 'px');
      hero.style.setProperty('--pay', (cy * 4).toFixed(2) + 'px');
      hero.style.setProperty('--pfx', (cx * 8).toFixed(2) + 'px');
      hero.style.setProperty('--pfy', (cy * 6).toFixed(2) + 'px');
      raf = requestAnimationFrame(loop);
    }
  })();

  // Recalc pin positions once layout-affecting resources settle (fonts shift
  // text metrics; images are now dimension-locked above). Fonts-first avoids
  // the late jump that used to fire on window load mid-scroll.
  function refreshTriggers() {
    ScrollTrigger.refresh();
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshTriggers);
  }
  window.addEventListener('load', refreshTriggers);
})();
