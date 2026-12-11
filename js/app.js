/* 隆昌夏布 · 路由与渲染
 * 哈希路由：#/ 首页，#/p/:slug 工序详情页。
 */
(function () {
  'use strict';

  const app = document.getElementById('app');
  const SECTIONS = [
    ['intro', '缘起'],
    ['craft', '工序'],
    ['texture', '布之性'],
    ['modern', '新生'],
    ['heritage', '传承']
  ];

  /* ---------- 小工具 ---------- */

  function frame(src, alt, cls) {
    return '<figure class="frame' + (cls ? ' ' + cls : '') + '" data-file="' + src.split('/').pop() + '">' +
      '<img src="' + src + '" alt="' + alt + '" loading="lazy" ' +
      'onerror="this.parentElement.classList.add(\'is-empty\')">' +
      '</figure>';
  }

  function scrollToId(id, instant) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 76;
    if (instant) { window.scrollTo(0, Math.max(0, top)); return; }
    const y0 = window.scrollY;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    setTimeout(function () {
      if (Math.abs(window.scrollY - y0) < 2) window.scrollTo(0, Math.max(0, top));
    }, 140);
  }

  /* ---------- 首页 ---------- */

  function navBar(active) {
    return '<header class="nav">' +
      '<a class="nav-brand" href="#/">隆昌<span>夏布</span></a>' +
      '<nav class="nav-links">' +
      SECTIONS.map(function (s) {
        return '<a href="#/" data-scroll="' + s[0] + '"' + (active === s[0] ? ' class="on"' : '') + '>' + s[1] + '</a>';
      }).join('') +
      '</nav>' +
      '</header>';
  }

  function hero() {
    return '<section class="hero">' +
      '<div class="hero-weave" aria-hidden="true"></div>' +
      '<div class="hero-inner">' +
      '<p class="eyebrow eyebrow--light">' + SITE.place + '</p>' +
      '<h1 class="hero-title">' + SITE.title + '</h1>' +
      '<p class="hero-sub">' + SITE.heroSub + '</p>' +
      '<p class="hero-note">' + SITE.heroNote + '</p>' +
      '<a class="hero-cta" href="#/" data-scroll="craft">查看十二道工序<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12l7 7 7-7"/></svg></a>' +
      '</div>' +
      '<div class="hero-vertical" aria-hidden="true">经纬之间</div>' +
      '<div class="hero-scroll">' + SITE.scrollHint + '<i></i></div>' +
      '</section>';
  }

  function secIntro() {
    const d = SITE.intro;
    return '<section class="sec" id="intro">' +
      '<div class="wrap">' +
      '<header class="sec-head reveal">' +
      '<p class="eyebrow">' + d.label + '</p>' +
      '<h2 class="sec-title">' + d.title + '</h2>' +
      '<p class="sec-lead">' + d.lead + '</p>' +
      '</header>' +
      '<div class="intro-grid">' +
      '<div class="intro-text reveal">' + d.paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>' +
      '<div class="intro-side reveal">' +
      '<div class="stats">' +
      d.stats.map(function (s) {
        return '<div class="stat"><span class="stat-num">' + s.num + '<i>' + s.unit + '</i></span><span class="stat-text">' + s.text + '</span></div>';
      }).join('') +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>';
  }

  function secCraft() {
    const d = SITE.craft;
    return '<section class="sec sec--paper" id="craft">' +
      '<div class="wrap">' +
      '<header class="sec-head reveal">' +
      '<p class="eyebrow">' + d.label + '</p>' +
      '<h2 class="sec-title">' + d.title + '</h2>' +
      '<p class="sec-lead">' + d.lead + '</p>' +
      '</header>' +
      '<div class="grid">' +
      PROCESS.map(function (p) {
        return '<a class="card reveal" href="#/p/' + p.slug + '" style="--d:' + (p.n % 12) * 40 + 'ms">' +
          '<span class="frame card-frame" data-file="' + p.img.split('/').pop() + '">' +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" onerror="this.parentElement.classList.add(\'is-empty\')">' +
          '<span class="card-n">' + String(p.n).padStart(2, '0') + '</span>' +
          '</span>' +
          '<span class="card-meta">' +
          '<span class="card-name">' + p.name + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' +
          '<span class="card-sub">' + p.sub + '</span>' +
          '</span>' +
          '</a>';
      }).join('') +
      '</div>' +
      '<p class="grid-note reveal">' + d.note + '</p>' +
      '</div>' +
      '</section>';
  }

  function secTexture() {
    const d = SITE.texture;
    return '<section class="sec sec--indigo" id="texture">' +
      '<div class="wrap">' +
      '<header class="sec-head sec-head--light reveal">' +
      '<p class="eyebrow eyebrow--light">' + d.label + '</p>' +
      '<h2 class="sec-title">' + d.title + '</h2>' +
      '<p class="sec-lead">' + d.lead + '</p>' +
      '</header>' +
      '<div class="quotes">' +
      d.quotes.map(function (q) {
        return '<div class="quote reveal"><span class="quote-q">' + q.q + '</span><span class="quote-d">' + q.d + '</span></div>';
      }).join('') +
      '</div>' +
      '<ul class="props">' +
      d.props.map(function (p) {
        return '<li class="reveal"><b>' + p[0] + '</b><span>' + p[1] + '</span></li>';
      }).join('') +
      '</ul>' +
      '</div>' +
      '</section>';
  }

  function secModern() {
    const d = SITE.modern;
    return '<section class="sec" id="modern">' +
      '<div class="wrap">' +
      '<header class="sec-head reveal">' +
      '<p class="eyebrow">' + d.label + '</p>' +
      '<h2 class="sec-title">' + d.title + '</h2>' +
      '<p class="sec-lead">' + d.lead + '</p>' +
      '</header>' +
      '<div class="grid">' +
      d.groups.map(function (g, i) {
        return '<a class="card reveal" href="#/m/' + g.slug + '" style="--d:' + i * 50 + 'ms">' +
          '<span class="frame card-frame" data-file="' + g.img.split('/').pop() + '">' +
          '<img src="' + g.img + '" alt="' + g.name + '" loading="lazy" onerror="this.parentElement.classList.add(\'is-empty\')">' +
          '<span class="card-n">' + String(i + 1).padStart(2, '0') + '</span>' +
          '</span>' +
          '<span class="card-meta">' +
          '<span class="card-name">' + g.name + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' +
          '<span class="card-sub">' + g.items.length + ' 类产品</span>' +
          '</span>' +
          '</a>';
      }).join('') +
      '</div>' +
      '</div>' +
      '</section>';
  }

  function secHeritage() {
    const d = SITE.heritage;
    return '<section class="sec sec--paper" id="heritage">' +
      '<div class="wrap">' +
      '<header class="sec-head reveal">' +
      '<p class="eyebrow">' + d.label + '</p>' +
      '<h2 class="sec-title">' + d.title + '</h2>' +
      '<p class="sec-lead">' + d.lead + '</p>' +
      '</header>' +
      '<dl class="facts">' +
      d.facts.map(function (f) {
        return '<div class="fact reveal"><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>';
      }).join('') +
      '</dl>' +
      '</div>' +
      '</section>';
  }

  function footer() {
    return '<footer class="foot">' +
      '<div class="wrap">' +
      '<div class="foot-src">' +
      '<h4>资料来源</h4>' +
      '<ol>' +
      SITE.sources.map(function (s) {
        return '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + s.name + '</a><span>' + s.org + '</span><p>' + s.note + '</p></li>';
      }).join('') +
      '</ol>' +
      '<p class="foot-dis">' + SITE.disclaimer + '</p>' +
      '</div>' +
      '<div class="foot-end">' +
      '<span>隆昌夏布 · 四川省非物质文化遗产代表性项目</span>' +
      '<a href="#/" data-scroll="craft">回到工序总览 ↑</a>' +
      '</div>' +
      '</div>' +
      '</footer>';
  }

  function homeView() {
    return navBar('') + '<main id="main">' +
      hero() + secIntro() + secCraft() + secTexture() + secModern() + secHeritage() + footer() +
      '</main>';
  }

  /* ---------- 工序详情页 ---------- */

  function rail(cur) {
    return '<div class="rail" role="navigation" aria-label="工序进度">' +
      '<div class="rail-inner">' +
      PROCESS.map(function (p) {
        return '<a class="rail-i' + (p.slug === cur ? ' on' : '') + '" href="#/p/' + p.slug + '">' +
          '<i></i><span>' + String(p.n).padStart(2, '0') + ' ' + p.name + '</span>' +
          '</a>';
      }).join('') +
      '</div>' +
      '</div>';
  }

  function processView(slug) {
    const i = PROCESS.findIndex(function (p) { return p.slug === slug; });
    if (i < 0) return homeView();
    const p = PROCESS[i];
    const prev = PROCESS[i - 1];
    const next = PROCESS[i + 1];

    return '<header class="nav nav--detail">' +
      '<a class="nav-brand" href="#/">隆昌<span>夏布</span></a>' +
      '<div class="nav-pager">' +
      '<a href="#/" class="nav-back">← 工序总览</a>' +
      '<span class="nav-count">' + String(p.n).padStart(2, '0') + ' / ' + String(PROCESS.length).padStart(2, '0') + '</span>' +
      '</div>' +
      '</header>' +
      '<main id="main" class="p-main">' +
      rail(p.slug) +
      '<article class="p-art">' +

      '<div class="p-hero reveal">' +
      frame(p.img, p.name + ' — ' + p.sub, 'frame--wide') +
      '<div class="p-hero-txt">' +
      '<span class="p-hero-n">' + String(p.n).padStart(2, '0') + '</span>' +
      '<h1>' + p.name + '</h1>' +
      '<p>' + p.sub + '</p>' +
      '</div>' +
      '</div>' +

      '<div class="wrap">' +
      '<p class="p-lead reveal">' + p.lead + '</p>' +
      (p.cite ? '<p class="p-cite reveal">本工序的关键描述有资料原文支撑。</p>' : '') +

      '<div class="p-body">' +
      '<div class="p-prose">' + p.paras.map(function (t) { return '<p class="reveal">' + t + '</p>'; }).join('') + '</div>' +
      '<aside class="p-aside reveal">' +
      '<h3>要点</h3>' +
      '<dl>' + p.points.map(function (q) {
        return '<div><dt>' + q[0] + '</dt><dd>' + q[1] + '</dd></div>';
      }).join('') + '</dl>' +
      '</aside>' +
      '</div>' +

      '<nav class="p-nav">' +
      (prev
        ? '<a class="p-nav-i" href="#/p/' + prev.slug + '"><span>上一道 · ' + String(prev.n).padStart(2, '0') + '</span><b>' + prev.name + '</b></a>'
        : '<span class="p-nav-i p-nav-i--ghost"><span>已是第一道</span><b>打麻</b></span>') +
      (next
        ? '<a class="p-nav-i p-nav-i--next" href="#/p/' + next.slug + '"><span>下一道 · ' + String(next.n).padStart(2, '0') + '</span><b>' + next.name + '</b></a>'
        : '<span class="p-nav-i p-nav-i--ghost"><span>已是最后一道</span><b>印染</b></span>') +
      '</nav>' +
      '</div>' +
      '</article>' +
      footer() +
      '</main>';
  }

  /* ---------- 产品分组详情页 ---------- */

  function groupView(slug) {
    const groups = SITE.modern.groups;
    const i = groups.findIndex(function (g) { return g.slug === slug; });
    if (i < 0) return homeView();
    const g = groups[i];
    const prev = groups[i - 1];
    const next = groups[i + 1];
    const d = SITE.modern;

    return '<header class="nav nav--detail">' +
      '<a class="nav-brand" href="#/">隆昌<span>夏布</span></a>' +
      '<div class="nav-pager">' +
      '<a href="#/" data-scroll="modern" class="nav-back">← ' + d.title + '</a>' +
      '<span class="nav-count">' + String(i + 1).padStart(2, '0') + ' / ' + String(groups.length).padStart(2, '0') + '</span>' +
      '</div>' +
      '</header>' +
      '<main id="main" class="p-main">' +
      '<article class="p-art">' +
      '<div class="wrap">' +
      '<header class="m-head reveal">' +
      '<p class="eyebrow">' + d.label + ' · ' + d.title + '</p>' +
      '<h1>' + g.name + '</h1>' +
      '<p class="m-lead">' + g.desc + '</p>' +
      '</header>' +
      '<div class="grid grid--prod">' +
      g.items.map(function (it, k) {
        return '<div class="card card--static reveal" style="--d:' + k * 50 + 'ms">' +
          '<span class="frame card-frame" data-file="' + it.img.split('/').pop() + '">' +
          '<img src="' + it.img + '" alt="' + it.name + '" loading="lazy" onerror="this.parentElement.classList.add(\'is-empty\')">' +
          '<span class="card-n">' + String(k + 1).padStart(2, '0') + '</span>' +
          '</span>' +
          '<span class="card-meta">' +
          '<span class="card-name">' + it.name + '</span>' +
          '<span class="card-sub card-sub--note">' + it.note + '</span>' +
          '</span>' +
          '</div>';
      }).join('') +
      '</div>' +
      '<nav class="p-nav">' +
      (prev
        ? '<a class="p-nav-i" href="#/m/' + prev.slug + '"><span>上一组</span><b>' + prev.name + '</b></a>'
        : '<span class="p-nav-i p-nav-i--ghost"><span>已是第一组</span><b>' + g.name + '</b></span>') +
      (next
        ? '<a class="p-nav-i p-nav-i--next" href="#/m/' + next.slug + '"><span>下一组</span><b>' + next.name + '</b></a>'
        : '<span class="p-nav-i p-nav-i--ghost"><span>已是最后一组</span><b>' + g.name + '</b></span>') +
      '</nav>' +
      '</div>' +
      '</article>' +
      footer() +
      '</main>';
  }

  /* ---------- 路由 ---------- */

  let observer = null;
  let pendingScroll = null;

  function observeReveal() {
    if (observer) observer.disconnect();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
  }

  function bindScrollLinks(root) {
    root.querySelectorAll('[data-scroll]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        const id = a.getAttribute('data-scroll');
        if (!location.hash || location.hash === '#/') {
          scrollToId(id);
        } else {
          pendingScroll = id;
          location.hash = '#/';
        }
      });
    });
  }

  function route() {
    const h = location.hash || '#/';
    const m = h.match(/^#\/p\/([\w-]+)\/?$/);
    const mg = h.match(/^#\/m\/([\w-]+)\/?$/);
    app.innerHTML = m ? processView(m[1]) : (mg ? groupView(mg[1]) : homeView());
    bindScrollLinks(app);
    observeReveal();
    document.body.classList.toggle('is-detail', !!m || !!mg);
    if (pendingScroll) {
      const id = pendingScroll;
      pendingScroll = null;
      scrollToId(id, true);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function syncNav() {
    const nav = app.querySelector('.nav');
    if (!nav) return;
    nav.classList.toggle('is-solid', document.body.classList.contains('is-detail') || window.scrollY > 40);
  }

  function render() {
    route();
    syncNav();
  }

  window.addEventListener('hashchange', render);

  window.addEventListener('scroll', function () {
    window.requestAnimationFrame(syncNav);
  }, { passive: true });

  document.addEventListener('keydown', function (e) {
    if (!document.body.classList.contains('is-detail')) return;
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    const h = location.hash || '';
    const m = h.match(/^#\/p\/([\w-]+)\/?$/);
    if (m) {
      const i = PROCESS.findIndex(function (p) { return p.slug === m[1]; });
      if (e.key === 'ArrowRight' && PROCESS[i + 1]) location.hash = '#/p/' + PROCESS[i + 1].slug;
      if (e.key === 'ArrowLeft' && PROCESS[i - 1]) location.hash = '#/p/' + PROCESS[i - 1].slug;
      return;
    }
    const mg = h.match(/^#\/m\/([\w-]+)\/?$/);
    if (mg) {
      const gs = SITE.modern.groups;
      const i = gs.findIndex(function (g) { return g.slug === mg[1]; });
      if (e.key === 'ArrowRight' && gs[i + 1]) location.hash = '#/m/' + gs[i + 1].slug;
      if (e.key === 'ArrowLeft' && gs[i - 1]) location.hash = '#/m/' + gs[i - 1].slug;
    }
  });

  render();
})();
