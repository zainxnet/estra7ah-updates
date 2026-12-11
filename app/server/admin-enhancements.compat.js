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

  var css = document.createElement('style');
  css.textContent = `.admin-cont .left-menu{padding-bottom:20px!important}.admin-cont .sections-cont{padding-bottom:20px!important}.admin-cont .front-cont,.admin-cont .excs-cont{padding-bottom:20px!important}.admin-cont .admin-modal,.admin-cont .admin-modalselect{padding-bottom:12px!important}.admin-cont .admin-box{margin-bottom:24px!important}.zain-exclusive-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;margin-top:16px;direction:rtl}.zain-exclusive-card{background:#101523;border-radius:10px;overflow:hidden;position:relative}.zain-exclusive-card img{width:100%;height:150px;object-fit:cover}.zain-exclusive-card h4,.zain-exclusive-card p{padding:0 12px;margin:8px 0}.zain-exclusive-card p{max-height:55px;overflow:hidden}.zain-exclusive-actions{display:flex;gap:8px;padding:10px}.zain-exclusive-actions button{border:0;border-radius:18px;padding:7px 12px;color:#fff;background:#46a767;cursor:pointer}.zain-exclusive-actions button:last-child{background:#e35059}.zain-editor-overlay{position:fixed;inset:0;background:#000b;z-index:2147483000;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:30px 12px;box-sizing:border-box}.zain-editor{width:550px;max-width:100%;background:#202a40;border-radius:12px;padding:24px;box-sizing:border-box;direction:rtl;color:white}.zain-editor label{display:block;margin:14px 0 5px}.zain-editor input,.zain-editor textarea{box-sizing:border-box;width:100%;padding:10px;color:white;background:#101523;border:1px solid #414d65;border-radius:7px}.zain-editor textarea{min-height:100px}.zain-editor img{width:100%;max-height:200px;object-fit:contain}.zain-editor button{padding:9px 22px;margin:14px 0 0 8px;cursor:pointer}.zain-text-ad{background:#202a40;padding:16px;border-radius:10px;margin:12px 0;direction:rtl}.zain-text-ad button{margin:8px;padding:8px 14px}`;
  document.head.append(css);
  var el = (tag, text) => {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    return e;
  };
  var api = function () {
    var _ref = _asyncToGenerator(_regenerator().m(function _callee(action, body) {
      var r, v;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return fetch('/admin/api/' + action, {
              credentials: 'same-origin',
              method: body ? 'POST' : 'GET',
              body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
              headers: body && !(body instanceof FormData) ? {
                'Content-Type': 'application/json'
              } : undefined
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
            throw Error(v.error || 'تعذر الحفظ');
          case 3:
            return _context.a(2, v);
        }
      }, _callee);
    }));
    return function api(_x, _x2) {
      return _ref.apply(this, arguments);
    };
  }();
  function editor(item, onSaved) {
    var c = {};
    try {
      var _item$content;
      c = JSON.parse(((_item$content = item.content) === null || _item$content === void 0 ? void 0 : _item$content.contentJSON) || '{}');
    } catch (_unused) {}
    var overlay = el('div');
    overlay.className = 'zain-editor-overlay';
    var form = el('form');
    form.className = 'zain-editor';
    form.append(el('h3', 'تعديل الحصرية'));
    var fields = {};
    for (var _i = 0, _arr = [['name', 'الاسم', item.name], ['descArabic', 'القصة', c.descArabic], ['imdbRating', 'التقييم', c.imdbRating], ['ReleaseDate', 'سنة الإنتاج', c.ReleaseDate], ['tagsArabic', 'التصنيفات', Array.isArray(c.tagsArabic) ? c.tagsArabic.join(',') : c.tagsArabic]]; _i < _arr.length; _i++) {
      var _arr$_i = _slicedToArray(_arr[_i], 3),
        name = _arr$_i[0],
        label = _arr$_i[1],
        value = _arr$_i[2];
      var input = el(name === 'descArabic' ? 'textarea' : 'input');
      input.name = name;
      input.value = value || '';
      fields[name] = input;
      form.append(el('label', label), input);
    }
    var preview = el('img');
    preview.src = item.exclusiveImage || '/zain/exclusive-image?id=' + encodeURIComponent(item.id);
    preview.onerror = () => {
      preview.onerror = null;
      preview.src = '/ItemImage/' + encodeURIComponent(item.id);
    };
    var file = el('input');
    file.type = 'file';
    file.name = 'image';
    file.accept = 'image/png,image/jpeg,image/webp,image/gif';
    var blob;
    file.onchange = () => {
      if (blob) URL.revokeObjectURL(blob);
      if (file.files[0]) {
        blob = URL.createObjectURL(file.files[0]);
        preview.src = blob;
      }
    };
    var reset = el('input');
    reset.type = 'checkbox';
    reset.name = 'resetImage';
    reset.value = 'yes';
    reset.style.width = 'auto';
    var resetLabel = el('label', 'العودة إلى صورة العمل الأصلية ');
    resetLabel.prepend(reset);
    var save = el('button', 'حفظ'),
      cancel = el('button', 'إلغاء'),
      msg = el('p');
    cancel.type = 'button';
    var close = () => {
      if (blob) URL.revokeObjectURL(blob);
      overlay.remove();
    };
    cancel.onclick = close;
    form.append(el('label', 'صورة الحصرية'), preview, file, resetLabel, msg, save, cancel);
    overlay.append(form);
    document.body.append(overlay);
    fields.name.focus();
    form.onsubmit = function () {
      var _ref2 = _asyncToGenerator(_regenerator().m(function _callee2(e) {
        var _t;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              e.preventDefault();
              save.disabled = true;
              _context2.p = 1;
              _context2.n = 2;
              return api('updateExclusiveItem/' + encodeURIComponent(item.id), new FormData(form));
            case 2:
              close();
              _context2.n = 3;
              return onSaved();
            case 3:
              _context2.n = 5;
              break;
            case 4:
              _context2.p = 4;
              _t = _context2.v;
              msg.textContent = _t.message;
              save.disabled = false;
            case 5:
              return _context2.a(2);
          }
        }, _callee2, null, [[1, 4]]);
      }));
      return function (_x3) {
        return _ref2.apply(this, arguments);
      };
    }();
  }
  window.zainExclusiveCards = function () {
    var _ref3 = _asyncToGenerator(_regenerator().m(function _callee4(saved, notice) {
      var data, grid, _iterator, _step, _loop, _t3;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            _context5.n = 1;
            return api('getExclusiveItems');
          case 1:
            data = _context5.v;
            saved.replaceChildren(el('h4', 'الأعمال المثبتة في الحصريات'));
            grid = el('div');
            grid.className = 'zain-exclusive-grid';
            saved.append(grid);
            _iterator = _createForOfIteratorHelper(data.items.slice().reverse());
            _context5.p = 2;
            _loop = _regenerator().m(function _loop() {
              var item, card, img, c, _item$content2, actions, edit, remove;
              return _regenerator().w(function (_context4) {
                while (1) switch (_context4.n) {
                  case 0:
                    item = _step.value;
                    card = el('article');
                    card.className = 'zain-exclusive-card';
                    img = el('img');
                    img.src = item.exclusiveImage || '/zain/exclusive-image?id=' + encodeURIComponent(item.id);
                    img.onerror = () => {
                      img.onerror = null;
                      img.src = '/ItemImage/' + encodeURIComponent(item.id);
                    };
                    c = {};
                    try {
                      c = JSON.parse(((_item$content2 = item.content) === null || _item$content2 === void 0 ? void 0 : _item$content2.contentJSON) || '{}');
                    } catch (_unused2) {}
                    actions = el('div');
                    actions.className = 'zain-exclusive-actions';
                    edit = el('button', 'تعديل'), remove = el('button', 'إلغاء الحصرية');
                    edit.onclick = () => editor(item, () => window.zainExclusiveCards(saved, notice));
                    remove.onclick = _asyncToGenerator(_regenerator().m(function _callee3() {
                      var _t2;
                      return _regenerator().w(function (_context3) {
                        while (1) switch (_context3.p = _context3.n) {
                          case 0:
                            remove.disabled = true;
                            _context3.p = 1;
                            _context3.n = 2;
                            return api('removeExclusiveItem/' + encodeURIComponent(item.id), {});
                          case 2:
                            _context3.n = 3;
                            return window.zainExclusiveCards(saved, notice);
                          case 3:
                            notice.textContent = 'تم إلغاء الحصرية';
                            _context3.n = 5;
                            break;
                          case 4:
                            _context3.p = 4;
                            _t2 = _context3.v;
                            notice.textContent = _t2.message;
                            remove.disabled = false;
                          case 5:
                            return _context3.a(2);
                        }
                      }, _callee3, null, [[1, 4]]);
                    }));
                    actions.append(edit, remove);
                    card.append(img, el('h4', item.name), el('p', c.descArabic || ''), actions);
                    grid.append(card);
                  case 1:
                    return _context4.a(2);
                }
              }, _loop);
            });
            _iterator.s();
          case 3:
            if ((_step = _iterator.n()).done) {
              _context5.n = 5;
              break;
            }
            return _context5.d(_regeneratorValues(_loop()), 4);
          case 4:
            _context5.n = 3;
            break;
          case 5:
            _context5.n = 7;
            break;
          case 6:
            _context5.p = 6;
            _t3 = _context5.v;
            _iterator.e(_t3);
          case 7:
            _context5.p = 7;
            _iterator.f();
            return _context5.f(7);
          case 8:
            return _context5.a(2);
        }
      }, _callee4, null, [[2, 6, 7, 8]]);
    }));
    return function (_x4, _x5) {
      return _ref3.apply(this, arguments);
    };
  }();
  var last = '',
    loading = false;
  function textAds() {
    return _textAds.apply(this, arguments);
  }
  function _textAds() {
    _textAds = _asyncToGenerator(_regenerator().m(function _callee7() {
      var _document$getElementB, host, data, box;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.p = _context8.n) {
          case 0:
            if (/^\/admin\/(?:ads|advertisements)$/.test(location.pathname)) {
              _context8.n = 1;
              break;
            }
            last = '';
            (_document$getElementB = document.getElementById('zain-text-ads')) === null || _document$getElementB === void 0 || _document$getElementB.remove();
            return _context8.a(2);
          case 1:
            if (!(last === location.pathname || loading)) {
              _context8.n = 2;
              break;
            }
            return _context8.a(2);
          case 2:
            host = document.querySelector('.ads-cont') || document.querySelector('.excs-cont') || document.querySelector('.front-cont');
            if (host) {
              _context8.n = 3;
              break;
            }
            return _context8.a(2);
          case 3:
            loading = true;
            _context8.p = 4;
            _context8.n = 5;
            return api('getAllExtsAndNews');
          case 5:
            data = _context8.v;
            box = el('section');
            box.id = 'zain-text-ads';
            box.append(el('h3', 'الإعلانات النصية في الصفحة الرئيسية'));
            data.news.forEach((n, index) => {
              var row = el('div');
              row.className = 'zain-text-ad';
              var text = el('textarea');
              text.value = n.text;
              text.style.cssText = 'width:100%;min-height:65px;box-sizing:border-box';
              var color = el('input');
              color.type = 'color';
              color.value = /^#[a-f\d]{6}$/i.test(n.color || '') ? n.color : '#607d8b';
              var save = el('button', 'حفظ'),
                del = el('button', 'حذف'),
                msg = el('span');
              save.onclick = _asyncToGenerator(_regenerator().m(function _callee5() {
                var _t4;
                return _regenerator().w(function (_context6) {
                  while (1) switch (_context6.p = _context6.n) {
                    case 0:
                      _context6.p = 0;
                      _context6.n = 1;
                      return api('updateNews', {
                        index,
                        original: n.text,
                        text: text.value,
                        color: color.value
                      });
                    case 1:
                      n.text = text.value;
                      msg.textContent = 'تم الحفظ';
                      _context6.n = 3;
                      break;
                    case 2:
                      _context6.p = 2;
                      _t4 = _context6.v;
                      msg.textContent = _t4.message;
                    case 3:
                      return _context6.a(2);
                  }
                }, _callee5, null, [[0, 2]]);
              }));
              del.onclick = _asyncToGenerator(_regenerator().m(function _callee6() {
                var _t5;
                return _regenerator().w(function (_context7) {
                  while (1) switch (_context7.p = _context7.n) {
                    case 0:
                      _context7.p = 0;
                      _context7.n = 1;
                      return api('removeNews/' + encodeURIComponent(n.text.replace(/\//g, '|')));
                    case 1:
                      box.remove();
                      last = '';
                      _context7.n = 2;
                      return textAds();
                    case 2:
                      _context7.n = 4;
                      break;
                    case 3:
                      _context7.p = 3;
                      _t5 = _context7.v;
                      msg.textContent = _t5.message;
                    case 4:
                      return _context7.a(2);
                  }
                }, _callee6, null, [[0, 3]]);
              }));
              row.append(text, color, save, del, msg);
              box.append(row);
            });
            host.prepend(box);
            last = location.pathname;
          case 6:
            _context8.p = 6;
            loading = false;
            return _context8.f(6);
          case 7:
            return _context8.a(2);
        }
      }, _callee7, null, [[4,, 6, 7]]);
    }));
    return _textAds.apply(this, arguments);
  }
  setInterval(() => textAds().catch(() => {}), 1500);
})();
(() => {
  'use strict';

  var element = (tag, text) => {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    return e;
  };
  var searchPending = false,
    focusUntil = 0,
    path = '',
    loadedPath = '',
    nav = [],
    ids = new Set(),
    sections = [],
    busy = false,
    lastNavigationAt = 0;
  function focus() {
    if (!searchPending) return;
    var input = document.querySelector('.search-items-count .search-bar input');
    if (input && input.getBoundingClientRect().width) {
      input.focus();
      searchPending = false;
    } else if (Date.now() > focusUntil) searchPending = false;
  }
  document.addEventListener('click', e => {
    var link = e.target.closest && e.target.closest('header .search,header a[href*="search"]');
    if (link) {
      searchPending = true;
      focusUntil = Date.now() + 5000;
      setTimeout(focus, 0);
    }
  });
  var navStyle = element('style');
  navStyle.textContent = 'header .zain-home-entry{float:right;position:relative;display:flex;align-items:center;z-index:5}header .zain-home-entry:hover,header .zain-home-entry.zain-open{z-index:20}header .zain-home-entry>.zain-home-section{float:none;display:block;white-space:nowrap;margin-left:3px}header .zain-nav-expand{background:transparent;color:inherit;border:0;padding:8px 4px;cursor:pointer;font:14px Arial}header .zain-section-menu{display:none;position:absolute;right:0;top:100%;width:260px;max-width:85vw;max-height:60vh;overflow:auto;direction:rtl;text-align:right;background:#1b2233;border:1px solid #384258;border-radius:8px;padding:6px;box-shadow:0 8px 24px #0008;box-sizing:border-box;z-index:30}header .zain-home-entry.zain-open>.zain-section-menu{display:block}header .zain-section-menu>a{display:block;float:none;padding:10px 12px;color:white;line-height:1.6;text-decoration:none;white-space:normal}header .zain-section-menu>a:hover,header .zain-section-menu>a:focus{background:#384258;border-radius:5px}';
  document.head.append(navStyle);
  document.addEventListener('click', e => {
    document.querySelectorAll('header .zain-home-entry.zain-open').forEach(entry => {
      if (!entry.contains(e.target)) {
        entry.classList.remove('zain-open');
        var b = entry.querySelector('.zain-nav-expand');
        if (b) {
          b.setAttribute('aria-expanded', 'false');
          b.setAttribute('data-click-open', 'no');
        }
      }
    });
  });
  function paintNav() {
    var main = Array.from(document.querySelectorAll('header a')).find(a => /الأقسام الرئيسية|الاقسام الرئيسية/.test(a.textContent));
    if (!main) return;
    var key = JSON.stringify(nav);
    if (main.getAttribute('data-zain-nav') === key && document.querySelectorAll('header .zain-home-entry').length === nav.length) return;
    document.querySelectorAll('header .zain-home-entry,header .zain-home-section').forEach(e => e.remove());
    var previous = main;
    var _iterator2 = _createForOfIteratorHelper(nav),
      _step2;
    try {
      var _loop2 = function _loop2() {
        var s = _step2.value;
        var entry = element('div');
        entry.className = 'zain-home-entry';
        var a = element('a', s.name || 'قسم بدون اسم');
        a.className = 'item zain-home-section';
        a.title = s.name;
        a.href = s.href || (s.type === 'main' ? '/sections/' : '/items/') + encodeURIComponent(s.id);
        entry.append(a);
        if (s.children && s.children.length) {
          var toggle = element('button', '▾'),
            menu = element('div');
          toggle.type = 'button';
          toggle.className = 'zain-nav-expand';
          toggle.setAttribute('aria-label', 'الأقسام الفرعية: ' + s.name);
          toggle.setAttribute('aria-expanded', 'false');
          menu.className = 'zain-section-menu';
          menu.id = 'zain-children-' + s.id;
          toggle.setAttribute('aria-controls', menu.id);
          var close = () => {
            entry.classList.remove('zain-open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('data-click-open', 'no');
          };
          var open = () => {
            document.querySelectorAll('header .zain-home-entry.zain-open').forEach(e => {
              if (e !== entry) {
                e.classList.remove('zain-open');
                e.querySelector('button').setAttribute('aria-expanded', 'false');
              }
            });
            entry.classList.add('zain-open');
            toggle.setAttribute('aria-expanded', 'true');
          };
          entry.onmouseenter = open;
          entry.onmouseleave = () => {
            if (!entry.contains(document.activeElement)) close();
          };
          entry.onfocusin = open;
          entry.onfocusout = () => setTimeout(() => {
            if (!entry.contains(document.activeElement)) close();
          }, 0);
          toggle.onclick = e => {
            e.preventDefault();
            e.stopPropagation();
            entry.classList.contains('zain-open') && toggle.getAttribute('data-click-open') === 'yes' ? (close(), toggle.setAttribute('data-click-open', 'no')) : (open(), toggle.setAttribute('data-click-open', 'yes'));
          };
          entry.onkeydown = e => {
            if (e.key === 'Escape') {
              close();
              toggle.setAttribute('data-click-open', 'no');
              a.focus();
              close();
            }
          };
          var _iterator3 = _createForOfIteratorHelper(s.children),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var child = _step3.value;
              var link = element('a', child.name);
              link.href = child.href;
              menu.append(link);
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          entry.append(toggle, menu);
        }
        previous.parentNode.insertBefore(entry, previous.nextSibling);
        previous = entry;
      };
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        _loop2();
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    main.classList.add('zain-main-link');
    main.setAttribute('data-zain-nav', key);
  }
  function refresh() {
    return _refresh.apply(this, arguments);
  }
  function _refresh() {
    _refresh = _asyncToGenerator(_regenerator().m(function _callee0() {
      var here, r, _r, _t8;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.p = _context1.n) {
          case 0:
            if (!(busy || loadedPath === location.pathname && Date.now() - lastNavigationAt < 15000)) {
              _context1.n = 1;
              break;
            }
            return _context1.a(2);
          case 1:
            busy = true;
            here = location.pathname;
            _context1.p = 2;
            _context1.n = 3;
            return fetch('/zain/navigation', {
              cache: 'no-store'
            });
          case 3:
            r = _context1.v;
            if (r.ok) {
              _context1.n = 4;
              break;
            }
            throw Error('navigation');
          case 4:
            _context1.n = 5;
            return r.json();
          case 5:
            nav = _context1.v.sections;
            ids = new Set(nav.map(s => s.id));
            if (!(here === '/admin/sections')) {
              _context1.n = 9;
              break;
            }
            _context1.n = 6;
            return fetch('/admin/api/getAllSections', {
              credentials: 'same-origin'
            });
          case 6:
            _r = _context1.v;
            if (_r.ok) {
              _context1.n = 7;
              break;
            }
            throw Error('sections');
          case 7:
            _context1.n = 8;
            return _r.json();
          case 8:
            sections = _context1.v;
          case 9:
            loadedPath = here;
            lastNavigationAt = Date.now();
            paintNav();
            scan();
            _context1.n = 11;
            break;
          case 10:
            _context1.p = 10;
            _t8 = _context1.v;
          case 11:
            _context1.p = 11;
            busy = false;
            return _context1.f(11);
          case 12:
            return _context1.a(2);
        }
      }, _callee0, null, [[2, 10, 11, 12]]);
    }));
    return _refresh.apply(this, arguments);
  }
  function sectionIcon(kind) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '17');
    svg.setAttribute('height', '17');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', kind === 'sync' ? 'M20 7v5h-5 M4 17v-5h5 M6.1 7a7 7 0 0 1 11.5-1L20 9 M4 15l2.4 3a7 7 0 0 0 11.5-1' : 'M3 4h18v16H3z M3 9h18 M7 6.5h.1 M10 6.5h.1 M12 12v5 M9.5 14.5h5');
    svg.appendChild(path);
    return svg;
  }
  function closeSectionTools(buttons) {
    buttons.classList.remove('zain-tools-open');
    var toggle = buttons.querySelector('.zain-tools-toggle');
    if (toggle) {
      toggle.textContent = '+';
      toggle.setAttribute('aria-expanded', 'false');
    }
  }
  document.addEventListener('click', e => {
    document.querySelectorAll('.btns.zain-tools-open').forEach(buttons => {
      if (!buttons.contains(e.target) || e.target.closest('.zain-section-tool')) closeSectionTools(buttons);
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') document.querySelectorAll('.btns.zain-tools-open').forEach(buttons => {
      var _buttons$querySelecto;
      closeSectionTools(buttons);
      (_buttons$querySelecto = buttons.querySelector('.zain-tools-toggle')) === null || _buttons$querySelecto === void 0 || _buttons$querySelecto.focus();
    });
  });
  document.addEventListener('click', function () {
    var _ref7 = _asyncToGenerator(_regenerator().m(function _callee8(e) {
      var button, all, card, mode, r, v, msg, _t6;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.p = _context9.n) {
          case 0:
            button = e.target.closest && e.target.closest('.zain-section-sync,.zain-all-sync');
            if (button) {
              _context9.n = 1;
              break;
            }
            return _context9.a(2);
          case 1:
            all = button.classList.contains('zain-all-sync'), card = button.closest('.sec[id]');
            if (!(!all && !card)) {
              _context9.n = 2;
              break;
            }
            return _context9.a(2);
          case 2:
            e.preventDefault();
            e.stopImmediatePropagation();
            if (!(button.disabled || button.dataset.busy === 'yes' || all && allSyncPending)) {
              _context9.n = 3;
              break;
            }
            return _context9.a(2);
          case 3:
            mode = button.dataset.syncMode === 'quick' ? 'quick' : 'full';
            if (all) {
              document.querySelectorAll('.btns.zain-tools-open').forEach(closeSectionTools);
              allSyncPending = true;
              document.querySelectorAll('.zain-all-sync').forEach(b => b.disabled = true);
            }
            button.disabled = true;
            button.dataset.busy = 'yes';
            button.setAttribute('aria-busy', 'true');
            _context9.p = 4;
            _context9.n = 5;
            return fetch('/admin/api/' + (all ? 'SyncSectionAll' : 'SyncSection/' + encodeURIComponent(card.id)) + '?mode=' + mode, {
              method: 'POST',
              credentials: 'same-origin'
            });
          case 5:
            r = _context9.v;
            _context9.n = 6;
            return r.json();
          case 6:
            v = _context9.v;
            if (!(!r.ok || v.msg !== 'ok')) {
              _context9.n = 7;
              break;
            }
            throw Error(v.error || 'تعذر بدء المزامنة');
          case 7:
            window.dispatchEvent(new CustomEvent('zain-sync-requested', {
              detail: {
                ok: true,
                mode
              }
            }));
            _context9.n = 9;
            break;
          case 8:
            _context9.p = 8;
            _t6 = _context9.v;
            msg = document.getElementById('zain-section-message');
            if (!msg) {
              msg = element('div');
              msg.id = 'zain-section-message';
              msg.setAttribute('role', 'alert');
              document.querySelector('.sections-cont').prepend(msg);
            }
            msg.textContent = _t6.message;
          case 9:
            _context9.p = 9;
            if (all) {
              allSyncPending = false;
              document.querySelectorAll('.zain-all-sync').forEach(b => b.disabled = false);
            }
            button.disabled = false;
            button.dataset.busy = 'no';
            button.setAttribute('aria-busy', 'false');
            return _context9.f(9);
          case 10:
            return _context9.a(2);
        }
      }, _callee8, null, [[4, 8, 9, 10]]);
    }));
    return function (_x6) {
      return _ref7.apply(this, arguments);
    };
  }(), true);
  var allSyncPending = false;
  function allSectionSync() {
    var host = document.querySelector('.sections-cont');
    if (!host) return;
    var controls = Array.from(host.querySelectorAll('.admin-fancy-button,.admin-button,button')).filter(b => !b.closest('.sec,#zain-sync-all,#zain-section-monitor'));
    var plain = b => (b.querySelector('.text>.text') || b).textContent.replace(/\s+/g, ' ').trim();
    var previous = controls.find(b => /^مزامنة (?:الأ|الا)قسام$/.test(plain(b)));
    var add = controls.find(b => /^(?:إضافة|اضافة|إضافه|اضافه) قسم جديد$/.test(plain(b)));
    var automatic = controls.find(b => /^(?:إنشاء|انشاء) (?:الأ|الا)قسام تلقائي/.test(plain(b)));
    var footer = (previous === null || previous === void 0 ? void 0 : previous.parentElement) || (automatic === null || automatic === void 0 ? void 0 : automatic.parentElement) || (add === null || add === void 0 ? void 0 : add.parentElement);
    if (!footer || footer === host) return;
    footer.classList.add('zain-section-actions');
    if (add) add.classList.add('zain-add-section');
    if (automatic) automatic.classList.add('zain-auto-sections');
    var group = host.querySelector('#zain-sync-all');
    if (!group) {
      group = element('div');
      group.id = 'zain-sync-all';
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', 'مزامنة جميع الأقسام');
      for (var _i2 = 0, _arr2 = ['quick', 'full']; _i2 < _arr2.length; _i2++) {
        var mode = _arr2[_i2];
        var b = element('button', mode === 'quick' ? 'مزامنة جميع الأقسام — سريعة' : 'مزامنة جميع الأقسام — شاملة');
        b.type = 'button';
        b.className = 'admin-button zain-all-sync';
        b.dataset.syncMode = mode;
        b.disabled = allSyncPending;
        b.title = mode === 'quick' ? 'إضافة الجديد في جميع الأقسام وتجهيز صوره وأيقوناته' : 'فحص جميع الأقسام ومراجعة المحذوف والصور والأيقونات';
        group.append(b);
      }
    }
    if (group.parentElement !== footer) footer.append(group);
    if (previous) {
      previous.classList.add('zain-old-sync-all');
      previous.setAttribute('aria-hidden', 'true');
      previous.tabIndex = -1;
    }
    var monitor = footer.querySelector('#zain-section-monitor');
    if (!monitor) {
      monitor = element('div');
      monitor.id = 'zain-section-monitor';
      footer.append(monitor);
    }
    for (var _i3 = 0, _arr3 = ['zain-stop-sync', 'zain-show-sync']; _i3 < _arr3.length; _i3++) {
      var id = _arr3[_i3];
      var _b = document.getElementById(id);
      if (_b && _b.parentElement !== monitor) monitor.append(_b);
    }
  }
  window.zainPlaceSectionActions = allSectionSync;
  function scan() {
    if (location.pathname === '/admin/items') {
      var _iterator4 = _createForOfIteratorHelper(document.querySelectorAll('form')),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var f = _step4.value;
          if (f.querySelector('[name="content_id"]') && f.querySelector('[name="descArabic"]')) {
            var _iterator5 = _createForOfIteratorHelper(f.querySelectorAll('[required]')),
              _step5;
            try {
              for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
                var input = _step5.value;
                if (input.name !== 'name') input.required = false;
              }
            } catch (err) {
              _iterator5.e(err);
            } finally {
              _iterator5.f();
            }
          }
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
    }
    if (location.pathname !== '/admin/sections') return;
    allSectionSync();
    var _iterator6 = _createForOfIteratorHelper(document.querySelectorAll('.sections-cont .sec[id]')),
      _step6;
    try {
      var _loop3 = function _loop3() {
        var _card$querySelector;
        var card = _step6.value;
        var id = card.id,
          section = sections.find(s => String(s.id) === id);
        if (!section) return 1;
        var buttons = card.querySelector('.btns') || card;
        var b = card.querySelector('.zain-home-toggle');
        if (!b) {
          b = element('button');
          b.append(sectionIcon('home'));
          b.type = 'button';
          b.className = 'admin-button-icon small zain-home-toggle';
          b.style.cssText = 'background:#405c94;color:white;border:0;margin-top:5px;cursor:pointer';
          b.onclick = function () {
            var _ref8 = _asyncToGenerator(_regenerator().m(function _callee9(e) {
              var r, v, _t7;
              return _regenerator().w(function (_context0) {
                while (1) switch (_context0.p = _context0.n) {
                  case 0:
                    e.preventDefault();
                    e.stopPropagation();
                    b.disabled = true;
                    _context0.p = 1;
                    _context0.n = 2;
                    return fetch('/admin/api/toggleHomeSection/' + encodeURIComponent(id), {
                      method: 'POST',
                      credentials: 'same-origin'
                    });
                  case 2:
                    r = _context0.v;
                    _context0.n = 3;
                    return r.json();
                  case 3:
                    v = _context0.v;
                    if (r.ok) {
                      _context0.n = 4;
                      break;
                    }
                    throw Error(v.error || 'تعذر الحفظ');
                  case 4:
                    ids = new Set(v.ids);
                    loadedPath = '';
                    _context0.n = 5;
                    return refresh();
                  case 5:
                    scan();
                    _context0.n = 7;
                    break;
                  case 6:
                    _context0.p = 6;
                    _t7 = _context0.v;
                    b.title = _t7.message;
                  case 7:
                    _context0.p = 7;
                    b.disabled = false;
                    return _context0.f(7);
                  case 8:
                    return _context0.a(2);
                }
              }, _callee9, null, [[1, 6, 7, 8]]);
            }));
            return function (_x7) {
              return _ref8.apply(this, arguments);
            };
          }();
          buttons.append(b);
        }
        b.title = ids.has(id) ? 'إزالة من الشريط الرئيسي' : 'إضافة إلى الشريط الرئيسي';
        b.setAttribute('aria-label', b.title);
        b.setAttribute('aria-pressed', String(ids.has(id)));
        b.style.background = ids.has(id) ? '#318c48' : '#405c94';
        var sync = card.querySelector('.zain-section-sync[data-sync-mode="full"],.zain-sync-branch') || ((_card$querySelector = card.querySelector('.lni-reload')) === null || _card$querySelector === void 0 ? void 0 : _card$querySelector.closest('.admin-button-icon'));
        if (!sync) {
          sync = element('button');
          sync.type = 'button';
          sync.className = 'admin-button-icon blue small';
          buttons.append(sync);
        }
        if (sync.dataset.syncMode !== 'full') {
          sync.classList.add('zain-section-sync');
          sync.classList.remove('zain-sync-branch');
          sync.dataset.syncMode = 'full';
          sync.textContent = 'شاملة';
          sync.title = 'مزامنة شاملة: إضافة الجديد، مراجعة المحذوف وتحديث الصور والأيقونات';
          sync.setAttribute('aria-label', sync.title);
          sync.setAttribute('role', 'button');
          if (sync.tagName !== 'BUTTON') {
            sync.tabIndex = 0;
            sync.onkeydown = e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                sync.click();
              }
            };
          }
        }
        if (!buttons.querySelector('[data-sync-mode="quick"]')) {
          var quick = element('button', 'سريعة');
          quick.type = 'button';
          quick.className = 'admin-button-icon small zain-section-sync';
          quick.dataset.syncMode = 'quick';
          quick.title = 'مزامنة سريعة: إضافة الجديد وتجهيز صوره وأيقوناته فقط؛ دون مراجعة القديم أو الحذف';
          quick.setAttribute('aria-label', quick.title);
          buttons.append(quick);
        }
        var toggle = buttons.querySelector('.zain-tools-toggle');
        if (!toggle) {
          toggle = element('button', '+');
          toggle.type = 'button';
          toggle.className = 'admin-button-icon zain-tools-toggle';
          toggle.title = 'أدوات إدارة القسم';
          toggle.setAttribute('aria-label', toggle.title);
          toggle.setAttribute('aria-expanded', 'false');
          toggle.onclick = e => {
            e.preventDefault();
            e.stopPropagation();
            var open = !buttons.classList.contains('zain-tools-open');
            document.querySelectorAll('.btns.zain-tools-open').forEach(closeSectionTools);
            buttons.classList.toggle('zain-tools-open', open);
            toggle.textContent = open ? '−' : '+';
            toggle.setAttribute('aria-expanded', String(open));
          };
          buttons.append(toggle);
        }
        var toolIds = [];
        var toolIndex = 0;
        var _iterator7 = _createForOfIteratorHelper(buttons.querySelectorAll('.admin-button-icon:not(.zain-section-sync):not(.zain-tools-toggle)')),
          _step7;
        try {
          for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
            var tool = _step7.value;
            tool.classList.add('zain-section-tool');
            tool.style.setProperty('--zain-tool-column', String(++toolIndex));
            if (!tool.id) tool.id = 'zain-section-tool-' + id + '-' + toolIndex;
            toolIds.push(tool.id);
          }
        } catch (err) {
          _iterator7.e(err);
        } finally {
          _iterator7.f();
        }
        toggle.setAttribute('aria-controls', toolIds.join(' '));
      };
      for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
        if (_loop3()) continue;
      }
    } catch (err) {
      _iterator6.e(err);
    } finally {
      _iterator6.f();
    }
  }
  var genrePath = '',
    genreBusy = false;
  function genres() {
    return _genres.apply(this, arguments);
  }
  function _genres() {
    _genres = _asyncToGenerator(_regenerator().m(function _callee1() {
      var select, here, r, data, selected, _i4, _arr4, name, option;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.p = _context10.n) {
          case 0:
            if (/^\/items\/[^/]+\/?$/.test(location.pathname)) {
              _context10.n = 1;
              break;
            }
            genrePath = '';
            return _context10.a(2);
          case 1:
            select = Array.from(document.querySelectorAll('select')).find(s => /الفئة/.test(s.getAttribute('placeholder') || ''));
            if (!(!select || genreBusy || select.getAttribute('data-zain-genres') === location.pathname)) {
              _context10.n = 2;
              break;
            }
            return _context10.a(2);
          case 2:
            genreBusy = true;
            here = location.pathname;
            _context10.p = 3;
            _context10.n = 4;
            return fetch('/zain/section-genres?id=' + encodeURIComponent(decodeURIComponent(here.split('/')[2])));
          case 4:
            r = _context10.v;
            if (r.ok) {
              _context10.n = 5;
              break;
            }
            return _context10.a(2);
          case 5:
            _context10.n = 6;
            return r.json();
          case 6:
            data = _context10.v;
            if (!(here !== location.pathname || !select.isConnected)) {
              _context10.n = 7;
              break;
            }
            return _context10.a(2);
          case 7:
            selected = select.value;
            select.replaceChildren();
            for (_i4 = 0, _arr4 = ['الكل', ...data.genres]; _i4 < _arr4.length; _i4++) {
              name = _arr4[_i4];
              option = element('option', name);
              option.value = name === 'الكل' ? 'all' : name;
              select.append(option);
            }
            select.value = data.genres.includes(selected) ? selected : 'all';
            select.setAttribute('data-zain-genres', here);
          case 8:
            _context10.p = 8;
            genreBusy = false;
            return _context10.f(8);
          case 9:
            return _context10.a(2);
        }
      }, _callee1, null, [[3,, 8, 9]]);
    }));
    return _genres.apply(this, arguments);
  }
  window.addEventListener('focus', () => {
    loadedPath = '';
    refresh();
  });
  var scheduled = false;
  var update = () => {
    if (scheduled) return;
    scheduled = true;
    setTimeout(() => {
      scheduled = false;
      focus();
      scan();
      paintNav();
      genres().catch(() => {});
    }, 60);
  };
  new MutationObserver(update).observe(document.body, {
    childList: true,
    subtree: true
  });
  setInterval(() => {
    if (path !== location.pathname) {
      path = location.pathname;
      if (path === '/search') {
        searchPending = true;
        focusUntil = Date.now() + 5000;
      }
    }
    focus();
    refresh();
    scan();
    paintNav();
    genres().catch(() => {});
  }, 1500);
  refresh();
})();
(() => {
  'use strict';

  var old = '',
    timer;
  function update() {
    if (!/^\/admin\//.test(location.pathname)) return;
    var input = document.querySelector('[name="IS_OPEN_STREAM"]');
    if (!input) return;
    var host = input.closest('.excs-cont,.speed-cont') || input.closest('form') || input.parentElement.parentElement;
    var note = document.getElementById('zain-speed-note');
    if (!note) {
      note = document.createElement('p');
      note.id = 'zain-speed-note';
      note.style.cssText = 'padding:14px;color:#b9dafa;line-height:1.8;direction:rtl';
      host.append(note);
    }
    var open = input.value === 'yes',
      text = (open ? 'السرعة مفتوحة حاليًا؛ الحد المكتوب لا يطبّق حتى توقف «فتح السرعة كليًا».' : 'تقييد السرعة مفعّل على مجموع نقل الوسائط لكل عنوان IP.') + ' هذه الإعدادات تخص المشاهدة والتنزيل عبر الاستراحة، ولا تحدّ نسخ الملفات مباشرة من مجلدات مشاركة ويندوز.';
    if (note.textContent !== text) note.textContent = text;
  }
  setInterval(update, 1500);
})();
(() => {
  'use strict';

  var el = (tag, text) => {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    return e;
  };
  var generation = 0,
    debounce,
    box,
    controller,
    localController,
    selection = 0;
  function clear() {
    generation++;
    selection++;
    if (controller) controller.abort();
    if (localController) localController.abort();
    if (box) box.remove();
    box = null;
  }
  function choices(parent, label, values, choose) {
    parent.replaceChildren(el('p', label));
    var _iterator8 = _createForOfIteratorHelper(values),
      _step8;
    try {
      var _loop4 = function _loop4() {
        var value = _step8.value;
        var b = el('button', value);
        b.type = 'button';
        b.style.cssText = 'background:#444a80;color:white;border:1px solid #777fbb;border-radius:10px;padding:14px 24px;margin:7px;cursor:pointer;font:700 17px Arial;min-width:100px;min-height:48px';
        b.onclick = () => choose(value);
        parent.append(b);
      };
      for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
        _loop4();
      }
    } catch (err) {
      _iterator8.e(err);
    } finally {
      _iterator8.f();
    }
  }
  function candidateNames(candidate) {
    return (candidate.zainAliases || [candidate.originalTitle, candidate.title, candidate.arabicTitle, candidate.searchQuery]).filter(name => typeof name === 'string' && name.trim() && name.trim().length <= 200).map(name => name.trim()).filter((name, index, names) => names.indexOf(name) === index).slice(0, 6);
  }
  function allNamesCandidate(candidate) {
    var names = candidateNames(candidate);
    return {
      searchQuery: names.join(' | '),
      allNames: names.length > 1
    };
  }
  function preferredName(candidate, category) {
    var names = candidateNames(candidate);
    return category === 'عربي' ? candidate.arabicTitle || candidate.title || names[0] : names.find(name => /[A-Za-z]/.test(name) && !/[\u0600-\u06ff\u0900-\u097f\u3040-\u30ff\u3400-\u9fff]/.test(name)) || candidate.title || names[0];
  }
  function currentInput(input, current) {
    return current === generation && input.isConnected && !!input.closest('.search-items-count');
  }
  function search(_x8) {
    return _search.apply(this, arguments);
  }
  function _search() {
    _search = _asyncToGenerator(_regenerator().m(function _callee10(input) {
      var q, current, r, results, stage, _t9;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.p = _context11.n) {
          case 0:
            q = input.value.trim();
            clear();
            if (!(!q || q.length > 200)) {
              _context11.n = 1;
              break;
            }
            return _context11.a(2);
          case 1:
            current = generation;
            controller = new AbortController();
            _context11.p = 2;
            _context11.n = 3;
            return fetch('/api/getItemsSearch/0/100/' + encodeURIComponent(q), {
              signal: controller.signal
            });
          case 3:
            r = _context11.v;
            if (r.ok) {
              _context11.n = 4;
              break;
            }
            return _context11.a(2);
          case 4:
            _context11.n = 5;
            return r.json();
          case 5:
            results = _context11.v;
            if (!(!currentInput(input, current) || input.value.trim() !== q || !Array.isArray(results) || results.length)) {
              _context11.n = 6;
              break;
            }
            return _context11.a(2);
          case 6:
            box = el('section');
            box.id = 'zain-advanced-search';
            box.dir = 'rtl';
            box.style.cssText = 'margin:20px auto;padding:22px;background:#202638;color:white;border-radius:12px;max-width:900px';
            box.append(el('h3', 'جارٍ البحث عن أسماء مطابقة…'));
            stage = el('div');
            box.append(stage);
            input.closest('.search-bar').after(box);
            run(stage, input, q, 'الكل', 'الكل', current);
            _context11.n = 8;
            break;
          case 7:
            _context11.p = 7;
            _t9 = _context11.v;
          case 8:
            return _context11.a(2);
        }
      }, _callee10, null, [[2, 7]]);
    }));
    return _search.apply(this, arguments);
  }
  function selectCandidate(_x9, _x0, _x1, _x10) {
    return _selectCandidate.apply(this, arguments);
  }
  function _selectCandidate() {
    _selectCandidate = _asyncToGenerator(_regenerator().m(function _callee11(input, candidate, status, current) {
      var name, selected, c, setter, heading, details, timeout, r, rows, _t0;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.p = _context12.n) {
          case 0:
            if (currentInput(input, current)) {
              _context12.n = 1;
              break;
            }
            return _context12.a(2);
          case 1:
            name = String(candidate.searchQuery || candidate.title || candidate.originalTitle || candidate.arabicTitle || '').trim();
            if (!(!name || name.length > (candidate.allNames ? 1200 : 200))) {
              _context12.n = 2;
              break;
            }
            return _context12.a(2);
          case 2:
            clearTimeout(debounce);
            selected = ++selection;
            if (localController) localController.abort();
            c = new AbortController();
            localController = c;
            setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
            setter.call(input, name);
            window.dispatchEvent(new CustomEvent('zain-search-pending', {
              detail: {
                query: name
              }
            }));
            input.focus();
            status.textContent = 'جارٍ البحث في الاستراحة…';
            if (box) {
              box.classList.add('zain-search-selected');
              heading = box.querySelector('h3');
              if (heading) heading.textContent = 'نتائج البحث المتقدم';
              details = box.querySelector('.zain-gemini-details');
              if (details) details.open = true;
            }
            timeout = setTimeout(() => c.abort(), 20000);
            _context12.p = 3;
            _context12.n = 4;
            return fetch('/api/getItemsSearch/0/100/' + encodeURIComponent(name), {
              signal: c.signal
            });
          case 4:
            r = _context12.v;
            if (r.ok) {
              _context12.n = 5;
              break;
            }
            throw Error('تعذر إكمال البحث المحلي؛ أعد المحاولة.');
          case 5:
            _context12.n = 6;
            return r.json();
          case 6:
            rows = _context12.v;
            if (!(!currentInput(input, current) || selected !== selection || input.value.trim() !== name)) {
              _context12.n = 7;
              break;
            }
            return _context12.a(2);
          case 7:
            if (Array.isArray(rows)) {
              _context12.n = 8;
              break;
            }
            throw Error('تعذر قراءة نتائج البحث المحلي.');
          case 8:
            window.dispatchEvent(new CustomEvent('zain-search-select', {
              detail: {
                query: name,
                items: rows
              }
            }));
            status.textContent = rows.length ? 'تظهر النتائج المتاحة أدناه.' : 'لا توجد نتائج في الاستراحة؛ جرّب اسمًا آخر أو عدّل البحث.';
            _context12.n = 11;
            break;
          case 9:
            _context12.p = 9;
            _t0 = _context12.v;
            if (!(!currentInput(input, current) || selected !== selection)) {
              _context12.n = 10;
              break;
            }
            return _context12.a(2);
          case 10:
            window.dispatchEvent(new CustomEvent('zain-search-select', {
              detail: {
                query: name,
                items: []
              }
            }));
            status.textContent = _t0.name === 'AbortError' ? 'تأخر البحث المحلي؛ الاسم موجود في صندوق البحث ويمكنك إعادة المحاولة.' : _t0.message;
          case 11:
            _context12.p = 11;
            clearTimeout(timeout);
            return _context12.f(11);
          case 12:
            return _context12.a(2);
        }
      }, _callee11, null, [[3, 9, 11, 12]]);
    }));
    return _selectCandidate.apply(this, arguments);
  }
  function run(_x11, _x12, _x13, _x14, _x15, _x16) {
    return _run.apply(this, arguments);
  }
  function _run() {
    _run = _asyncToGenerator(_regenerator().m(function _callee12(stage, input, q, kind, category, current) {
      var _box;
      var c, timer, r, v, attempt, candidates, heading, list, status, details, _iterator9, _step9, _loop5, answer, _box2, retry, _t10, _t11;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.p = _context15.n) {
          case 0:
            if (!(!currentInput(input, current) || input.value.trim() !== q)) {
              _context15.n = 1;
              break;
            }
            return _context15.a(2);
          case 1:
            if (controller) controller.abort();
            if ((_box = box) !== null && _box !== void 0 && _box.querySelector('h3')) box.querySelector('h3').textContent = 'جارٍ البحث عن أسماء مطابقة…';
            stage.replaceChildren(el('p', 'جارٍ البحث في Gemini…'));
            c = new AbortController();
            controller = c;
            timer = setTimeout(() => c.abort(), 50000);
            _context15.p = 2;
            attempt = 0;
          case 3:
            if (!(attempt < 2)) {
              _context15.n = 9;
              break;
            }
            _context15.n = 4;
            return fetch('/zain/advanced-search', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              credentials: 'same-origin',
              signal: c.signal,
              body: JSON.stringify({
                query: q,
                kind,
                category
              })
            });
          case 4:
            r = _context15.v;
            _context15.n = 5;
            return r.json();
          case 5:
            v = _context15.v;
            if (!(r.ok || ![429, 503, 504].includes(r.status) || attempt === 1)) {
              _context15.n = 6;
              break;
            }
            return _context15.a(3, 9);
          case 6:
            stage.replaceChildren(el('p', 'خدمة البحث مشغولة مؤقتًا؛ جارٍ إعادة المحاولة تلقائيًا…'));
            _context15.n = 7;
            return new Promise((resolve, reject) => {
              var done = () => {
                  c.signal.removeEventListener('abort', abort);
                  resolve();
                },
                wait = setTimeout(done, 2000),
                abort = () => {
                  clearTimeout(wait);
                  c.signal.removeEventListener('abort', abort);
                  reject(new DOMException('Aborted', 'AbortError'));
                };
              c.signal.addEventListener('abort', abort, {
                once: true
              });
            });
          case 7:
            if (!(!currentInput(input, current) || input.value.trim() !== q || c.signal.aborted)) {
              _context15.n = 8;
              break;
            }
            return _context15.a(2);
          case 8:
            attempt++;
            _context15.n = 3;
            break;
          case 9:
            if (!(!currentInput(input, current) || input.value.trim() !== q)) {
              _context15.n = 10;
              break;
            }
            return _context15.a(2);
          case 10:
            if (r.ok) {
              _context15.n = 11;
              break;
            }
            throw Error(v.error || (r.status === 405 ? 'تعذر الوصول إلى خدمة البحث؛ يلزم تحديث السيرفر.' : 'تعذر البحث'));
          case 11:
            candidates = Array.isArray(v.candidates) ? v.candidates.map(item => item && Object.assign({}, item, {
              zainAliases: candidateNames(item),
              searchQuery: preferredName(item, category)
            })).filter(item => item && typeof item.searchQuery === 'string' && item.searchQuery.trim() && item.searchQuery.length <= 200).slice(0, 6) : [];
            if (!(!v.answer && !v.message && !candidates.length)) {
              _context15.n = 12;
              break;
            }
            throw Error('لم تصل نتيجة من خدمة البحث');
          case 12:
            stage.replaceChildren(el('h4', 'نتيجة Gemini — ' + kind + ' ' + category));
            if (v.message) stage.append(el('p', v.message));
            if (!candidates.length) {
              _context15.n = 20;
              break;
            }
            heading = box && box.querySelector('h3');
            if (heading) heading.textContent = candidates.length === 1 ? 'نتائج البحث المتقدم' : 'اختر العمل المطلوب';
            list = el('div'), status = el('p'), details = el('details');
            details.className = 'zain-gemini-details';
            details.open = true;
            details.append(el('summary', 'الأسماء المقترحة'));
            status.setAttribute('role', 'status');
            status.setAttribute('aria-live', 'polite');
            status.className = 'zain-local-search-status';
            list.className = 'zain-gemini-candidates';
            _iterator9 = _createForOfIteratorHelper(candidates);
            _context15.p = 13;
            _loop5 = _regenerator().m(function _loop5() {
              var candidate, card, label, synopsis, description, aliases, choose, _iterator0, _step0, _loop6, _t1;
              return _regenerator().w(function (_context14) {
                while (1) switch (_context14.p = _context14.n) {
                  case 0:
                    candidate = _step9.value;
                    card = el('article');
                    card.className = 'zain-gemini-card';
                    label = (candidate.title || candidate.searchQuery) + (candidate.year ? ' (' + candidate.year + ')' : '');
                    card.append(el('h4', label));
                    if (candidate.synopsis) {
                      synopsis = String(candidate.synopsis).trim();
                      description = el('p', synopsis.length > 180 ? synopsis.slice(0, 177).trim() + '…' : synopsis);
                      description.className = 'zain-gemini-synopsis';
                      description.title = synopsis;
                      card.append(description);
                    }
                    aliases = candidateNames(candidate), choose = el('button', aliases.length > 1 ? 'البحث بجميع الأسماء' : 'البحث عن «' + candidate.searchQuery + '»');
                    choose.type = 'button';
                    choose.className = 'zain-gemini-choose' + (aliases.length > 1 ? ' zain-gemini-all-names' : '');
                    choose.title = 'يجمع نتائج أسماء العمل دون تكرار';
                    choose.onclick = () => selectCandidate(input, allNamesCandidate(candidate), status, current);
                    card.append(choose);
                    if (!(aliases.length > 1)) {
                      _context14.n = 7;
                      break;
                    }
                    _iterator0 = _createForOfIteratorHelper(aliases);
                    _context14.p = 1;
                    _loop6 = _regenerator().m(function _loop6() {
                      var name, b;
                      return _regenerator().w(function (_context13) {
                        while (1) switch (_context13.n) {
                          case 0:
                            name = _step0.value;
                            b = el('button', name);
                            b.type = 'button';
                            b.className = 'zain-gemini-alternate';
                            b.title = 'البحث بهذا الاسم فقط';
                            b.onclick = () => selectCandidate(input, {
                              searchQuery: name
                            }, status, current);
                            card.append(b);
                          case 1:
                            return _context13.a(2);
                        }
                      }, _loop6);
                    });
                    _iterator0.s();
                  case 2:
                    if ((_step0 = _iterator0.n()).done) {
                      _context14.n = 4;
                      break;
                    }
                    return _context14.d(_regeneratorValues(_loop6()), 3);
                  case 3:
                    _context14.n = 2;
                    break;
                  case 4:
                    _context14.n = 6;
                    break;
                  case 5:
                    _context14.p = 5;
                    _t1 = _context14.v;
                    _iterator0.e(_t1);
                  case 6:
                    _context14.p = 6;
                    _iterator0.f();
                    return _context14.f(6);
                  case 7:
                    list.append(card);
                  case 8:
                    return _context14.a(2);
                }
              }, _loop5, null, [[1, 5, 6, 7]]);
            });
            _iterator9.s();
          case 14:
            if ((_step9 = _iterator9.n()).done) {
              _context15.n = 16;
              break;
            }
            return _context15.d(_regeneratorValues(_loop5()), 15);
          case 15:
            _context15.n = 14;
            break;
          case 16:
            _context15.n = 18;
            break;
          case 17:
            _context15.p = 17;
            _t10 = _context15.v;
            _iterator9.e(_t10);
          case 18:
            _context15.p = 18;
            _iterator9.f();
            return _context15.f(18);
          case 19:
            details.append(list);
            stage.replaceChildren(details, status);
            selectCandidate(input, candidates.length === 1 ? allNamesCandidate(candidates[0]) : {
              searchQuery: candidates.map(candidate => candidate.searchQuery).slice(0, 6).join(' | '),
              allNames: true
            }, status, current);
            _context15.n = 21;
            break;
          case 20:
            answer = el('div', v.answer || 'لم يتم تحديد عمل مطابق؛ جرّب كتابة اسم أوضح.');
            answer.style.cssText = 'white-space:pre-wrap;line-height:1.9;font-size:17px';
            stage.append(answer);
          case 21:
            _context15.n = 24;
            break;
          case 22:
            _context15.p = 22;
            _t11 = _context15.v;
            if (!(!currentInput(input, current) || controller !== c || input.value.trim() !== q)) {
              _context15.n = 23;
              break;
            }
            return _context15.a(2);
          case 23:
            if ((_box2 = box) !== null && _box2 !== void 0 && _box2.querySelector('h3')) box.querySelector('h3').textContent = 'تعذر إكمال البحث المتقدم';
            stage.replaceChildren(el('p', _t11.name === 'AbortError' ? 'انتهت مهلة البحث، يمكنك إعادة المحاولة.' : _t11.message));
            if (/Gemini/.test(_t11.message) && /غير مفعّل/.test(_t11.message)) stage.append(el('p', 'للمسؤول: لوحة التحكم ← التحكم بالعناصر ← إعداد البحث المتقدم — Gemini. مفتاح TMDB مختلف عن مفتاح Gemini.'));
            retry = el('button', 'إعادة المحاولة');
            retry.type = 'button';
            retry.onclick = () => run(stage, input, q, kind, category, current);
            stage.append(retry);
          case 24:
            _context15.p = 24;
            clearTimeout(timer);
            return _context15.f(24);
          case 25:
            return _context15.a(2);
        }
      }, _callee12, null, [[13, 17, 18, 19], [2, 22, 24, 25]]);
    }));
    return _run.apply(this, arguments);
  }
  document.addEventListener('input', e => {
    if (!e.target.matches('.search-items-count .search-bar input') || e.zainAdvancedSelection) return;
    clearTimeout(debounce);
    clear();
    var input = e.target;
    debounce = setTimeout(() => search(input), 2500);
  });
  setInterval(() => {
    if (!document.querySelector('.search-items-count')) {
      clearTimeout(debounce);
      if (box) clear();
    }
  }, 1500);
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing && e.target.matches('.search-items-count .search-bar input')) {
      e.preventDefault();
      clearTimeout(debounce);
      search(e.target);
    }
  });
  var settingBusy = false;
  function geminiRequest(_x17, _x18) {
    return _geminiRequest.apply(this, arguments);
  }
  function _geminiRequest() {
    _geminiRequest = _asyncToGenerator(_regenerator().m(function _callee13(action, body) {
      var controller, timer, response, value, _t12, _t13;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.p = _context16.n) {
          case 0:
            controller = new AbortController(), timer = setTimeout(() => controller.abort(), 60000);
            _context16.p = 1;
            _context16.p = 2;
            _context16.n = 3;
            return fetch('/admin/api/' + action, {
              method: 'POST',
              credentials: 'same-origin',
              headers: {
                'Content-Type': 'application/json'
              },
              signal: controller.signal,
              body: JSON.stringify(body)
            });
          case 3:
            response = _context16.v;
            _context16.n = 5;
            break;
          case 4:
            _context16.p = 4;
            _t12 = _context16.v;
            throw Error(_t12.name === 'AbortError' ? 'انتهت مهلة الاتصال؛ أعد المحاولة بعد قليل.' : 'تعذر الوصول إلى سيرفر الاستراحة. تأكد أنه يعمل وأن الجهاز متصل به، ثم أعد المحاولة. لم يتم تغيير الإعدادات.');
          case 5:
            if (!(response.status === 401 || response.status === 403)) {
              _context16.n = 6;
              break;
            }
            throw Error('انتهت جلسة لوحة التحكم أو لا توجد صلاحية؛ سجّل الدخول مجددًا ثم أعد المحاولة.');
          case 6:
            _context16.p = 6;
            _context16.n = 7;
            return response.json();
          case 7:
            value = _context16.v;
            _context16.n = 9;
            break;
          case 8:
            _context16.p = 8;
            _t13 = _context16.v;
            throw Error('وصل رد غير صالح من سيرفر الاستراحة؛ أعد فتح لوحة التحكم وتأكد من تشغيل النسخة المحدّثة.');
          case 9:
            if (!(!response.ok || value.msg !== 'ok')) {
              _context16.n = 10;
              break;
            }
            throw Error(value.error || 'تعذر تنفيذ الطلب؛ أعد المحاولة.');
          case 10:
            return _context16.a(2, value);
          case 11:
            _context16.p = 11;
            clearTimeout(timer);
            return _context16.f(11);
          case 12:
            return _context16.a(2);
        }
      }, _callee13, null, [[6, 8], [2, 4], [1,, 11, 12]]);
    }));
    return _geminiRequest.apply(this, arguments);
  }
  function settings() {
    return _settings.apply(this, arguments);
  }
  function _settings() {
    _settings = _asyncToGenerator(_regenerator().m(function _callee17() {
      var _document$querySelect;
      var host, response, current, area, form, key, model, reveal, enabled, translation, status, save, test, help, _iterator1, _step1, name, option, old, reloadModels, loadingModels, searchLabel, translationLabel, refreshHelp, _i5, _arr5, input, busy, submit, _submit;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.p = _context20.n) {
          case 0:
            if (!(new URLSearchParams(location.search).get('view') === 'trailers')) {
              _context20.n = 1;
              break;
            }
            return _context20.a(2);
          case 1:
            if (!(location.pathname !== '/admin/items' || document.getElementById('zain-gemini-settings') || settingBusy)) {
              _context20.n = 2;
              break;
            }
            return _context20.a(2);
          case 2:
            host = (_document$querySelect = document.querySelector('.left-menu .items')) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.parentElement;
            if (host) {
              _context20.n = 3;
              break;
            }
            return _context20.a(2);
          case 3:
            settingBusy = true;
            _context20.p = 4;
            _submit = function _submit3() {
              _submit = _asyncToGenerator(_regenerator().m(function _callee16(action) {
                var value, _t16;
                return _regenerator().w(function (_context19) {
                  while (1) switch (_context19.p = _context19.n) {
                    case 0:
                      if (!busy) {
                        _context19.n = 1;
                        break;
                      }
                      return _context19.a(2);
                    case 1:
                      busy = true;
                      save.disabled = test.disabled = true;
                      status.style.color = '#ddd';
                      status.textContent = action === 'testGeminiKey' ? 'جارٍ فحص المفتاح والنموذج من السيرفر…' : 'جارٍ حفظ إعدادات Gemini…';
                      _context19.p = 2;
                      _context19.n = 3;
                      return geminiRequest(action, {
                        key: key.value,
                        model: model.value.trim(),
                        enabled: enabled.checked,
                        translateDescriptions: translation.checked
                      });
                    case 3:
                      value = _context19.v;
                      status.style.color = '#aee6ad';
                      if (action === 'saveGeminiSettings') {
                        key.value = '';
                        key.type = 'password';
                        reveal.textContent = 'إظهار المفتاح';
                        reveal.setAttribute('aria-pressed', 'false');
                        refreshHelp(value.configured);
                        status.textContent = 'تم حفظ إعدادات Gemini. استخدم «فحص المفتاح» للتأكد من اتصال السيرفر بالخدمة.';
                      } else status.textContent = value.message || 'نجح الفحص؛ المفتاح والنموذج يعملان من هذا السيرفر.';
                      _context19.n = 5;
                      break;
                    case 4:
                      _context19.p = 4;
                      _t16 = _context19.v;
                      status.style.color = '#ffb5b5';
                      status.textContent = _t16.message;
                    case 5:
                      _context19.p = 5;
                      busy = false;
                      save.disabled = test.disabled = false;
                      return _context19.f(5);
                    case 6:
                      return _context19.a(2);
                  }
                }, _callee16, null, [[2, 4, 5, 6]]);
              }));
              return _submit.apply(this, arguments);
            };
            submit = function _submit2(_x19) {
              return _submit.apply(this, arguments);
            };
            refreshHelp = function _refreshHelp(configured) {
              key.placeholder = configured ? 'المفتاح محفوظ؛ اتركه فارغًا للاحتفاظ به' : 'أدخل مفتاح Gemini API';
              help.textContent = configured ? 'مفتاح Gemini محفوظ على السيرفر. يمكنك فحصه أو إدخال مفتاح بديل.' : 'لم يتم حفظ مفتاح Gemini بعد. مفتاح TMDB الموجود في الصفحة مخصص لبيانات الأفلام وصور الممثلين.';
            };
            _context20.n = 5;
            return fetch('/admin/api/getGeminiSettings', {
              credentials: 'same-origin'
            });
          case 5:
            response = _context20.v;
            if (response.ok) {
              _context20.n = 6;
              break;
            }
            return _context20.a(2);
          case 6:
            _context20.n = 7;
            return response.json();
          case 7:
            current = _context20.v;
            area = el('details');
            area.id = 'zain-gemini-settings';
            area.open = !current.configured;
            area.style.cssText = 'background:#202638;padding:15px;margin:20px 0;direction:rtl';
            area.append(el('summary', 'إعداد Gemini — البحث المتقدم وترجمة الأسماء والوصف'));
            form = el('form'), key = el('input'), model = el('select'), reveal = el('button', 'إظهار المفتاح'), enabled = el('input'), translation = el('input'), status = el('p'), save = el('button', 'حفظ إعدادات Gemini'), test = el('button', 'فحص المفتاح'), help = el('p');
            key.type = 'password';
            key.name = 'gemini-key';
            key.setAttribute('aria-label', 'مفتاح Gemini API');
            key.autocomplete = 'new-password';
            key.spellcheck = false;
            _iterator1 = _createForOfIteratorHelper(current.models || ['gemini-flash-lite-latest', 'gemini-flash-latest', 'gemini-3.1-flash-lite']);
            try {
              for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
                name = _step1.value;
                option = el('option', name);
                option.value = name;
                model.append(option);
              }
            } catch (err) {
              _iterator1.e(err);
            } finally {
              _iterator1.f();
            }
            if (current.model && !Array.from(model.options).some(o => o.value === current.model)) {
              old = el('option', current.model);
              old.value = current.model;
              model.append(old);
            }
            model.value = current.model || 'gemini-flash-lite-latest';
            model.id = 'zain-gemini-model';
            model.setAttribute('aria-label', 'اسم نموذج Gemini');
            model.autocomplete = 'off';
            reloadModels = el('button', 'تحديث قائمة نماذج Gemini');
            reloadModels.type = 'button';
            reloadModels.id = 'zain-gemini-models';
            loadingModels = false;
            reloadModels.onclick = _asyncToGenerator(_regenerator().m(function _callee14() {
              var result, previous, _iterator10, _step10, row, option, _t14;
              return _regenerator().w(function (_context17) {
                while (1) switch (_context17.p = _context17.n) {
                  case 0:
                    if (!loadingModels) {
                      _context17.n = 1;
                      break;
                    }
                    return _context17.a(2);
                  case 1:
                    loadingModels = true;
                    reloadModels.disabled = true;
                    status.textContent = 'جارٍ جلب النماذج المتاحة من Google…';
                    _context17.p = 2;
                    _context17.n = 3;
                    return geminiRequest('listGeminiModels', {
                      key: key.value
                    });
                  case 3:
                    result = _context17.v;
                    previous = model.value;
                    model.replaceChildren();
                    _iterator10 = _createForOfIteratorHelper(result.models);
                    try {
                      for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
                        row = _step10.value;
                        option = el('option', row.displayName + ' — ' + row.id);
                        option.value = row.id;
                        model.append(option);
                      }
                    } catch (err) {
                      _iterator10.e(err);
                    } finally {
                      _iterator10.f();
                    }
                    if (result.models.some(row => row.id === previous)) model.value = previous;
                    status.style.color = '#aee6ad';
                    status.textContent = 'تم جلب ' + result.models.length + ' نموذجًا. اختر النموذج ثم افحصه واحفظ الإعدادات.';
                    _context17.n = 5;
                    break;
                  case 4:
                    _context17.p = 4;
                    _t14 = _context17.v;
                    status.style.color = '#ffb5b5';
                    status.textContent = _t14.message;
                  case 5:
                    _context17.p = 5;
                    loadingModels = false;
                    reloadModels.disabled = false;
                    return _context17.f(5);
                  case 6:
                    return _context17.a(2);
                }
              }, _callee14, null, [[2, 4, 5, 6]]);
            }));
            enabled.type = 'checkbox';
            enabled.checked = current.enabled;
            translation.type = 'checkbox';
            translation.checked = current.translateDescriptions !== false;
            searchLabel = el('label', ' تفعيل البحث المتقدم'), translationLabel = el('label', ' ترجمة وصف القصة للعربية أثناء المزامنة إذا لم يتوفر وصف عربي');
            searchLabel.prepend(enabled);
            translationLabel.prepend(translation);
            translationLabel.style.display = 'block';
            refreshHelp(current.configured);
            status.setAttribute('role', 'status');
            status.setAttribute('aria-live', 'polite');
            status.style.cssText = 'white-space:pre-wrap;min-height:28px';
            for (_i5 = 0, _arr5 = [key, model]; _i5 < _arr5.length; _i5++) {
              input = _arr5[_i5];
              input.style.cssText = 'display:block;width:95%;margin:10px 0;padding:10px;color:white;background:#101523';
            }
            reveal.type = 'button';
            reveal.id = 'zain-gemini-reveal';
            reveal.setAttribute('aria-pressed', 'false');
            reveal.onclick = _asyncToGenerator(_regenerator().m(function _callee15() {
              var value, _t15;
              return _regenerator().w(function (_context18) {
                while (1) switch (_context18.p = _context18.n) {
                  case 0:
                    if (!(key.type === 'text')) {
                      _context18.n = 1;
                      break;
                    }
                    key.type = 'password';
                    reveal.textContent = 'إظهار المفتاح';
                    reveal.setAttribute('aria-pressed', 'false');
                    return _context18.a(2);
                  case 1:
                    reveal.disabled = true;
                    _context18.p = 2;
                    if (key.value) {
                      _context18.n = 4;
                      break;
                    }
                    _context18.n = 3;
                    return geminiRequest('revealGeminiKey', {});
                  case 3:
                    value = _context18.v;
                    key.value = value.key || '';
                  case 4:
                    key.type = 'text';
                    reveal.textContent = 'إخفاء المفتاح';
                    reveal.setAttribute('aria-pressed', 'true');
                    _context18.n = 6;
                    break;
                  case 5:
                    _context18.p = 5;
                    _t15 = _context18.v;
                    status.style.color = '#ffb5b5';
                    status.textContent = _t15.message;
                  case 6:
                    _context18.p = 6;
                    reveal.disabled = false;
                    return _context18.f(6);
                  case 7:
                    return _context18.a(2);
                }
              }, _callee15, null, [[2, 5, 6, 7]]);
            }));
            test.type = 'button';
            save.type = 'submit';
            test.id = 'zain-gemini-test';
            save.id = 'zain-gemini-save';
            form.append(help, searchLabel, translationLabel, el('p', 'المفتاح يبقى على السيرفر ولا يُرسل للزوار. الفحص يرسل طلبًا قصيرًا إلى Google وقد يُحتسب ضمن حصة حسابك. الترجمة تحتفظ بالوصف الإنجليزي ولا تستبدل وصفًا عربيًا موجودًا. يُستخدم المفتاح أيضًا لترجمة اسم الأيقونة إذا لم يتوفر اسم عربي للعمل.'), key, reveal, el('label', 'اسم النموذج'), model, reloadModels, test, save, status);
            area.append(form);
            host.prepend(area);
            busy = false;
            form.onsubmit = event => {
              event.preventDefault();
              submit('saveGeminiSettings');
            };
            test.onclick = () => submit('testGeminiKey');
          case 8:
            _context20.p = 8;
            settingBusy = false;
            return _context20.f(8);
          case 9:
            return _context20.a(2);
        }
      }, _callee17, null, [[4,, 8, 9]]);
    }));
    return _settings.apply(this, arguments);
  }
  setInterval(() => settings().catch(() => {}), 1500);
})();
(() => {
  'use strict';

  document.addEventListener('click', e => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest && e.target.closest('header a,header .item');
    if (!link || link.textContent.trim() !== 'طلب') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    location.href = 'yemencafe://new-request';
    var notice = document.getElementById('zain-yemen-request-note');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'zain-yemen-request-note';
      notice.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:99999;background:#202638;color:white;padding:16px;max-width:360px;direction:rtl';
      notice.textContent = 'يُفتح طلب جديد في يمن كافي. إذا لم يفتح، شغّل عميل يمن كافي المحدّث مرة واحدة على هذا الجهاز، ثم أعد المحاولة. اضغط لإخفاء الرسالة.';
      notice.onclick = () => notice.remove();
      document.body.append(notice);
    }
  }, true);
})();
(() => {
  'use strict';

  var style = document.createElement('style');
  style.textContent = `
.admin-cont .sections-cont .sec .btns{display:grid!important;grid-template-columns:repeat(4,26px)!important;grid-auto-rows:26px!important;gap:2px!important;position:absolute!important;left:6px!important;right:auto!important;top:auto!important;bottom:6px!important;width:auto!important;height:auto!important;padding:0!important;background:transparent;border-radius:8px;z-index:5!important;box-sizing:border-box;direction:ltr}
.admin-cont .sections-cont .sec .btns>.admin-button-icon{position:static!important;float:none!important;display:flex!important;align-items:center!important;justify-content:center!important;width:26px!important;height:26px!important;min-width:26px!important;margin:0!important;padding:0!important;border:0!important;border-radius:8px!important;box-sizing:border-box;cursor:pointer;font-size:15px!important;line-height:1!important}
.admin-cont .sections-cont .sec .btns>.zain-tools-toggle{grid-row:2;grid-column:1;background:#309843!important;color:white!important;font:bold 25px Arial!important}
.admin-cont .sections-cont .sec .btns>.zain-section-sync{grid-row:3;width:54px!important;color:white!important;font:bold 12px Arial!important;direction:rtl}
.admin-cont .sections-cont .sec .btns>[data-sync-mode=quick]{grid-column:3 / span 2;background:#218a64!important}
.admin-cont .sections-cont .sec .btns>[data-sync-mode=full]{grid-column:1 / span 2;background:#456eac!important}
.admin-cont .sections-cont .sec .btns>.zain-section-tool{grid-row:1;grid-column:var(--zain-tool-column)}
.admin-cont .sections-cont .sec .btns:not(.zain-tools-open)>.zain-section-tool{display:none!important}
.admin-cont .sections-cont .sec .btns:not(.zain-tools-open)>.zain-tools-toggle{grid-row:1}.admin-cont .sections-cont .sec .btns:not(.zain-tools-open)>.zain-section-sync{grid-row:2}
.admin-cont .zain-section-actions>.zain-old-sync-all{display:none!important}
.zain-section-actions{display:grid;grid-template-columns:minmax(150px,1fr) auto auto;grid-template-areas:"add add add" "monitor auto bulk";gap:10px;align-items:center;clear:both;direction:rtl;padding-top:8px}
.zain-section-actions>.zain-add-section{grid-area:add;justify-self:end}.zain-section-actions>.zain-auto-sections{grid-area:auto}
#zain-sync-all{grid-area:bulk;display:flex;flex-wrap:wrap;gap:8px;direction:rtl;align-items:center}
#zain-section-monitor{grid-area:monitor;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-start}
.zain-section-actions>.admin-fancy-button,.zain-section-actions>.admin-button,#zain-sync-all>button,#zain-section-monitor>button{float:none!important;margin:0!important;box-sizing:border-box!important;min-height:38px!important;height:auto!important;display:inline-flex!important;align-items:center;justify-content:center;gap:6px;border:0!important;border-radius:20px!important;padding:9px 18px!important;font:14px Estra7ahBold,Arial,sans-serif!important;line-height:20px!important;color:white;cursor:pointer;white-space:nowrap}
.zain-section-actions .text{font:inherit!important}#zain-sync-all>[data-sync-mode=quick]{background:#218a64}#zain-sync-all>[data-sync-mode=full]{background:#456eac}#zain-sync-all>button:disabled{opacity:.55;cursor:wait}
@media(max-width:1000px){.zain-section-actions{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"add add" "monitor auto" "bulk bulk"}#zain-sync-all{justify-content:flex-end}}
@media(max-width:540px){.zain-section-actions{display:flex;flex-direction:column;align-items:stretch}.zain-section-actions>.zain-add-section{align-self:flex-end}#zain-sync-all{justify-content:flex-start}.zain-section-actions button{white-space:normal!important}}

.admin-cont .sections-cont .sec .btns svg{pointer-events:none;display:block;flex:none}.admin-cont .sections-cont .sec .btns>[aria-busy=true]{opacity:.55;cursor:wait}.admin-cont .sections-cont .sec .btns>button:focus{outline:2px solid white;outline-offset:1px}
header .zain-main-link .item{margin-left:16px!important;padding-left:16px!important;border-left:1px solid #ffffff35}header .zain-home-entry>.zain-home-section{font:700 14px Estra7ahBold,Arial,sans-serif!important;line-height:22px!important;padding:6px 5px!important;max-width:180px;overflow:hidden;text-overflow:ellipsis}header .zain-nav-expand{font-size:16px!important;padding:8px 5px!important}
.zain-home-compact .NetWorkTitle{padding:12px 0 8px!important;margin:0!important;height:auto!important;min-height:0!important}.zain-home-compact:not(.zain-has-hero) .NetWorkTitle{padding-top:calc(var(--zain-header-height,72px) + 12px)!important}.zain-home-compact .NetWorkTitle .cont{height:auto!important;min-height:0!important;padding:0!important;margin:0!important}.zain-home-compact .NetWorkTitle .title{font-size:28px!important;line-height:1.4!important;margin:0!important}.zain-home-compact .NetWorkTitle .desc{margin:3px 0!important;line-height:1.6!important}.zain-home-compact .zain-news-wrap{height:auto!important;min-height:48px!important;margin:0!important;padding:0!important}.zain-home-compact .news{margin:4px 0!important;padding:0!important;min-height:40px!important}.zain-home-compact .startSections{padding:0!important;margin:8px 0 14px!important}.zain-home-compact .zain-start-wrap{margin:0!important;padding:0!important}
#zain-advanced-search{font:14px Arial!important;line-height:1.4!important;padding:6px 10px!important;margin:6px auto!important;max-width:1100px!important;border-radius:8px!important}#zain-advanced-search h3{font-size:15px!important;line-height:1.4!important;margin:0 0 2px!important}#zain-advanced-search .zain-gemini-details>summary{cursor:pointer;padding:0 3px;color:#cbd3ff;font-size:13px;line-height:1.4}#zain-advanced-search .zain-gemini-candidates{max-height:180px;overflow:auto}#zain-advanced-search .zain-gemini-card{border:1px solid #515b76;border-radius:6px;padding:4px 6px;margin:3px 0}#zain-advanced-search .zain-gemini-card h4{font-size:14px;line-height:1.4;margin:0 0 2px}#zain-advanced-search p{font-size:14px!important;margin:4px 0!important}#zain-advanced-search .zain-gemini-synopsis{font-size:13px!important;line-height:1.35;margin:2px 0!important}#zain-advanced-search .zain-local-search-status{margin:2px 0 0!important;font-size:12px!important;line-height:1.4}#zain-advanced-search button,#zain-gemini-settings button{font:700 17px Arial!important;min-height:46px!important;padding:12px 24px!important;background:#555ea5;color:white;border:1px solid #8791d0;border-radius:9px;cursor:pointer;margin:7px}#zain-advanced-search .zain-gemini-card button{font:700 13px Arial!important;min-height:30px!important;padding:4px 8px!important;margin:2px!important;border-radius:6px}#zain-advanced-search .zain-gemini-all-names{background:#404e93}
#zain-gemini-settings{font:16px Arial!important;line-height:1.8}#zain-gemini-settings summary{font-size:19px;font-weight:bold;cursor:pointer;padding:8px}#zain-gemini-settings input:not([type=checkbox]){font-size:16px!important;min-height:42px;box-sizing:border-box}#zain-gemini-settings input[type=checkbox]{width:19px;height:19px;vertical-align:middle}
`;
  document.head.appendChild(style);
  var waiting = false;
  function update() {
    waiting = false;
    var host = document.querySelector('.interface');
    if (!host) return;
    host.classList.toggle('zain-home-compact', location.pathname === '/');
    host.classList.toggle('zain-has-hero', !!host.querySelector('#zain-exclusive'));
    var header = host.querySelector('header');
    if (header) {
      var height = Math.ceil(header.getBoundingClientRect().height) + 'px';
      if (host.style.getPropertyValue('--zain-header-height') !== height) host.style.setProperty('--zain-header-height', height);
    }
    if (location.pathname === '/') {
      var news = host.querySelector('.news'),
        cards = host.querySelector('.startSections');
      if (news) news.parentElement.classList.add('zain-news-wrap');
      if (cards) cards.parentElement.classList.add('zain-start-wrap');
    }
  }
  function schedule() {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(update);
    }
  }
  new MutationObserver(schedule).observe(document.body, {
    childList: true,
    subtree: true
  });
  window.addEventListener('resize', schedule);
  setInterval(schedule, 1500);
  schedule();
})();
(() => {
  'use strict';

  var itemToolsStyle = document.createElement('style');
  itemToolsStyle.textContent = '.items-cont .items .item .ic-cont.zain-item-tools,.items-cont .ics.zain-item-tools{display:flex;flex-wrap:wrap;gap:3px;width:90px;align-items:center}.items-cont .items .item .zain-item-tools .ic{box-sizing:border-box!important;width:26px!important;min-width:26px!important;max-width:26px!important;height:26px!important;min-height:26px!important;padding:0!important;margin:0!important;font-size:12px;align-items:center;justify-content:center;display:flex;flex-shrink:0;border-radius:50%}.items-cont .items .item .zain-item-tools .zain-plus{font-size:23px}.items-cont .zain-item-tools .zain-more-action{display:none!important}.items-cont .zain-item-tools.zain-open .zain-more-action{display:flex!important}.items-cont .zain-item-tools .zain-plus{background:#299c45;color:white;border:0;font:bold 23px Arial;cursor:pointer;order:-2}.items-cont .zain-item-tools .zain-manual-sync{order:-1}.items-cont .zain-item-tools .zain-trailer{background:#346eaa;color:white;border:0;cursor:pointer;font-size:18px}#zain-trailer-progress{direction:rtl;background:#182134;border:1px solid #3e4e69;padding:10px 14px;border-radius:8px;margin:10px 0}#zain-trailer-progress p{margin:4px 0}#zain-trailer-progress button{background:#a1464c;color:white;border:0;border-radius:5px;padding:5px 10px;margin:4px}';
  document.head.appendChild(itemToolsStyle);
  function closeItemMenus(except) {
    document.querySelectorAll('.zain-item-tools.zain-open').forEach(host => {
      if (host !== except) {
        var _host$querySelector;
        host.classList.remove('zain-open');
        (_host$querySelector = host.querySelector('.zain-plus')) === null || _host$querySelector === void 0 || _host$querySelector.setAttribute('aria-expanded', 'false');
      }
    });
  }
  function enhanceItemTools() {
    if (location.pathname !== '/admin/items') return;
    var _iterator11 = _createForOfIteratorHelper(cards()),
      _step11;
    try {
      for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
        var _card$querySelector2;
        var card = _step11.value.card;
        var reload = (_card$querySelector2 = card.querySelector('.lni-reload')) === null || _card$querySelector2 === void 0 ? void 0 : _card$querySelector2.closest('.ic'),
          host = reload === null || reload === void 0 ? void 0 : reload.parentElement;
        if (!host) continue;
        host.classList.add('zain-item-tools');
        reload.classList.add('zain-manual-sync');
        var _iterator12 = _createForOfIteratorHelper(host.querySelectorAll('.ic')),
          _step12;
        try {
          for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
            var control = _step12.value;
            if (control !== reload && !control.classList.contains('zain-plus')) control.classList.add('zain-more-action');
          }
        } catch (err) {
          _iterator12.e(err);
        } finally {
          _iterator12.f();
        }
        if (!host.querySelector('.zain-plus')) {
          var plus = el('button', '+');
          plus.type = 'button';
          plus.className = 'ic zain-plus';
          plus.title = 'خيارات العنصر';
          plus.setAttribute('aria-label', 'خيارات العنصر');
          plus.setAttribute('aria-expanded', 'false');
          host.appendChild(plus);
        }
        for (var _i6 = 0, _arr6 = [['markItemNew', 'إضافة إلى الجديد', '↑', '#22864c'], ['cancelItemNew', 'إلغاء الجديد', '↶', '#a96b29']]; _i6 < _arr6.length; _i6++) {
          var _arr6$_i = _slicedToArray(_arr6[_i6], 4),
            action = _arr6$_i[0],
            _label = _arr6$_i[1],
            symbol = _arr6$_i[2],
            color = _arr6$_i[3];
          if (!host.querySelector('[data-zain-new="' + action + '"]')) {
            var _button = el('button', symbol);
            _button.type = 'button';
            _button.className = 'ic zain-more-action zain-new-action';
            _button.dataset.zainNew = action;
            _button.title = _label;
            _button.setAttribute('aria-label', _label);
            _button.style.cssText = 'background:' + color + ';color:white;border:0;cursor:pointer';
            host.appendChild(_button);
          }
        }
      }
    } catch (err) {
      _iterator11.e(err);
    } finally {
      _iterator11.f();
    }
    var buttons = Array.from(document.querySelectorAll('.items-cont .admin-fancy-button'));
    var full = buttons.find(b => b.dataset.zainSync === 'full' || /مزامنة كل العناصر الحالية/.test(b.textContent));
    if (full) {
      full.dataset.zainSync = 'full';
      var label = full.querySelector('.text .text') || full.querySelector('.text') || full;
      label.textContent = 'مزامنة شاملة للعناصر المعروضة';
      full.title = 'تحديث البيانات مع الاحتفاظ بالقصة والأيقونة العربية وبيانات الممثلين الموجودة';
      if (!document.getElementById('zain-newest-100')) {
        var button = full.cloneNode(true);
        button.id = 'zain-newest-100';
        button.dataset.zainSync = 'incomplete';
        var text = button.querySelector('.text .text') || button.querySelector('.text') || button;
        text.textContent = 'تجهيز أحدث 100 عنصر ناقص';
        button.title = 'إكمال البيانات أو الأيقونة الناقصة أو كليهما، من الأحدث إلى الأقدم';
        full.parentNode.insertBefore(button, full.nextSibling);
      }
    }
  }
  var trailerPanel;
  function pollTrailers() {
    return _pollTrailers.apply(this, arguments);
  }
  function _pollTrailers() {
    _pollTrailers = _asyncToGenerator(_regenerator().m(function _callee27() {
      var _trailerPanel2;
      var result, jobs, host, _trailerPanel, _iterator20, _step20, _loop1, _t30;
      return _regenerator().w(function (_context31) {
        while (1) switch (_context31.p = _context31.n) {
          case 0:
            if (!document.hidden) {
              _context31.n = 1;
              break;
            }
            return _context31.a(2);
          case 1:
            _context31.n = 2;
            return api('trailerStatus');
          case 2:
            result = _context31.v;
            jobs = result.jobs || [];
            host = document.querySelector('.items-cont .items');
            if (host) {
              _context31.n = 3;
              break;
            }
            return _context31.a(2, false);
          case 3:
            if (jobs.length) {
              _context31.n = 4;
              break;
            }
            (_trailerPanel = trailerPanel) === null || _trailerPanel === void 0 || _trailerPanel.remove();
            trailerPanel = null;
            return _context31.a(2, false);
          case 4:
            if (!((_trailerPanel2 = trailerPanel) !== null && _trailerPanel2 !== void 0 && _trailerPanel2.isConnected)) {
              trailerPanel = el('section');
              trailerPanel.id = 'zain-trailer-progress';
              trailerPanel.setAttribute('aria-label', 'حالة تحميل الإعلانات');
              host.parentNode.insertBefore(trailerPanel, host);
            }
            trailerPanel.replaceChildren(el('strong', 'تحميل الإعلانات'));
            _iterator20 = _createForOfIteratorHelper(jobs.slice(-5));
            _context31.p = 5;
            _loop1 = _regenerator().m(function _loop1() {
              var job, busy, cancel;
              return _regenerator().w(function (_context30) {
                while (1) switch (_context30.n) {
                  case 0:
                    job = _step20.value;
                    busy = ['queued', 'running'].includes(job.status);
                    trailerPanel.appendChild(el('p', job.name + ' — ' + job.message + (busy && job.percent ? ' — ' + job.percent + '%' : '')));
                    if (busy) {
                      cancel = el('button', 'إيقاف تحميل الإعلان');
                      cancel.onclick = _asyncToGenerator(_regenerator().m(function _callee26() {
                        var _t29;
                        return _regenerator().w(function (_context29) {
                          while (1) switch (_context29.p = _context29.n) {
                            case 0:
                              cancel.disabled = true;
                              _context29.p = 1;
                              _context29.n = 2;
                              return api('cancelTrailer', {
                                id: job.id
                              });
                            case 2:
                              nextPoll = 0;
                              poll();
                              _context29.n = 4;
                              break;
                            case 3:
                              _context29.p = 3;
                              _t29 = _context29.v;
                              notice = _t29.message;
                              render([]);
                            case 4:
                              return _context29.a(2);
                          }
                        }, _callee26, null, [[1, 3]]);
                      }));
                      trailerPanel.appendChild(cancel);
                    }
                  case 1:
                    return _context30.a(2);
                }
              }, _loop1);
            });
            _iterator20.s();
          case 6:
            if ((_step20 = _iterator20.n()).done) {
              _context31.n = 8;
              break;
            }
            return _context31.d(_regeneratorValues(_loop1()), 7);
          case 7:
            _context31.n = 6;
            break;
          case 8:
            _context31.n = 10;
            break;
          case 9:
            _context31.p = 9;
            _t30 = _context31.v;
            _iterator20.e(_t30);
          case 10:
            _context31.p = 10;
            _iterator20.f();
            return _context31.f(10);
          case 11:
            return _context31.a(2, jobs.some(j => ['queued', 'running'].includes(j.status)));
        }
      }, _callee27, null, [[5, 9, 10, 11]]);
    }));
    return _pollTrailers.apply(this, arguments);
  }
  document.addEventListener('click', function () {
    var _ref1 = _asyncToGenerator(_regenerator().m(function _callee18(event) {
      var _event$target$closest, _event$target, _event$target$closest2, _event$target2, _event$target$closest3, _event$target3;
      var plus, trailer, newAction, _event$target$closest4, _event$target4, host, open, card, _id, controls, result, id, _t17, _t18;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.p = _context21.n) {
          case 0:
            plus = (_event$target$closest = (_event$target = event.target).closest) === null || _event$target$closest === void 0 ? void 0 : _event$target$closest.call(_event$target, '.zain-plus'), trailer = (_event$target$closest2 = (_event$target2 = event.target).closest) === null || _event$target$closest2 === void 0 ? void 0 : _event$target$closest2.call(_event$target2, '.zain-trailer'), newAction = (_event$target$closest3 = (_event$target3 = event.target).closest) === null || _event$target$closest3 === void 0 ? void 0 : _event$target$closest3.call(_event$target3, '[data-zain-new]');
            if (!(!plus && !trailer && !newAction)) {
              _context21.n = 1;
              break;
            }
            if (!((_event$target$closest4 = (_event$target4 = event.target).closest) !== null && _event$target$closest4 !== void 0 && _event$target$closest4.call(_event$target4, '.zain-item-tools'))) closeItemMenus();
            return _context21.a(2);
          case 1:
            event.preventDefault();
            event.stopImmediatePropagation();
            if (!plus) {
              _context21.n = 2;
              break;
            }
            host = plus.parentElement;
            closeItemMenus(host);
            open = host.classList.toggle('zain-open');
            plus.setAttribute('aria-expanded', String(open));
            return _context21.a(2);
          case 2:
            if (!newAction) {
              _context21.n = 9;
              break;
            }
            card = newAction.closest('.item'), _id = cardId(card);
            if (!(!_id || newAction.disabled)) {
              _context21.n = 3;
              break;
            }
            return _context21.a(2);
          case 3:
            controls = Array.from(card.querySelectorAll('[data-zain-new]'));
            controls.forEach(button => button.disabled = true);
            _context21.p = 4;
            _context21.n = 5;
            return api(newAction.dataset.zainNew + '/' + encodeURIComponent(_id), {});
          case 5:
            result = _context21.v;
            notice = result.message;
            closeItemMenus();
            render([]);
            _context21.n = 7;
            break;
          case 6:
            _context21.p = 6;
            _t17 = _context21.v;
            notice = _t17.message;
            render([]);
          case 7:
            _context21.p = 7;
            controls.forEach(button => button.disabled = false);
            nextPoll = 0;
            poll();
            return _context21.f(7);
          case 8:
            return _context21.a(2);
          case 9:
            id = cardId(trailer.closest('.item'));
            if (!(!id || trailer.disabled)) {
              _context21.n = 10;
              break;
            }
            return _context21.a(2);
          case 10:
            trailer.disabled = true;
            _context21.p = 11;
            _context21.n = 12;
            return api('downloadTrailer', {
              id
            });
          case 12:
            notice = 'أضيف الإعلان إلى قائمة التنزيل؛ يظهر التقدم والنتيجة هنا وفي سجل الأحداث.';
            closeItemMenus();
            render([]);
            _context21.n = 14;
            break;
          case 13:
            _context21.p = 13;
            _t18 = _context21.v;
            notice = _t18.message;
            render([]);
          case 14:
            _context21.p = 14;
            trailer.disabled = false;
            nextPoll = 0;
            poll();
            return _context21.f(14);
          case 15:
            return _context21.a(2);
        }
      }, _callee18, null, [[11, 13, 14, 15], [4, 6, 7, 8]]);
    }));
    return function (_x20) {
      return _ref1.apply(this, arguments);
    };
  }(), true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeItemMenus();
  });
  var fresh = new Map(),
    seenCompletions = new Set();
  var panel,
    polling = false,
    nextPoll = 0,
    requesting = false,
    notice = '',
    wasItems = false,
    automaticEnabled = true,
    settingBusy = false;
  function ensurePinnedButton() {
    var _select$selectedOptio;
    if (location.pathname !== '/admin/items') return;
    var select = document.querySelector('.items-cont select'),
      selected = select === null || select === void 0 || (_select$selectedOptio = select.selectedOptions) === null || _select$selectedOptio === void 0 ? void 0 : _select$selectedOptio[0],
      host = document.querySelector('.items-cont');
    if (!host) return;
    var button = document.getElementById('zain-remove-all-pinned');
    var visiblePinned = Array.from(host.querySelectorAll('*')).some(node => {
      var text = (node.textContent || '').trim();
      if (text !== 'العناصر المثبتة' || node.children.length) return false;
      var style = getComputedStyle(node),
        rect = node.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
    });
    var pinned = (select === null || select === void 0 ? void 0 : select.value) === 'pined' || (select === null || select === void 0 ? void 0 : select.value) === 'pinned' || /العناصر\s+المثبتة/.test((selected === null || selected === void 0 ? void 0 : selected.textContent) || '') || visiblePinned;
    if (pinned) {
      if (!button) {
        button = el('button', 'إزالة كل المحتوى المثبت');
        button.id = 'zain-remove-all-pinned';
        button.type = 'button';
        button.style.cssText = 'display:block;position:relative;z-index:3;background:#c8323f;color:#fff;border:0;border-radius:6px;padding:10px 18px;margin:8px 0;font-weight:bold;cursor:pointer';
        button.onclick = _asyncToGenerator(_regenerator().m(function _callee19() {
          var _t19;
          return _regenerator().w(function (_context22) {
            while (1) switch (_context22.p = _context22.n) {
              case 0:
                if (window.confirm('سيتم إزالة تثبيت جميع العناصر. هل تريد المتابعة؟')) {
                  _context22.n = 1;
                  break;
                }
                return _context22.a(2);
              case 1:
                button.disabled = true;
                _context22.p = 2;
                _context22.n = 3;
                return api('removeAllPinned', {});
              case 3:
                notice = 'تمت إزالة تثبيت كل المحتوى.';
                nextPoll = 0;
                poll();
                _context22.n = 5;
                break;
              case 4:
                _context22.p = 4;
                _t19 = _context22.v;
                notice = _t19.message;
                button.disabled = false;
              case 5:
                return _context22.a(2);
            }
          }, _callee19, null, [[2, 4]]);
        }));
        var _cards = host.querySelector('.items');
        ((_cards === null || _cards === void 0 ? void 0 : _cards.parentNode) || host).insertBefore(button, _cards || host.firstChild);
      }
    } else if (button) button.remove();
  }
  var statusNames = {
    queued: 'في الانتظار',
    running: 'جارية',
    completed: 'اكتملت',
    partial: 'اكتملت جزئياً',
    interrupted: 'توقفت بسبب خطأ',
    cancelled: 'أوقفت'
  };
  var el = (tag, text) => {
    var node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  var style = el('style');
  style.textContent = '.items-cont .img[data-zain-metadata="saved"]{filter:none!important;-webkit-filter:none!important}.items-cont .img[data-zain-metadata="missing"]{filter:grayscale(1);-webkit-filter:grayscale(1)}#zain-item-metadata-progress{clear:both;direction:rtl;background:#182134;border:1px solid #3e4e69;border-radius:8px;padding:10px 14px;margin:12px 0;font-size:14px;line-height:1.6}#zain-item-metadata-progress p{margin:4px 0}#zain-item-metadata-progress button{background:#a1464c;color:white;border:0;border-radius:5px;padding:6px 14px;margin:4px 0;cursor:pointer}';
  document.head.appendChild(style);
  function api(_x21, _x22) {
    return _api.apply(this, arguments);
  }
  function _api() {
    _api = _asyncToGenerator(_regenerator().m(function _callee28(action, body) {
      var response, data;
      return _regenerator().w(function (_context32) {
        while (1) switch (_context32.n) {
          case 0:
            _context32.n = 1;
            return fetch('/admin/api/' + action, _objectSpread({
              credentials: 'same-origin',
              cache: 'no-store',
              method: body ? 'POST' : 'GET'
            }, body ? {
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(body)
            } : {}));
          case 1:
            response = _context32.v;
            _context32.n = 2;
            return response.json();
          case 2:
            data = _context32.v;
            if (!(!response.ok || data.msg === 'error')) {
              _context32.n = 3;
              break;
            }
            throw Error(data.error || 'تعذر الاتصال بخدمة المزامنة');
          case 3:
            return _context32.a(2, data);
        }
      }, _callee28);
    }));
    return _api.apply(this, arguments);
  }
  function cardId(card) {
    if (card.dataset.zainItemId) return card.dataset.zainItemId;
    var img = card.querySelector('img');
    if (!img) return '';
    var current = img.getAttribute('src') || '';
    var raw = /\/ItemImage\//i.test(current) ? current : img.getAttribute('data-zain-src') || current;
    var match = raw.match(/\/ItemImage\/([^/?]+)/i);
    if (match) {
      try {
        return decodeURIComponent(match[1]);
      } catch (_unused6) {
        return '';
      }
    }
    return card.dataset.zainItemId || '';
  }
  function sectionDisplayName(row) {
    var custom = String(row.name || '').trim();
    if (custom) return custom;
    var legacy = {
      'ID-8812641051662403900': 'أفلام',
      'ID-2439320021662468968': 'مسلسلات',
      'ID-7898200331662469079': 'تلفزيون',
      'ID-17694494695913731697474894275': 'بيت المسلسلات',
      'ID-1551480641662469131': 'منوعات'
    };
    var types = {
      movies: 'أفلام',
      serieses: 'مسلسلات',
      'serieses.tv': 'برامج تلفزيونية',
      'serieses.sports': 'رياضة',
      'serieses.learn': 'تعليم',
      'serieses.deen': 'إسلاميات'
    };
    return legacy[String(row.id)] || types[row.type] || 'قسم بدون اسم';
  }
  var zainSectionRows = [],
    zainSectionRowsAt = 0,
    zainSectionFetch = null,
    zainSectionTreeSignature = '';
  function sectionRows() {
    return _sectionRows.apply(this, arguments);
  }
  function _sectionRows() {
    _sectionRows = _asyncToGenerator(_regenerator().m(function _callee30() {
      return _regenerator().w(function (_context34) {
        while (1) switch (_context34.n) {
          case 0:
            if (!(zainSectionRows.length && Date.now() - zainSectionRowsAt < 10000)) {
              _context34.n = 1;
              break;
            }
            return _context34.a(2, zainSectionRows);
          case 1:
            if (!zainSectionFetch) {
              _context34.n = 2;
              break;
            }
            return _context34.a(2, zainSectionFetch);
          case 2:
            zainSectionFetch = _asyncToGenerator(_regenerator().m(function _callee29() {
              var response, rows;
              return _regenerator().w(function (_context33) {
                while (1) switch (_context33.n) {
                  case 0:
                    _context33.n = 1;
                    return fetch('/admin/api/getAllSections', {
                      credentials: 'same-origin',
                      cache: 'no-store'
                    });
                  case 1:
                    response = _context33.v;
                    if (response.ok) {
                      _context33.n = 2;
                      break;
                    }
                    throw Error('تعذر تحميل ترتيب الأقسام');
                  case 2:
                    _context33.n = 3;
                    return response.json();
                  case 3:
                    rows = _context33.v;
                    if (Array.isArray(rows)) {
                      _context33.n = 4;
                      break;
                    }
                    throw Error('قائمة الأقسام غير صالحة');
                  case 4:
                    zainSectionRows = rows.filter(row => row && row.id !== undefined && row.id !== null).map(row => _objectSpread(_objectSpread({}, row), {}, {
                      name: sectionDisplayName(row)
                    }));
                    zainSectionRowsAt = Date.now();
                    return _context33.a(2, zainSectionRows);
                }
              }, _callee29);
            }))().finally(() => {
              zainSectionFetch = null;
            });
            return _context34.a(2, zainSectionFetch);
        }
      }, _callee30);
    }));
    return _sectionRows.apply(this, arguments);
  }
  function enhanceSectionFilter() {
    return _enhanceSectionFilter.apply(this, arguments);
  }
  function _enhanceSectionFilter() {
    _enhanceSectionFilter = _asyncToGenerator(_regenerator().m(function _callee31() {
      var select, rows, signature, widget, _style, byId, children, compare, _iterator21, _step21, row, parent, _iterator22, _step22, list, roots, previous, selected, options, allOption, _iterator23, _step23, _row, option, host, summary, _panel, labels, buttons, visited, sync, choose, nameButton, appendRow, _iterator26, _step26, _row2, _iterator27, _step27, _row3, _t31, _t32;
      return _regenerator().w(function (_context35) {
        while (1) switch (_context35.p = _context35.n) {
          case 0:
            if (!(new URLSearchParams(location.search).get('view') === 'trailers')) {
              _context35.n = 1;
              break;
            }
            return _context35.a(2);
          case 1:
            if (!(location.pathname !== '/admin/items')) {
              _context35.n = 2;
              break;
            }
            return _context35.a(2);
          case 2:
            select = Array.from(document.querySelectorAll('.items-cont select')).find(node => !node.closest('#zain-gemini-settings'));
            if (select) {
              _context35.n = 3;
              break;
            }
            return _context35.a(2);
          case 3:
            _context35.p = 3;
            appendRow = function _appendRow(row, parent, trail) {
              var id = String(row.id);
              if (visited.has(id)) return;
              visited.add(id);
              var names = [...trail, String(row.name || '')];
              labels.set(id, names.join(' › '));
              var branch = el('div'),
                line = el('div');
              line.className = 'zain-section-row';
              var descendants = (children.get(id) || []).filter(child => !visited.has(String(child.id)));
              if (descendants.length) {
                var toggle = el('button', '+'),
                  group = el('div');
                toggle.type = 'button';
                toggle.className = 'zain-section-toggle';
                toggle.dataset.sectionExpand = id;
                toggle.setAttribute('aria-label', 'فتح أقسام ' + row.name);
                toggle.setAttribute('aria-expanded', 'false');
                group.className = 'zain-section-children';
                group.hidden = true;
                toggle.onclick = () => {
                  group.hidden = !group.hidden;
                  toggle.textContent = group.hidden ? '+' : '−';
                  toggle.setAttribute('aria-expanded', String(!group.hidden));
                  toggle.setAttribute('aria-label', (group.hidden ? 'فتح أقسام ' : 'طي أقسام ') + row.name);
                };
                line.append(toggle, nameButton(id, String(row.name || '')));
                branch.append(line, group);
                var _iterator25 = _createForOfIteratorHelper(descendants),
                  _step25;
                try {
                  for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
                    var child = _step25.value;
                    appendRow(child, group, names);
                  }
                } catch (err) {
                  _iterator25.e(err);
                } finally {
                  _iterator25.f();
                }
              } else {
                var spacer = el('span');
                spacer.className = 'zain-section-spacer';
                line.append(spacer, nameButton(id, String(row.name || '')));
                branch.append(line);
              }
              parent.append(branch);
            };
            if (!zainSectionRows.length) {
              _context35.n = 4;
              break;
            }
            _t31 = zainSectionRows;
            _context35.n = 6;
            break;
          case 4:
            _context35.n = 5;
            return sectionRows();
          case 5:
            _t31 = _context35.v;
          case 6:
            rows = _t31;
            if (Date.now() - zainSectionRowsAt >= 10000) sectionRows().then(() => refreshItemStructure()).catch(() => {});
            if (!(!select.isConnected || location.pathname !== '/admin/items')) {
              _context35.n = 7;
              break;
            }
            return _context35.a(2);
          case 7:
            signature = JSON.stringify(rows.map(row => [String(row.id), row.name, row.in_section, row.order]));
            widget = select._zainSectionWidget;
            if (!(widget && widget.host.isConnected && widget.signature === signature)) {
              _context35.n = 8;
              break;
            }
            select.style.setProperty('display', 'none', 'important');
            widget.sync();
            return _context35.a(2);
          case 8:
            if (widget) widget.host.remove();
            if (!document.getElementById('zain-section-tree-style')) {
              _style = el('style');
              _style.id = 'zain-section-tree-style';
              _style.textContent = '.zain-section-picker{position:relative;width:100%;direction:rtl;color:#fff;font:inherit;margin:0 0 12px}.zain-section-picker summary{cursor:pointer;padding:10px 14px;border:1px solid #52617a;border-radius:7px;background:#101624;overflow-wrap:anywhere}.zain-section-panel{margin-top:5px;padding:8px;background:#101624;border:1px solid #52617a;border-radius:7px;max-height:360px;overflow:auto}.zain-section-row{display:flex;align-items:center;gap:7px;min-height:36px}.zain-section-picker button{font:inherit;cursor:pointer;color:#fff;border:0}.zain-section-name{flex:1;text-align:right;background:transparent;border-radius:5px;padding:8px;overflow-wrap:anywhere}.zain-section-name:hover,.zain-section-name[aria-pressed="true"]{background:#33496c}.zain-section-toggle{flex:0 0 26px;width:26px;height:26px;padding:0!important;background:#32984e;border-radius:5px;font-size:20px!important;line-height:26px}.zain-section-spacer{width:26px;flex:0 0 26px}.zain-section-children{margin-right:13px;padding-right:14px;border-right:1px solid #46516a}.zain-section-children[hidden]{display:none!important}.zain-section-picker button:focus-visible,.zain-section-picker summary:focus-visible{outline:2px solid #94beff;outline-offset:2px}';
              document.head.append(_style);
            }
            byId = new Map(rows.map(row => [String(row.id), row])), children = new Map();
            compare = (a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.name || '').localeCompare(String(b.name || ''), 'ar');
            _iterator21 = _createForOfIteratorHelper(rows);
            try {
              for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
                row = _step21.value;
                parent = String(row.in_section);
                if (byId.has(parent) && parent !== String(row.id)) {
                  if (!children.has(parent)) children.set(parent, []);
                  children.get(parent).push(row);
                }
              }
            } catch (err) {
              _iterator21.e(err);
            } finally {
              _iterator21.f();
            }
            _iterator22 = _createForOfIteratorHelper(children.values());
            try {
              for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
                list = _step22.value;
                list.sort(compare);
              }
            } catch (err) {
              _iterator22.e(err);
            } finally {
              _iterator22.f();
            }
            roots = rows.filter(row => !byId.has(String(row.in_section)) || String(row.in_section) === String(row.id)).sort(compare);
            previous = select.value, selected = byId.has(previous) ? previous : 'all';
            options = document.createDocumentFragment(), allOption = el('option', 'الكل');
            allOption.value = 'all';
            options.append(allOption);
            _iterator23 = _createForOfIteratorHelper(rows);
            try {
              for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
                _row = _step23.value;
                option = el('option', String(_row.name || ''));
                option.value = String(_row.id);
                options.append(option);
              }
            } catch (err) {
              _iterator23.e(err);
            } finally {
              _iterator23.f();
            }
            select.replaceChildren(options);
            select.value = selected;
            select.style.setProperty('display', 'none', 'important');
            select.setAttribute('aria-hidden', 'true');
            host = el('details');
            host.className = 'zain-section-picker';
            summary = el('summary'), _panel = el('div');
            _panel.className = 'zain-section-panel';
            _panel.setAttribute('aria-label', 'الأقسام الرئيسية والفرعية');
            host.append(summary, _panel);
            labels = new Map([['all', 'الكل']]), buttons = new Map(), visited = new Set();
            sync = () => {
              var _select$options$selec;
              summary.textContent = 'اختر القسم: ' + (labels.get(select.value) || ((_select$options$selec = select.options[select.selectedIndex]) === null || _select$options$selec === void 0 ? void 0 : _select$options$selec.textContent) || 'الكل');
              var _iterator24 = _createForOfIteratorHelper(buttons),
                _step24;
              try {
                for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
                  var _step24$value = _slicedToArray(_step24.value, 2),
                    id = _step24$value[0],
                    button = _step24$value[1];
                  button.setAttribute('aria-pressed', String(id === select.value));
                }
              } catch (err) {
                _iterator24.e(err);
              } finally {
                _iterator24.f();
              }
            };
            choose = id => {
              var setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set;
              setter.call(select, id);
              select.dispatchEvent(new Event('change', {
                bubbles: true
              }));
              sync();
              host.open = false;
              summary.focus();
            };
            nameButton = (id, label) => {
              var button = el('button', label);
              button.type = 'button';
              button.className = 'zain-section-name';
              button.dataset.sectionId = id;
              button.title = 'عرض عناصر هذا القسم وجميع أقسامه الفرعية';
              button.onclick = () => choose(id);
              buttons.set(id, button);
              return button;
            };
            _panel.append(nameButton('all', 'الكل'));
            _iterator26 = _createForOfIteratorHelper(roots);
            try {
              for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
                _row2 = _step26.value;
                appendRow(_row2, _panel, []);
              }
            } catch (err) {
              _iterator26.e(err);
            } finally {
              _iterator26.f();
            }
            _iterator27 = _createForOfIteratorHelper(rows);
            try {
              for (_iterator27.s(); !(_step27 = _iterator27.n()).done;) {
                _row3 = _step27.value;
                if (!visited.has(String(_row3.id))) appendRow(_row3, _panel, []);
              }
            } catch (err) {
              _iterator27.e(err);
            } finally {
              _iterator27.f();
            }
            host.addEventListener('keydown', event => {
              if (event.key === 'Escape') {
                host.open = false;
                summary.focus();
                event.stopPropagation();
              }
            });
            select.insertAdjacentElement('afterend', host);
            select._zainSectionWidget = {
              host,
              signature,
              sync
            };
            sync();
            if (previous !== selected) select.dispatchEvent(new Event('change', {
              bubbles: true
            }));
            _context35.n = 10;
            break;
          case 9:
            _context35.p = 9;
            _t32 = _context35.v;
          case 10:
            return _context35.a(2);
        }
      }, _callee31, null, [[3, 9]]);
    }));
    return _enhanceSectionFilter.apply(this, arguments);
  }
  function cards() {
    return Array.from(document.querySelectorAll('.items-cont .items>.item')).map(card => {
      var id = cardId(card);
      return {
        card,
        id
      };
    }).filter(row => row.id);
  }
  function ensurePanel() {
    var host = document.querySelector('.items-cont .items');
    if (!host) return null;
    if (!panel || !panel.isConnected) {
      panel = el('section');
      panel.id = 'zain-item-metadata-progress';
      panel.setAttribute('aria-label', 'حالة مزامنة بيانات العناصر');
      host.parentNode.insertBefore(panel, host);
    }
    return panel;
  }
  function renderMatchChoices(host, jobs) {
    var active = jobs.some(job => ['queued', 'running'].includes(job.status));
    var _iterator13 = _createForOfIteratorHelper(jobs.slice(-10)),
      _step13;
    try {
      var _loop7 = function _loop7() {
        var job = _step13.value;
        var _iterator14 = _createForOfIteratorHelper(job.errors || []),
          _step14;
        try {
          var _loop8 = function _loop8() {
            var _error$matches;
            var error = _step14.value;
            if (error.resolved || !((_error$matches = error.matches) !== null && _error$matches !== void 0 && _error$matches.length)) return 1;
            var box = el('details');
            box.className = 'zain-metadata-choices';
            box.open = true;
            box.style.cssText = 'border:1px solid #536783;border-radius:8px;padding:10px;margin:10px 0;max-height:430px;overflow:auto';
            box.appendChild(el('summary', 'اختر العمل الصحيح: ' + (error.name || error.id)));
            var _iterator15 = _createForOfIteratorHelper(error.matches),
              _step15;
            try {
              var _loop9 = function _loop9() {
                var match = _step15.value;
                var row = el('div');
                row.style.cssText = 'display:flex;gap:12px;align-items:flex-start;border-top:1px solid #39445b;margin-top:8px;padding-top:8px';
                if (match.poster && /^\/[a-zA-Z0-9_.-]+$/.test(match.poster)) {
                  var img = el('img');
                  img.src = 'https://image.tmdb.org/t/p/w185' + match.poster;
                  img.alt = match.title;
                  img.loading = 'lazy';
                  img.style.cssText = 'width:64px;height:96px;object-fit:cover;border-radius:5px';
                  row.appendChild(img);
                }
                var info = el('div');
                info.style.cssText = 'flex:1;min-width:0';
                info.appendChild(el('strong', match.title + ' — ' + (match.date || 'تاريخ غير متاح') + ' — ' + (match.kind === 'tv' ? 'مسلسل' : 'فيلم')));
                if (match.original && match.original !== match.title) info.appendChild(el('p', match.original));
                if (match.overview) info.appendChild(el('p', match.overview));
                var button = el('button', 'اعتماد هذا العمل وجلب بياناته');
                button.type = 'button';
                button.className = 'zain-select-metadata';
                button.style.background = '#218a64';
                button.disabled = active || requesting;
                button.onclick = _asyncToGenerator(_regenerator().m(function _callee20() {
                  var _t20;
                  return _regenerator().w(function (_context23) {
                    while (1) switch (_context23.p = _context23.n) {
                      case 0:
                        if (!requesting) {
                          _context23.n = 1;
                          break;
                        }
                        return _context23.a(2);
                      case 1:
                        requesting = true;
                        button.disabled = true;
                        _context23.p = 2;
                        _context23.n = 3;
                        return api('selectMetadataMatch', {
                          jobId: job.id,
                          itemId: error.id,
                          tmdbId: match.id,
                          kind: match.kind
                        });
                      case 3:
                        notice = 'بدأ جلب بيانات العمل الذي اخترته، ثم تحديث الأيقونة.';
                        _context23.n = 5;
                        break;
                      case 4:
                        _context23.p = 4;
                        _t20 = _context23.v;
                        notice = _t20.message;
                      case 5:
                        _context23.p = 5;
                        requesting = false;
                        nextPoll = 0;
                        poll();
                        return _context23.f(5);
                      case 6:
                        return _context23.a(2);
                    }
                  }, _callee20, null, [[2, 4, 5, 6]]);
                }));
                info.appendChild(button);
                row.appendChild(info);
                box.appendChild(row);
              };
              for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
                _loop9();
              }
            } catch (err) {
              _iterator15.e(err);
            } finally {
              _iterator15.f();
            }
            host.appendChild(box);
          };
          for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
            if (_loop8()) continue;
          }
        } catch (err) {
          _iterator14.e(err);
        } finally {
          _iterator14.f();
        }
      };
      for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
        _loop7();
      }
    } catch (err) {
      _iterator13.e(err);
    } finally {
      _iterator13.f();
    }
  }
  function render(jobs) {
    var host = ensurePanel();
    if (!host) return;
    host.replaceChildren();
    host.hidden = false;
    var label = el('label');
    var toggle = el('input');
    toggle.type = 'checkbox';
    toggle.checked = automaticEnabled;
    toggle.disabled = settingBusy;
    toggle.style.cssText = 'width:20px;height:20px;vertical-align:middle;margin-left:8px';
    toggle.onchange = _asyncToGenerator(_regenerator().m(function _callee21() {
      var result, _t21;
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.p = _context24.n) {
          case 0:
            settingBusy = true;
            toggle.disabled = true;
            _context24.p = 1;
            _context24.n = 2;
            return api('setAutomaticMetadata', {
              enabled: toggle.checked
            });
          case 2:
            result = _context24.v;
            automaticEnabled = result.automaticEnabled;
            notice = automaticEnabled ? 'المزامنة التلقائية للبيانات مفعلة بعد اكتشاف المحتوى.' : 'المزامنة التلقائية للبيانات معطلة؛ تستمر مزامنة المجلدات، وتبقى المزامنة اليدوية متاحة.';
            _context24.n = 4;
            break;
          case 3:
            _context24.p = 3;
            _t21 = _context24.v;
            notice = _t21.message;
          case 4:
            _context24.p = 4;
            settingBusy = false;
            nextPoll = 0;
            poll();
            return _context24.f(4);
          case 5:
            return _context24.a(2);
        }
      }, _callee21, null, [[1, 3, 4, 5]]);
    }));
    label.appendChild(toggle);
    label.appendChild(document.createTextNode('مزامنة بيانات المحتوى تلقائيًا بعد إضافة الجديد'));
    host.appendChild(label);
    if (notice) {
      var line = el('p', notice);
      line.setAttribute('role', 'status');
      host.appendChild(line);
    }
    var active = jobs.filter(job => job.status === 'queued' || job.status === 'running');
    if (active.length) {
      var cancelAll = el('button', 'إلغاء جميع مهام مزامنة البيانات');
      cancelAll.style.cssText = 'display:block;background:#cf303d;color:white;padding:10px 18px;font-weight:bold';
      cancelAll.onclick = _asyncToGenerator(_regenerator().m(function _callee22() {
        var _t22;
        return _regenerator().w(function (_context25) {
          while (1) switch (_context25.p = _context25.n) {
            case 0:
              cancelAll.disabled = true;
              _context25.p = 1;
              _context25.n = 2;
              return api('cancelAllMetadata', {});
            case 2:
              notice = 'تم طلب إلغاء جميع مهام البيانات الحالية.';
              _context25.n = 4;
              break;
            case 3:
              _context25.p = 3;
              _t22 = _context25.v;
              notice = _t22.message;
            case 4:
              nextPoll = 0;
              poll();
            case 5:
              return _context25.a(2);
          }
        }, _callee22, null, [[1, 3]]);
      }));
      host.appendChild(cancelAll);
    }
    var _iterator16 = _createForOfIteratorHelper(active.length ? active : jobs.slice(-1)),
      _step16;
    try {
      var _loop0 = function _loop0() {
        var job = _step16.value;
        var row = el('p', (statusNames[job.status] || job.status) + ' — ' + job.completed + ' محفوظ، ' + job.failed + ' تعذر، ' + (job.skipped || 0) + ' مكتمل سابقاً، من ' + job.total);
        host.appendChild(row);
        var current = (job.activeItems || []).map(item => item.name).filter(Boolean);
        if (current.length) host.appendChild(el('p', 'جارٍ مزامنة: ' + current.join('، ')));
        if (job.iconsQueued) host.appendChild(el('p', 'طُلب تجهيز ' + job.iconsQueued + ' أيقونة ناقصة؛ النتيجة التفصيلية في سجل الصور والأيقونات'));
        if (job.phase) host.appendChild(el('p', job.phase + ' — فُحص ' + (job.scanned || 0) + ' عنصر'));
        if (job.message) host.appendChild(el('p', job.message));
        if (job.status === 'running' || job.status === 'queued') {
          var button = el('button', 'إيقاف مزامنة البيانات');
          button.type = 'button';
          button.disabled = !!job.cancelled;
          button.onclick = _asyncToGenerator(_regenerator().m(function _callee23() {
            var _t23;
            return _regenerator().w(function (_context26) {
              while (1) switch (_context26.p = _context26.n) {
                case 0:
                  button.disabled = true;
                  _context26.p = 1;
                  _context26.n = 2;
                  return api('cancelMetadata/' + encodeURIComponent(job.id), {});
                case 2:
                  notice = 'أرسل طلب الإيقاف؛ تبقى البيانات المحفوظة متاحة.';
                  _context26.n = 4;
                  break;
                case 3:
                  _context26.p = 3;
                  _t23 = _context26.v;
                  notice = _t23.message;
                case 4:
                  nextPoll = 0;
                  poll();
                case 5:
                  return _context26.a(2);
              }
            }, _callee23, null, [[1, 3]]);
          }));
          host.appendChild(button);
        }
      };
      for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
        _loop0();
      }
    } catch (err) {
      _iterator16.e(err);
    } finally {
      _iterator16.f();
    }
    renderMatchChoices(host, jobs);
    var link = el('a', 'عرض التفاصيل في سجل الأحداث');
    link.href = '/admin/events';
    link.style.color = '#c2d4ff';
    host.appendChild(link);
  }
  window.zainAdminFreshItem = function (item) {
    var saved = fresh.get(item.id);
    if (!saved) return item;
    var content = _objectSpread(_objectSpread({}, item.content), saved.content);
    try {
      content.contentJSON = JSON.parse(content.contentJSON || '{}');
    } catch (_unused7) {
      content.contentJSON = {};
    }
    return _objectSpread(_objectSpread({}, item), {}, {
      content,
      haveContent: saved.hasContent
    });
  };
  function poll() {
    return _poll.apply(this, arguments);
  }
  function _poll() {
    _poll = _asyncToGenerator(_regenerator().m(function _callee32() {
      var active, option, rows, ids, _status, jobs, states, byId, changed, _iterator28, _step28, _row4$card$querySelec, _row4, _item, picture, reload, becameSaved, _iterator29, _step29, job, _iterator34, _step34, id, _key, _iterator30, _step30, _job, _iterator35, _step35, _id2, _key2, updated, _iterator31, _step31, item, _iterator32, _step32, row, img, url, _iterator33, _step33, _id3, _t33, _t34;
      return _regenerator().w(function (_context36) {
        while (1) switch (_context36.p = _context36.n) {
          case 0:
            if (!document.hidden) {
              _context36.n = 1;
              break;
            }
            return _context36.a(2);
          case 1:
            if (!(location.pathname !== '/admin/items' || new URLSearchParams(location.search).get('view') === 'trailers')) {
              _context36.n = 2;
              break;
            }
            if (wasItems) {
              if (panel) panel.remove();
              panel = null;
              fresh.clear();
              seenCompletions.clear();
              notice = '';
              nextPoll = 0;
              wasItems = false;
            }
            return _context36.a(2);
          case 2:
            wasItems = true;
            if (!(polling || Date.now() < nextPoll)) {
              _context36.n = 3;
              break;
            }
            return _context36.a(2);
          case 3:
            polling = true;
            active = false;
            _context36.p = 4;
            ensurePinnedButton();
            enhanceItemTools();
            enhanceSectionFilter();
            option = document.querySelector('.items-cont option[value="no-content"]');
            if (option) option.textContent = 'العناصر غير المزامنة — الأحدث أولاً';
            rows = cards();
            ids = rows.map(row => row.id);
            _context36.n = 5;
            return api('metadataStatus');
          case 5:
            _status = _context36.v;
            jobs = Array.isArray(_status.jobs) ? _status.jobs : [];
            automaticEnabled = _status.automaticEnabled !== false;
            active = jobs.some(job => job.status === 'queued' || job.status === 'running');
            render(jobs);
            if (!ids.length) {
              _context36.n = 17;
              break;
            }
            _context36.n = 6;
            return api('getItemSyncState/' + encodeURIComponent(ids.slice(0, 200).join(',')));
          case 6:
            states = _context36.v;
            byId = new Map((states.items || []).map(item => [item.id, item]));
            changed = new Set();
            _iterator28 = _createForOfIteratorHelper(rows);
            _context36.p = 7;
            _iterator28.s();
          case 8:
            if ((_step28 = _iterator28.n()).done) {
              _context36.n = 11;
              break;
            }
            _row4 = _step28.value;
            _item = byId.get(_row4.id);
            if (!(!_item || !_row4.card.isConnected || cardId(_row4.card) !== _row4.id)) {
              _context36.n = 9;
              break;
            }
            return _context36.a(3, 10);
          case 9:
            picture = _row4.card.querySelector('.img'), reload = (_row4$card$querySelec = _row4.card.querySelector('.lni-reload')) === null || _row4$card$querySelec === void 0 ? void 0 : _row4$card$querySelec.closest('.ic');
            if (picture) {
              if (!picture.getAttribute('data-zain-src') && !/\/ItemImage\//i.test(picture.getAttribute('src') || '')) {
                picture.setAttribute('data-zain-src', new URL('/ItemImage/' + encodeURIComponent(_row4.id), location.origin).href);
                picture.removeAttribute('src');
              }
              becameSaved = _item.hasContent && (picture.dataset.zainMetadata === 'missing' || picture.classList.contains('noData'));
              picture.dataset.zainMetadata = _item.hasContent ? 'saved' : 'missing';
              picture.classList.toggle('noData', !_item.hasContent);
              if (becameSaved && !fresh.has(_row4.id)) changed.add(_row4.id);
            }
            if (reload) {
              reload.classList.toggle('no', _item.hasContent);
              reload.classList.toggle('ok', !_item.hasContent);
              reload.title = 'تحديث البيانات وترجمتها وإعادة إنشاء الأيقونة بالعربية';
            }
          case 10:
            _context36.n = 8;
            break;
          case 11:
            _context36.n = 13;
            break;
          case 12:
            _context36.p = 12;
            _t33 = _context36.v;
            _iterator28.e(_t33);
          case 13:
            _context36.p = 13;
            _iterator28.f();
            return _context36.f(13);
          case 14:
            _iterator29 = _createForOfIteratorHelper(jobs);
            try {
              for (_iterator29.s(); !(_step29 = _iterator29.n()).done;) {
                job = _step29.value;
                _iterator34 = _createForOfIteratorHelper(job.completedIds || []);
                try {
                  for (_iterator34.s(); !(_step34 = _iterator34.n()).done;) {
                    id = _step34.value;
                    _key = job.id + ':' + id;
                    if (byId.has(id) && !seenCompletions.has(_key)) {
                      changed.add(id);
                      seenCompletions.add(_key);
                    }
                  }
                } catch (err) {
                  _iterator34.e(err);
                } finally {
                  _iterator34.f();
                }
              }
            } catch (err) {
              _iterator29.e(err);
            } finally {
              _iterator29.f();
            }
            _iterator30 = _createForOfIteratorHelper(jobs);
            try {
              for (_iterator30.s(); !(_step30 = _iterator30.n()).done;) {
                _job = _step30.value;
                _iterator35 = _createForOfIteratorHelper(_job.posterReadyIds || []);
                try {
                  for (_iterator35.s(); !(_step35 = _iterator35.n()).done;) {
                    _id2 = _step35.value;
                    _key2 = _job.id + ':poster:' + _id2;
                    if (byId.has(_id2) && !seenCompletions.has(_key2)) {
                      changed.add(_id2);
                      seenCompletions.add(_key2);
                    }
                  }
                } catch (err) {
                  _iterator35.e(err);
                } finally {
                  _iterator35.f();
                }
              }
            } catch (err) {
              _iterator30.e(err);
            } finally {
              _iterator30.f();
            }
            if (!changed.size) {
              _context36.n = 16;
              break;
            }
            _context36.n = 15;
            return api('getItemSyncState/' + encodeURIComponent(Array.from(changed).join(',')) + '/content');
          case 15:
            updated = _context36.v;
            _iterator31 = _createForOfIteratorHelper(updated.items || []);
            try {
              for (_iterator31.s(); !(_step31 = _iterator31.n()).done;) {
                item = _step31.value;
                fresh.set(item.id, item);
              }
            } catch (err) {
              _iterator31.e(err);
            } finally {
              _iterator31.f();
            }
            _iterator32 = _createForOfIteratorHelper(rows);
            try {
              for (_iterator32.s(); !(_step32 = _iterator32.n()).done;) {
                row = _step32.value;
                if (changed.has(row.id) && row.card.isConnected && cardId(row.card) === row.id) {
                  img = row.card.querySelector('img');
                  if (img) {
                    url = new URL('/ItemImage/' + encodeURIComponent(row.id), location.origin);
                    url.searchParams.set('zainMetadata', Date.now());
                    img.setAttribute('data-zain-src', url.href);
                  }
                }
              }
            } catch (err) {
              _iterator32.e(err);
            } finally {
              _iterator32.f();
            }
          case 16:
            _iterator33 = _createForOfIteratorHelper(fresh.keys());
            try {
              for (_iterator33.s(); !(_step33 = _iterator33.n()).done;) {
                _id3 = _step33.value;
                if (!byId.has(_id3)) fresh.delete(_id3);
              }
            } catch (err) {
              _iterator33.e(err);
            } finally {
              _iterator33.f();
            }
          case 17:
            _context36.n = 19;
            break;
          case 18:
            _context36.p = 18;
            _t34 = _context36.v;
            notice = _t34.message;
            render([]);
          case 19:
            _context36.p = 19;
            polling = false;
            nextPoll = Date.now() + (document.hidden ? 10000 : active ? 1000 : 5000);
            return _context36.f(19);
          case 20:
            return _context36.a(2);
        }
      }, _callee32, null, [[7, 12, 13, 14], [4, 18, 19, 20]]);
    }));
    return _poll.apply(this, arguments);
  }
  document.addEventListener('click', function () {
    var _ref15 = _asyncToGenerator(_regenerator().m(function _callee24(event) {
      var target, ids, all, rebuildIcon, full, incomplete, id, text, _ids, result, _t24, _t25, _t26, _t27;
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.p = _context27.n) {
          case 0:
            if (!(location.pathname !== '/admin/items')) {
              _context27.n = 1;
              break;
            }
            return _context27.a(2);
          case 1:
            target = event.target.closest && event.target.closest('.items-cont .items>.item .ic,.items-cont .admin-fancy-button');
            if (target) {
              _context27.n = 2;
              break;
            }
            return _context27.a(2);
          case 2:
            all = false, rebuildIcon = false, full = false, incomplete = false;
            if (!target.closest('.items>.item')) {
              _context27.n = 5;
              break;
            }
            if (target.querySelector('.lni-reload')) {
              _context27.n = 3;
              break;
            }
            return _context27.a(2);
          case 3:
            id = cardId(target.closest('.items>.item'));
            if (id) {
              _context27.n = 4;
              break;
            }
            return _context27.a(2);
          case 4:
            ids = [id];
            rebuildIcon = true;
            _context27.n = 9;
            break;
          case 5:
            text = target.textContent;
            if (!/مزامنة كل العناصر بدون محتوى/.test(text)) {
              _context27.n = 6;
              break;
            }
            all = true;
            _context27.n = 9;
            break;
          case 6:
            if (!(target.dataset.zainSync === 'incomplete')) {
              _context27.n = 7;
              break;
            }
            incomplete = true;
            _context27.n = 9;
            break;
          case 7:
            if (!(target.dataset.zainSync === 'full' || /مزامنة كل العناصر الحالية/.test(text))) {
              _context27.n = 8;
              break;
            }
            ids = cards().map(row => row.id);
            full = true;
            rebuildIcon = true;
            _context27.n = 9;
            break;
          case 8:
            return _context27.a(2);
          case 9:
            event.preventDefault();
            event.stopImmediatePropagation();
            if (!requesting) {
              _context27.n = 10;
              break;
            }
            return _context27.a(2);
          case 10:
            requesting = true;
            target.setAttribute('aria-busy', 'true');
            _context27.p = 11;
            if (!incomplete) {
              _context27.n = 13;
              break;
            }
            _context27.n = 12;
            return api('prepareNewest100', {});
          case 12:
            _t24 = _context27.v;
            _context27.n = 21;
            break;
          case 13:
            if (!full) {
              _context27.n = 15;
              break;
            }
            _context27.n = 14;
            return api('refreshVisibleItems', {
              ids: ids.join(',')
            });
          case 14:
            _t25 = _context27.v;
            _context27.n = 20;
            break;
          case 15:
            if (!all) {
              _context27.n = 17;
              break;
            }
            _context27.n = 16;
            return api('startDownloadItemsData', {});
          case 16:
            _t26 = _context27.v;
            _context27.n = 19;
            break;
          case 17:
            _context27.n = 18;
            return api('getContentAndSaveItAll', {
              ids: ids.join(','),
              rebuildIcon
            });
          case 18:
            _t26 = _context27.v;
          case 19:
            _t25 = _t26;
          case 20:
            _t24 = _t25;
          case 21:
            result = _t24;
            notice = incomplete ? 'بدأ اختيار أحدث 100 عنصر ينقصه البيانات أو الأيقونة؛ يكتمل الجزء الناقص فقط.' : full ? 'بدأ تحديث بيانات العناصر مع الاحتفاظ بالأجزاء العربية وبيانات الممثلين الموجودة.' : rebuildIcon ? 'بدأ تحديث البيانات وترجمتها؛ بعدها يعاد إنشاء الأيقونة بالاسم العربي. يظهر التقدم والنتيجة في سجل المزامنة.' : 'بدأت مزامنة ' + (result.total || ((_ids = ids) === null || _ids === void 0 ? void 0 : _ids.length) || 0) + ' عنصر، من الأحدث إلى الأقدم؛ تتحدث حالة البطاقات أثناء العمل.';
            render([]);
            _context27.n = 23;
            break;
          case 22:
            _context27.p = 22;
            _t27 = _context27.v;
            notice = _t27.message;
            render([]);
          case 23:
            _context27.p = 23;
            requesting = false;
            target.removeAttribute('aria-busy');
            nextPoll = 0;
            poll();
            return _context27.f(23);
          case 24:
            return _context27.a(2);
        }
      }, _callee24, null, [[11, 22, 23, 24]]);
    }));
    return function (_x23) {
      return _ref15.apply(this, arguments);
    };
  }(), true);
  window.addEventListener('zain-artwork-updated', event => {
    var _event$detail;
    if (location.pathname !== '/admin/items') return;
    var ids = new Set(((_event$detail = event.detail) === null || _event$detail === void 0 ? void 0 : _event$detail.ids) || []);
    var _iterator17 = _createForOfIteratorHelper(cards()),
      _step17;
    try {
      for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
        var row = _step17.value;
        if (ids.has(row.id)) {
          var img = row.card.querySelector('img');
          if (img) {
            var url = new URL('/ItemImage/' + encodeURIComponent(row.id), location.origin);
            url.searchParams.set('zainArtwork', Date.now());
            img.setAttribute('data-zain-src', url.href);
            img.src = url.href;
          }
        }
      }
    } catch (err) {
      _iterator17.e(err);
    } finally {
      _iterator17.f();
    }
  });
  document.addEventListener('change', event => {
    if (event.target.closest && event.target.closest('.items-cont')) {
      ensurePinnedButton();
      nextPoll = 0;
      setTimeout(poll, 250);
    }
  });
  var deletingItems = new Set();
  function refreshItemStructure() {
    if (location.pathname !== '/admin/items') return;
    enhanceSectionFilter();
    var _iterator18 = _createForOfIteratorHelper(cards()),
      _step18;
    try {
      for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
        var row = _step18.value;
        if (deletingItems.has(row.id)) row.card.setAttribute('data-zain-deleting', 'true');
      }
    } catch (err) {
      _iterator18.e(err);
    } finally {
      _iterator18.f();
    }
  }
  var deleteStyle = el('style');
  deleteStyle.textContent = '.items-cont .item[data-zain-deleting="true"]{display:none!important}';
  document.head.append(deleteStyle);
  window.zainDeleteItem = function () {
    var _ref16 = _asyncToGenerator(_regenerator().m(function _callee25(id, request) {
      var response, value, _iterator19, _step19, row, _t28;
      return _regenerator().w(function (_context28) {
        while (1) switch (_context28.p = _context28.n) {
          case 0:
            deletingItems.add(String(id));
            refreshItemStructure();
            _context28.p = 1;
            _context28.n = 2;
            return request();
          case 2:
            response = _context28.v;
            _context28.n = 3;
            return response.clone().json();
          case 3:
            value = _context28.v;
            if (!(!response.ok || value.msg === 'error')) {
              _context28.n = 4;
              break;
            }
            throw Error(value.error || 'تعذر حذف العنصر');
          case 4:
            return _context28.a(2, response);
          case 5:
            _context28.p = 5;
            _t28 = _context28.v;
            deletingItems.delete(String(id));
            _iterator19 = _createForOfIteratorHelper(cards());
            try {
              for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
                row = _step19.value;
                if (row.id === String(id)) row.card.removeAttribute('data-zain-deleting');
              }
            } catch (err) {
              _iterator19.e(err);
            } finally {
              _iterator19.f();
            }
            notice = 'لم يكتمل الحذف: ' + _t28.message;
            render([]);
            return _context28.a(2, new Response(JSON.stringify({
              msg: 'error'
            }), {
              status: 500,
              headers: {
                'Content-Type': 'application/json'
              }
            }));
        }
      }, _callee25, null, [[1, 5]]);
    }));
    return function (_x24, _x25) {
      return _ref16.apply(this, arguments);
    };
  }();
  var structureTimer;
  new MutationObserver(records => {
    if (!records.some(record => Array.from(record.addedNodes).concat(Array.from(record.removedNodes)).some(node => node.nodeType === 1 && !(node.closest && node.closest('.zain-section-picker'))))) return;
    clearTimeout(structureTimer);
    structureTimer = setTimeout(refreshItemStructure, 50);
  }).observe(document.body, {
    childList: true,
    subtree: true
  });
  setInterval(refreshItemStructure, 1000);
  window.addEventListener('focus', () => {
    zainSectionRowsAt = 0;
    refreshItemStructure();
    nextPoll = 0;
    poll();
  });
  setInterval(() => {
    ensurePinnedButton();
    enhanceItemTools();
    poll();
  }, 1000);
  poll();
})();
(function () {
  'use strict';

  var host,
    busy = false,
    statusBusy = false,
    lastStatus = 0;
  var activityStyle = document.createElement('style');
  activityStyle.textContent = '#zain-everything-activity{display:flex;align-items:center;min-height:84px;box-sizing:border-box}.zain-current-icon{display:flex;align-items:center;justify-content:center;flex:0 0 34px;width:34px;height:34px;margin-left:18px;box-sizing:border-box;font-size:30px;color:#27c4e5}.zain-current-icon.running{border:4px solid #23465a;border-top-color:#27c4e5;border-right-color:#27c4e5;border-radius:50%;animation:zain-current-spin 1s linear infinite}.zain-current-icon.done{color:#40ca91}.zain-current-icon.error{color:#ffd099}.zain-current-icon.stopped,.zain-current-icon.waiting{color:#9aaec4}.zain-current-copy{min-width:0;flex:1}@keyframes zain-current-spin{to{transform:rotate(360deg)}}';
  document.head.append(activityStyle);
  var pageHref = '/admin/sections?view=automatic-sync';
  var isPage = () => location.pathname === '/admin/sections' && new URLSearchParams(location.search).get('view') === 'automatic-sync';
  var pageStyle = document.createElement('style');
  pageStyle.textContent = 'body.zain-automatic-page .sections-cont>*:not(#zain-everything){display:none!important}body.zain-automatic-page #zain-everything{margin-top:0!important}#zain-automatic-link[aria-current=page]{background:#6865ff;color:white}';
  document.head.append(pageStyle);
  function navigation() {
    document.body.classList.toggle('zain-automatic-page', isPage());
    var source = Array.from(document.querySelectorAll('a[href]')).find(a => a.getAttribute('href') === '/admin/sections' && !a.closest('.sections-cont'));
    if (!source) return;
    var link = document.getElementById('zain-automatic-link');
    if (!link) {
      link = source.cloneNode(false);
      link.id = 'zain-automatic-link';
      link.href = pageHref;
      link.onclick = e => {
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        if (location.pathname + location.search !== pageHref) {
          history.pushState({
            key: Date.now().toString(36)
          }, '', pageHref);
          dispatchEvent(new PopStateEvent('popstate', {
            state: history.state
          }));
        }
        mount();
      };
      var icon = document.createElement('div');
      icon.className = 'icon';
      icon.textContent = '⟳';
      var label = document.createElement('div');
      label.className = 'title';
      label.textContent = 'المزامنة التلقائية';
      link.append(icon, label);
      source.insertAdjacentElement('afterend', link);
    }
    link.classList.toggle('selected', isPage());
    if (isPage()) {
      link.setAttribute('aria-current', 'page');
      source.classList.remove('selected');
    } else {
      link.removeAttribute('aria-current');
      if (location.pathname === '/admin/sections') source.classList.add('selected');
    }
  }
  function api(_x26, _x27) {
    return _api2.apply(this, arguments);
  }
  function _api2() {
    _api2 = _asyncToGenerator(_regenerator().m(function _callee36(action, body) {
      var r, value;
      return _regenerator().w(function (_context40) {
        while (1) switch (_context40.n) {
          case 0:
            _context40.n = 1;
            return fetch('/admin/api/' + action, _objectSpread({
              credentials: 'same-origin',
              cache: 'no-store'
            }, body ? {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(body)
            } : {}));
          case 1:
            r = _context40.v;
            _context40.n = 2;
            return r.json();
          case 2:
            value = _context40.v;
            if (r.ok) {
              _context40.n = 3;
              break;
            }
            throw Error(value.error || 'تعذر الطلب');
          case 3:
            return _context40.a(2, value);
        }
      }, _callee36);
    }));
    return _api2.apply(this, arguments);
  }
  function mount() {
    return _mount.apply(this, arguments);
  }
  function _mount() {
    _mount = _asyncToGenerator(_regenerator().m(function _callee38() {
      var _host2;
      var target, _host, data, title, activityBox, dash, fields, field, modeLabel, modeSelect, _i7, _arr7, _arr7$_i, value, text, option, note, everythingNote, showMode, selected, allLabel, allBox, syncAll, _iterator39, _step39, root, label, box, message, payload, _loop11, _i9, _arr9, live, missing, log, _t39;
      return _regenerator().w(function (_context43) {
        while (1) switch (_context43.p = _context43.n) {
          case 0:
            navigation();
            target = isPage() ? document.querySelector('.sections-cont') : null;
            if (target) {
              _context43.n = 1;
              break;
            }
            (_host = host) === null || _host === void 0 || _host.remove();
            host = null;
            return _context43.a(2);
          case 1:
            if (!((_host2 = host) !== null && _host2 !== void 0 && _host2.isConnected || busy)) {
              _context43.n = 2;
              break;
            }
            return _context43.a(2);
          case 2:
            busy = true;
            _context43.p = 3;
            payload = function _payload() {
              return {
                mode: modeSelect.value,
                enabled: fields.enabled.checked,
                address: fields.address.value,
                username: fields.username.value,
                password: fields.password.value,
                intervalSeconds: Number(fields.intervalSeconds.value),
                roots: selected.filter(r => r.box.checked).map(r => r.id)
              };
            };
            showMode = function _showMode() {
              var direct = modeSelect.value === 'filesystem';
              for (var _i8 = 0, _arr8 = ['address', 'username', 'password', 'intervalSeconds']; _i8 < _arr8.length; _i8++) {
                var _key3 = _arr8[_i8];
                fields[_key3].parentElement.style.display = direct || modeSelect.value === 'hybrid' && _key3 === 'intervalSeconds' ? 'none' : 'block';
              }
              note.textContent = direct ? 'تراقب الاستراحة المسارات المحددة مباشرة باستخدام FileSystemWatcher. أول تهيئة تسجل الموجود دون اعتباره جديدًا. تحفظ المتابعة. بعد «إيقاف المراجعات الحالية واعتماد السابق» تراجع إشعارات التغييرات فقط دون مراجعة يومية شاملة؛ التغييرات أثناء انقطاع المراقب قد تحتاج فحصًا يدويًا. لا يلزم Everything. يعمل خيار واحد فقط بعد الحفظ.' : modeSelect.value === 'hybrid' ? 'يبدأ مراقب التغييرات أولًا، ثم يأخذ المرجع من Everything دون رفع القديم. تحفظ الإضافات أثناء التهيئة وتراجع مجلداتها بعد اكتمال المرجع. مراجعة احتياطية يومية للفهرس على صفحات محدودة؛ لا مسح دوري شامل للأقراص. يجب أن تكون المسارات مفهرسة في Everything.' : everythingNote;
            };
            field = function _field(key, label, type, value) {
              var line = document.createElement('label'),
                input = document.createElement('input');
              line.style.cssText = 'display:block;margin:12px 0';
              line.append(document.createTextNode(label + ' '));
              input.type = type;
              input.name = key;
              if (type === 'checkbox') input.checked = !!value;else input.value = value || '';
              input.style.cssText = type === 'checkbox' ? 'margin:8px' : 'display:block;width:100%;max-width:520px;box-sizing:border-box;padding:9px;margin-top:5px;background:#101523;color:white;border:1px solid #52617a;border-radius:5px';
              if (type === 'password') {
                input.autocomplete = 'new-password';
                input.placeholder = data.passwordSaved ? 'محفوظة؛ اتركها فارغة للاحتفاظ بها' : 'كلمة مرور Everything';
              }
              line.append(input);
              host.append(line);
              fields[key] = input;
            };
            _context43.n = 4;
            return api('everythingStatus');
          case 4:
            data = _context43.v;
            if (target.isConnected) {
              _context43.n = 5;
              break;
            }
            return _context43.a(2);
          case 5:
            host = document.createElement('section');
            host.id = 'zain-everything';
            host.dir = 'rtl';
            host.style.cssText = 'clear:both;background:#182134;border:1px solid #495a75;border-radius:10px;padding:18px;margin-top:20px;color:white';
            title = document.createElement('h3');
            title.textContent = 'المزامنة التلقائية';
            host.append(title);
            activityBox = document.createElement('section');
            activityBox.id = 'zain-everything-activity';
            activityBox.setAttribute('aria-label', 'ما يحدث الآن في المزامنة');
            activityBox.style.cssText = 'padding:12px 14px;margin-bottom:14px;background:#101b2d;border:1px solid #3c627b;border-radius:8px';
            host.append(activityBox);
            dash = document.createElement('section');
            dash.id = 'zain-everything-dashboard';
            dash.style.cssText = 'padding:15px;background:#101523;border-radius:8px';
            host.append(dash);
            fields = {};
            modeLabel = document.createElement('label'), modeSelect = document.createElement('select');
            modeLabel.textContent = 'طريقة المزامنة التلقائية';
            modeLabel.style.cssText = 'display:block;margin:14px 0';
            modeSelect.name = 'syncMode';
            modeSelect.style.cssText = 'display:block;margin-top:8px;padding:10px;background:#101523;color:white;border:1px solid #52617a;border-radius:5px';
            for (_i7 = 0, _arr7 = [['everything', 'Everything — فهرس البرنامج'], ['filesystem', 'FileSystemWatcher — مراقبة مباشرة دون Everything'], ['hybrid', 'Everything + FileSystemWatcher — مرجع سريع ومراقبة التغييرات']]; _i7 < _arr7.length; _i7++) {
              _arr7$_i = _slicedToArray(_arr7[_i7], 2), value = _arr7$_i[0], text = _arr7$_i[1];
              option = document.createElement('option');
              option.value = value;
              option.textContent = text;
              modeSelect.append(option);
            }
            modeSelect.value = data.mode || 'everything';
            modeLabel.append(modeSelect);
            host.append(modeLabel);
            field('enabled', 'تفعيل متابعة الأفلام والحلقات الجديدة', 'checkbox', data.enabled);
            field('address', 'عنوان Everything والمنفذ', 'text', data.address);
            field('username', 'اسم المستخدم', 'text', data.username);
            field('password', 'كلمة المرور', 'password', '');
            field('intervalSeconds', 'الفاصل بين دورات فحص الفهرس بالثواني (30–3600)', 'number', data.intervalSeconds);
            note = document.createElement('p');
            note.textContent = 'استخدم عنوان الشبكة مثل http://192.168.1.153:99. لا يلزم مسار Everything.exe. أول فحص يسجل الموجود فقط، ثم يطلب الخادم قائمة الفيديوهات الحديثة من Everything مرة واحدة ويطابقها محليًا مع المسارات المحددة. مراجعة يومية تستدرك الملفات ذات التواريخ القديمة. يجب أن تطابق مسارات الفهرس مسارات الأقسام. HTTP غير مشفر؛ استخدمه داخل الشبكة.';
            host.append(note);
            everythingNote = note.textContent;
            modeSelect.onchange = showMode;
            showMode();
            selected = [];
            allLabel = document.createElement('label'), allBox = document.createElement('input');
            allBox.type = 'checkbox';
            allLabel.style.cssText = 'display:block;margin:12px 0;font-weight:bold';
            allLabel.append(allBox, document.createTextNode(' تحديد الكل'));
            host.append(allLabel);
            syncAll = () => {
              var count = selected.filter(r => r.box.checked).length;
              allBox.checked = selected.length > 0 && count === selected.length;
              allBox.indeterminate = count > 0 && count < selected.length;
            };
            allBox.onchange = () => {
              selected.forEach(r => r.box.checked = allBox.checked);
              syncAll();
            };
            _iterator39 = _createForOfIteratorHelper(data.available);
            try {
              for (_iterator39.s(); !(_step39 = _iterator39.n()).done;) {
                root = _step39.value;
                label = document.createElement('label'), box = document.createElement('input');
                box.type = 'checkbox';
                box.checked = data.roots.includes(root.id);
                label.style.cssText = 'display:block;margin:8px 0;overflow-wrap:anywhere';
                label.append(box, document.createTextNode(' ' + root.name + ' — ' + root.path));
                host.append(label);
                selected.push({
                  id: root.id,
                  box
                });
                box.onchange = syncAll;
              }
            } catch (err) {
              _iterator39.e(err);
            } finally {
              _iterator39.f();
            }
            syncAll();
            message = document.createElement('p');
            message.setAttribute('role', 'status');
            message.textContent = data.status.error || data.status.phase;
            _loop11 = _regenerator().m(function _loop11() {
              var _arr9$_i, action, text, button;
              return _regenerator().w(function (_context42) {
                while (1) switch (_context42.n) {
                  case 0:
                    _arr9$_i = _slicedToArray(_arr9[_i9], 2), action = _arr9$_i[0], text = _arr9$_i[1];
                    button = document.createElement('button');
                    button.textContent = text;
                    button.style.cssText = 'padding:10px 18px;border:0;border-radius:18px;background:#218a64;color:white;margin:6px;cursor:pointer';
                    button.onclick = _asyncToGenerator(_regenerator().m(function _callee37() {
                      var result, _t38;
                      return _regenerator().w(function (_context41) {
                        while (1) switch (_context41.p = _context41.n) {
                          case 0:
                            button.disabled = true;
                            _context41.p = 1;
                            _context41.n = 2;
                            return api(action, action === 'acceptPreviousSync' ? {} : payload());
                          case 2:
                            result = _context41.v;
                            message.textContent = result.msg;
                            if (action === 'saveEverything') {
                              fields.password.value = '';
                              fields.password.placeholder = 'محفوظة؛ اتركها فارغة للاحتفاظ بها';
                            }
                            _context41.n = 4;
                            break;
                          case 3:
                            _context41.p = 3;
                            _t38 = _context41.v;
                            message.textContent = _t38.message;
                          case 4:
                            _context41.p = 4;
                            button.disabled = false;
                            return _context41.f(4);
                          case 5:
                            return _context41.a(2);
                        }
                      }, _callee37, null, [[1, 3, 4, 5]]);
                    }));
                    host.append(button);
                  case 1:
                    return _context42.a(2);
                }
              }, _loop11);
            });
            _i9 = 0, _arr9 = [['testEverything', 'اختبار الاتصال'], ['saveEverything', 'حفظ إعدادات المزامنة'], ['acceptPreviousSync', 'إيقاف المراجعات الحالية واعتماد السابق']];
          case 6:
            if (!(_i9 < _arr9.length)) {
              _context43.n = 8;
              break;
            }
            return _context43.d(_regeneratorValues(_loop11()), 7);
          case 7:
            _i9++;
            _context43.n = 6;
            break;
          case 8:
            host.append(message);
            live = document.createElement('p');
            live.id = 'zain-everything-live';
            live.setAttribute('role', 'status');
            host.append(live);
            missing = document.createElement('section');
            missing.id = 'zain-everything-missing';
            missing.style.cssText = 'margin-top:18px;padding-top:12px;border-top:1px solid #495a75';
            host.append(missing);
            log = document.createElement('section');
            log.id = 'zain-everything-events';
            log.style.cssText = 'margin-top:20px;border-top:1px solid #495a75;padding-top:12px';
            host.append(log);
            target.append(host);
            renderActivity(host, data);
            renderDashboard(host, data);
            renderEvents(host, data);
            renderMissing(host, data);
            refreshStatus();
            _context43.n = 10;
            break;
          case 9:
            _context43.p = 9;
            _t39 = _context43.v;
          case 10:
            _context43.p = 10;
            busy = false;
            return _context43.f(10);
          case 11:
            return _context43.a(2);
        }
      }, _callee38, null, [[3, 9, 10, 11]]);
    }));
    return _mount.apply(this, arguments);
  }
  function renderActivity(current, data) {
    var _data$status, _a$current, _a$current2, _a$current3, _a$current4;
    var box = current.querySelector('#zain-everything-activity');
    if (!box) return;
    var a = data.activity || {},
      pending = ((_data$status = data.status) === null || _data$status === void 0 ? void 0 : _data$status.pending) || 0;
    var message = !data.enabled ? 'المزامنة التلقائية متوقفة' : a.paused ? 'بانتظار انتهاء العمل الجاري بالخادم' : ((_a$current = a.current) === null || _a$current === void 0 ? void 0 : _a$current.message) || (pending ? 'بانتظار التحقق ومزامنة ' + pending + ' ملفًا في قائمة الانتظار' : 'بانتظار أول دورة فحص');
    var state = !data.enabled ? 'stopped' : a.paused ? 'waiting' : ((_a$current2 = a.current) === null || _a$current2 === void 0 ? void 0 : _a$current2.stage) === 'error' ? 'error' : a.busy ? 'running' : ['result', 'synced'].includes((_a$current3 = a.current) === null || _a$current3 === void 0 ? void 0 : _a$current3.stage) ? 'done' : 'waiting';
    var signature = JSON.stringify([message, state]);
    if (box.dataset.signature === signature) return;
    box.dataset.signature = signature;
    box.textContent = '';
    var icon = document.createElement('span');
    icon.className = 'zain-current-icon ' + state;
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = state === 'running' ? '' : state === 'done' ? '✓' : state === 'error' ? '!' : state === 'stopped' ? 'Ⅱ' : '…';
    box.append(icon);
    var copy = document.createElement('div');
    copy.className = 'zain-current-copy';
    box.append(copy);
    var title = document.createElement('div');
    title.textContent = 'الحالة الآن';
    title.style.cssText = 'color:#9aaec4;font-size:13px;margin-bottom:6px';
    copy.append(title);
    var now = document.createElement('p');
    now.id = 'zain-everything-now';
    now.setAttribute('role', 'status');
    now.style.cssText = 'margin:0;color:#eef5ff;font-size:16px;font-weight:bold;line-height:1.6;overflow-wrap:anywhere';
    now.textContent = message;
    if (((_a$current4 = a.current) === null || _a$current4 === void 0 ? void 0 : _a$current4.stage) === 'error' && data.enabled && !a.paused) now.style.color = '#ffd099';
    copy.append(now);
  }
  function renderDashboard(current, data) {
    var _box$querySelector;
    var box = current.querySelector('#zain-everything-dashboard');
    if (!box || !data.dashboard) return;
    var d = data.dashboard,
      c = d.counts,
      stamp = v => v ? new Date(v).toLocaleString() : 'لم يسجل بعد',
      open = (_box$querySelector = box.querySelector('details')) === null || _box$querySelector === void 0 ? void 0 : _box$querySelector.open;
    box.textContent = '';
    var add = text => {
      var p = document.createElement('p');
      p.textContent = text;
      box.append(p);
    };
    add('الحالة: ' + (!d.enabled ? 'المتابعة متوقفة' : d.paused ? 'بانتظار العمل الجاري بالخادم' : d.busy ? data.status.phase : d.allReady ? 'اكتملت التهيئة — انتظار دورة المتابعة التالية' : c.waiting > 0 && c.ready + c.waiting === c.total ? 'المراقبة تعمل — اكتملت تهيئة المسارات ذات النتائج؛ توجد مسارات بلا فيديوهات مفهرسة' : 'المتابعة تعمل — لم تكتمل تهيئة جميع المسارات'));
    add('المرجع جاهز: ' + c.ready + ' من ' + c.total + ' — قيد التهيئة: ' + c.initializing + ' — لم تبدأ: ' + c.notStarted + ' — بلا نتائج: ' + c.waiting + ' — أخطاء: ' + c.error);
    add('الجاهز يشمل المسارات التي اكتمل مرجعها حتى إن حدث خطأ اتصال لاحقًا.');
    if (data.mode !== 'everything') add('مراقبات متصلة: ' + d.rows.filter(r => r.watchConnected).length + ' من ' + c.total + ' — مجلدات تنتظر المراجعة: ' + d.rows.reduce((n, r) => n + (r.remainingDirectories || 0), 0));
    if (d.activePath) add('المسار الجاري: ' + d.activePath);
    add('آخر فحص ناجح: ' + stamp(d.lastSuccess) + ' — آخر إضافة ناجحة: ' + stamp(d.lastAddition));
    add('الفحص التالي: ' + (!d.enabled ? 'متوقف' : d.nextCheck <= Date.now() ? 'بانتظار دوره وتوفر الخادم' : stamp(d.nextCheck)));
    var details = document.createElement('details');
    details.open = !!open;
    var summary = document.createElement('summary');
    summary.textContent = 'حالة كل مسار (' + c.total + ')';
    details.append(summary);
    var names = {
      ready: 'جاهز',
      initializing: 'قيد التهيئة',
      notStarted: 'لم يبدأ',
      waiting: 'بانتظار النتائج',
      error: 'تعذر الفحص'
    };
    var _iterator36 = _createForOfIteratorHelper(d.rows),
      _step36;
    try {
      for (_iterator36.s(); !(_step36 = _iterator36.n()).done;) {
        var r = _step36.value;
        var line = document.createElement('p');
        line.style.cssText = 'padding:8px;border-bottom:1px solid #34415a;overflow-wrap:anywhere';
        line.textContent = r.name + ' — ' + r.path + ' — ' + (r.active ? 'يعمل الآن — ' : '') + names[r.state] + ' — المرجع ' + (r.ready ? 'مكتمل' : 'غير مكتمل') + (r.total != null ? ' — تقدم الدورة: ' + r.offset + '/' + r.total : '') + (data.mode === 'hybrid' && !r.ready ? ' — قراءة المرجع ' + (r.referencePass || 1) + ' من 2' : '') + ' — آخر فحص ناجح: ' + stamp(r.lastSuccess) + (data.mode !== 'everything' ? ' — المراقب ' + (r.watchConnected ? 'متصل' : 'يعيد الاتصال') + ' — مجلدات متبقية: ' + (r.remainingDirectories || 0) : '') + (r.error ? ' — ' + r.error : '');
        details.append(line);
      }
    } catch (err) {
      _iterator36.e(err);
    } finally {
      _iterator36.f();
    }
    box.append(details);
  }
  function renderEvents(current, data) {
    var box = current.querySelector('#zain-everything-events');
    if (!box) return;
    var rows = data.events || [],
      key = JSON.stringify(rows);
    if (box.dataset.key === key) return;
    box.dataset.key = key;
    box.textContent = '';
    var title = document.createElement('h3');
    title.textContent = 'سجل المزامنة التلقائية';
    var clear = document.createElement('button');
    clear.type = 'button';
    clear.textContent = 'مسح السجل السابق';
    clear.style.cssText = 'margin-inline-start:10px;padding:6px 12px;background:#9f3f4b;color:white;border:0;border-radius:6px;cursor:pointer';
    clear.onclick = _asyncToGenerator(_regenerator().m(function _callee33() {
      var _t35;
      return _regenerator().w(function (_context37) {
        while (1) switch (_context37.p = _context37.n) {
          case 0:
            clear.disabled = true;
            _context37.p = 1;
            _context37.n = 2;
            return api('clearEverythingEvents', {});
          case 2:
            box.dataset.key = '';
            lastStatus = 0;
            _context37.n = 3;
            return refreshStatus();
          case 3:
            _context37.n = 5;
            break;
          case 4:
            _context37.p = 4;
            _t35 = _context37.v;
            clear.textContent = _t35.message;
          case 5:
            _context37.p = 5;
            clear.disabled = false;
            return _context37.f(5);
          case 6:
            return _context37.a(2);
        }
      }, _callee33, null, [[1, 4, 5, 6]]);
    }));
    box.append(title, clear);
    if (!rows.length) {
      var line = document.createElement('p');
      line.textContent = 'لا توجد أحداث متابعة مسجلة بعد.';
      box.append(line);
    }
    var _iterator37 = _createForOfIteratorHelper(rows),
      _step37;
    try {
      for (_iterator37.s(); !(_step37 = _iterator37.n()).done;) {
        var event = _step37.value;
        var _line = document.createElement('p');
        _line.style.cssText = 'padding:8px;border-bottom:1px solid #34415a;white-space:pre-wrap;overflow-wrap:anywhere';
        _line.textContent = (event.createdAt ? new Date(event.createdAt * 1000).toLocaleString() + ' — ' : '') + event.msg;
        if (['warning', 'error', 'danger'].includes(event.type)) _line.style.color = '#ffd099';
        box.append(_line);
      }
    } catch (err) {
      _iterator37.e(err);
    } finally {
      _iterator37.f();
    }
  }
  function renderMissing(current, data) {
    var box = current.querySelector('#zain-everything-missing');
    if (!box) return;
    box.hidden = data.mode === 'filesystem';
    if (box.hidden) return;
    var rows = data.pathChecks || [],
      empty = rows.filter(r => r.state === 'empty'),
      waiting = rows.filter(r => r.state === 'unchecked').length,
      failed = rows.filter(r => r.state === 'error').length;
    var signature = JSON.stringify([data.enabled, rows]);
    if (box.dataset.signature === signature) return;
    box.dataset.signature = signature;
    box.textContent = '';
    var title = document.createElement('h4');
    title.textContent = 'مسارات بلا نتائج مطابقة للمزامنة في Everything (' + empty.length + ')';
    box.append(title);
    var note = document.createElement('p');
    note.textContent = 'هذه القائمة لا تعني أن المسارات غير مضافة إلى Everything. قد يكون المسار مفهرسًا، لكنه فارغ أو لا يحتوي فيديوهات مطابقة للبحث؛ الألعاب والصوتيات وحدها لا تُعتبر حلقات جديدة. راجع نتائج المسار وصيغته والاستثناءات قبل إضافته مجددًا. الفحص هنا يقرأ فهرس Everything، وتُحفظ آخر نتيجة تحقق بعد إعادة التشغيل.';
    box.append(note);
    if (empty.length) {
      var download = document.createElement('button');
      download.textContent = 'ملف مساعد لإضافة المسارات غير المفهرسة فقط';
      download.style.cssText = 'padding:10px 16px;background:#218a64;color:white;border:0;border-radius:8px;cursor:pointer';
      download.onclick = _asyncToGenerator(_regenerator().m(function _callee34() {
        var result, url, link, _t36;
        return _regenerator().w(function (_context38) {
          while (1) switch (_context38.p = _context38.n) {
            case 0:
              download.disabled = true;
              _context38.p = 1;
              _context38.n = 2;
              return api('exportEverythingFolders', {
                ids: empty.map(r => r.id)
              });
            case 2:
              result = _context38.v;
              url = URL.createObjectURL(new Blob([result.script], {
                type: 'text/plain;charset=utf-8'
              }));
              link = document.createElement('a');
              link.href = url;
              link.download = result.filename;
              document.body.append(link);
              link.click();
              link.remove();
              setTimeout(() => URL.revokeObjectURL(url), 30000);
              download.textContent = 'تم تجهيز الملف؛ شغّله على جهاز Everything';
              _context38.n = 4;
              break;
            case 3:
              _context38.p = 3;
              _t36 = _context38.v;
              download.textContent = _t36.message;
            case 4:
              _context38.p = 4;
              download.disabled = false;
              return _context38.f(4);
            case 5:
              return _context38.a(2);
          }
        }, _callee34, null, [[1, 3, 4, 5]]);
      }));
      box.append(download);
    }
    var summary = document.createElement('p');
    summary.textContent = (!data.enabled ? 'المتابعة متوقفة؛ فعّلها وحدد المسارات واحفظ الإعدادات. ' : '') + 'مسارات محددة: ' + rows.length + ' — بلا نتيجة تحقق محفوظة: ' + waiting + ' — تعذر فحصها: ' + failed;
    box.append(summary);
    if (!empty.length) {
      var text = document.createElement('p');
      text.textContent = waiting || failed ? 'لم يكتمل التحقق من جميع المسارات بعد.' : 'لا توجد مسارات بلا نتائج ضمن آخر الفحوصات المتاحة.';
      box.append(text);
    }
    var _iterator38 = _createForOfIteratorHelper(empty),
      _step38;
    try {
      var _loop10 = function _loop10() {
        var row = _step38.value;
        var line = document.createElement('div');
        line.style.cssText = 'margin:12px 0;padding:10px;background:#101523;border-radius:6px';
        var label = document.createElement('div');
        label.textContent = row.name;
        var input = document.createElement('input');
        input.readOnly = true;
        input.value = row.path;
        input.dir = 'ltr';
        input.setAttribute('aria-label', 'مسار ' + row.name);
        input.style.cssText = 'width:100%;box-sizing:border-box;background:#182134;color:white;padding:8px;border:1px solid #52617a;margin:6px 0';
        input.onclick = () => input.select();
        var copy = document.createElement('button');
        copy.textContent = 'نسخ المسار';
        copy.onclick = _asyncToGenerator(_regenerator().m(function _callee35() {
          var _t37;
          return _regenerator().w(function (_context39) {
            while (1) switch (_context39.p = _context39.n) {
              case 0:
                _context39.p = 0;
                if (!(navigator.clipboard && window.isSecureContext)) {
                  _context39.n = 2;
                  break;
                }
                _context39.n = 1;
                return navigator.clipboard.writeText(row.path);
              case 1:
                _context39.n = 3;
                break;
              case 2:
                input.focus();
                input.select();
                if (document.execCommand('copy')) {
                  _context39.n = 3;
                  break;
                }
                throw Error('copy');
              case 3:
                copy.textContent = 'تم النسخ';
                _context39.n = 5;
                break;
              case 4:
                _context39.p = 4;
                _t37 = _context39.v;
                input.focus();
                input.select();
                copy.textContent = 'المسار محدد؛ اضغط Ctrl+C';
              case 5:
                return _context39.a(2);
            }
          }, _callee35, null, [[0, 4]]);
        }));
        var checked = document.createElement('div');
        checked.textContent = (row.kind === 'series' ? 'لم يُرجع بحث الفيديوهات نتائج مطابقة. ' : 'لم يُرجع بحث هذا المسار نتائج مطابقة. ') + (row.checkedAt ? 'آخر تحقق: ' + new Date(row.checkedAt).toLocaleString() : '');
        line.append(label, input, checked, copy);
        box.append(line);
      };
      for (_iterator38.s(); !(_step38 = _iterator38.n()).done;) {
        _loop10();
      }
    } catch (err) {
      _iterator38.e(err);
    } finally {
      _iterator38.f();
    }
  }
  function refreshStatus() {
    return _refreshStatus.apply(this, arguments);
  }
  function _refreshStatus() {
    _refreshStatus = _asyncToGenerator(_regenerator().m(function _callee39() {
      var _host3;
      var current, _data, s, activityBox, icon, now, _t40;
      return _regenerator().w(function (_context44) {
        while (1) switch (_context44.p = _context44.n) {
          case 0:
            if (!document.hidden) {
              _context44.n = 1;
              break;
            }
            return _context44.a(2);
          case 1:
            if (!(!((_host3 = host) !== null && _host3 !== void 0 && _host3.isConnected) || statusBusy || Date.now() - lastStatus < 2000)) {
              _context44.n = 2;
              break;
            }
            return _context44.a(2);
          case 2:
            statusBusy = true;
            lastStatus = Date.now();
            current = host;
            _context44.p = 3;
            _context44.n = 4;
            return api('everythingStatus');
          case 4:
            _data = _context44.v;
            if (!(current !== host || !current.isConnected)) {
              _context44.n = 5;
              break;
            }
            return _context44.a(2);
          case 5:
            renderActivity(current, _data);
            renderDashboard(current, _data);
            renderMissing(current, _data);
            renderEvents(current, _data);
            s = _data.status || {};
            current.querySelector('#zain-everything-live').textContent = 'الحالة: ' + (_data.enabled ? s.error || s.phase : 'المتابعة متوقفة') + (s.path ? ' — ' + s.path : '') + (s.total != null ? ' — نتائج الفهرس المقروءة: ' + (s.offset || 0) + ' من ' + s.total : '') + ' — إضافات مكتملة: ' + (s.added || 0) + ' — بانتظار الإضافة: ' + (s.pending || 0);
            _context44.n = 7;
            break;
          case 6:
            _context44.p = 6;
            _t40 = _context44.v;
            if (current === host && current.isConnected) {
              current.querySelector('#zain-everything-live').textContent = 'تعذر تحديث حالة المتابعة؛ ستعاد المحاولة';
              activityBox = current.querySelector('#zain-everything-activity');
              if (activityBox) delete activityBox.dataset.signature;
              icon = current.querySelector('.zain-current-icon');
              if (icon) {
                icon.className = 'zain-current-icon error';
                icon.textContent = '!';
              }
              now = current.querySelector('#zain-everything-now');
              if (now) now.textContent = 'تعذر تحديث الحالة من الخادم؛ ستعاد المحاولة';
            }
          case 7:
            _context44.p = 7;
            statusBusy = false;
            return _context44.f(7);
          case 8:
            return _context44.a(2);
        }
      }, _callee39, null, [[3, 6, 7, 8]]);
    }));
    return _refreshStatus.apply(this, arguments);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      lastStatus = 0;
      mount();
      refreshStatus();
    }
  });
  addEventListener('popstate', () => {
    mount();
    refreshStatus();
  });
  setInterval(() => {
    mount();
    refreshStatus();
  }, 2000);
  mount();
})();