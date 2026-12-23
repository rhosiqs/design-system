/* @ds-bundle: {"format":4,"namespace":"SimpleGene","components":[{"name":"DocPage"},{"name":"DocCover"},{"name":"Toc"},{"name":"SectionTitle"},{"name":"PageFooter"},{"name":"Slide"},{"name":"TitleSlide"},{"name":"SectionSlide"},{"name":"ContentSlide"},{"name":"FigureSlide"},{"name":"DeckTemplate"},{"name":"AgendaSlide"},{"name":"CardsSlide"},{"name":"QuadrantSlide"},{"name":"ChartSlide"},{"name":"TimelineSlide"},{"name":"ImageSlide"},{"name":"QuoteSlide"},{"name":"StatementSlide"},{"name":"BarChart"},{"name":"LineChart"},{"name":"Timeline"},{"name":"Figure"},{"name":"DataTable"},{"name":"Callout"},{"name":"References"},{"name":"Pill"},{"name":"Emblem"},{"name":"GeneStripe"},{"name":"Helix"},{"name":"Decor"}]} */
(function () {
  var R = window.React, h = R.createElement, F = R.Fragment;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function mm(n) { return 'calc(' + n + ' * var(--mm))'; }
  function u(n) { return 'calc(' + n + ' * var(--u))'; }

  /* ── GeneStripe: a bar coloured by a DNA sequence. Runs of one base merge into one segment. ── */
  function GeneStripe(p) {
    var seq = String(p.sequence || 'AGTC').toUpperCase().replace(/[^ATCG]/g, '');
    var runs = [];
    for (var i = 0; i < seq.length; i++) {
      if (runs.length && runs[runs.length - 1].b === seq[i]) runs[runs.length - 1].n++;
      else runs.push({ b: seq[i], n: 1 });
    }
    var t = mm(p.thickness == null ? 2 : p.thickness);
    var st = Object.assign(p.vertical ? { width: t, height: p.length || '100%' } : { height: t, width: p.length || '100%' }, p.style);
    return h('div', { className: cx('sg-stripe', p.vertical && 'sg-v', p.className), style: st, role: 'img', 'aria-label': p.label || ('DNA ' + seq) },
      runs.map(function (r, k) { return h('span', { key: k, className: 'sg-b-' + r.b, style: { flex: r.n + ' 0 0' } }); }));
  }

  /* ── Helix: the double-helix divider (A strand green, G strand gold, neutral rungs). ── */
  function Helix(p) {
    var w = p.width || 200;
    return h('svg', { className: 'sg-helix', viewBox: '0 0 200 28', fill: 'none', 'aria-hidden': 'true', style: { width: u(w), height: u(w * 0.14) } },
      h('g', { stroke: 'var(--neutral-300)', strokeWidth: 1.5 }, [25, 75, 125, 175].map(function (x) { return h('line', { key: x, x1: x, y1: 4, x2: x, y2: 24 }); })),
      h('path', { d: 'M0 14 C12.5 0 37.5 0 50 14 S87.5 28 100 14 S137.5 0 150 14 S187.5 28 200 14', stroke: 'var(--gene-a)', strokeWidth: 2.5, strokeLinecap: 'round' }),
      h('path', { d: 'M0 14 C12.5 28 37.5 28 50 14 S87.5 0 100 14 S137.5 28 150 14 S187.5 0 200 14', stroke: 'var(--gene-g)', strokeWidth: 2.5, strokeLinecap: 'round' }));
  }

  /* ── Decor: the ornament layer. Positions in mm of the short side, as on the A4 source. ── */
  function disc(pos, size, color, extra) { return { k: 'disc', pos: pos, w: size, hgt: size, color: color, extra: extra }; }
  function ring(pos, size, color) { return { k: 'ring', pos: pos, w: size, hgt: size, color: color }; }
  function dots(pos, w, hh, tone) { return { k: 'dots', pos: pos, w: w, hgt: hh, tone: tone }; }
  function strip(pos, len, seq, vertical) { return { k: 'stripe', pos: pos, len: len, seq: seq, vertical: vertical }; }
  var PRESETS = {
    cover: [
      disc({ top: -30, right: -30 }, 80, 'green-300'), disc({ top: 8, right: 48 }, 8, 'green-400'),
      disc({ bottom: -26, left: -26 }, 70, 'accent-200'), disc({ bottom: 8, left: 40 }, 6, 'accent-300'),
      dots({ top: 18, left: 6 }, 30, 25, 'green'), dots({ bottom: 18, right: 6 }, 30, 25, 'beige'),
      ring({ top: 4, left: 24 }, 6, 'green-600'), ring({ bottom: 5, right: 36 }, 6, 'accent-400'),
      strip({ top: 9, left: 18, right: 18 }, null, 'ATGGCTTCCAAGGTAC')],
    toc: [
      disc({ top: -22, left: -22 }, 56, 'accent-200'), disc({ top: 30, left: 4 }, 5, 'accent-300'),
      disc({ bottom: -34, right: -34 }, 84, 'green-300'), ring({ bottom: 6, right: 54 }, 7, 'green-600'),
      dots({ top: 5, right: 28 }, 40, 10, 'green'), dots({ bottom: 40, left: 5 }, 10, 40, 'beige'),
      ring({ top: 6, right: 14 }, 6, 'accent-400'), strip({ bottom: 9, left: 18 }, 60, 'AGTC')],
    a: [
      disc({ top: -26, right: -26 }, 62, 'green-300'), disc({ top: 40, right: 7 }, 6, 'green-400'),
      ring({ top: 8, right: 44 }, 5, 'green-600'), disc({ bottom: -20, left: -20 }, 50, 'accent-200'),
      disc({ bottom: 34, left: 6 }, 5, 'accent-300'), strip({ top: 10, left: 18 }, 36, 'AGTC'),
      dots({ bottom: 26, right: 8 }, 30, 10, 'beige')],
    b: [
      strip({ top: 0, bottom: 0, left: 0 }, null, 'AGTC', true), disc({ top: -16, right: -16 }, 40, 'accent-200'),
      ring({ top: 28, right: 6 }, 5, 'accent-400'), dots({ top: 8, left: 10 }, 40, 8, 'green'),
      disc({ bottom: -34, right: 20 }, 70, 'green-300'), disc({ bottom: 14, right: 8 }, 6, 'green-400'),
      ring({ bottom: 8, left: 10 }, 6, 'green-600')],
    c: [
      strip({ top: 0, left: 0, right: 0 }, null, 'AGTCAGTC'),
      { k: 'disc', pos: { bottom: -60, left: -30 }, w: 120, hgt: 90, color: 'green-200' },
      { k: 'disc', pos: { bottom: -54, right: -24 }, w: 100, hgt: 80, color: 'accent-200', extra: { opacity: 0.85 } },
      { k: 'disc', pos: { bottom: 32, left: '50%' }, w: 5, hgt: 5, color: 'accent-300' },
      ring({ bottom: 40, left: 22 }, 6, 'green-600'), ring({ top: 10, right: 10 }, 6, 'accent-400'),
      dots({ top: 10, left: 10 }, 10, 30, 'green')],
    quiet: [
      strip({ top: 0, left: 0, right: 0 }, null, 'AGTCAGTC'),
      disc({ bottom: -30, right: -30 }, 64, 'green-300'), disc({ bottom: 36, right: 10 }, 5, 'accent-300')]
  };
  function place(pos) {
    var s = {};
    Object.keys(pos).forEach(function (k) { s[k] = typeof pos[k] === 'number' ? mm(pos[k]) : pos[k]; });
    return s;
  }
  function Decor(p) {
    var list = PRESETS[p.variant || 'a'];
    if (!list) return null;
    return h('div', { className: 'sg-decor', 'aria-hidden': 'true' }, list.map(function (d, i) {
      var s = place(d.pos);
      if (d.k === 'stripe') {
        var thick = d.vertical ? 3 : 2;
        var st = d.vertical ? { position: 'absolute', top: s.top, bottom: s.bottom, left: s.left, height: 'auto' }
                            : Object.assign({ position: 'absolute' }, s, d.len ? { width: mm(d.len) } : { width: 'auto' });
        if (!d.vertical && d.pos.left === 0 && d.pos.right === 0) st.borderRadius = 0;
        return h(GeneStripe, { key: i, sequence: d.seq, vertical: d.vertical, thickness: thick, style: st, label: '' });
      }
      Object.assign(s, { width: mm(d.w), height: mm(d.hgt) }, d.extra);
      if (d.k === 'disc') { s.background = 'var(--' + d.color + ')'; return h('i', { key: i, className: 'sg-disc', style: s }); }
      if (d.k === 'ring') { s.borderColor = 'var(--' + d.color + ')'; return h('i', { key: i, className: 'sg-ring', style: s }); }
      return h('i', { key: i, className: 'sg-dots sg-dots-' + d.tone, style: s });
    }));
  }

  /* ── small parts ── */
  function Pill(p) {
    return h('span', { className: cx('sg-pill', 'sg-pill-' + (p.tone || 'green'), p.size === 'sm' && 'sg-sm', p.className) }, p.children);
  }
  function Emblem(p) {
    var size = p.size || 120;
    return h('div', { className: cx('sg-emblem', p.src && 'sg-has-img'), style: { width: u(size), height: u(size) } },
      p.src ? h('img', { src: p.src, alt: p.label || '' }) : (p.label || '標誌'));
  }
  function PageFooter(p) {
    return h('div', { className: 'sg-footer' },
      h(GeneStripe, { sequence: 'AGTC', thickness: 1.2, length: u(48), label: '' }),
      h('span', { className: 'sg-run' }, p.running || ''),
      p.page != null ? h('span', { className: 'sg-pno' }, p.page) : null);
  }
  function SectionTitle(p) {
    var v = p.variant || 'a';
    var kicker = p.kicker ? h('div', { className: 'sg-kicker' }, p.kicker) : null;
    var title = h('h2', { className: 'sg-sec-title' }, p.title);
    if (v === 'b') return h('div', { className: 'sg-sec-b' },
      h('div', { className: 'sg-sec-b-row' }, h('span', { className: 'sg-sec-dot' }), title),
      kicker ? h('div', { className: 'sg-sec-b-row sg-sec-b-sub' }, kicker, h('span', { className: 'sg-leader', style: { transform: 'none' } })) : null);
    if (v === 'c') return h('div', { className: 'sg-sec-c' }, title, kicker, h('div', { className: 'sg-bar' }));
    return h('div', { className: 'sg-sec-a' },
      p.number != null ? h('span', { className: 'sg-sec-no' }, p.number) : null,
      h('div', { className: 'sg-sec-stack' }, title, kicker));
  }

  /* ── canvases ── */
  function DocPage(p) {
    return h('div', { className: cx('sg-page', p.className), style: p.style },
      h(Decor, { variant: p.decor || 'a' }),
      h('div', { className: 'sg-inner' },
        h('div', { className: 'sg-body' }, p.children),
        p.footer ? h(PageFooter, p.footer) : null));
  }
  function Slide(p) {
    return h('div', { className: cx('sg-slide', p.ratio === '4:3' && 'sg-43', p.className), style: p.style },
      h(Decor, { variant: p.decor || 'quiet' }),
      h('div', { className: 'sg-inner' },
        h('div', { className: 'sg-body' }, p.children),
        p.footer ? h(PageFooter, p.footer) : null));
  }

  /* ── document pages ── */
  var NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
  function DocCover(p) {
    var em = p.emblems || [];
    var eyebrow = p.eyebrow;
    return h('div', { className: 'sg-page' },
      h(Decor, { variant: 'cover' }),
      h('div', { className: 'sg-inner' },
        h('div', { className: 'sg-frame sg-cover' },
          (em.length || eyebrow) ? h('div', { className: 'sg-cover-top' },
            em.length ? h('div', { className: 'sg-emblems' }, em.map(function (e, i) { return h(Emblem, Object.assign({ key: i }, e)); })) : null,
            eyebrow ? h('div', { className: 'sg-school' }, eyebrow) : null) : null,
          h('div', { className: 'sg-cover-mid' }, h('h1', { className: 'sg-display' }, p.title), h(Helix, null)),
          p.author ? h('div', { className: 'sg-cover-who' },
            h('div', { className: 'sg-name' }, p.author),
            p.authorLatin ? h('div', { className: 'sg-latin' }, p.authorLatin) : null) : null,
          p.affiliation ? h(Pill, { tone: 'green' }, p.affiliation) : null)));
  }
  function Toc(p) {
    var items = p.items || [];
    return h('div', { className: 'sg-page' },
      h(Decor, { variant: 'toc' }),
      h('div', { className: 'sg-inner' },
        h('div', { className: 'sg-frame sg-toc' },
          h('div', { className: 'sg-toc-head' },
            h('h2', { className: 'sg-toc-title' }, p.title || '目錄'),
            h('div', { className: 'sg-kicker' }, p.kicker || 'CONTENTS'),
            h('div', { className: 'sg-bar' })),
          h('div', { className: 'sg-toc-list' }, items.map(function (it, i) {
            return h('div', { key: i, className: 'sg-toc-row' },
              h('span', { className: cx('sg-toc-no', i % 2 ? 'sg-even' : 'sg-odd') }, (NUM[i] || i + 1) + '、'),
              h('span', { className: 'sg-toc-label' }, it.label),
              h('span', { className: 'sg-leader' }),
              h('span', { className: 'sg-toc-page' }, 'p. ' + (it.page == null ? '__' : it.page)));
          })))));
  }

  /* ── academic parts ── */
  function Figure(p) {
    var box = { aspectRatio: p.ratio || (p.fill ? undefined : '4 / 3') };
    return h('figure', { className: 'sg-figure', style: p.fill ? { flex: 1 } : null },
      h('div', { className: cx('sg-figure-img', !p.src && 'sg-empty'), style: box },
        p.src ? h('img', { src: p.src, alt: p.alt || '' }) : (p.placeholder || '圖片')),
      (p.label || p.caption) ? h('figcaption', { className: 'sg-cap' }, p.label ? h('b', null, p.label) : null, p.caption) : null);
  }
  function DataTable(p) {
    var cols = p.columns || [];
    return h('div', { className: 'sg-table-wrap' },
      (p.label || p.caption) ? h('div', { className: 'sg-cap' }, p.label ? h('b', null, p.label) : null, p.caption) : null,
      h('table', { className: 'sg-table' },
        h('thead', null, h('tr', null, cols.map(function (c) { return h('th', { key: c.key, className: c.align === 'right' ? 'sg-num' : null }, c.label); }))),
        h('tbody', null, (p.rows || []).map(function (r, i) {
          return h('tr', { key: i }, cols.map(function (c) { return h('td', { key: c.key, className: c.align === 'right' ? 'sg-num' : null }, r[c.key]); }));
        }))),
      p.note ? h('div', { className: 'sg-cap' }, p.note) : null);
  }
  function Callout(p) {
    return h('div', { className: cx('sg-callout', 'sg-callout-' + (p.tone || 'green')) },
      p.title ? h('div', { className: 'sg-callout-title' }, p.title) : null,
      h('div', null, p.children));
  }
  function References(p) {
    return h('ol', { className: 'sg-refs' }, (p.items || []).map(function (it, i) {
      return h('li', { key: i }, h('span', { className: 'sg-ref-no' }, '[' + (i + 1) + ']'), h('span', null, it));
    }));
  }

  /* ── slide layouts ── */
  function TitleSlide(p) {
    return h('div', { className: cx('sg-slide', p.ratio === '4:3' && 'sg-43') },
      h(Decor, { variant: 'cover' }),
      h('div', { className: 'sg-inner' },
        h('div', { className: 'sg-frame sg-title-slide' },
          p.subtitle ? h('div', { className: 'sg-slide-sub' }, p.subtitle) : null,
          h('div', { className: 'sg-cover-mid' }, h('h1', { className: 'sg-slide-display' }, p.title), h(Helix, { width: 240 })),
          h('div', { className: 'sg-slide-who' },
            p.author ? h('div', { className: 'sg-slide-author' }, p.author) : null,
            p.meta ? h('div', { className: 'sg-slide-meta' }, p.meta) : null),
          p.affiliation ? h(Pill, { tone: 'green' }, p.affiliation) : null)));
  }
  function SectionSlide(p) {
    return h(Slide, { ratio: p.ratio, decor: p.decor || 'a', footer: p.footer },
      h('div', { className: 'sg-section-slide', style: { flex: 1, display: 'flex', flexDirection: 'column' } },
        h(SectionTitle, { variant: 'a', number: p.number, title: p.title, kicker: p.kicker })));
  }
  function ContentSlide(p) {
    return h(Slide, { ratio: p.ratio, decor: p.decor || 'quiet', footer: p.footer },
      h(SectionTitle, { variant: 'b', title: p.title, kicker: p.kicker }),
      p.columns ? h('div', { className: 'sg-cols' }, p.columns.map(function (c, i) { return h('div', { key: i }, c); })) : p.children);
  }
  function FigureSlide(p) {
    return h(Slide, { ratio: p.ratio, decor: p.decor || 'quiet', footer: p.footer },
      h(SectionTitle, { variant: 'b', title: p.title, kicker: p.kicker }),
      h('div', { className: cx('sg-cols', 'sg-cols-fig') },
        h('div', null, h(Figure, Object.assign({ fill: true }, p.figure))),
        h('div', null, p.children)));
  }


  /* ── more slide layouts ── */
  function Header(p) { return h(SectionTitle, { variant: 'b', title: p.title, kicker: p.kicker }); }
  function AgendaSlide(p) {
    return h(Slide, { ratio: p.ratio, decor: p.decor || 'a', footer: p.footer },
      h(Header, { title: p.title || '目錄', kicker: p.kicker || 'AGENDA' }),
      h('ol', { className: 'sg-agenda' }, (p.items || []).map(function (it, i) {
        return h('li', { key: i }, h('span', { className: cx('sg-agenda-no', i % 2 ? 'sg-even' : 'sg-odd') }, (i < 9 ? '0' : '') + (i + 1)), h('span', null, it));
      })));
  }
  function CardsSlide(p) {
    var items = p.items || [];
    return h(Slide, { ratio: p.ratio, decor: p.decor || 'quiet', footer: p.footer },
      h(Header, p),
      h('div', { className: 'sg-cards', style: { gridTemplateColumns: 'repeat(' + items.length + ', 1fr)' } }, items.map(function (it, i) {
        return h('div', { key: i, className: 'sg-card' },
          h('span', { className: cx('sg-card-no', i % 2 ? 'sg-even' : 'sg-odd') }, (i < 9 ? '0' : '') + (i + 1)),
          h('div', { className: 'sg-card-h' }, it.h), h('div', { className: 'sg-card-t' }, it.text));
      })));
  }
  function QuadrantSlide(p) {
    return h(Slide, { ratio: p.ratio, decor: p.decor || 'quiet', footer: p.footer },
      h(Header, p),
      h('div', { className: 'sg-quad' }, (p.items || []).slice(0, 4).map(function (it, i) {
        return h('div', { key: i, className: cx('sg-quad-cell', (i === 0 || i === 3) ? 'sg-callout-green' : 'sg-callout-beige') },
          h('div', { className: 'sg-card-h' }, it.h), h('div', { className: 'sg-card-t' }, it.text));
      })));
  }
  var SERIES = ['var(--green-700)', 'var(--accent)', 'var(--neutral-500)'];
  function Legend(p) {
    return h('div', { className: 'sg-legend' }, p.series.map(function (s, i) {
      return h('span', { key: i }, h('i', { style: { background: SERIES[i % 3] } }), s.name);
    }));
  }
  function niceMax(series) {
    var m = 0; series.forEach(function (s) { s.values.forEach(function (v) { if (v > m) m = v; }); });
    var step = Math.pow(10, Math.floor(Math.log10(m || 1))); return Math.ceil(m / step) * step;
  }
  function BarChart(p) {
    var cats = p.categories || [], ser = p.series || [], max = p.max || niceMax(ser);
    return h('div', { className: 'sg-chart' },
      ser.length > 1 ? h(Legend, { series: ser }) : null,
      h('div', { className: 'sg-chart-plot' },
        [0.25, 0.5, 0.75, 1].map(function (g) { return h('i', { key: g, className: 'sg-grid', style: { bottom: (g * 100) + '%' } }); }),
        h('div', { className: 'sg-bars' }, cats.map(function (c, ci) {
          return h('div', { key: ci, className: 'sg-bar-group' }, ser.map(function (s, si) {
            var v = s.values[ci];
            return h('div', { key: si, className: 'sg-bar-col', style: { height: (v / max * 100) + '%', background: SERIES[si % 3] } },
              h('span', { className: 'sg-bar-val' }, v));
          }));
        }))),
      h('div', { className: 'sg-chart-cats' }, cats.map(function (c, ci) { return h('span', { key: ci }, c); })),
      p.caption ? h('div', { className: 'sg-cap' }, p.label ? h('b', null, p.label) : null, p.caption) : null);
  }
  function LineChart(p) {
    var cats = p.categories || [], ser = p.series || [], max = p.max || niceMax(ser), n = cats.length;
    function x(i) { return n > 1 ? (i / (n - 1)) * 100 : 50; }
    return h('div', { className: 'sg-chart' },
      ser.length > 1 ? h(Legend, { series: ser }) : null,
      h('div', { className: 'sg-chart-plot sg-line-plot' },
        [0.25, 0.5, 0.75, 1].map(function (g) { return h('i', { key: g, className: 'sg-grid', style: { bottom: (g * 100) + '%' } }); }),
        h('svg', { className: 'sg-line-svg', viewBox: '0 0 100 100', preserveAspectRatio: 'none' }, ser.map(function (s, si) {
          return h('polyline', { key: si, fill: 'none', stroke: SERIES[si % 3], strokeWidth: 3, vectorEffect: 'non-scaling-stroke', strokeLinejoin: 'round',
            points: s.values.map(function (v, i) { return x(i) + ',' + (100 - v / max * 100); }).join(' ') });
        })),
        ser.map(function (s, si) {
          return s.values.map(function (v, i) {
            return h('i', { key: si + '-' + i, className: 'sg-pt', style: { left: x(i) + '%', bottom: (v / max * 100) + '%', background: SERIES[si % 3] } });
          });
        })),
      h('div', { className: 'sg-chart-cats sg-line-cats' }, cats.map(function (c, ci) { return h('span', { key: ci, style: { left: x(ci) + '%' } }, c); })),
      p.caption ? h('div', { className: 'sg-cap' }, p.label ? h('b', null, p.label) : null, p.caption) : null);
  }
  function ChartSlide(p) {
    var C = p.chart === 'line' ? LineChart : BarChart;
    return h(Slide, { ratio: p.ratio, decor: p.decor || 'quiet', footer: p.footer },
      h(Header, p),
      h('div', { className: 'sg-cols sg-cols-fig' },
        h('div', null, h(C, p.data)),
        h('div', null, p.children)));
  }
  function Timeline(p) {
    var items = p.items || [];
    return h('div', { className: 'sg-timeline' },
      h('i', { className: 'sg-tl-line' }),
      items.map(function (it, i) {
        return h('div', { key: i, className: 'sg-tl-item' },
          h('div', { className: cx('sg-tl-time', i % 2 ? 'sg-even' : 'sg-odd') }, it.time),
          h('i', { className: 'sg-tl-dot', style: { background: i % 2 ? 'var(--accent)' : 'var(--green-700)' } }),
          h('div', { className: 'sg-tl-label' }, it.label));
      }));
  }
  function TimelineSlide(p) {
    return h(Slide, { ratio: p.ratio, decor: p.decor || 'quiet', footer: p.footer }, h(Header, p), h(Timeline, { items: p.items }));
  }
  function ImageSlide(p) {
    return h('div', { className: cx('sg-slide', p.ratio === '4:3' && 'sg-43') },
      h('div', { className: 'sg-bleed' }, p.src ? h('img', { src: p.src, alt: p.alt || '' }) : h('span', null, p.placeholder || '滿版圖片')),
      h('div', { className: 'sg-inner' },
        h('div', { className: 'sg-bleed-card' },
          p.kicker ? h('div', { className: 'sg-kicker' }, p.kicker) : null,
          h('div', { className: 'sg-bleed-title' }, p.title),
          p.caption ? h('div', { className: 'sg-bleed-cap' }, p.caption) : null)));
  }
  function QuoteSlide(p) {
    return h(Slide, { ratio: p.ratio, decor: p.decor || 'c', footer: p.footer },
      h('div', { className: 'sg-quote' },
        h('blockquote', null, '「' , p.quote, '」'),
        p.source ? h('div', { className: 'sg-quote-src' }, '— ', p.source) : null));
  }
  function StatementSlide(p) {
    return h(Slide, { ratio: p.ratio, decor: p.decor || 'a', footer: p.footer },
      h('div', { className: 'sg-statement' },
        p.kicker ? h('div', { className: 'sg-kicker' }, p.kicker) : null,
        h('div', { className: 'sg-statement-t' }, p.statement),
        h('div', { className: 'sg-bar' }),
        p.children));
  }

  /* ── deck viewer and the sample deck ── */
  function DeckViewer(p) {
    var st = R.useState(0), idx = st[0], setIdx = st[1];
    var rs = R.useState(p.ratio || '16:9'), ratio = rs[0], setRatio = rs[1];
    var slides = p.slides(ratio);
    var go = function (d) { setIdx(function (i) { return Math.max(0, Math.min(slides.length - 1, i + d)); }); };
    R.useEffect(function () {
      function k(e) { if (e.key === 'ArrowRight' || e.key === 'ArrowDown') go(1); if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') go(-1); }
      window.addEventListener('keydown', k); return function () { window.removeEventListener('keydown', k); };
    }, [slides.length]);
    return h('div', { className: 'sg-deck' },
      h('div', { className: 'sg-deck-bar' },
        h('div', { className: 'sg-deck-seg', role: 'group', 'aria-label': '比例' }, ['16:9', '4:3'].map(function (r) {
          return h('button', { key: r, type: 'button', 'aria-pressed': ratio === r, onClick: function () { setRatio(r); } }, r);
        })),
        h('span', { className: 'sg-deck-count' }, (idx + 1) + ' / ' + slides.length),
        h('div', { className: 'sg-deck-nav' },
          h('button', { type: 'button', onClick: function () { go(-1); }, disabled: idx === 0, 'aria-label': '上一張' }, '‹'),
          h('button', { type: 'button', onClick: function () { go(1); }, disabled: idx === slides.length - 1, 'aria-label': '下一張' }, '›'))),
      h('div', { className: 'sg-deck-body' },
        h('div', { className: 'sg-deck-thumbs' }, slides.map(function (s, i) {
          return h('button', { key: i, type: 'button', className: 'sg-deck-thumb', 'aria-current': i === idx, onClick: function () { setIdx(i); } },
            h('span', null, i + 1), h('div', { className: 'sg-deck-mini' }, s));
        })),
        h('div', { className: cx('sg-deck-main', ratio === '4:3' && 'sg-deck-43') }, slides[idx])));
  }
  function sampleDeck(ratio) {
    var r = ratio, ft = function (n) { return { running: '簡報名稱', page: n }; };
    var bl = function (a) { return h('ul', null, a.map(function (t, i) { return h('li', { key: i }, t); })); };
    return [
      h(TitleSlide, { key: 1, ratio: r, title: '簡報標題', subtitle: '副標題', author: '講者姓名', meta: '場合名稱　・　2026.10', affiliation: '單位名稱' }),
      h(AgendaSlide, { key: 2, ratio: r, items: ['研究背景', '研究方法', '研究結果', '討論與結論'], footer: ft(2) }),
      h(SectionSlide, { key: 3, ratio: r, number: '01', title: '研究背景', kicker: 'BACKGROUND', footer: ft(3) }),
      h(ContentSlide, { key: 4, ratio: r, title: '單欄條列', kicker: 'BULLETS', footer: ft(4) }, bl(['第一個重點，一行說完', '第二個重點', '第三個重點', '最多五點'])),
      h(ContentSlide, { key: 5, ratio: r, title: '雙欄對照', kicker: 'TWO COLUMNS', footer: ft(5), columns: [
        h(F, { key: 'a' }, h('h3', null, '左欄小標'), bl(['重點一', '重點二', '重點三'])),
        h(F, { key: 'b' }, h('h3', null, '右欄小標'), bl(['重點一', '重點二', '重點三']))] }),
      h(CardsSlide, { key: 6, ratio: r, title: '三欄重點', kicker: 'THREE POINTS', footer: ft(6), items: [
        { h: '要點一', text: '一到兩行說明。' }, { h: '要點二', text: '一到兩行說明。' }, { h: '要點三', text: '一到兩行說明。' }] }),
      h(QuadrantSlide, { key: 7, ratio: r, title: '四象限', kicker: 'QUADRANTS', footer: ft(7), items: [
        { h: '象限一', text: '簡短說明。' }, { h: '象限二', text: '簡短說明。' }, { h: '象限三', text: '簡短說明。' }, { h: '象限四', text: '簡短說明。' }] }),
      h(ContentSlide, { key: 8, ratio: r, title: '資料表', kicker: 'TABLE', footer: ft(8) }, h(DataTable, {
        label: '表 1.', caption: '表格標題', note: '註：表格註解。',
        columns: [{ key: 'a', label: '項目' }, { key: 'b', label: '指標一', align: 'right' }, { key: 'c', label: '指標二', align: 'right' }, { key: 'd', label: '指標三', align: 'right' }],
        rows: [{ a: '組別 A', b: '24.1', c: '12.8', d: '0.42' }, { a: '組別 B', b: '27.6', c: '14.2', d: '0.51' }, { a: '組別 C', b: '31.3', c: '16.9', d: '0.63' }] })),
      h(ChartSlide, { key: 9, ratio: r, title: '長條圖', kicker: 'BAR CHART', footer: ft(9), chart: 'bar', data: {
        categories: ['A', 'B', 'C', 'D'], series: [{ name: '處理前', values: [24, 31, 28, 35] }, { name: '處理後', values: [30, 38, 33, 46] }], label: 'Fig. 1.', caption: '圖說文字' } }, bl(['觀察一', '觀察二'])),
      h(ChartSlide, { key: 10, ratio: r, title: '折線圖', kicker: 'LINE CHART', footer: ft(10), chart: 'line', data: {
        categories: ['0', '7', '14', '21', '28'], series: [{ name: '組別 A', values: [10, 18, 26, 31, 34] }, { name: '組別 B', values: [10, 14, 17, 22, 24] }], label: 'Fig. 2.', caption: '圖說文字（天）' } }, bl(['趨勢一', '趨勢二'])),
      h(TimelineSlide, { key: 11, ratio: r, title: '時間軸', kicker: 'TIMELINE', footer: ft(11), items: [
        { time: '2024', label: '階段一' }, { time: '2025', label: '階段二' }, { time: '2026', label: '階段三' }, { time: '2027', label: '階段四' }] }),
      h(ImageSlide, { key: 12, ratio: r, kicker: 'IMAGE', title: '滿版圖片', caption: '一行圖說' }),
      h(FigureSlide, { key: 13, ratio: r, title: '圖片與重點', kicker: 'FIGURE', footer: ft(13), figure: { label: 'Fig. 3.', caption: '圖說文字' } }, bl(['觀察一', '觀察二', '觀察三'])),
      h(ContentSlide, { key: 14, ratio: r, title: '兩圖比較', kicker: 'COMPARE', footer: ft(14), columns: [
        h(Figure, { key: 'a', fill: true, label: '(A)', caption: '處理前' }), h(Figure, { key: 'b', fill: true, label: '(B)', caption: '處理後' })] }),
      h(QuoteSlide, { key: 15, ratio: r, quote: '引言放在這裡，一到兩行為佳。', source: '出處', footer: ft(15) }),
      h(StatementSlide, { key: 16, ratio: r, kicker: 'KEY TAKEAWAY', statement: '一句話說完最重要的結論', footer: ft(16) },
        h(Callout, { title: '補充' }, '支持這個結論的一個關鍵證據。')),
      h(ContentSlide, { key: 17, ratio: r, title: '參考文獻', kicker: 'REFERENCES', footer: ft(17) }, h(References, { items: [
        'Author, A., & Author, B. (2024). Title of the article. Journal Name, 12(3), 45–67.',
        'Author, C. (2023). Title of the book. Publisher.',
        '作者（2022）。論文標題。期刊名稱，8(2)，10–20。'] })),
      h(TitleSlide, { key: 18, ratio: r, title: '謝謝聆聽', subtitle: 'Q & A', author: '講者姓名', meta: 'email@example.com' })
    ];
  }
  var F = R.Fragment;
  function DeckTemplate(p) { return h(DeckViewer, { ratio: p.ratio, slides: sampleDeck }); }

  window.SimpleGene = {
    DocPage: DocPage, DocCover: DocCover, Toc: Toc, SectionTitle: SectionTitle, PageFooter: PageFooter,
    Slide: Slide, TitleSlide: TitleSlide, SectionSlide: SectionSlide, ContentSlide: ContentSlide, FigureSlide: FigureSlide,
    Figure: Figure, DataTable: DataTable, Callout: Callout, References: References,
    Pill: Pill, Emblem: Emblem, GeneStripe: GeneStripe, Helix: Helix, Decor: Decor,
    AgendaSlide: AgendaSlide, CardsSlide: CardsSlide, QuadrantSlide: QuadrantSlide, ChartSlide: ChartSlide, TimelineSlide: TimelineSlide,
    ImageSlide: ImageSlide, QuoteSlide: QuoteSlide, StatementSlide: StatementSlide, BarChart: BarChart, LineChart: LineChart, Timeline: Timeline,
    DeckViewer: DeckViewer, DeckTemplate: DeckTemplate, sampleDeck: sampleDeck
  };
})();
