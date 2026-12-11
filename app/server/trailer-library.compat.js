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

  var updatesPage = () => location.pathname === '/admin/items' && new URLSearchParams(location.search).get('view') === 'updates';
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
  style.textContent = 'body.zain-trailers-view .items-cont>*:not(#zain-trailer-library){display:none!important}#zain-trailer-library{direction:rtl;padding:16px;color:white}#zain-trailer-library button,#zain-trailer-library select,#zain-trailer-library input{padding:10px;margin:5px;background:#303c59;color:white;border:1px solid #607194;border-radius:6px}#zain-trailer-library .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,132px));gap:10px;align-items:start}#zain-trailer-library article{background:#151e30;padding:6px;border-radius:8px;min-height:0;height:auto;display:flex;flex-direction:column;gap:5px}#zain-trailer-library img{display:block;width:100%;height:140px;min-height:0;object-fit:cover;margin:0}#zain-trailer-library article.missing img{filter:grayscale(1);opacity:.35}#zain-trailer-library .log{max-height:400px;overflow:auto;background:#101929;padding:12px;margin:16px 0}#zain-trailer-library .log p{border-bottom:1px solid #38435a;padding:6px}';
  style.textContent += '#zain-trailer-library article p{margin:0;line-height:1.35;font-size:12px;min-height:0}#zain-trailer-library article small{font-size:11px;line-height:1.3}#zain-trailer-library article button{margin:0;padding:6px 4px;font-size:11px;line-height:1.35;min-height:30px}#zain-trailer-library button{cursor:pointer;transition:background .15s,transform .1s}#zain-trailer-library button:hover:not(:disabled){background:#4b5b83}#zain-trailer-library button:active:not(:disabled){transform:translateY(1px);background:#6262aa}#zain-trailer-library button:focus-visible{outline:2px solid #a4b8ff;outline-offset:2px}#zain-trailer-library button:disabled{cursor:wait;opacity:.65}#zain-trailer-library .action-note{font-size:11px;color:#a9e5bd;overflow-wrap:anywhere}#zain-trailer-library .action-note.error{color:#ffb0a8}';
  style.textContent += '#zain-trailer-session-log{direction:rtl;clear:both;background:#182134;border:1px solid #44526a;border-radius:9px;padding:14px;margin:14px 0}#zain-trailer-session-log h2{font-size:19px;margin:0 0 12px}#zain-trailer-session-log>p{margin:0 0 12px;line-height:1.8}#zain-trailer-library #zain-trailer-session-log .log{max-height:320px;overflow:auto;line-height:1.8;overflow-wrap:anywhere;background:transparent;padding:0;margin:0}#zain-trailer-library #zain-trailer-session-log .log p{margin:7px 0;padding:5px 0;border-bottom:1px solid #303d54}';
  style.textContent += '#zain-trailer-library button{font-size:12px!important;line-height:1.4!important;padding:5px 9px!important;margin:3px!important;min-height:28px!important;border-radius:5px!important}#zain-trailer-library article button{font-size:11px!important;padding:4px 6px!important;margin:0!important;min-height:26px!important}';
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
            if (!b.disabled) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            b.disabled = true;
            b.textContent = 'جارٍ تنفيذ الطلب…';
            b.setAttribute('aria-busy', 'true');
            _context2.p = 2;
            _context2.n = 3;
            return fn();
          case 3:
            _context2.n = 5;
            break;
          case 4:
            _context2.p = 4;
            _t = _context2.v;
            status.textContent = _t.message;
          case 5:
            _context2.p = 5;
            b.disabled = false;
            b.textContent = text;
            b.removeAttribute('aria-busy');
            return _context2.f(5);
          case 6:
            return _context2.a(2);
        }
      }, _callee2, null, [[2, 4, 5, 6]]);
    }));
    parent.append(b);
    return b;
  }
  var actionNotes = new Map();
  function requestTrailer(_x3, _x4, _x5) {
    return _requestTrailer.apply(this, arguments);
  }
  function _requestTrailer() {
    _requestTrailer = _asyncToGenerator(_regenerator().m(function _callee14(id, name, note) {
      var show, result, _t0;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.p = _context14.n) {
          case 0:
            show = (text, error = false) => {
              actionNotes.set(id, {
                text,
                error
              });
              if (note) {
                note.textContent = text;
                note.className = 'action-note' + (error ? ' error' : '');
              }
            };
            show('جارٍ إرسال طلب التحميل…');
            _context14.p = 1;
            _context14.n = 2;
            return api('queueTrailerLibrary', {
              mode: 'retry',
              id
            });
          case 2:
            result = _context14.v;
            if (result.total) {
              _context14.n = 3;
              break;
            }
            throw Error('لم يُضف طلب تحميل: الإعلان موجود بالفعل أو لم يعد العنصر متاحًا.');
          case 3:
            show('أُضيف للانتظار؛ يبدأ عند توفر عامل التحميل.');
            status.textContent = 'أُضيف إعلان «' + name + '» إلى الانتظار؛ تابع حالته في السجل.';
            lastLog = '';
            _context14.n = 4;
            return tick();
          case 4:
            _context14.n = 6;
            break;
          case 5:
            _context14.p = 5;
            _t0 = _context14.v;
            show(_t0.message, true);
            throw _t0;
          case 6:
            return _context14.a(2);
        }
      }, _callee14, null, [[1, 5]]);
    }));
    return _requestTrailer.apply(this, arguments);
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
    _load = _asyncToGenerator(_regenerator().m(function _callee15() {
      var current, result, _iterator, _step, _loop, _t1;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.p = _context16.n) {
          case 0:
            current = ++generation;
            _context16.n = 1;
            return api('trailerLibrary', filters());
          case 1:
            result = _context16.v;
            if (!(current !== generation || !enabled())) {
              _context16.n = 2;
              break;
            }
            return _context16.a(2);
          case 2:
            ids = result.items.map(i => i.id);
            grid.replaceChildren();
            _iterator = _createForOfIteratorHelper(result.items);
            _context16.p = 3;
            _loop = _regenerator().m(function _loop() {
              var i, card, img, note, saved, download;
              return _regenerator().w(function (_context15) {
                while (1) switch (_context15.n) {
                  case 0:
                    i = _step.value;
                    card = el('article');
                    card.className = i.hasTrailer ? '' : 'missing';
                    img = el('img');
                    img.src = '/ItemImage/' + encodeURIComponent(i.id);
                    img.loading = 'lazy';
                    img.alt = i.name;
                    card.append(img, el('p', i.name), el('small', i.hasTrailer ? 'الإعلان موجود' : i.checkError ? 'تعذر التحقق من المجلد' : i.checked ? 'لا يوجد إعلان' : 'جارٍ التحقق من الإعلان'));
                    note = el('small');
                    note.className = 'action-note';
                    note.setAttribute('role', 'status');
                    saved = actionNotes.get(i.id);
                    if (saved) {
                      note.textContent = saved.text;
                      note.classList.toggle('error', saved.error);
                    }
                    download = button(card, i.failed ? 'إعادة تحميل الإعلان يدويًا' : i.hasTrailer ? 'الإعلان موجود' : 'تحميل الإعلان', () => requestTrailer(i.id, i.name, note));
                    download.disabled = i.hasTrailer;
                    card.append(note);
                    grid.append(card);
                  case 1:
                    return _context15.a(2);
                }
              }, _loop);
            });
            _iterator.s();
          case 4:
            if ((_step = _iterator.n()).done) {
              _context16.n = 6;
              break;
            }
            return _context16.d(_regeneratorValues(_loop()), 5);
          case 5:
            _context16.n = 4;
            break;
          case 6:
            _context16.n = 8;
            break;
          case 7:
            _context16.p = 7;
            _t1 = _context16.v;
            _iterator.e(_t1);
          case 8:
            _context16.p = 8;
            _iterator.f();
            return _context16.f(8);
          case 9:
            count.textContent = Math.min(offset + 100, result.total) + ' / ' + result.total;
            prev.disabled = offset === 0;
            next.disabled = offset + 100 >= result.total;
            lastList = Date.now();
          case 10:
            return _context16.a(2);
        }
      }, _callee15, null, [[3, 7, 8, 9]]);
    }));
    return _load.apply(this, arguments);
  }
  function queue(_x6) {
    return _queue.apply(this, arguments);
  }
  function _queue() {
    _queue = _asyncToGenerator(_regenerator().m(function _callee16(mode) {
      var r;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
          case 0:
            _context17.n = 1;
            return api('queueTrailerLibrary', _objectSpread(_objectSpread({}, filters()), {}, {
              mode,
              ids
            }));
          case 1:
            r = _context17.v;
            status.textContent = 'أضيف ' + r.total + ' عنصر إلى قائمة تنزيل الإعلانات.';
          case 2:
            return _context17.a(2);
        }
      }, _callee16);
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
    var toolControls = el('div'),
      toolStatus = el('span');
    toolStatus.setAttribute('role', 'status');
    var availableTool = null;
    var installTool = button(toolControls, 'تحديث أداة الإعلانات', _asyncToGenerator(_regenerator().m(function _callee4() {
      var result, _t3;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            if (availableTool) {
              _context4.n = 1;
              break;
            }
            return _context4.a(2);
          case 1:
            toolStatus.textContent = 'جارٍ تنزيل التحديث والتحقق منه؛ انتظر اكتمال العملية…';
            _context4.p = 2;
            _context4.n = 3;
            return api('installTrailerTool', {
              version: availableTool.latest
            });
          case 3:
            result = _context4.v;
            toolStatus.textContent = result.message || 'اكتمل تحديث الأداة';
            availableTool = null;
            installTool.hidden = true;
            _context4.n = 5;
            break;
          case 4:
            _context4.p = 4;
            _t3 = _context4.v;
            toolStatus.textContent = _t3.message;
            throw _t3;
          case 5:
            return _context4.a(2);
        }
      }, _callee4, null, [[2, 4]]);
    })));
    installTool.hidden = true;
    button(toolControls, 'فحص تحديث أداة الإعلانات', _asyncToGenerator(_regenerator().m(function _callee5() {
      var result, _t4;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            toolStatus.textContent = 'جارٍ فحص الإصدار…';
            _context5.p = 1;
            _context5.n = 2;
            return api('checkTrailerTool');
          case 2:
            result = _context5.v;
            availableTool = result.available ? result : null;
            installTool.hidden = !result.available;
            toolStatus.textContent = 'الإصدار الحالي: ' + (result.current || 'غير مثبت') + (result.available ? ' — متاح: ' + result.latest + ' — ' + (result.size / 1048576).toFixed(1) + ' ميجابايت' : ' — الأداة محدثة');
            _context5.n = 4;
            break;
          case 3:
            _context5.p = 3;
            _t4 = _context5.v;
            toolStatus.textContent = _t4.message;
            throw _t4;
          case 4:
            return _context5.a(2);
        }
      }, _callee5, null, [[1, 3]]);
    })));
    toolControls.append(toolStatus);
    host.append(toolControls);
    var actions = el('div');
    prev = button(actions, 'السابق', _asyncToGenerator(_regenerator().m(function _callee6() {
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            offset = Math.max(0, offset - 100);
            _context6.n = 1;
            return load();
          case 1:
            return _context6.a(2);
        }
      }, _callee6);
    })));
    count = el('span');
    actions.append(count);
    next = button(actions, 'التالي', _asyncToGenerator(_regenerator().m(function _callee7() {
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            offset += 100;
            _context7.n = 1;
            return load();
          case 1:
            return _context7.a(2);
        }
      }, _callee7);
    })));
    button(actions, 'إعادة التحقق للعناصر المعروضة', _asyncToGenerator(_regenerator().m(function _callee8() {
      var r;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            _context8.n = 1;
            return api('recheckTrailerLibrary', {
              ids
            });
          case 1:
            r = _context8.v;
            status.textContent = 'بدأ التحقق من ' + r.total + ' عنصر؛ يُفحص مجلد واحد في كل مرة.';
            _context8.n = 2;
            return load();
          case 2:
            return _context8.a(2);
        }
      }, _callee8);
    })));
    button(actions, 'مزامنة شاملة للعناصر المعروضة', () => queue('visible'));
    button(actions, 'تجهيز أحدث 100 عنصر ناقص', () => queue('newest'));
    button(actions, 'مزامنة كل العناصر بدون محتوى', () => queue('all'));
    button(actions, 'إيقاف تحميل الإعلانات', _asyncToGenerator(_regenerator().m(function _callee9() {
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            _context9.n = 1;
            return api('stopTrailerLibrary', {});
          case 1:
            status.textContent = 'أُلغيت التحميلات الحالية والمعلقة؛ يستمر تنزيل إعلان المحتوى الجديد لاحقًا.';
          case 2:
            return _context9.a(2);
        }
      }, _callee9);
    })));
    host.append(actions, el('p', 'هذه الأزرار تنزّل الإعلانات الناقصة فقط. الإعلان الفاشل يُستثنى حتى تطلب إعادة تحميله من بطاقته يدويًا.'));
    status = el('p');
    status.setAttribute('role', 'status');
    log = el('div');
    log.className = 'log';
    host.append(status);
    var sessionLog = el('section');
    sessionLog.id = 'zain-trailer-session-log';
    sessionLog.append(el('h2', 'سجل تحميل الإعلانات لهذه الجلسة'), el('p', 'يعرض أحدث 100 مهمة وأول 100 عنصر منتظر؛ يبدأ التحميل بعد انتهاء مهام المزامنة والبيانات.'), log);
    var historySlot = el('section');
    historySlot.id = 'zain-trailer-history-slot';
    host.prepend(sessionLog, historySlot);
    grid = el('div');
    grid.className = 'grid';
    host.append(grid);
    parent.prepend(host);
    lastList = 0;
    lastLog = '';
    load().catch(e => status.textContent = e.message);
  }
  function updatesNavigation() {
    var source = document.querySelector('a[href="/admin/items"]');
    if (!source) return;
    var link = document.getElementById('zain-updates-nav');
    if (!link) {
      link = source.cloneNode(false);
      link.id = 'zain-updates-nav';
      link.href = '/admin/items?view=updates';
      var icon = el('div', '↻');
      icon.className = 'icon';
      icon.setAttribute('aria-hidden', 'true');
      var title = el('div', 'التحديثات');
      title.className = 'title';
      link.append(icon, title);
      link.onclick = e => {
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        history.pushState({
          key: Date.now().toString(36)
        }, '', link.getAttribute('href'));
        dispatchEvent(new PopStateEvent('popstate', {
          state: history.state
        }));
      };
      source.after(link);
    }
    link.classList.toggle('selected', updatesPage());
    link.classList.toggle('active', updatesPage());
    if (updatesPage()) {
      link.setAttribute('aria-current', 'page');
      source.classList.remove('selected', 'active');
    } else link.removeAttribute('aria-current');
  }
  function mountUpdates() {
    var parent = document.querySelector('.items-cont');
    if (!parent) return;
    host = el('section');
    host.id = 'zain-trailer-library';
    host.dataset.updates = 'true';
    host.append(el('h2', 'التحديثات'));
    status = el('p');
    status.setAttribute('role', 'status');
    host.append(status);
    var system = el('div'),
      systemStatus = el('p');
    systemStatus.setAttribute('role', 'status');
    system.append(systemStatus);
    system.append(el('h3', 'تحديث نظام الاستراحة'));
    var check = button(system, 'فحص تحديث نظام الاستراحة', _asyncToGenerator(_regenerator().m(function _callee0() {
      var _t5;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            _t5 = renderSystem;
            _context0.n = 1;
            return api('checkSystemUpdate', {});
          case 1:
            _t5(_context0.v);
          case 2:
            return _context0.a(2);
        }
      }, _callee0);
    })));
    var systemInstall = button(system, 'تنزيل وتثبيت تحديث الاستراحة', _asyncToGenerator(_regenerator().m(function _callee1() {
      var _t6, _t7;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.p = _context1.n) {
          case 0:
            localStorage.setItem('zain-system-install', '1');
            _context1.p = 1;
            _t6 = renderSystem;
            _context1.n = 2;
            return api('installSystemUpdate', {});
          case 2:
            _t6(_context1.v);
            _context1.n = 4;
            break;
          case 3:
            _context1.p = 3;
            _t7 = _context1.v;
            localStorage.removeItem('zain-system-install');
            throw _t7;
          case 4:
            return _context1.a(2);
        }
      }, _callee1, null, [[1, 3]]);
    })));
    systemInstall.hidden = true;
    var recover = button(system, 'استعادة الإصدار السابق وتشغيل الاستراحة', _asyncToGenerator(_regenerator().m(function _callee10() {
      var _t8;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.n) {
          case 0:
            localStorage.setItem('zain-system-install', '1');
            _t8 = renderSystem;
            _context10.n = 1;
            return api('recoverSystemUpdate', {});
          case 1:
            _t8(_context10.v);
          case 2:
            return _context10.a(2);
        }
      }, _callee10);
    })));
    recover.hidden = true;
    var polling = false;
    function renderSystem(r) {
      var _host;
      if (!((_host = host) !== null && _host !== void 0 && _host.isConnected) || !updatesPage()) return;
      systemStatus.textContent = 'الإصدار الحالي: ' + r.current + ' — ' + r.message + (r.progress && typeof r.progress.percent === 'number' ? ' (' + r.progress.percent + '%)' : '');
      check.disabled = r.busy || r.pending;
      systemInstall.hidden = !r.changes || r.pending;
      systemInstall.disabled = r.busy;
      recover.hidden = !r.pending;
      recover.disabled = r.busy;
    }
    function pollSystem() {
      return _pollSystem.apply(this, arguments);
    }
    function _pollSystem() {
      _pollSystem = _asyncToGenerator(_regenerator().m(function _callee13() {
        var _host2;
        var r, _r$progress, health, _t9;
        return _regenerator().w(function (_context13) {
          while (1) switch (_context13.p = _context13.n) {
            case 0:
              if (!document.hidden) {
                _context13.n = 1;
                break;
              }
              return _context13.a(2);
            case 1:
              if (!(polling || !updatesPage() || !((_host2 = host) !== null && _host2 !== void 0 && _host2.isConnected))) {
                _context13.n = 2;
                break;
              }
              return _context13.a(2);
            case 2:
              polling = true;
              _context13.p = 3;
              _context13.n = 4;
              return api('systemUpdateState');
            case 4:
              r = _context13.v;
              renderSystem(r);
              if (!(localStorage.getItem('zain-system-install') && !r.busy)) {
                _context13.n = 8;
                break;
              }
              if (!(r.error || r.pending)) {
                _context13.n = 5;
                break;
              }
              localStorage.removeItem('zain-system-install');
              _context13.n = 8;
              break;
            case 5:
              if (!(((_r$progress = r.progress) === null || _r$progress === void 0 ? void 0 : _r$progress.percent) === 100 && !r.changes)) {
                _context13.n = 8;
                break;
              }
              _context13.n = 6;
              return fetch('/zain/health', {
                cache: 'no-store'
              }).then(r => r.json());
            case 6:
              health = _context13.v;
              if (!health.ready) {
                _context13.n = 8;
                break;
              }
              localStorage.removeItem('zain-system-install');
              systemStatus.textContent = 'اكتمل التحديث والتحقق من تشغيل الاستراحة؛ جارٍ فتحها…';
              _context13.n = 7;
              return api('finishSystemUpdate', {});
            case 7:
              location.assign('/');
            case 8:
              _context13.n = 10;
              break;
            case 9:
              _context13.p = 9;
              _t9 = _context13.v;
              systemStatus.textContent = localStorage.getItem('zain-system-install') ? 'جارٍ تحديث الاستراحة أو إعادة تشغيلها؛ ستتم إعادة الاتصال تلقائيًا.' : _t9.message;
            case 10:
              _context13.p = 10;
              polling = false;
              return _context13.f(10);
            case 11:
              return _context13.a(2);
          }
        }, _callee13, null, [[3, 9, 10, 11]]);
      }));
      return _pollSystem.apply(this, arguments);
    }
    system.append(el('p', 'يستمر التحديث عند توقف الموقع. ستعود الصفحة للاتصال تلقائيًا وتفتح الاستراحة بعد التحقق من تشغيلها.'));
    var pollTimer = setInterval(() => {
      if (!updatesPage() || !system.isConnected) {
        clearInterval(pollTimer);
        return;
      }
      pollSystem();
    }, 2000);
    pollSystem();
    host.append(system);
    var tool = el('div');
    tool.append(el('h3', 'تحديث أداة الإعلانات'));
    var version;
    var install = button(tool, 'تنزيل وتحديث أداة الإعلانات', _asyncToGenerator(_regenerator().m(function _callee11() {
      var r;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.n) {
          case 0:
            status.textContent = 'جارٍ تنزيل أداة الإعلانات والتحقق منها…';
            _context11.n = 1;
            return api('installTrailerTool', {
              version
            });
          case 1:
            r = _context11.v;
            status.textContent = r.message;
            install.hidden = true;
          case 2:
            return _context11.a(2);
        }
      }, _callee11);
    })));
    install.hidden = true;
    button(tool, 'فحص تحديث أداة الإعلانات', _asyncToGenerator(_regenerator().m(function _callee12() {
      var r;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            _context12.n = 1;
            return api('checkTrailerTool');
          case 1:
            r = _context12.v;
            version = r.latest;
            install.hidden = !r.available;
            status.textContent = 'أداة الإعلانات: ' + (r.current || 'غير مثبتة') + ' — ' + (r.available ? 'يتوفر ' + r.latest + ' (' + (r.size / 1048576).toFixed(1) + ' ميجابايت)' : 'محدثة');
          case 2:
            return _context12.a(2);
        }
      }, _callee12);
    })));
    host.append(tool);
    parent.prepend(host);
  }
  function tick() {
    return _tick.apply(this, arguments);
  }
  function _tick() {
    _tick = _asyncToGenerator(_regenerator().m(function _callee17() {
      var _host5, _host7;
      var _host3, old, _host4, anchor, link, icon, title, nav, _host6, data, _iterator2, _step2, s, signature, _data$jobsTotal, _data$pendingTotal, labels, activeIds, _iterator3, _step3, _loop2, _iterator4, _step4, _loop3, _iterator5, _step5, _loop4, _t10, _t11, _t12, _t13;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.p = _context21.n) {
          case 0:
            updatesNavigation();
            if (!updatesPage()) {
              _context21.n = 1;
              break;
            }
            document.body.classList.add('zain-trailers-view');
            old = document.getElementById('zain-trailer-nav');
            if (old) {
              old.classList.remove('selected', 'active');
              old.removeAttribute('aria-current');
            }
            if (!((_host3 = host) !== null && _host3 !== void 0 && _host3.isConnected) || host.dataset.updates !== 'true') {
              (_host4 = host) === null || _host4 === void 0 || _host4.remove();
              host = null;
              generation++;
              mountUpdates();
            }
            return _context21.a(2);
          case 1:
            if (((_host5 = host) === null || _host5 === void 0 ? void 0 : _host5.dataset.updates) === 'true') {
              host.remove();
              host = null;
            }
            anchor = document.querySelector('a[href="/admin/items"]');
            if (anchor && !document.getElementById('zain-trailer-nav')) {
              link = anchor.cloneNode(true);
              link.id = 'zain-trailer-nav';
              link.href = '/admin/items?view=trailers';
              link.replaceChildren();
              icon = el('div');
              icon.className = 'icon';
              icon.setAttribute('aria-hidden', 'true');
              icon.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" style="display:block"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4"/><path d="m10 8 5 4-5 4Z" fill="currentColor" stroke="none"/></svg>';
              title = el('div', 'إعلانات المحتوى');
              title.className = 'title';
              link.append(icon, title);
              link.onclick = e => {
                if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                var href = link.getAttribute('href');
                if (location.pathname + location.search !== href) {
                  history.pushState({
                    key: Date.now().toString(36)
                  }, '', href);
                  dispatchEvent(new PopStateEvent('popstate', {
                    state: history.state
                  }));
                }
                tick();
              };
              anchor.after(link);
            }
            nav = document.getElementById('zain-trailer-nav');
            if (nav) {
              nav.classList.toggle('selected', enabled());
              nav.classList.toggle('active', enabled());
              if (enabled()) {
                nav.setAttribute('aria-current', 'page');
                anchor === null || anchor === void 0 || anchor.classList.remove('selected', 'active');
              } else nav.removeAttribute('aria-current');
            }
            document.body.classList.toggle('zain-trailers-view', enabled());
            if (enabled()) {
              _context21.n = 2;
              break;
            }
            (_host6 = host) === null || _host6 === void 0 || _host6.remove();
            host = null;
            generation++;
            return _context21.a(2);
          case 2:
            if (!((_host7 = host) !== null && _host7 !== void 0 && _host7.isConnected)) mount();
            if (!(!host || busy || document.hidden)) {
              _context21.n = 3;
              break;
            }
            return _context21.a(2);
          case 3:
            busy = true;
            _context21.p = 4;
            _context21.n = 5;
            return api('trailerLibraryStatus');
          case 5:
            data = _context21.v;
            if (enabled()) {
              _context21.n = 6;
              break;
            }
            return _context21.a(2);
          case 6:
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
              _context21.n = 29;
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
            _context21.p = 7;
            _loop2 = _regenerator().m(function _loop2() {
              var j, row;
              return _regenerator().w(function (_context18) {
                while (1) switch (_context18.n) {
                  case 0:
                    j = _step3.value;
                    row = el('p', (labels[j.status] || j.status) + ' — ' + j.name + ' — ' + j.message + (j.percent ? ' ' + j.percent + '%' : ''));
                    if (j.status === 'failed') row.style.color = '#ffcca0';
                    if (['queued', 'running'].includes(j.status)) button(row, 'إلغاء التحميل', () => api('cancelTrailerItem', {
                      id: j.itemId
                    }));
                    log.append(row);
                  case 1:
                    return _context18.a(2);
                }
              }, _loop2);
            });
            _iterator3.s();
          case 8:
            if ((_step3 = _iterator3.n()).done) {
              _context21.n = 10;
              break;
            }
            return _context21.d(_regeneratorValues(_loop2()), 9);
          case 9:
            _context21.n = 8;
            break;
          case 10:
            _context21.n = 12;
            break;
          case 11:
            _context21.p = 11;
            _t10 = _context21.v;
            _iterator3.e(_t10);
          case 12:
            _context21.p = 12;
            _iterator3.f();
            return _context21.f(12);
          case 13:
            _iterator4 = _createForOfIteratorHelper(data.pending.slice(0, 100));
            _context21.p = 14;
            _loop3 = _regenerator().m(function _loop3() {
              var item, row;
              return _regenerator().w(function (_context19) {
                while (1) switch (_context19.n) {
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
                    return _context19.a(2);
                }
              }, _loop3);
            });
            _iterator4.s();
          case 15:
            if ((_step4 = _iterator4.n()).done) {
              _context21.n = 17;
              break;
            }
            return _context21.d(_regeneratorValues(_loop3()), 16);
          case 16:
            _context21.n = 15;
            break;
          case 17:
            _context21.n = 19;
            break;
          case 18:
            _context21.p = 18;
            _t11 = _context21.v;
            _iterator4.e(_t11);
          case 19:
            _context21.p = 19;
            _iterator4.f();
            return _context21.f(19);
          case 20:
            _iterator5 = _createForOfIteratorHelper(data.failed || []);
            _context21.p = 21;
            _loop4 = _regenerator().m(function _loop4() {
              var f, row, note;
              return _regenerator().w(function (_context20) {
                while (1) switch (_context20.n) {
                  case 0:
                    f = _step5.value;
                    if (!data.jobs.some(j => j.itemId === f.id && j.status === 'failed')) {
                      _context20.n = 1;
                      break;
                    }
                    return _context20.a(2, 1);
                  case 1:
                    row = el('p', 'فشل سابقًا — ' + (f.name || f.id) + ' — ' + f.message);
                    row.style.color = '#ffcca0';
                    note = el('span');
                    note.setAttribute('role', 'status');
                    button(row, 'إعادة التحميل يدويًا', () => requestTrailer(f.id, f.name || f.id, note));
                    row.append(note);
                    log.append(row);
                  case 2:
                    return _context20.a(2);
                }
              }, _loop4);
            });
            _iterator5.s();
          case 22:
            if ((_step5 = _iterator5.n()).done) {
              _context21.n = 25;
              break;
            }
            return _context21.d(_regeneratorValues(_loop4()), 23);
          case 23:
            if (!_context21.v) {
              _context21.n = 24;
              break;
            }
            return _context21.a(3, 24);
          case 24:
            _context21.n = 22;
            break;
          case 25:
            _context21.n = 27;
            break;
          case 26:
            _context21.p = 26;
            _t12 = _context21.v;
            _iterator5.e(_t12);
          case 27:
            _context21.p = 27;
            _iterator5.f();
            return _context21.f(27);
          case 28:
            if (!data.jobs.length && !data.pending.length && !(data.failed || []).length) log.append(el('p', 'لا توجد مهام تحميل في هذه الجلسة.'));
          case 29:
            if (!(Date.now() - lastList > 8000)) {
              _context21.n = 30;
              break;
            }
            _context21.n = 30;
            return load();
          case 30:
            _context21.n = 32;
            break;
          case 31:
            _context21.p = 31;
            _t13 = _context21.v;
            if (status) status.textContent = _t13.message;
          case 32:
            _context21.p = 32;
            busy = false;
            return _context21.f(32);
          case 33:
            return _context21.a(2);
        }
      }, _callee17, null, [[21, 26, 27, 28], [14, 18, 19, 20], [7, 11, 12, 13], [4, 31, 32, 33]]);
    }));
    return _tick.apply(this, arguments);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) tick();
  });
  addEventListener('popstate', tick);
  setInterval(tick, 2000);
  tick();
})();