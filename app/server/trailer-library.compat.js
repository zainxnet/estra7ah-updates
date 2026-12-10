function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(typeof e + " is not iterable"); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _regenerator() { var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
(() => {
  'use strict';

  var enabled = () => location.pathname === '/admin/items' && new URLSearchParams(location.search).get('view') === 'trailers';
  var el = (tag, text) => {
    var n = document.createElement(tag);
    if (text) n.textContent = text;
    return n;
  };
  var api = function () {
    var _ref = _asyncToGenerator(_regenerator().m(function _callee(action, body) {
      var r, v;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return fetch('/admin/api/' + action, {
              method: body ? 'POST' : 'GET',
              credentials: 'same-origin',
              headers: body ? {
                'Content-Type': 'application/json'
              } : undefined,
              body: body ? JSON.stringify(body) : undefined
            });
          case 1:
            r = _context.v;
            _context.n = 2;
            return r.json();
          case 2:
            v = _context.v;
            if (!(!r.ok || v.msg === 'error')) {
              _context.n = 3;
              break;
            }
            throw Error(v.error || 'تعذر تنفيذ الطلب');
          case 3:
            return _context.a(2, v);
        }
      }, _callee);
    }));
    return function api(_x, _x2) {
      return _ref.apply(this, arguments);
    };
  }();
  var style = el('style');
  style.textContent = 'body.zain-trailers-view .items-cont>*:not(#zain-trailer-library){display:none!important}#zain-trailer-library{direction:rtl;padding:16px;color:white}#zain-trailer-library button,#zain-trailer-library select,#zain-trailer-library input{padding:10px;margin:5px;background:#303c59;color:white;border:1px solid #607194;border-radius:6px}#zain-trailer-library .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:14px}#zain-trailer-library article{background:#151e30;padding:8px;border-radius:8px}#zain-trailer-library img{width:100%;height:180px;object-fit:cover}#zain-trailer-library article.missing img{filter:grayscale(1);opacity:.35}#zain-trailer-library .log{max-height:400px;overflow:auto;background:#101929;padding:12px;margin:16px 0}#zain-trailer-library .log p{border-bottom:1px solid #38435a;padding:6px}';
  document.head.append(style);
  var host,
    query,
    section,
    kind,
    state,
    grid,
    status,
    log,
    count,
    prev,
    next,
    offset = 0,
    ids = [],
    busy = false,
    generation = 0,
    lastList = 0,
    lastLog = '';
  function button(parent, text, fn) {
    var b = el('button', text);
    b.type = 'button';
    b.onclick = _asyncToGenerator(_regenerator().m(function _callee2() {
      var _t;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            b.disabled = true;
            _context2.p = 1;
            _context2.n = 2;
            return fn();
          case 2:
            _context2.n = 4;
            break;
          case 3:
            _context2.p = 3;
            _t = _context2.v;
            status.textContent = _t.message;
          case 4:
            _context2.p = 4;
            b.disabled = false;
            return _context2.f(4);
          case 5:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 3, 4, 5]]);
    }));
    parent.append(b);
    return b;
  }
  function filters() {
    return {
      query: query.value,
      section: section.value,
      kind: kind.value,
      state: state.value,
      offset
    };
  }
  function load() {
    return _load.apply(this, arguments);
  }
  function _load() {
    _load = _asyncToGenerator(_regenerator().m(function _callee8() {
      var current, result, _iterator, _step, _loop, _t3;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.p = _context9.n) {
          case 0:
            current = ++generation;
            _context9.n = 1;
            return api('trailerLibrary', filters());
          case 1:
            result = _context9.v;
            if (!(current !== generation || !enabled())) {
              _context9.n = 2;
              break;
            }
            return _context9.a(2);
          case 2:
            ids = result.items.map(i => i.id);
            grid.replaceChildren();
            _iterator = _createForOfIteratorHelper(result.items);
            _context9.p = 3;
            _loop = _regenerator().m(function _loop() {
              var i, card, img;
              return _regenerator().w(function (_context8) {
                while (1) switch (_context8.n) {
                  case 0:
                    i = _step.value;
                    card = el('article');
                    card.className = i.hasTrailer ? '' : 'missing';
                    img = el('img');
                    img.src = '/ItemImage/' + encodeURIComponent(i.id);
                    img.loading = 'lazy';
                    img.alt = i.name;
                    card.append(img, el('p', i.name), el('small', i.hasTrailer ? 'الإعلان موجود' : i.checkError ? 'تعذر التحقق من المجلد' : i.checked ? 'لا يوجد إعلان' : 'جارٍ التحقق من الإعلان'));
                    button(card, i.failed ? 'إعادة تحميل الإعلان يدويًا' : 'تحميل الإعلان', _asyncToGenerator(_regenerator().m(function _callee7() {
                      return _regenerator().w(function (_context7) {
                        while (1) switch (_context7.n) {
                          case 0:
                            _context7.n = 1;
                            return api('queueTrailerLibrary', {
                              mode: 'retry',
                              id: i.id
                            });
                          case 1:
                            status.textContent = 'أضيف إلى قائمة الانتظار';
                          case 2:
                            return _context7.a(2);
                        }
                      }, _callee7);
                    })));
                    grid.append(card);
                  case 1:
                    return _context8.a(2);
                }
              }, _loop);
            });
            _iterator.s();
          case 4:
            if ((_step = _iterator.n()).done) {
              _context9.n = 6;
              break;
            }
            return _context9.d(_regeneratorValues(_loop()), 5);
          case 5:
            _context9.n = 4;
            break;
          case 6:
            _context9.n = 8;
            break;
          case 7:
            _context9.p = 7;
            _t3 = _context9.v;
            _iterator.e(_t3);
          case 8:
            _context9.p = 8;
            _iterator.f();
            return _context9.f(8);
          case 9:
            count.textContent = Math.min(offset + 100, result.total) + ' / ' + result.total;
            prev.disabled = offset === 0;
            next.disabled = offset + 100 >= result.total;
            lastList = Date.now();
          case 10:
            return _context9.a(2);
        }
      }, _callee8, null, [[3, 7, 8, 9]]);
    }));
    return _load.apply(this, arguments);
  }
  function queue(_x3) {
    return _queue.apply(this, arguments);
  }
  function _queue() {
    _queue = _asyncToGenerator(_regenerator().m(function _callee9(mode) {
      var r;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            _context0.n = 1;
            return api('queueTrailerLibrary', _objectSpread(_objectSpread({}, filters()), {}, {
              mode,
              ids
            }));
          case 1:
            r = _context0.v;
            status.textContent = 'أضيف ' + r.total + ' عنصر إلى قائمة تنزيل الإعلانات.';
          case 2:
            return _context0.a(2);
        }
      }, _callee9);
    }));
    return _queue.apply(this, arguments);
  }
  function mount() {
    var parent = document.querySelector('.items-cont');
    if (!parent) return;
    host = el('section');
    host.id = 'zain-trailer-library';
    host.append(el('h2', 'إعلانات المحتوى'));
    var controls = el('div');
    query = el('input');
    query.placeholder = 'ابحث باسم المحتوى';
    query.setAttribute('aria-label', 'اسم المحتوى');
    section = el('select');
    section.append(new Option('كل الأقسام', ''));
    section.setAttribute('aria-label', 'القسم');
    kind = el('select');
    for (var _i = 0, _arr = [['كل المحتوى', ''], ['أفلام', 'movie'], ['مسلسلات', 'series']]; _i < _arr.length; _i++) {
      var _arr$_i = _slicedToArray(_arr[_i], 2),
        t = _arr$_i[0],
        v = _arr$_i[1];
      kind.append(new Option(t, v));
    }
    state = el('select');
    for (var _i2 = 0, _arr2 = [['كل الإعلانات', ''], ['بدون إعلان', 'missing'], ['إعلان موجود', 'present']]; _i2 < _arr2.length; _i2++) {
      var _arr2$_i = _slicedToArray(_arr2[_i2], 2),
        _t2 = _arr2$_i[0],
        _v = _arr2$_i[1];
      state.append(new Option(_t2, _v));
    }
    controls.append(query, section, kind, state);
    button(controls, 'بحث', _asyncToGenerator(_regenerator().m(function _callee3() {
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            offset = 0;
            _context3.n = 1;
            return load();
          case 1:
            return _context3.a(2);
        }
      }, _callee3);
    })));
    query.onkeydown = e => {
      if (e.key === 'Enter') {
        offset = 0;
        load().catch(e => status.textContent = e.message);
      }
    };
    for (var _i3 = 0, _arr3 = [section, kind, state]; _i3 < _arr3.length; _i3++) {
      var s = _arr3[_i3];
      s.onchange = () => {
        offset = 0;
        load().catch(e => status.textContent = e.message);
      };
    }
    host.append(controls);
    var actions = el('div');
    prev = button(actions, 'السابق', _asyncToGenerator(_regenerator().m(function _callee4() {
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            offset = Math.max(0, offset - 100);
            _context4.n = 1;
            return load();
          case 1:
            return _context4.a(2);
        }
      }, _callee4);
    })));
    count = el('span');
    actions.append(count);
    next = button(actions, 'التالي', _asyncToGenerator(_regenerator().m(function _callee5() {
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            offset += 100;
            _context5.n = 1;
            return load();
          case 1:
            return _context5.a(2);
        }
      }, _callee5);
    })));
    button(actions, 'مزامنة شاملة للعناصر المعروضة', () => queue('visible'));
    button(actions, 'تجهيز أحدث 100 عنصر ناقص', () => queue('newest'));
    button(actions, 'مزامنة كل العناصر بدون محتوى', () => queue('all'));
    button(actions, 'إيقاف تحميل الإعلانات', _asyncToGenerator(_regenerator().m(function _callee6() {
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.n = 1;
            return api('stopTrailerLibrary', {});
          case 1:
            status.textContent = 'أُلغيت التحميلات الحالية والمعلقة؛ يستمر تنزيل إعلان المحتوى الجديد لاحقًا.';
          case 2:
            return _context6.a(2);
        }
      }, _callee6);
    })));
    host.append(actions, el('p', 'هذه الأزرار تنزّل الإعلانات الناقصة فقط. الإعلان الفاشل يُستثنى حتى تطلب إعادة تحميله من بطاقته يدويًا.'));
    status = el('p');
    status.setAttribute('role', 'status');
    log = el('div');
    log.className = 'log';
    host.append(status, el('h3', 'سجل تحميل الإعلانات لهذه الجلسة'), el('p', 'يعرض أحدث 100 مهمة وأول 100 عنصر منتظر؛ يبدأ التحميل بعد انتهاء مهام المزامنة والبيانات.'), log);
    grid = el('div');
    grid.className = 'grid';
    host.append(grid);
    parent.prepend(host);
    lastList = 0;
    lastLog = '';
    load().catch(e => status.textContent = e.message);
  }
  function tick() {
    return _tick.apply(this, arguments);
  }
  function _tick() {
    _tick = _asyncToGenerator(_regenerator().m(function _callee0() {
      var _host2;
      var anchor, link, _host, data, _iterator2, _step2, s, signature, _data$jobsTotal, _data$pendingTotal, labels, activeIds, _iterator3, _step3, _loop2, _iterator4, _step4, _loop3, _iterator5, _step5, _loop4, _t4, _t5, _t6, _t7;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.p = _context12.n) {
          case 0:
            anchor = document.querySelector('a[href="/admin/items"]');
            if (anchor && !document.getElementById('zain-trailer-nav')) {
              link = anchor.cloneNode(true);
              link.id = 'zain-trailer-nav';
              link.href = '/admin/items?view=trailers';
              link.textContent = 'إعلانات المحتوى';
              link.onclick = e => {
                e.preventDefault();
                location.href = link.href;
              };
              anchor.after(link);
            }
            document.body.classList.toggle('zain-trailers-view', enabled());
            if (enabled()) {
              _context12.n = 1;
              break;
            }
            (_host = host) === null || _host === void 0 || _host.remove();
            host = null;
            generation++;
            return _context12.a(2);
          case 1:
            if (!((_host2 = host) !== null && _host2 !== void 0 && _host2.isConnected)) mount();
            if (!(!host || busy || document.hidden)) {
              _context12.n = 2;
              break;
            }
            return _context12.a(2);
          case 2:
            busy = true;
            _context12.p = 3;
            _context12.n = 4;
            return api('trailerLibraryStatus');
          case 4:
            data = _context12.v;
            if (enabled()) {
              _context12.n = 5;
              break;
            }
            return _context12.a(2);
          case 5:
            if (section.options.length === 1) {
              _iterator2 = _createForOfIteratorHelper(data.sections);
              try {
                for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                  s = _step2.value;
                  section.append(new Option(s.name, s.id));
                }
              } catch (err) {
                _iterator2.e(err);
              } finally {
                _iterator2.f();
              }
            }
            signature = JSON.stringify([data.jobs, data.pending, data.failed]);
            if (!(signature !== lastLog)) {
              _context12.n = 28;
              break;
            }
            lastLog = signature;
            log.replaceChildren();
            log.append(el('p', 'مهام الجلسة: ' + ((_data$jobsTotal = data.jobsTotal) !== null && _data$jobsTotal !== void 0 ? _data$jobsTotal : data.jobs.length) + ' — بانتظار التنزيل: ' + ((_data$pendingTotal = data.pendingTotal) !== null && _data$pendingTotal !== void 0 ? _data$pendingTotal : data.pending.length)));
            labels = {
              running: 'يحمل الآن',
              queued: 'ينتظر',
              completed: 'اكتمل',
              failed: 'فشل',
              cancelled: 'أُلغي'
            }, activeIds = new Set(data.jobs.filter(j => ['queued', 'running'].includes(j.status)).map(j => j.itemId));
            _iterator3 = _createForOfIteratorHelper(data.jobs.slice(-100).reverse());
            _context12.p = 6;
            _loop2 = _regenerator().m(function _loop2() {
              var j, row;
              return _regenerator().w(function (_context1) {
                while (1) switch (_context1.n) {
                  case 0:
                    j = _step3.value;
                    row = el('p', (labels[j.status] || j.status) + ' — ' + j.name + ' — ' + j.message + (j.percent ? ' ' + j.percent + '%' : ''));
                    if (['queued', 'running'].includes(j.status)) button(row, 'إلغاء التحميل', () => api('cancelTrailerItem', {
                      id: j.itemId
                    }));
                    log.append(row);
                  case 1:
                    return _context1.a(2);
                }
              }, _loop2);
            });
            _iterator3.s();
          case 7:
            if ((_step3 = _iterator3.n()).done) {
              _context12.n = 9;
              break;
            }
            return _context12.d(_regeneratorValues(_loop2()), 8);
          case 8:
            _context12.n = 7;
            break;
          case 9:
            _context12.n = 11;
            break;
          case 10:
            _context12.p = 10;
            _t4 = _context12.v;
            _iterator3.e(_t4);
          case 11:
            _context12.p = 11;
            _iterator3.f();
            return _context12.f(11);
          case 12:
            _iterator4 = _createForOfIteratorHelper(data.pending.slice(0, 100));
            _context12.p = 13;
            _loop3 = _regenerator().m(function _loop3() {
              var item, row;
              return _regenerator().w(function (_context10) {
                while (1) switch (_context10.n) {
                  case 0:
                    item = _step4.value;
                    if (!activeIds.has(item.id)) {
                      row = el('p', 'ينتظر التحميل — ' + item.name);
                      button(row, 'إلغاء التحميل', () => api('cancelTrailerItem', {
                        id: item.id
                      }));
                      log.append(row);
                    }
                  case 1:
                    return _context10.a(2);
                }
              }, _loop3);
            });
            _iterator4.s();
          case 14:
            if ((_step4 = _iterator4.n()).done) {
              _context12.n = 16;
              break;
            }
            return _context12.d(_regeneratorValues(_loop3()), 15);
          case 15:
            _context12.n = 14;
            break;
          case 16:
            _context12.n = 18;
            break;
          case 17:
            _context12.p = 17;
            _t5 = _context12.v;
            _iterator4.e(_t5);
          case 18:
            _context12.p = 18;
            _iterator4.f();
            return _context12.f(18);
          case 19:
            _iterator5 = _createForOfIteratorHelper(data.failed || []);
            _context12.p = 20;
            _loop4 = _regenerator().m(function _loop4() {
              var f, row;
              return _regenerator().w(function (_context11) {
                while (1) switch (_context11.n) {
                  case 0:
                    f = _step5.value;
                    if (!data.jobs.some(j => j.itemId === f.id && j.status === 'failed')) {
                      _context11.n = 1;
                      break;
                    }
                    return _context11.a(2, 1);
                  case 1:
                    row = el('p', 'فشل سابقًا — ' + (f.name || f.id) + ' — ' + f.message);
                    button(row, 'إعادة التحميل يدويًا', () => api('queueTrailerLibrary', {
                      mode: 'retry',
                      id: f.id
                    }));
                    log.append(row);
                  case 2:
                    return _context11.a(2);
                }
              }, _loop4);
            });
            _iterator5.s();
          case 21:
            if ((_step5 = _iterator5.n()).done) {
              _context12.n = 24;
              break;
            }
            return _context12.d(_regeneratorValues(_loop4()), 22);
          case 22:
            if (!_context12.v) {
              _context12.n = 23;
              break;
            }
            return _context12.a(3, 23);
          case 23:
            _context12.n = 21;
            break;
          case 24:
            _context12.n = 26;
            break;
          case 25:
            _context12.p = 25;
            _t6 = _context12.v;
            _iterator5.e(_t6);
          case 26:
            _context12.p = 26;
            _iterator5.f();
            return _context12.f(26);
          case 27:
            if (!data.jobs.length && !data.pending.length && !(data.failed || []).length) log.append(el('p', 'لا توجد مهام تحميل في هذه الجلسة.'));
          case 28:
            if (!(Date.now() - lastList > 8000)) {
              _context12.n = 29;
              break;
            }
            _context12.n = 29;
            return load();
          case 29:
            _context12.n = 31;
            break;
          case 30:
            _context12.p = 30;
            _t7 = _context12.v;
            if (status) status.textContent = _t7.message;
          case 31:
            _context12.p = 31;
            busy = false;
            return _context12.f(31);
          case 32:
            return _context12.a(2);
        }
      }, _callee0, null, [[20, 25, 26, 27], [13, 17, 18, 19], [6, 10, 11, 12], [3, 30, 31, 32]]);
    }));
    return _tick.apply(this, arguments);
  }
  setInterval(tick, 2000);
  tick();
})();