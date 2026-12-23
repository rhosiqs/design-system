/* @ds-bundle: {"format":4,"namespace":"Lichen","components":[{"name":"Button"},{"name":"IconButton"},{"name":"ValueChip"},{"name":"SegmentedControl"},{"name":"Tabs"},{"name":"Toggle"},{"name":"Checkbox"},{"name":"RadioGroup"},{"name":"Slider"},{"name":"TextField"},{"name":"Select"},{"name":"Card"},{"name":"ListRow"},{"name":"Table"},{"name":"Dialog"},{"name":"Banner"},{"name":"StatusPill"},{"name":"ProgressBar"},{"name":"LineChart"},{"name":"BarChart"},{"name":"Icon"}]} */
/* lichen 1.1.0 | MIT | Copyright (c) 2026 Rhosiqs. Needs window.React and window.ReactDOM (18), tokens.css and bundle.css. */
(function () {
  'use strict';
  var R = window.React, h = R.createElement;
  var useState = R.useState, useRef = R.useRef, useEffect = R.useEffect, useId = R.useId;

  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function omit(props, names) {
    var out = {};
    for (var k in props) if (names.indexOf(k) < 0) out[k] = props[k];
    return out;
  }
  /* Controlled when `value` is given, otherwise keeps its own state from `initial`. */
  function useValue(value, initial, onChange) {
    var s = useState(initial), own = value === undefined;
    return [own ? s[0] : value, function (v) { if (own) s[1](v); if (onChange) onChange(v); }];
  }
  function toItem(o) { return typeof o === 'object' ? o : { value: o, label: o }; }

  /* ── Icon: 24px grid, 1.75 stroke, round caps, currentColor ─────────── */
  var ICONS = {
    check: 'M5 12.5l4.5 4.5L19 7.5',
    close: 'M6.5 6.5l11 11M17.5 6.5l-11 11',
    plus: 'M12 5.5v13M5.5 12h13',
    minus: 'M5.5 12h13',
    search: 'M16 10.5a5.5 5.5 0 1 1-11 0a5.5 5.5 0 0 1 11 0zM14.8 14.8l4.7 4.7',
    'chevron-left': 'M14.5 6l-6 6l6 6',
    'chevron-right': 'M9.5 6l6 6l-6 6',
    'chevron-down': 'M6 9.5l6 6l6-6',
    info: 'M20.5 12a8.5 8.5 0 1 1-17 0a8.5 8.5 0 0 1 17 0zM12 11.2v5M12 7.8v.01',
    alert: 'M12 4.5l8.5 14.5h-17zM12 10.2v4M12 16.6v.01',
    adjust: 'M4.5 8h6M15.5 8h4M15.5 8a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0zM4.5 16h2M11.5 16h8M11.5 16a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0z',
    more: 'M6 12v.01M12 12v.01M18 12v.01',
    download: 'M12 4.5v10.5M7.5 10.5l4.5 4.5l4.5-4.5M5.5 19.5h13',
    copy: 'M10.5 8.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM5.5 15.5a1.5 1.5 0 0 1-1-1.5V6.5a2 2 0 0 1 2-2H14a1.5 1.5 0 0 1 1.5 1',
    trash: 'M5 7.5h14M9.5 7.5V5h5v2.5M7 7.5l.8 12h8.4l.8-12',
    edit: 'M5 19l.9-3.7L15.8 5.4l2.8 2.8L8.7 18.1z',
    lock: 'M8 10.5h8a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2zM8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5',
    undo: 'M8.5 5L5 8.5L8.5 12M5.5 8.5H14a5 5 0 0 1 0 10h-4',
    sun: 'M15.5 12a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0zM12 3.5v1.5M12 19v1.5M3.5 12H5M19 12h1.5M6 6l1 1M17 17l1 1M18 6l-1 1M7 17l-1 1',
    moon: 'M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z'
  };
  function Icon(p) {
    var a = p.label ? { role: 'img', 'aria-label': p.label } : { 'aria-hidden': true };
    return h('svg', Object.assign({ className: cx('lc-icon', p.className), width: p.size || 20, height: p.size || 20, viewBox: '0 0 24 24' }, a),
      h('path', { d: ICONS[p.name] || '', strokeWidth: p.name === 'more' ? 3 : undefined }));
  }
  Icon.names = Object.keys(ICONS);
  function icon(i, size) { return typeof i === 'string' ? h(Icon, { name: i, size: size }) : i; }

  /* ── Actions ────────────────────────────────────────────────────────── */
  function Button(p) {
    var tone = p.tone || 'neutral';
    return h('button', Object.assign({ type: 'button' }, omit(p, ['tone', 'icon', 'children', 'className']),
      { className: cx('lc-button', tone !== 'neutral' && 'lc-button-' + tone, p.className) }),
      p.icon && icon(p.icon), p.children);
  }
  function IconButton(p) {
    return h('button', Object.assign({ type: 'button' }, omit(p, ['icon', 'label', 'active', 'className']), {
      className: cx('lc-icon-button', p.active && 'lc-icon-button-on', p.className),
      'aria-label': p.label, title: p.title || p.label, 'aria-pressed': p.active === undefined ? undefined : !!p.active
    }), icon(p.icon));
  }

  /* ── Selection ──────────────────────────────────────────────────────── */
  function ValueChip(p) {
    return h('button', Object.assign({ type: 'button' }, omit(p, ['label', 'value', 'selected', 'className']), {
      className: cx('lc-chip', p.selected && 'lc-chip-on', p.className), 'aria-pressed': !!p.selected
    }), h('span', { className: 'lc-chip-label' }, hold(p.label)), h('span', { className: 'lc-chip-value' }, p.value));
  }
  /* The label drawn over an invisible weight-600 copy, so its width never changes. */
  function hold(label) {
    return h('span', { className: 'lc-hold' }, h('span', null, label), h('span', { className: 'lc-hold-ghost', 'aria-hidden': true }, label));
  }
  /* Arrow keys move the selection; Tab enters and leaves the set once. */
  function rove(e, items, current, pick) {
    var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    var on = items.filter(function (i) { return !i.disabled; }), next;
    if (step) next = on[(on.indexOf(items[current]) + step + on.length) % on.length];
    else if (e.key === 'Home') next = on[0];
    else if (e.key === 'End') next = on[on.length - 1];
    if (!next) return;
    e.preventDefault();
    pick(next.value);
    e.currentTarget.children[items.indexOf(next)].focus();
  }
  function SegmentedControl(p) {
    var items = p.options.map(toItem), s = useValue(p.value, p.defaultValue === undefined ? items[0].value : p.defaultValue, p.onChange);
    var at = items.findIndex(function (i) { return i.value === s[0]; });
    return h('div', { className: cx('lc-segments', p.className), role: 'radiogroup', 'aria-label': p.label, onKeyDown: function (e) { rove(e, items, at, s[1]); } },
      items.map(function (i, n) {
        var on = n === at;
        return h('button', { key: i.value, type: 'button', role: 'radio', 'aria-checked': on, disabled: i.disabled, tabIndex: on || (at < 0 && n === 0) ? 0 : -1,
          className: cx('lc-segment', on && 'lc-segment-on'), onClick: function () { s[1](i.value); } }, hold(i.label));
      }));
  }
  function Tabs(p) {
    var items = p.items, s = useValue(p.value, p.defaultValue === undefined ? items[0].value : p.defaultValue, p.onChange), id = useId();
    var at = Math.max(0, items.findIndex(function (i) { return i.value === s[0]; }));
    var panel = items[at].children;
    return h('div', { className: p.className },
      h('div', { className: 'lc-tabs', role: 'tablist', 'aria-label': p.label, onKeyDown: function (e) { rove(e, items, at, s[1]); } },
        items.map(function (i, n) {
          var on = n === at;
          return h('button', { key: i.value, id: id + n, type: 'button', role: 'tab', 'aria-selected': on, 'aria-controls': panel ? id + 'p' : undefined, disabled: i.disabled,
            tabIndex: on ? 0 : -1, className: cx('lc-tab', on && 'lc-tab-on'), onClick: function () { s[1](i.value); } }, hold(i.label));
        })),
      panel && h('div', { className: 'lc-tabpanel', id: id + 'p', role: 'tabpanel', 'aria-labelledby': id + at, tabIndex: 0 }, panel));
  }
  function Toggle(p) {
    var s = useValue(p.checked, !!p.defaultChecked, p.onChange);
    return h('button', { type: 'button', role: 'switch', 'aria-checked': !!s[0], disabled: p.disabled, 'aria-label': p.hideLabel ? p.label : undefined,
      className: cx('lc-toggle', p.className), style: p.hideLabel ? { width: 'auto' } : undefined, onClick: function () { s[1](!s[0]); } },
      !p.hideLabel && h('span', null, p.label),
      h('span', { className: 'lc-toggle-track' }, h('span', { className: 'lc-toggle-thumb' })));
  }
  function Checkbox(p) {
    return h('label', { className: cx('lc-check', p.disabled && 'lc-check-off', p.className) },
      h('input', Object.assign({ type: 'checkbox' }, omit(p, ['label', 'className', 'onChange']), { className: 'lc-check-input',
        onChange: function (e) { if (p.onChange) p.onChange(e.target.checked); } })),
      h('span', { className: 'lc-check-box' }, h(Icon, { name: 'check', size: 18 })),
      h('span', null, p.label));
  }
  function RadioGroup(p) {
    var items = p.options.map(toItem), id = useId(), s = useValue(p.value, p.defaultValue, p.onChange);
    return h('fieldset', { className: cx('lc-group', p.className) }, h('legend', { className: 'lc-legend' }, p.label),
      items.map(function (i) {
        return h('label', { key: i.value, className: cx('lc-check', i.disabled && 'lc-check-off') },
          h('input', { type: 'radio', name: p.name || id, value: i.value, checked: i.value === s[0], disabled: i.disabled, className: 'lc-check-input', onChange: function () { s[1](i.value); } }),
          h('span', { className: 'lc-check-box lc-check-round' }, h('span', { className: 'lc-check-dot' })),
          h('span', null, i.label));
      }));
  }

  /* ── Input ──────────────────────────────────────────────────────────── */
  function Slider(p) {
    var min = p.min || 0, max = p.max === undefined ? 100 : p.max;
    var start = p.defaultValue === undefined ? Math.max(min, Math.min(max, 0)) : p.defaultValue;
    var s = useValue(p.value, start, p.onChange), id = useId();
    var at = function (v) { return (v - min) / (max - min); };
    /* The thumb is 24px wide and stays inside the track, as the native one does. */
    var pos = function (f) { return 'calc(12px + (100% - 24px) * ' + f.toFixed(4) + ')'; };
    var two = min < 0 && max > 0, a = two ? at(0) : 0, b = at(s[0]), lo = Math.min(a, b), hi = Math.max(a, b);
    var text = p.format ? p.format(s[0]) : String(s[0]).replace('-', '\u2212') + (p.unit || '');
    return h('div', { className: cx('lc-slider', p.disabled && 'lc-slider-off', p.className) },
      h('div', { className: 'lc-slider-head' }, h('label', { className: 'lc-slider-name', htmlFor: id }, p.label), h('span', { className: 'lc-slider-value' }, text)),
      h('div', { className: 'lc-slider-bar' },
        h('div', { className: 'lc-slider-track' }),
        h('input', { id: id, className: 'lc-slider-input', type: 'range', min: min, max: max, step: p.step || 1, value: s[0], disabled: p.disabled, 'aria-valuetext': text,
          onChange: function (e) { s[1](Number(e.target.value)); }, onDoubleClick: function () { if (!p.disabled) s[1](start); } }),
        h('div', { className: 'lc-slider-fill', style: { pointerEvents: 'none', left: two ? pos(lo) : 0, width: two ? 'calc((100% - 24px) * ' + (hi - lo).toFixed(4) + ')' : pos(b) } }),
        two && h('div', { className: 'lc-slider-zero', style: { left: pos(a), pointerEvents: 'none' } }),
        h('div', { className: 'lc-slider-thumb', style: { left: pos(b), pointerEvents: 'none' } })));
  }
  function field(p, id, control) {
    return h('div', { className: cx('lc-field', p.className) }, h('label', { className: 'lc-field-label', htmlFor: id }, p.label), control,
      p.error ? h('div', { className: 'lc-hint lc-hint-bad', id: id + 'h' }, h(Icon, { name: 'alert' }), h('span', null, p.error))
        : p.hint && h('div', { className: 'lc-hint', id: id + 'h' }, p.hint));
  }
  function TextField(p) {
    var own = useId(), id = p.id || own;
    return field(p, id, h(p.multiline ? 'textarea' : 'input', Object.assign(p.multiline ? {} : { type: 'text' }, omit(p, ['label', 'hint', 'error', 'multiline', 'className', 'onChange']), {
      id: id, className: cx('lc-input', p.error && 'lc-input-bad'), 'aria-invalid': p.error ? true : undefined, 'aria-describedby': p.error || p.hint ? id + 'h' : undefined,
      onChange: function (e) { if (p.onChange) p.onChange(e.target.value); } })));
  }
  function Select(p) {
    var own = useId(), id = p.id || own;
    return field(p, id, h('div', { className: cx('lc-select', p.disabled && 'lc-select-off') },
      h('select', Object.assign({}, omit(p, ['label', 'hint', 'error', 'options', 'className', 'onChange']), {
        id: id, className: cx('lc-input', p.error && 'lc-input-bad'), 'aria-invalid': p.error ? true : undefined, 'aria-describedby': p.error || p.hint ? id + 'h' : undefined,
        onChange: function (e) { if (p.onChange) p.onChange(e.target.value); } }),
        p.options.map(toItem).map(function (o) { return h('option', { key: o.value, value: o.value, disabled: o.disabled }, o.label); })),
      h(Icon, { name: 'chevron-down' })));
  }

  /* ── Containers ─────────────────────────────────────────────────────── */
  function Card(p) {
    return h('section', { className: cx('lc-card', p.className), style: p.style },
      (p.title || p.aside) && h('div', { className: 'lc-card-head' },
        h('div', null, p.title && h('h3', { className: 'lc-card-title' }, p.title), p.note && h('p', { className: 'lc-card-note' }, p.note)), p.aside),
      p.children && h('div', { className: p.title ? 'lc-card-body' : undefined }, p.children),
      p.actions && h('div', { className: 'lc-card-actions' }, p.actions));
  }
  function ListRow(p) {
    var press = !!p.onClick;
    return h(press ? 'button' : 'div', Object.assign(press ? { type: 'button', onClick: p.onClick, disabled: p.disabled, 'aria-pressed': p.selected === undefined ? undefined : !!p.selected } : {},
      { className: cx('lc-row', p.selected && 'lc-row-on', p.className) }),
      p.icon && icon(p.icon),
      h('span', { className: 'lc-row-main' }, h('span', { className: 'lc-row-title' }, p.title), p.detail && h('span', { className: 'lc-row-detail' }, p.detail)),
      p.value !== undefined && h('span', { className: 'lc-row-value' }, p.value), p.trailing && icon(p.trailing));
  }
  function Table(p) {
    return h('div', { className: cx('lc-table-wrap', p.className) }, h('table', { className: 'lc-table' },
      p.caption && h('caption', null, p.caption),
      h('thead', null, h('tr', null, p.columns.map(function (c) { return h('th', { key: c.key, scope: 'col', className: c.number ? 'lc-num' : undefined }, c.label); }))),
      h('tbody', null, p.rows.map(function (r, n) {
        var on = p.selected !== undefined && p.selected === n;
        return h('tr', { key: n, className: on ? 'lc-tr-on' : undefined, 'aria-selected': on || undefined },
          p.columns.map(function (c) { return h('td', { key: c.key, className: c.number ? 'lc-num' : undefined }, r[c.key]); }));
      }))));
  }
  function Dialog(p) {
    var ref = useRef(null), id = useId();
    useEffect(function () {
      var d = ref.current;
      if (!d || p.inline || !d.showModal) return;
      if (p.open && !d.open) d.showModal();
      if (!p.open && d.open) d.close();
    }, [p.open, p.inline]);
    var inside = [
      h('h2', { key: 't', className: 'lc-dialog-title', id: id }, p.title),
      p.children && h('div', { key: 'b', className: 'lc-dialog-body' }, p.children),
      p.actions && h('div', { key: 'a', className: 'lc-dialog-actions' }, p.actions)];
    if (p.inline) return h('div', { className: cx('lc-dialog', p.className), role: 'group', 'aria-labelledby': id }, inside);
    return h('dialog', { ref: ref, className: cx('lc-dialog', p.className), 'aria-labelledby': id,
      onCancel: function (e) { e.preventDefault(); if (p.onClose) p.onClose(); },
      onClick: function (e) { if (e.target === ref.current && p.dismissable && p.onClose) p.onClose(); } }, inside);
  }

  /* ── Feedback ───────────────────────────────────────────────────────── */
  var TONE_ICON = { blue: 'info', green: 'check', yellow: 'alert', red: 'alert' };
  function Banner(p) {
    var tone = p.tone || 'neutral';
    return h('div', { className: cx('lc-banner', 'lc-banner-' + tone, p.className), role: tone === 'red' ? 'alert' : 'status' },
      h('span', { className: 'lc-banner-icon' }, icon(p.icon || TONE_ICON[tone] || 'info', tone === 'yellow' ? 18 : 22)),
      h('div', { className: 'lc-banner-main' }, p.title && h('span', { className: 'lc-banner-title' }, p.title), p.children),
      p.action, p.onClose && h(IconButton, { icon: 'close', label: 'Dismiss', className: 'lc-banner-close', onClick: p.onClose }));
  }
  function StatusPill(p) {
    var tone = p.tone || 'neutral';
    return h('span', { className: cx('lc-pill', 'lc-pill-' + tone, p.className) }, p.icon && icon(p.icon, 18), p.children);
  }
  function ProgressBar(p) {
    var max = p.max || 100, f = Math.max(0, Math.min(1, p.value / max)), id = useId();
    return h('div', { className: cx(f === 1 && 'lc-progress-done', p.className) },
      h('div', { className: 'lc-progress-head' }, h('span', { id: id }, p.label), h('b', null, p.text || Math.round(f * 100) + '%')),
      h('div', { className: 'lc-progress-track', role: 'progressbar', 'aria-labelledby': id, 'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': p.value },
        h('div', { className: 'lc-progress-fill', style: { width: f * 100 + '%' } })));
  }

  /* ── Charts ─────────────────────────────────────────────────────────── */
  function fmt(v, unit) { return v.toLocaleString('en-US', { maximumFractionDigits: 2 }).replace('-', '\u2212') + (unit || ''); }
  function ticks(lo, hi) {
    var raw = (hi - lo) / 4 || 1, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    var step = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p, out = [];
    for (var v = Math.floor(lo / step) * step; v < hi + step * 0.999; v += step) out.push(Math.round(v / step) * step);
    return out;
  }
  /* A shape per series, so a series is never told apart by color alone. */
  function mark(n, x, y, r, cls, key) {
    if (n === 1) return h('rect', { key: key, className: cls, x: x - r * 0.9, y: y - r * 0.9, width: r * 1.8, height: r * 1.8, rx: 1.5 });
    if (n === 2) return h('path', { key: key, className: cls, strokeLinejoin: 'round', d: 'M' + x + ' ' + (y - r * 1.15) + 'l' + r * 1.15 + ' ' + r * 2 + 'h' + -r * 2.3 + 'z' });
    return h('circle', { key: key, className: cls, cx: x, cy: y, r: r });
  }
  function DataTable(p) {
    return h('div', { className: 'lc-sr' }, h('table', null, h('caption', null, p.title),
      h('thead', null, h('tr', null, h('th', null, ''), p.series.map(function (s) { return h('th', { key: s.name, scope: 'col' }, s.name); }))),
      h('tbody', null, p.categories.map(function (c, i) { return h('tr', { key: i }, h('th', { scope: 'row' }, c), p.series.map(function (s) { return h('td', { key: s.name }, fmt(s.values[i], p.unit)); })); }))));
  }
  function Legend(p) {
    return h('ul', { className: 'lc-chart-legend' }, p.series.map(function (s, n) {
      return h('li', { key: s.name, className: 'lc-tone-' + (n + 1) }, h('svg', { width: p.bar ? 14 : 24, height: 14, 'aria-hidden': true },
        p.bar ? h('rect', { className: 'lc-chart-key', width: 14, height: 14, rx: 3 })
          : [h('path', { key: 'l', className: 'lc-chart-line', d: 'M1 7h22' }), mark(n, 12, 7, 4.5, 'lc-chart-key', 'm')]), s.name);
    }));
  }
  function useWidth(fixed) {
    var ref = useRef(null), s = useState(fixed || 560);
    useEffect(function () {
      if (fixed || !window.ResizeObserver || !ref.current) return;
      var o = new ResizeObserver(function (e) { s[1](Math.max(240, Math.round(e[0].contentRect.width))); });
      o.observe(ref.current);
      return function () { o.disconnect(); };
    }, [fixed]);
    return [ref, s[0]];
  }
  function LineChart(p) {
    var w = useWidth(p.width), W = w[1], H = p.height || 240, over = useState(null), at = over[0];
    var series = p.series.slice(0, 3), n = p.categories.length;
    var all = series.reduce(function (a, s) { return a.concat(s.values); }, []);
    var tk = ticks(p.min === undefined ? Math.min.apply(null, all) : p.min, p.max === undefined ? Math.max.apply(null, all) : p.max);
    var lo = tk[0], hi = tk[tk.length - 1];
    var chars = Math.max.apply(null, tk.map(function (t) { return fmt(t, p.unit).length; }));
    var L = chars * 9 + 12, Rr = 9 * Math.max.apply(null, series.map(function (s) { return fmt(s.values[n - 1], p.unit).length; })) + 16, T = 10, B = 30;
    var X = function (i) { return L + (n < 2 ? 0 : i * (W - L - Rr) / (n - 1)); };
    var Y = function (v) { return T + (hi - v) * (H - T - B) / (hi - lo); };
    var ends = series.map(function (s) { return Y(s.values[n - 1]); });
    var clear = ends.every(function (y, i) { return ends.every(function (z, j) { return i === j || Math.abs(y - z) >= 20; }); });
    var widest = Math.max.apply(null, p.categories.map(function (c) { return String(c).length; })) * 9 + 14;
    var every = Math.ceil(widest / ((W - L - Rr) / Math.max(1, n - 1)));
    var find = function (e) {
      var x = e.clientX - e.currentTarget.getBoundingClientRect().left;
      over[1](Math.max(0, Math.min(n - 1, Math.round((x - L) / ((W - L - Rr) / Math.max(1, n - 1))))));
    };
    return h('figure', { className: cx('lc-chart', p.className), ref: w[0], style: { margin: 0 } },
      p.title && h('figcaption', { className: 'lc-chart-title' }, p.title),
      series.length > 1 && h(Legend, { series: series }),
      h('div', { style: { position: 'relative' } },
        h('svg', { className: 'lc-chart-svg', width: W, height: H, role: 'img', tabIndex: 0, 'aria-label': (p.title || 'Line chart') + '. Arrow keys read the values.',
          onPointerMove: find, onPointerLeave: function () { over[1](null); }, onBlur: function () { over[1](null); },
          onKeyDown: function (e) {
            var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
            if (d) { e.preventDefault(); over[1](at === null ? (d > 0 ? 0 : n - 1) : Math.max(0, Math.min(n - 1, at + d))); }
            if (e.key === 'Escape') over[1](null);
          } },
          tk.map(function (t) {
            return h('g', { key: t }, h('line', { className: 'lc-chart-grid', x1: L, x2: W - Rr, y1: Math.round(Y(t)) + 0.5, y2: Math.round(Y(t)) + 0.5 }),
              h('text', { className: 'lc-chart-text', x: L - 10, y: Y(t) + 5, textAnchor: 'end' }, fmt(t, p.unit)));
          }),
          p.categories.map(function (c, i) { return i % every === 0 && h('text', { key: i, className: 'lc-chart-text', x: X(i), y: H - 6, textAnchor: 'middle' }, c); }),
          at !== null && h('line', { className: 'lc-chart-cross', x1: X(at), x2: X(at), y1: T, y2: H - B }),
          series.map(function (s, k) {
            var d = s.values.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join('');
            return h('g', { key: s.name, className: 'lc-tone-' + (k + 1) }, h('path', { className: 'lc-chart-line', d: d }),
              s.values.map(function (v, i) { return mark(k, X(i), Y(v), at === i ? 6.5 : 5, 'lc-chart-dot', i); }),
              clear && h('text', { className: 'lc-chart-end', x: X(n - 1) + 12, y: ends[k] + 5 }, fmt(s.values[n - 1], p.unit)));
          })),
        at !== null && h('div', { className: 'lc-tip', 'aria-live': 'polite', style: X(at) > W / 2 ? { right: W - X(at) + 12, top: 4 } : { left: X(at) + 12, top: 4 } },
          h('div', { className: 'lc-tip-head' }, p.categories[at]),
          series.map(function (s, k) { return h('div', { key: s.name, className: 'lc-tip-row lc-tone-' + (k + 1) }, h('svg', { width: 14, height: 14, 'aria-hidden': true }, mark(k, 7, 7, 5, 'lc-chart-key')), h('b', null, fmt(s.values[at], p.unit)), s.name); }))),
      h(DataTable, { title: p.title, categories: p.categories, series: series, unit: p.unit }));
  }
  function BarChart(p) {
    var series = p.series.slice(0, 3), max = p.max || Math.max.apply(null, series.reduce(function (a, s) { return a.concat(s.values); }, [0]));
    var room = 9 * Math.max.apply(null, series.reduce(function (a, s) { return a.concat(s.values.map(function (v) { return fmt(v, p.unit).length; })); }, [])) + 12;
    return h('figure', { className: cx('lc-chart', p.className), style: { margin: 0 } },
      p.title && h('figcaption', { className: 'lc-chart-title' }, p.title),
      series.length > 1 && h(Legend, { series: series, bar: true }),
      h('div', { className: 'lc-bars', 'aria-hidden': true, style: { '--lc-bars-end': room + 'px' } }, p.categories.map(function (c, i) {
        var on = p.highlight === i && series.length === 1;
        return h(R.Fragment, { key: i }, h('span', { className: cx('lc-bars-name', on && 'lc-bars-name-on') }, c),
          h('div', { className: 'lc-bars-set' }, series.map(function (s, k) {
            return h('div', { key: s.name, className: 'lc-bars-line lc-tone-' + (on ? 'on' : k + 1), title: s.name + ': ' + fmt(s.values[i], p.unit) },
              h('div', { className: 'lc-bar', style: { width: Math.max(0, s.values[i] / max * 100) + '%' } }), h('span', { className: 'lc-bar-value' }, fmt(s.values[i], p.unit)));
          })));
      })),
      h(DataTable, { title: p.title, categories: p.categories, series: series, unit: p.unit }));
  }

  window.Lichen = { Button: Button, IconButton: IconButton, ValueChip: ValueChip, SegmentedControl: SegmentedControl, Tabs: Tabs, Toggle: Toggle, Checkbox: Checkbox, RadioGroup: RadioGroup,
    Slider: Slider, TextField: TextField, Select: Select, Card: Card, ListRow: ListRow, Table: Table, Dialog: Dialog, Banner: Banner, StatusPill: StatusPill, ProgressBar: ProgressBar,
    LineChart: LineChart, BarChart: BarChart, Icon: Icon };
})();
