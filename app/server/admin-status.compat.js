function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(typeof e + " is not iterable"); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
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
(function () {
  'use strict';

  var creating = false,
    box;
  var sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  function status(message) {
    if (!box || !document.documentElement.contains(box)) {
      box = document.createElement('div');
      box.id = 'zain-backup-download';
      box.dir = 'rtl';
      box.setAttribute('role', 'status');
      box.style.cssText = 'position:relative;margin:10px 0;padding:12px 16px;background:#202a40;border:1px solid #536581;border-radius:8px;color:white;font:14px Arial;line-height:1.8';
      var page = document.querySelector('.backups-cont'),
        top = document.querySelector('.topbar-cont');
      if (page) page.prepend(box);else if (top) top.parentNode.insertBefore(box, top.nextSibling);else document.body.append(box);
    }
    box.textContent = message;
    return box;
  }
  function api(_x) {
    return _api.apply(this, arguments);
  }
  function _api() {
    _api = _asyncToGenerator(_regenerator().m(function _callee(action, method = 'GET') {
      var control, timer, response, data;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            control = new AbortController(), timer = setTimeout(() => control.abort(), 12000);
            _context.p = 1;
            _context.n = 2;
            return fetch('/admin/api/' + action, {
              method,
              credentials: 'same-origin',
              cache: 'no-store',
              signal: control.signal
            });
          case 2:
            response = _context.v;
            _context.n = 3;
            return response.json();
          case 3:
            data = _context.v;
            if (!(!response.ok || data.msg === 'error' || data.msg === 'login')) {
              _context.n = 4;
              break;
            }
            throw Error(data.error || (response.status === 401 ? 'سجّل الدخول إلى لوحة التحكم ثم حاول مجددًا' : 'تعذر إنشاء النسخة الاحتياطية'));
          case 4:
            return _context.a(2, data);
          case 5:
            _context.p = 5;
            clearTimeout(timer);
            return _context.f(5);
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[1,, 5, 6]]);
    }));
    return _api.apply(this, arguments);
  }
  function createBackup(_x2) {
    return _createBackup.apply(this, arguments);
  }
  function _createBackup() {
    _createBackup = _asyncToGenerator(_regenerator().m(function _callee2(button, mode = 'quick') {
      var disabled, started, expires, result, job, panel, link, _t, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            if (!creating) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            creating = true;
            disabled = button.disabled;
            button.disabled = true;
            button.setAttribute('aria-busy', 'true');
            status(mode === 'full' ? 'جار تجهيز ZIP كامل يشمل القاعدة والصور والوسائط…' : 'جار تجهيز ZIP سريع للقاعدة والإعدادات دون الصور…');
            _context2.p = 2;
            _context2.n = 3;
            return api('saveDatabase?background=1&mode=' + encodeURIComponent(mode), 'POST');
          case 3:
            started = _context2.v;
            expires = Date.now() + 16 * 60 * 1000;
          case 4:
            if (!(Date.now() < expires)) {
              _context2.n = 14;
              break;
            }
            _context2.n = 5;
            return sleep(2000);
          case 5:
            result = void 0;
            _context2.p = 6;
            _context2.n = 7;
            return api('backupStatus?jobId=' + encodeURIComponent(started.jobId));
          case 7:
            result = _context2.v;
            _context2.n = 10;
            break;
          case 8:
            _context2.p = 8;
            _t = _context2.v;
            if (!(_t.name === 'AbortError' || _t instanceof TypeError)) {
              _context2.n = 9;
              break;
            }
            status('تأخر الاتصال؛ ما زالت متابعة النسخ جارية، لا تبدأ نسخة أخرى.');
            return _context2.a(3, 4);
          case 9:
            throw _t;
          case 10:
            job = result.job;
            if (job) {
              _context2.n = 11;
              break;
            }
            throw Error('تعذر متابعة النسخة؛ راجع قائمة النسخ المحلية أو أعد المحاولة.');
          case 11:
            if (!(job.status === 'failed')) {
              _context2.n = 12;
              break;
            }
            throw Error(job.error || 'تعذر تجهيز النسخة الاحتياطية');
          case 12:
            if (!(job.status !== 'completed')) {
              _context2.n = 13;
              break;
            }
            status('النسخ الاحتياطي جارٍ — ' + (job.phase || 'تجهيز النسخة') + (job.total > 0 ? ' — تقدم المرحلة ' + Math.floor(job.current * 100 / job.total) + '%' : ''));
            return _context2.a(3, 4);
          case 13:
            panel = status('اكتملت النسخة المضغوطة (' + (Number(job.size) / 1024 / 1024).toLocaleString('ar', {
              maximumFractionDigits: 2
            }) + ' ميجابايت، ' + job.fileCount + ' ملفًا). تم طلب تنزيلها؛ إذا لم يبدأ استخدم الرابط التالي. '), link = document.createElement('a');
            link.href = '/admin/api/download/' + encodeURIComponent(job.name);
            link.download = job.name;
            link.textContent = 'تنزيل النسخة مرة أخرى';
            link.style.cssText = 'color:#b7ddff;text-decoration:underline';
            panel.appendChild(link);
            link.click();
            window.dispatchEvent(new CustomEvent('zain-backup-created', {
              detail: {
                name: job.name,
                size: job.size
              }
            }));
            return _context2.a(2);
          case 14:
            throw Error('تأخر تجهيز النسخة؛ راجع قائمة النسخ المحلية وحالة النسخ قبل إعادة المحاولة.');
          case 15:
            _context2.p = 15;
            _t2 = _context2.v;
            status(_t2.name === 'AbortError' ? 'تأخر الرد من الخادم؛ راجع قائمة النسخ المحلية قبل إعادة المحاولة.' : _t2.message);
          case 16:
            _context2.p = 16;
            creating = false;
            button.disabled = disabled;
            button.removeAttribute('aria-busy');
            return _context2.f(16);
          case 17:
            return _context2.a(2);
        }
      }, _callee2, null, [[6, 8], [2, 15, 16, 17]]);
    }));
    return _createBackup.apply(this, arguments);
  }
  var lastJobView = '',
    checkingBackup = false;
  function followBackup() {
    return _followBackup.apply(this, arguments);
  }
  function _followBackup() {
    _followBackup = _asyncToGenerator(_regenerator().m(function _callee3() {
      var r, j, key, panel, a, _t3;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            if (!document.hidden) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2);
          case 1:
            if (!(creating || checkingBackup || !/^\/admin(?:\/|$)/.test(location.pathname))) {
              _context3.n = 2;
              break;
            }
            return _context3.a(2);
          case 2:
            checkingBackup = true;
            _context3.p = 3;
            _context3.n = 4;
            return api('backupStatus');
          case 4:
            r = _context3.v;
            j = r.job;
            if (j) {
              _context3.n = 5;
              break;
            }
            return _context3.a(2);
          case 5:
            key = JSON.stringify(j);
            if (!(key === lastJobView && box && box.isConnected)) {
              _context3.n = 6;
              break;
            }
            return _context3.a(2);
          case 6:
            lastJobView = key;
            if (j.status === 'running') {
              status('النسخ الاحتياطي جارٍ — ' + (j.phase || 'تجهيز الملفات') + (j.total > 0 ? ' — تقدم المرحلة ' + Math.floor(j.current * 100 / j.total) + '%' : ''));
            } else if (j.status === 'failed') {
              status('فشل النسخ الاحتياطي: ' + j.error);
            } else if (j.status === 'completed') {
              panel = status('اكتمل حفظ النسخة الاحتياطية — ' + (j.size / 1048576).toFixed(2) + ' ميجابايت. '), a = document.createElement('a');
              a.textContent = 'تنزيل النسخة';
              a.href = '/admin/api/download/' + encodeURIComponent(j.name);
              a.style.color = '#b7ddff';
              panel.appendChild(a);
            }
            _context3.n = 8;
            break;
          case 7:
            _context3.p = 7;
            _t3 = _context3.v;
          case 8:
            _context3.p = 8;
            checkingBackup = false;
            return _context3.f(8);
          case 9:
            return _context3.a(2);
        }
      }, _callee3, null, [[3, 7, 8, 9]]);
    }));
    return _followBackup.apply(this, arguments);
  }
  setInterval(followBackup, 3000);
  followBackup();
  function backupChoices() {
    if (location.pathname.replace(/\/$/, '') !== '/admin/backups' || document.getElementById('zain-backup-choices')) return;
    var host = document.querySelector('.backups-cont');
    if (!host) return;
    var panel = document.createElement('div');
    panel.id = 'zain-backup-choices';
    panel.dir = 'rtl';
    panel.style.cssText = 'padding:16px;margin:12px 0;background:#202a40;border-radius:10px;color:white';
    var note = document.createElement('p');
    note.textContent = 'النسخ التلقائي عند تفعيله: نسخة سريعة يوميًا مع الاحتفاظ بأحدث 10 نسخ تلقائية. النسخ اليدوية لا تُحذف تلقائيًا. استعادة النسخة السريعة تحافظ على الصور الموجودة.';
    panel.appendChild(note);
    var _loop = function _loop() {
      var mode = _arr[_i];
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = mode === 'quick' ? 'نسخة ZIP سريعة — القاعدة والإعدادات' : 'نسخة ZIP كاملة — تشمل الصور والوسائط';
      b.style.cssText = 'background:#348858;color:white;border:0;border-radius:8px;margin:6px;padding:12px;cursor:pointer';
      b.onclick = () => createBackup(b, mode);
      panel.appendChild(b);
    };
    for (var _i = 0, _arr = ['quick', 'full']; _i < _arr.length; _i++) {
      _loop();
    }
    host.prepend(panel);
  }
  setInterval(backupChoices, 1500);
  backupChoices();
  document.addEventListener('click', event => {
    if (!/^\/admin(?:\/|$)/.test(location.pathname) || event.button !== 0) return;
    var anchor = event.target.closest && event.target.closest('a[href]'),
      button = event.target.closest && event.target.closest('button');
    var control;
    if (anchor) {
      try {
        var url = new URL(anchor.href, location.href);
        if (url.origin === location.origin && url.pathname === '/admin/api/backupNow') control = anchor.querySelector('button') || anchor;
      } catch (_unused) {}
    }
    if (!control && button && button.closest('.topbar-cont') && button.textContent.trim() === 'حفظ قاعدة البيانات') control = button;
    if (!control) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    createBackup(control);
  }, true);
})();
(function () {
  'use strict';

  if (document.getElementById('zain-sync-status')) return;
  var statusNames = {
    queued: 'في الانتظار',
    running: 'جارية',
    completed: 'اكتملت',
    failed: 'تعذرت',
    partial: 'اكتملت جزئياً',
    cancelled: 'أُوقفت'
  };
  var activeStatuses = new Set(['queued', 'running']);
  var sectionNames = new Map();
  var cards = new Map();
  var lastStates = new Map();
  var firstStatusLoad = true;
  var dismissalKey = 'zain-sync-dismissed';
  var dismissed = false,
    dismissedJobs = new Set(),
    artworkData = {
      stats: {},
      events: []
    };
  try {
    var saved = JSON.parse(sessionStorage.getItem(dismissalKey) || 'null');
    if (saved) {
      dismissed = true;
      dismissedJobs = new Set(saved.jobs || []);
    }
  } catch (_unused3) {}
  function clearDismissal() {
    dismissed = false;
    try {
      sessionStorage.removeItem(dismissalKey);
    } catch (_unused4) {}
  }
  function syncToast(message, good = true) {
    var n = document.getElementById('zain-sync-toast');
    if (!n) {
      n = document.createElement('div');
      n.id = 'zain-sync-toast';
      n.setAttribute('role', 'status');
      n.style.cssText = 'position:fixed;top:24px;left:24px;z-index:2147483647;color:white;padding:14px 22px;border-radius:10px;max-width:430px;font:16px sans-serif;direction:rtl;box-shadow:0 5px 20px #0005';
      document.body.append(n);
    }
    n.style.background = good ? '#318c48' : '#a54936';
    n.textContent = message;
    n.hidden = false;
    clearTimeout(n.hideTimer);
    n.hideTimer = setTimeout(() => n.hidden = true, 7000);
  }
  var cancelling = new Set();
  var number = new Intl.NumberFormat('ar');
  var knownJobs = [];
  var stoppingAll = false;
  var timer;
  var busy = false;
  var disposed = false;
  var expanded = false;
  var namesLoadedAt = 0;
  var lastAnnouncement = '';
  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function count(value) {
    return number.format(Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : 0);
  }
  function bytes(value) {
    var size = Math.max(0, Number(value) || 0);
    var units = ['بايت', 'ك.ب', 'م.ب', 'ج.ب', 'ت.ب'];
    var unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
      size /= 1024;
      unit++;
    }
    return new Intl.NumberFormat('ar', {
      maximumFractionDigits: unit ? 1 : 0
    }).format(size) + ' ' + units[unit];
  }
  function sectionName(id) {
    var _document$getElementB;
    return sectionNames.get(String(id)) || ((_document$getElementB = document.getElementById(String(id))) === null || _document$getElementB === void 0 || (_document$getElementB = _document$getElementB.querySelector('.title')) === null || _document$getElementB === void 0 || (_document$getElementB = _document$getElementB.textContent) === null || _document$getElementB === void 0 ? void 0 : _document$getElementB.trim()) || (id == null ? 'جميع الأقسام' : 'القسم المحدد');
  }
  var host = element('aside');
  host.id = 'zain-sync-status';
  host.dir = 'rtl';
  host.hidden = true;
  for (var _i2 = 0, _Object$entries = Object.entries({
      position: 'fixed',
      left: '12px',
      right: 'auto',
      bottom: '12px',
      top: 'auto',
      margin: '0',
      zIndex: '1000'
    }); _i2 < _Object$entries.length; _i2++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i2], 2),
      key = _Object$entries$_i[0],
      value = _Object$entries$_i[1];
    host.style.setProperty(key === 'zIndex' ? 'z-index' : key, value, 'important');
  }
  host.setAttribute('aria-label', 'متابعة مزامنة استراحة زين');
  var shadow = host.attachShadow({
    mode: 'open'
  });
  var style = element('style');
  style.textContent = `
    :host{position:fixed;left:12px;bottom:12px;z-index:1000;display:block;width:310px;max-width:calc(100vw - 24px);color:#eef0f8;font:16px Arial,sans-serif;direction:rtl;text-align:right;color-scheme:dark}
    :host([hidden]),[hidden]{display:none!important}
    :host([data-expanded]){width:540px}
    *{box-sizing:border-box}
    .panel{background:#182236;border:1px solid #61749b;border-radius:10px;box-shadow:0 5px 20px #0005;overflow:hidden;font-family:Arial,sans-serif;font-size:16px;line-height:1.85}
    button{font:inherit;cursor:pointer;border:1px solid transparent;border-radius:6px;color:inherit;background:#293552}
    button:hover{background:#36446a}
    button:focus-visible,summary:focus-visible{outline:3px solid #a49eff;outline-offset:-3px}
    button:disabled{cursor:wait;opacity:.6}
    .toggle{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;padding:9px 12px;border-radius:0;background:#222e48;text-align:right}
    .header{display:flex;align-items:center;background:#222e48}.header .toggle{flex:1;min-width:0}.close{flex:none;width:28px;height:28px;margin:0 8px 0 10px;padding:0;border:1px solid #8190ad;font:22px Arial;line-height:1;background:#34415c}
    .artwork{margin-top:14px;border-top:1px solid #53627f;padding-top:12px}.artwork h3{font-size:18px;margin:0 0 8px}.artwork progress{display:block;width:100%;height:10px;accent-color:#6f79ff}.artwork-log{max-height:190px;overflow:auto;border-top:1px solid #39455f;margin-top:8px;padding-top:4px}.artwork-entry{font-size:14px;line-height:1.7;margin:6px 0;overflow-wrap:anywhere}.artwork-entry[data-type=warning]{color:#ffdda3}
    .title{font-weight:700}.arrow{font-size:17px}
    .body{max-height:min(65vh,650px);overflow:auto;overscroll-behavior:contain;padding:14px}
    .note{color:#d8e2f5;font-size:15px;margin:0 0 12px}
    .notice{color:#ffdda3;background:#443929;border-radius:5px;padding:7px;margin-bottom:8px;overflow-wrap:anywhere}
    .job{border:1px solid #39455f;border-radius:7px;margin-bottom:9px;padding:9px;background:#151e31}
    .job:last-child{margin-bottom:0}
    .heading{display:flex;gap:7px;justify-content:space-between;align-items:flex-start}
    .name{margin:0;font-size:18px;overflow-wrap:anywhere;font-weight:700}
    .status{white-space:nowrap;font-size:15px;color:#d2cbff}
    .status[data-status="failed"],.error{color:#ffb0af}
    .status[data-status="completed"]{color:#9de2b3}
    .status[data-status="partial"]{color:#ffdda3}
    .stats{color:#eef2fc;font-size:16px;margin:10px 0;white-space:pre-line}
    .cancel{padding:3px 10px;margin:3px 0 6px;background:#513b46}
    summary{cursor:pointer;color:#c5befa;border-radius:4px;padding:3px 0}
    .path{border-top:1px solid #53627f;padding:10px 0;font-size:15px;overflow-wrap:anywhere}
    .path:first-child{margin-top:5px}
    .source,.current{display:block;direction:ltr;text-align:left;color:#b9c7df;unicode-bidi:plaintext;overflow-wrap:anywhere}
    .current{font-size:15px;color:#d5e2ff;background:#10192a;padding:8px;border-radius:5px}
    .error{margin-top:4px;white-space:pre-wrap;overflow-wrap:anywhere}
    .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
    @media(max-width:480px){:host{bottom:8px;left:8px;max-width:calc(100vw - 16px)}.body{max-height:42vh}}
  `;
  var panel = element('div', 'panel');
  var header = element('div', 'header'),
    close = element('button', 'close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق نافذة المزامنة');
  close.title = 'إخفاء النافذة؛ تستمر المزامنة في الخلفية';
  close.onclick = () => {
    dismissed = true;
    dismissedJobs = new Set(knownJobs.map(j => String(j.id || j.jobId)));
    try {
      sessionStorage.setItem(dismissalKey, JSON.stringify({
        jobs: [...dismissedJobs]
      }));
    } catch (_unused5) {}
    host.hidden = true;
  };
  var toggle = element('button', 'toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'zain-sync-body');
  var title = element('span', 'title', 'المزامنة');
  var arrow = element('span', 'arrow', '▴');
  arrow.setAttribute('aria-hidden', 'true');
  toggle.append(title, arrow);
  var body = element('div', 'body');
  body.id = 'zain-sync-body';
  body.hidden = true;
  var note = element('p', 'note', 'الحجم المعروض لما اكتُشف أثناء المسح. تُحفظ النتائج تدريجياً.');
  var notice = element('div', 'notice');
  notice.hidden = true;
  notice.setAttribute('role', 'status');
  var list = element('div');
  var live = element('div', 'sr');
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  body.append(note, notice, list);
  function artworkSection() {
    var root = element('section', 'artwork'),
      heading = element('h3', '', 'مزامنة الصور والأيقونات'),
      state = element('p', 'status'),
      stats = element('p', 'stats'),
      current = element('p'),
      progress = element('progress'),
      log = element('div', 'artwork-log');
    root.setAttribute('aria-label', 'سجل مزامنة الصور والأيقونات');
    state.setAttribute('role', 'status');
    progress.setAttribute('aria-label', 'تقدم تجهيز الصور والأيقونات');
    root.append(heading, state, progress, stats, current, log);
    return {
      root,
      state,
      stats,
      current,
      progress,
      log
    };
  }
  var artworkPanel = artworkSection();
  artworkPanel.root.hidden = true;
  body.append(artworkPanel.root);
  var eventsArtwork = null,
    itemsArtwork = null;
  function paintArtwork(view) {
    var s = artworkData.stats || {},
      events = artworkData.events || [],
      key = JSON.stringify(artworkData);
    view.root.hidden = !view.always && !s.total && !events.length;
    if (view.key === key) return;
    view.key = key;
    view.state.textContent = s.total ? statusNames[s.status] || s.status === 'stopped' && 'أُوقفت' || 'في الانتظار' : events.length ? 'نتائج سابقة' : 'لا توجد مهام صور وأيقونات مسجلة بعد';
    view.state.dataset.status = s.status || '';
    view.progress.hidden = !s.total;
    view.progress.max = Math.max(1, Number(s.total) || 0);
    view.progress.value = Number(s.processed) || 0;
    view.stats.textContent = s.total ? 'تم ' + count(s.processed) + ' من ' + count(s.total) + '؛ المتبقي ' + count(Math.max(0, s.total - s.processed)) + '\nأيقونات جديدة: ' + count(s.created) + ' · صور محفوظة: ' + count(s.postersSaved) + '\nموجودة أو مستبعدة: ' + count(s.skipped) + ' · تعذر: ' + count(s.failed) : '';
    view.current.textContent = s.currentItem ? 'الجاري: ' + s.currentItem + ' — ' + (s.phase || 'تجهيز الصور والأيقونات') : '';
    view.current.hidden = !s.currentItem;
    var scroll = view.log.scrollTop;
    view.log.replaceChildren();
    var _iterator = _createForOfIteratorHelper(events.slice(-50).reverse()),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var event = _step.value;
        var row = element('p', 'artwork-entry');
        row.dataset.type = event.type || '';
        var time = new Date(Number(event.createdAt) * 1000);
        row.textContent = (Number.isFinite(time.getTime()) ? time.toLocaleTimeString('ar') + ' — ' : '') + String(event.msg || '').replace('جارٍ تجهيز أيقونات المجلدات في الخلفية', 'بدأ تجهيز أيقونات المجلدات');
        view.log.append(row);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    view.log.scrollTop = scroll;
  }
  var artworkRevision = '';
  function renderArtwork() {
    var stats = artworkData.stats || {},
      revision = String(stats.runId) + ':' + stats.created;
    if (artworkRevision !== revision) {
      var _stats$updatedIds;
      artworkRevision = revision;
      if ((_stats$updatedIds = stats.updatedIds) !== null && _stats$updatedIds !== void 0 && _stats$updatedIds.length) window.dispatchEvent(new CustomEvent('zain-artwork-updated', {
        detail: {
          ids: stats.updatedIds
        }
      }));
    }
    paintArtwork(artworkPanel);
    var itemsTarget = location.pathname === '/admin/items' && document.querySelector('.items-cont');
    if (itemsTarget) {
      if (!itemsArtwork) {
        itemsArtwork = artworkSection();
        itemsArtwork.always = true;
        itemsArtwork.root.id = 'zain-artwork-items';
        itemsArtwork.root.style.cssText = 'clear:both;direction:rtl;background:#182134;border:1px solid #53627f;border-radius:8px;padding:14px;margin:20px 0';
        itemsArtwork.log.style.cssText = 'max-height:260px;overflow:auto';
        itemsArtwork.stats.style.whiteSpace = 'pre-line';
        itemsArtwork.progress.style.width = '100%';
      }
      if (!itemsTarget.contains(itemsArtwork.root)) itemsTarget.append(itemsArtwork.root);
      paintArtwork(itemsArtwork);
    } else {
      var _itemsArtwork;
      (_itemsArtwork = itemsArtwork) === null || _itemsArtwork === void 0 || _itemsArtwork.root.remove();
      itemsArtwork = null;
    }
    var target = location.pathname === '/admin/events' && document.querySelector('#zain-log-artwork');
    if (!target) {
      var _eventsArtwork;
      (_eventsArtwork = eventsArtwork) === null || _eventsArtwork === void 0 || _eventsArtwork.root.remove();
      eventsArtwork = null;
      return;
    }
    if (!eventsArtwork) {
      eventsArtwork = artworkSection();
      eventsArtwork.root.id = 'zain-artwork-events';
      eventsArtwork.root.style.cssText = 'position:static;border-top:1px solid #53627f;padding:12px 0;margin:12px 0;direction:rtl;overflow-wrap:anywhere';
      eventsArtwork.log.style.cssText = 'max-height:240px;overflow:auto;line-height:1.8';
      eventsArtwork.stats.style.whiteSpace = 'pre-line';
      eventsArtwork.progress.style.cssText = 'width:100%;height:10px';
    }
    var metadata = target.querySelector('#zain-metadata-events');
    if (metadata) {
      if (metadata.nextElementSibling !== eventsArtwork.root) metadata.after(eventsArtwork.root);
    } else if (!target.contains(eventsArtwork.root)) target.prepend(eventsArtwork.root);
    paintArtwork(eventsArtwork);
  }
  var stopAll = element('button', 'stop-all', 'إيقاف المزامنة');
  stopAll.type = 'button';
  stopAll.hidden = true;
  stopAll.style.cssText = 'margin:8px 12px;padding:9px 14px;background:#ad4249;color:white;font-weight:bold';
  stopAll.onclick = cancelAll;
  var inlineStop = element('button', 'admin-button red', 'إيقاف المزامنة');
  inlineStop.id = 'zain-stop-sync';
  inlineStop.type = 'button';
  inlineStop.title = 'إيقاف مهام مزامنة الأقسام الجارية والمنتظرة مع الاحتفاظ بالنتائج المحفوظة';
  inlineStop.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#ad4249;color:white;border:0;border-radius:20px;padding:10px 18px;margin:5px;font:15px Arial;min-height:38px;cursor:pointer';
  inlineStop.onclick = cancelAll;
  var inlineShow = element('button', 'admin-button', 'عرض سجل المزامنة');
  inlineShow.id = 'zain-show-sync';
  inlineShow.type = 'button';
  inlineShow.style.cssText = 'background:#405982;color:white;border:0;border-radius:18px;padding:8px 14px;margin:5px;cursor:pointer';
  inlineShow.onclick = () => {
    clearDismissal();
    expanded = true;
    host.setAttribute('data-expanded', '');
    body.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    arrow.textContent = '▾';
    render(knownJobs);
  };
  header.append(toggle, close);
  panel.append(header, stopAll, body, live);
  shadow.append(style, panel);
  (document.body || document.documentElement).append(host);
  toggle.addEventListener('click', function () {
    expanded = !expanded;
    host.toggleAttribute('data-expanded', expanded);
    body.hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
    arrow.textContent = expanded ? '▾' : '▴';
  });
  window.addEventListener('zain-sync-requested', event => {
    var _event$detail, _event$detail2, _event$detail3;
    if ((_event$detail = event.detail) !== null && _event$detail !== void 0 && _event$detail.ok) clearDismissal();
    syncToast((_event$detail2 = event.detail) !== null && _event$detail2 !== void 0 && _event$detail2.ok ? event.detail.mode === 'quick' ? 'بدأت المزامنة السريعة؛ جارٍ اكتشاف الجديد فقط' : 'بدأت المزامنة الشاملة؛ جارٍ فحص المسارات' : 'تعذر بدء المزامنة', !!((_event$detail3 = event.detail) !== null && _event$detail3 !== void 0 && _event$detail3.ok));
    expanded = true;
    host.hidden = false;
    body.hidden = false;
    host.setAttribute('data-expanded', '');
    toggle.setAttribute('aria-expanded', 'true');
    title.textContent = 'جار فحص طلب المزامنة…';
    schedule(0);
  });
  function showNotice(message) {
    notice.textContent = message || '';
    notice.hidden = !message;
  }
  function request(_x3, _x4) {
    return _request.apply(this, arguments);
  }
  function _request() {
    _request = _asyncToGenerator(_regenerator().m(function _callee4(url, options) {
      var controller, timeout, response, error, data;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            controller = new AbortController();
            timeout = setTimeout(() => controller.abort(), 8000);
            _context4.p = 1;
            _context4.n = 2;
            return fetch(url, _objectSpread({
              credentials: 'same-origin',
              cache: 'no-store',
              signal: controller.signal,
              redirect: 'error'
            }, options));
          case 2:
            response = _context4.v;
            if (!(response.status === 401 || response.status === 403)) {
              _context4.n = 3;
              break;
            }
            error = new Error('سجّل الدخول لعرض المزامنة');
            error.auth = true;
            throw error;
          case 3:
            _context4.n = 4;
            return response.json();
          case 4:
            data = _context4.v;
            if (!(!response.ok || data.msg === 'error')) {
              _context4.n = 5;
              break;
            }
            throw new Error(data.error || 'تعذر الاتصال بخادم المزامنة');
          case 5:
            return _context4.a(2, data);
          case 6:
            _context4.p = 6;
            clearTimeout(timeout);
            return _context4.f(6);
          case 7:
            return _context4.a(2);
        }
      }, _callee4, null, [[1,, 6, 7]]);
    }));
    return _request.apply(this, arguments);
  }
  function updateStopControls(jobs) {
    var active = jobs.filter(j => activeStatuses.has(j.status)),
      pending = active.some(j => !j.cancelRequested);
    var label = stoppingAll || active.length && !pending ? 'جارٍ الإيقاف…' : 'إيقاف المزامنة';
    for (var _i3 = 0, _arr2 = [stopAll, inlineStop]; _i3 < _arr2.length; _i3++) {
      var button = _arr2[_i3];
      button.disabled = stoppingAll || !pending;
      button.textContent = label;
      button.style.opacity = button.disabled ? '.6' : '1';
    }
    stopAll.hidden = !active.length;
    if (location.pathname === '/admin/sections') {
      var cont = document.querySelector('.sections-cont');
      if (cont && !cont.contains(inlineStop)) cont.append(inlineStop);
    } else inlineStop.remove();
  }
  function cancelAll() {
    return _cancelAll.apply(this, arguments);
  }
  function _cancelAll() {
    _cancelAll = _asyncToGenerator(_regenerator().m(function _callee5() {
      var failures, sent, data, pending, _iterator4, _step4, job, message, _t4, _t5, _t6;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            if (!stoppingAll) {
              _context5.n = 1;
              break;
            }
            return _context5.a(2);
          case 1:
            stoppingAll = true;
            updateStopControls(knownJobs);
            failures = 0, sent = 0;
            _context5.p = 2;
            _context5.n = 3;
            return request('/admin/api/syncStatus');
          case 3:
            data = _context5.v;
            knownJobs = data.jobs;
            pending = knownJobs.filter(j => activeStatuses.has(j.status) && !j.cancelRequested);
            _iterator4 = _createForOfIteratorHelper(pending);
            _context5.p = 4;
            _iterator4.s();
          case 5:
            if ((_step4 = _iterator4.n()).done) {
              _context5.n = 10;
              break;
            }
            job = _step4.value;
            _context5.p = 6;
            _context5.n = 7;
            return request('/admin/api/cancelSync/' + encodeURIComponent(job.id || job.jobId), {
              method: 'POST'
            });
          case 7:
            job.cancelRequested = true;
            sent++;
            _context5.n = 9;
            break;
          case 8:
            _context5.p = 8;
            _t4 = _context5.v;
            failures++;
          case 9:
            _context5.n = 5;
            break;
          case 10:
            _context5.n = 12;
            break;
          case 11:
            _context5.p = 11;
            _t5 = _context5.v;
            _iterator4.e(_t5);
          case 12:
            _context5.p = 12;
            _iterator4.f();
            return _context5.f(12);
          case 13:
            message = failures ? 'تعذر إيقاف بعض المهام؛ أعد المحاولة.' : sent ? 'أُرسل طلب إيقاف المزامنة. تبقى النتائج المحفوظة متاحة.' : 'لا توجد مزامنة جارية لإيقافها.';
            showNotice(message);
            syncToast(message, !failures);
            _context5.n = 15;
            break;
          case 14:
            _context5.p = 14;
            _t6 = _context5.v;
            showNotice(_t6.message);
            syncToast(_t6.message, false);
          case 15:
            _context5.p = 15;
            stoppingAll = false;
            render(knownJobs);
            if (!busy) schedule(100);
            return _context5.f(15);
          case 16:
            return _context5.a(2);
        }
      }, _callee5, null, [[6, 8], [4, 11, 12, 13], [2, 14, 15, 16]]);
    }));
    return _cancelAll.apply(this, arguments);
  }
  function cancel(_x5) {
    return _cancel.apply(this, arguments);
  }
  function _cancel() {
    _cancel = _asyncToGenerator(_regenerator().m(function _callee6(id) {
      var job, _t7;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.p = _context6.n) {
          case 0:
            if (!cancelling.has(id)) {
              _context6.n = 1;
              break;
            }
            return _context6.a(2);
          case 1:
            cancelling.add(id);
            render(knownJobs);
            showNotice('');
            _context6.p = 2;
            _context6.n = 3;
            return request('/admin/api/cancelSync/' + encodeURIComponent(id), {
              method: 'POST'
            });
          case 3:
            job = knownJobs.find(value => String(value.id || value.jobId) === id);
            if (job) job.cancelRequested = true;
            showNotice('أُرسل طلب الإيقاف. تبقى النتائج التي حُفظت متاحة.');
            _context6.n = 5;
            break;
          case 4:
            _context6.p = 4;
            _t7 = _context6.v;
            showNotice(_t7.name === 'AbortError' ? 'لم يصل تأكيد الإيقاف؛ تُحدّث الحالة تلقائياً.' : _t7.message);
          case 5:
            _context6.p = 5;
            cancelling.delete(id);
            render(knownJobs);
            if (!busy) schedule(100);
            return _context6.f(5);
          case 6:
            return _context6.a(2);
        }
      }, _callee6, null, [[2, 4, 5, 6]]);
    }));
    return _cancel.apply(this, arguments);
  }
  function makeCard(id) {
    var root = element('article', 'job');
    var heading = element('div', 'heading');
    var name = element('h3', 'name');
    var status = element('span', 'status');
    heading.append(name, status);
    var stats = element('div', 'stats');
    var cancelButton = element('button', 'cancel', 'إيقاف المزامنة');
    cancelButton.type = 'button';
    cancelButton.addEventListener('click', () => cancel(id));
    var details = element('details');
    var summary = element('summary');
    var paths = element('div');
    details.append(summary, paths);
    root.append(heading, stats, cancelButton, details);
    return {
      root,
      name,
      status,
      stats,
      cancelButton,
      summary,
      paths,
      pathNodes: new Map()
    };
  }
  function render(jobs) {
    var _artworkData$stats, _artworkData$events, _window$zainPlaceSect, _window, _artworkData$stats2, _artworkData$stats3;
    updateStopControls(jobs);
    renderArtwork();
    var hasArtwork = !!((_artworkData$stats = artworkData.stats) !== null && _artworkData$stats !== void 0 && _artworkData$stats.total) || !!((_artworkData$events = artworkData.events) !== null && _artworkData$events !== void 0 && _artworkData$events.length);
    var sectionsHost = location.pathname === '/admin/sections' && document.querySelector('.sections-cont');
    if (sectionsHost) {
      if (!sectionsHost.contains(inlineShow)) sectionsHost.append(inlineShow);
      inlineShow.hidden = !jobs.length && !hasArtwork;
    } else inlineShow.remove();
    if (location.pathname === '/admin/sections') (_window$zainPlaceSect = (_window = window).zainPlaceSectionActions) === null || _window$zainPlaceSect === void 0 || _window$zainPlaceSect.call(_window);
    if (dismissed && jobs.some(j => !dismissedJobs.has(String(j.id || j.jobId)))) clearDismissal();
    host.hidden = dismissed || !jobs.length && !hasArtwork || !/^\/admin(?:\/|$)/.test(location.pathname);
    if (host.hidden) return;
    var activeCount = jobs.filter(job => activeStatuses.has(job.status)).length;
    var activeKey = jobs.filter(j => activeStatuses.has(j.status)).map(j => j.id || j.jobId).join(',');
    if (activeKey && host.dataset.activeKey !== activeKey) {
      expanded = true;
      body.hidden = false;
      host.setAttribute('data-expanded', '');
      toggle.setAttribute('aria-expanded', 'true');
      arrow.textContent = '▾';
    }
    host.dataset.activeKey = activeKey;
    title.textContent = activeCount ? 'المزامنة · ' + count(activeCount) + ' جارية' : (_artworkData$stats2 = artworkData.stats) !== null && _artworkData$stats2 !== void 0 && _artworkData$stats2.running || (_artworkData$stats3 = artworkData.stats) !== null && _artworkData$stats3 !== void 0 && _artworkData$stats3.queued ? 'مزامنة الصور والأيقونات جارية' : 'نتائج المزامنة · ' + count(jobs.length);
    var announcement = activeCount ? count(activeCount) + ' مهام مزامنة قيد التنفيذ' : 'انتهت مهام المزامنة؛ يمكنك مراجعة النتائج';
    if (announcement !== lastAnnouncement) {
      live.textContent = announcement;
      lastAnnouncement = announcement;
    }
    var present = new Set();
    var sorted = jobs.slice().sort((a, b) => {
      var activeDifference = Number(activeStatuses.has(b.status)) - Number(activeStatuses.has(a.status));
      return activeDifference || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
    sorted.forEach((job, index) => {
      var id = String(job.id || job.jobId || index);
      present.add(id);
      var card = cards.get(id);
      if (!card) {
        card = makeCard(id);
        cards.set(id, card);
      }
      if (list.children[index] !== card.root) list.insertBefore(card.root, list.children[index] || null);
      card.name.textContent = (job.mode === 'quick' ? 'مزامنة سريعة — ' : 'مزامنة شاملة — ') + (job.sectionId == null ? 'جميع الأقسام' : sectionName(job.sectionId));
      card.status.textContent = statusNames[job.status] || 'حالة غير معروفة';
      card.status.dataset.status = String(job.status || '');
      card.stats.textContent = 'الملفات: ' + count(job.files) + (job.mode === 'quick' ? ' · العناصر الجديدة: ' : ' · العناصر المفهرسة: ') + count(job.indexedItems) + '\nالمجلدات المفحوصة: ' + count(job.scannedDirectories) + (job.mode === 'quick' ? ' · دون مراجعة القديم أو الحذف\nتقدم الصور والأيقونات موضح في السجل المنفصل أدناه' : '\nالحجم المكتشف: ' + bytes(job.discoveredBytes));
      card.cancelButton.hidden = !activeStatuses.has(job.status);
      card.cancelButton.disabled = cancelling.has(id) || !!job.cancelRequested;
      card.cancelButton.textContent = card.cancelButton.disabled ? 'جارٍ الإيقاف…' : 'إيقاف المزامنة';
      var paths = Array.isArray(job.paths) ? job.paths : [];
      if (activeStatuses.has(job.status)) card.summary.parentElement.open = true;
      card.summary.textContent = 'المسارات (' + count(paths.length) + ')';
      var currentPaths = new Set();
      paths.forEach((part, pathIndex) => {
        var key = String(part.id || pathIndex);
        currentPaths.add(key);
        var pathNode = card.pathNodes.get(key);
        if (!pathNode) {
          var root = element('div', 'path');
          var name = element('div');
          var source = element('bdi', 'source');
          var stats = element('div');
          var current = element('bdi', 'current');
          var error = element('div', 'error');
          root.append(name, source, stats, current, error);
          pathNode = {
            root,
            name,
            source,
            stats,
            current,
            error
          };
          card.pathNodes.set(key, pathNode);
          card.paths.append(root);
        }
        pathNode.name.textContent = sectionName(part.sectionId) + ' · ' + (statusNames[part.status] || 'حالة غير معروفة');
        pathNode.source.textContent = String(part.path || '');
        pathNode.stats.textContent = count(part.files) + ' ملفات · ' + bytes(part.discoveredBytes) + ' · ' + count(part.indexedItems) + ' عناصر';
        pathNode.current.textContent = part.currentPath ? String(part.currentPath) : '';
        pathNode.current.hidden = !pathNode.current.textContent;
        pathNode.error.textContent = String(part.error || '');
        pathNode.error.hidden = !part.error;
      });
      var _iterator2 = _createForOfIteratorHelper(card.pathNodes),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var _step2$value = _slicedToArray(_step2.value, 2),
            _key = _step2$value[0],
            _value = _step2$value[1];
          if (!currentPaths.has(_key)) {
            _value.root.remove();
            card.pathNodes.delete(_key);
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    });
    var _iterator3 = _createForOfIteratorHelper(cards),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var _step3$value = _slicedToArray(_step3.value, 2),
          id = _step3$value[0],
          card = _step3$value[1];
        if (!present.has(id)) {
          card.root.remove();
          cards.delete(id);
        }
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
  }
  function schedule(delay) {
    clearTimeout(timer);
    if (!disposed) timer = setTimeout(poll, delay);
  }
  function poll() {
    return _poll.apply(this, arguments);
  }
  function _poll() {
    _poll = _asyncToGenerator(_regenerator().m(function _callee7() {
      var authenticationRequired, data, icons, _iterator5, _step5, job, id, previous, sections, _artworkData$stats4, _artworkData$stats5, _t8, _t9, _t0;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            if (!(disposed || busy)) {
              _context7.n = 1;
              break;
            }
            return _context7.a(2);
          case 1:
            if (/^\/admin(?:\/|$)/.test(location.pathname)) {
              _context7.n = 2;
              break;
            }
            host.hidden = true;
            schedule(document.hidden ? 15000 : 2000);
            return _context7.a(2);
          case 2:
            busy = true;
            authenticationRequired = false;
            _context7.p = 3;
            _context7.n = 4;
            return request('/admin/api/syncStatus');
          case 4:
            data = _context7.v;
            if (Array.isArray(data.jobs)) {
              _context7.n = 5;
              break;
            }
            throw new Error('تعذر قراءة حالة المزامنة');
          case 5:
            _context7.p = 5;
            _context7.n = 6;
            return request('/admin/api/folderIconStatus');
          case 6:
            icons = _context7.v;
            if (icons.stats && Array.isArray(icons.events)) artworkData = icons;
            _context7.n = 8;
            break;
          case 7:
            _context7.p = 7;
            _t8 = _context7.v;
            if (!_t8.auth) {
              _context7.n = 8;
              break;
            }
            throw _t8;
          case 8:
            _iterator5 = _createForOfIteratorHelper(data.jobs);
            try {
              for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
                job = _step5.value;
                id = String(job.id || job.jobId), previous = lastStates.get(id);
                if (previous && previous !== job.status && !activeStatuses.has(job.status)) syncToast('المزامنة ' + (statusNames[job.status] || job.status) + ' — ' + count(job.files) + ' ملفات، ' + count(job.indexedItems) + ' عناصر', job.status === 'completed');else if (!firstStatusLoad && !previous && activeStatuses.has(job.status)) syncToast('بدأت مزامنة ' + sectionName(job.sectionId));
                lastStates.set(id, job.status);
              }
            } catch (err) {
              _iterator5.e(err);
            } finally {
              _iterator5.f();
            }
            firstStatusLoad = false;
            knownJobs = data.jobs;
            if (!(knownJobs.length && Date.now() - namesLoadedAt > 60000)) {
              _context7.n = 12;
              break;
            }
            _context7.p = 9;
            _context7.n = 10;
            return request('/admin/api/getAllJustSections');
          case 10:
            sections = _context7.v;
            if (Array.isArray(sections)) {
              sectionNames.clear();
              sections.forEach(section => sectionNames.set(String(section.id), String(section.name || section.id)));
              namesLoadedAt = Date.now();
            }
            _context7.n = 12;
            break;
          case 11:
            _context7.p = 11;
            _t9 = _context7.v;
          case 12:
            showNotice('');
            render(knownJobs);
            _context7.n = 14;
            break;
          case 13:
            _context7.p = 13;
            _t0 = _context7.v;
            if (_t0.auth) {
              authenticationRequired = true;
              host.hidden = true;
              knownJobs = [];
              sectionNames.clear();
              namesLoadedAt = 0;
            } else if (knownJobs.length) {
              showNotice('تعذر تحديث الحالة الآن. آخر نتائج معروضة؛ سنحاول تلقائياً.');
            }
          case 14:
            _context7.p = 14;
            busy = false;
            schedule(document.hidden || authenticationRequired ? 15000 : knownJobs.some(j => activeStatuses.has(j.status)) || (_artworkData$stats4 = artworkData.stats) !== null && _artworkData$stats4 !== void 0 && _artworkData$stats4.running || (_artworkData$stats5 = artworkData.stats) !== null && _artworkData$stats5 !== void 0 && _artworkData$stats5.queued ? 2000 : 5000);
            return _context7.f(14);
          case 15:
            return _context7.a(2);
        }
      }, _callee7, null, [[9, 11], [5, 7], [3, 13, 14, 15]]);
    }));
    return _poll.apply(this, arguments);
  }
  document.addEventListener('visibilitychange', () => {
    if (!busy) schedule(document.hidden ? 15000 : 100);
  });
  window.addEventListener('pagehide', () => {
    disposed = true;
    clearTimeout(timer);
  });
  window.addEventListener('pageshow', () => {
    if (disposed) {
      disposed = false;
      schedule(100);
    }
  });
  schedule(100);
})();
(function () {
  'use strict';

  var panel,
    timer,
    closed = false;
  var labels = {
    queued: 'في الانتظار',
    running: 'جارية',
    completed: 'اكتملت',
    partial: 'اكتملت جزئياً',
    interrupted: 'توقفت بسبب خطأ',
    cancelled: 'أوقفت'
  };
  function poll() {
    return _poll2.apply(this, arguments);
  }
  function _poll2() {
    _poll2 = _asyncToGenerator(_regenerator().m(function _callee0() {
      var eventsList, response, data, summary, empty, stop, _iterator6, _step6, _loop2, _t10, _t11;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.p = _context1.n) {
          case 0:
            _context1.p = 0;
            if (['/admin/events', '/admin/items'].includes(location.pathname)) {
              _context1.n = 1;
              break;
            }
            if (panel) panel.remove();
            panel = null;
            return _context1.a(2);
          case 1:
            eventsList = document.querySelector('#zain-log-metadata');
            if (eventsList) {
              _context1.n = 2;
              break;
            }
            return _context1.a(2);
          case 2:
            _context1.n = 3;
            return fetch('/admin/api/metadataStatus', {
              credentials: 'same-origin',
              cache: 'no-store'
            });
          case 3:
            response = _context1.v;
            if (response.ok) {
              _context1.n = 4;
              break;
            }
            return _context1.a(2);
          case 4:
            _context1.n = 5;
            return response.json();
          case 5:
            data = _context1.v;
            if (!(!Array.isArray(data.jobs) || !eventsList.isConnected)) {
              _context1.n = 6;
              break;
            }
            return _context1.a(2);
          case 6:
            if (!panel) {
              panel = document.createElement('section');
              panel.id = 'zain-metadata-events';
              panel.dir = 'rtl';
              panel.style.cssText = 'position:static;background:transparent;color:inherit;padding:12px 0;margin:0 0 12px;border-bottom:1px solid #39445b;max-width:100%;overflow-wrap:anywhere';
              eventsList.prepend(panel);
            }
            if (!panel.isConnected) eventsList.prepend(panel);
            panel.replaceChildren();
            summary = document.createElement('h3');
            summary.textContent = 'مزامنة بيانات العناصر';
            panel.appendChild(summary);
            if (!data.jobs.length) {
              empty = document.createElement('p');
              empty.textContent = 'لا توجد مهام مزامنة بيانات حالية';
              panel.appendChild(empty);
            }
            if (data.jobs.some(job => ['queued', 'running'].includes(job.status))) {
              stop = document.createElement('button');
              stop.textContent = 'إلغاء جميع مهام مزامنة البيانات';
              stop.style.cssText = 'background:#cf303d;color:white;border:0;border-radius:6px;padding:10px 18px;font-weight:bold;cursor:pointer';
              stop.onclick = _asyncToGenerator(_regenerator().m(function _callee8() {
                var result, _t1;
                return _regenerator().w(function (_context8) {
                  while (1) switch (_context8.p = _context8.n) {
                    case 0:
                      stop.disabled = true;
                      _context8.p = 1;
                      _context8.n = 2;
                      return fetch('/admin/api/cancelAllMetadata', {
                        method: 'POST',
                        credentials: 'same-origin'
                      });
                    case 2:
                      result = _context8.v;
                      if (result.ok) {
                        _context8.n = 3;
                        break;
                      }
                      throw Error('تعذر إلغاء المزامنة');
                    case 3:
                      poll();
                      _context8.n = 5;
                      break;
                    case 4:
                      _context8.p = 4;
                      _t1 = _context8.v;
                      stop.textContent = _t1.message;
                      stop.disabled = false;
                    case 5:
                      return _context8.a(2);
                  }
                }, _callee8, null, [[1, 4]]);
              }));
              panel.appendChild(stop);
            }
            _iterator6 = _createForOfIteratorHelper(data.jobs.slice(-5).reverse());
            _context1.p = 7;
            _loop2 = _regenerator().m(function _loop2() {
              var job, row, cancel, _iterator7, _step7, error, line;
              return _regenerator().w(function (_context0) {
                while (1) switch (_context0.n) {
                  case 0:
                    job = _step6.value;
                    row = document.createElement('p');
                    row.textContent = (labels[job.status] || job.status) + ' — ' + job.completed + ' محفوظ، ' + job.failed + ' تعذر، من ' + job.total;
                    panel.appendChild(row);
                    if (['queued', 'running'].includes(job.status)) {
                      cancel = document.createElement('button');
                      cancel.textContent = 'إلغاء المزامنة';
                      cancel.style.cssText = 'background:#ad4c4c;color:white;border:0;border-radius:18px;padding:8px 18px;cursor:pointer';
                      cancel.onclick = _asyncToGenerator(_regenerator().m(function _callee9() {
                        return _regenerator().w(function (_context9) {
                          while (1) switch (_context9.n) {
                            case 0:
                              _context9.n = 1;
                              return fetch('/admin/api/cancelMetadata/' + encodeURIComponent(job.id), {
                                method: 'POST',
                                credentials: 'same-origin'
                              });
                            case 1:
                              poll();
                            case 2:
                              return _context9.a(2);
                          }
                        }, _callee9);
                      }));
                      panel.appendChild(cancel);
                    }
                    _iterator7 = _createForOfIteratorHelper(job.errors || []);
                    try {
                      for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
                        error = _step7.value;
                        line = document.createElement('p');
                        line.textContent = (error.name || error.id) + ': ' + error.error;
                        panel.appendChild(line);
                      }
                    } catch (err) {
                      _iterator7.e(err);
                    } finally {
                      _iterator7.f();
                    }
                  case 1:
                    return _context0.a(2);
                }
              }, _loop2);
            });
            _iterator6.s();
          case 8:
            if ((_step6 = _iterator6.n()).done) {
              _context1.n = 10;
              break;
            }
            return _context1.d(_regeneratorValues(_loop2()), 9);
          case 9:
            _context1.n = 8;
            break;
          case 10:
            _context1.n = 12;
            break;
          case 11:
            _context1.p = 11;
            _t10 = _context1.v;
            _iterator6.e(_t10);
          case 12:
            _context1.p = 12;
            _iterator6.f();
            return _context1.f(12);
          case 13:
            _context1.n = 15;
            break;
          case 14:
            _context1.p = 14;
            _t11 = _context1.v;
          case 15:
            _context1.p = 15;
            if (!closed) timer = setTimeout(poll, 3000);
            return _context1.f(15);
          case 16:
            return _context1.a(2);
        }
      }, _callee0, null, [[7, 11, 12, 13], [0, 14, 15, 16]]);
    }));
    return _poll2.apply(this, arguments);
  }
  window.addEventListener('pagehide', () => {
    closed = true;
    clearTimeout(timer);
  });
  poll();
})();
(function () {
  'use strict';

  var panel,
    message,
    timer,
    stopped = false,
    last,
    dismissed = '';
  var key = 'zain-restore-dismissed';
  try {
    dismissed = sessionStorage.getItem(key) || '';
  } catch (_unused8) {}
  var identity = r => String(r.startedAt || r.id || 'legacy-restore');
  function render(r) {
    if (!r) {
      if (panel) panel.hidden = true;
      return;
    }
    last = r;
    var id = identity(r);
    if (id === dismissed) {
      if (panel) panel.hidden = true;
      return;
    }
    if (!panel || !panel.isConnected) {
      panel = document.createElement('div');
      panel.id = 'zain-restore-progress';
      panel.dir = 'rtl';
      panel.style.cssText = 'position:fixed;bottom:16px;left:16px;z-index:2147483000;max-width:min(540px,calc(100vw - 32px));box-sizing:border-box;padding:14px 16px 14px 48px;background:#202a40;color:white;border:2px solid #716aff;border-radius:10px;font:15px Arial;line-height:1.8';
      message = document.createElement('span');
      message.setAttribute('role', 'status');
      var close = document.createElement('button');
      close.type = 'button';
      close.textContent = '×';
      close.setAttribute('aria-label', 'إغلاق إشعار الاستعادة');
      close.title = 'إخفاء الإشعار';
      close.style.cssText = 'position:absolute;top:6px;left:6px;width:26px;height:26px;padding:0;border:1px solid #8190ad;border-radius:5px;background:#34415c;color:white;font:22px Arial;cursor:pointer';
      close.onclick = () => {
        dismissed = identity(last);
        try {
          sessionStorage.setItem(key, dismissed);
        } catch (_unused9) {}
        panel.hidden = true;
      };
      panel.append(message, close);
      document.body.appendChild(panel);
    }
    panel.hidden = false;
    var labels = {
      'restore-apply': 'جار تطبيق ملفات النسخة',
      'legacy-import': 'جار استيراد سجلات المزامنة',
      'legacy-items': 'جار تحميل فهرس المحتويات',
      'catalog-merge': 'جار دمج المكتبة',
      'services': 'جار تشغيل الخدمات',
      'catalog-save': 'جار حفظ قاعدة المكتبة',
      completed: 'اكتملت الاستعادة وتجهيز المكتبة'
    };
    var text = labels[r.phase] || r.message || 'الاستعادة جارية';
    if (r.percent != null) text += ' — تقدم المرحلة ' + r.percent + '%';
    if (r.total > 0) {
      var fmt = n => r.unit === 'bytes' ? (n / 1048576).toFixed(1) + ' MB' : Number(n).toLocaleString() + ' سجل';
      text += ' — تم ' + fmt(r.current || 0) + ' من ' + fmt(r.total) + '؛ المتبقي ' + fmt(Math.max(0, r.total - (r.current || 0)));
    }
    message.textContent = text;
    panel.style.borderColor = r.state === 'failed' ? '#e55555' : r.state === 'completed' ? '#42b777' : '#716aff';
  }
  function poll() {
    return _poll3.apply(this, arguments);
  }
  function _poll3() {
    _poll3 = _asyncToGenerator(_regenerator().m(function _callee1() {
      var response, data, _t12;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.p = _context10.n) {
          case 0:
            if (!stopped) {
              _context10.n = 1;
              break;
            }
            return _context10.a(2);
          case 1:
            _context10.p = 1;
            if (/^\/admin(?:\/|$)/.test(location.pathname)) {
              _context10.n = 2;
              break;
            }
            if (panel) panel.hidden = true;
            return _context10.a(2);
          case 2:
            _context10.n = 3;
            return fetch('/admin/api/backupStatus', {
              credentials: 'same-origin',
              cache: 'no-store'
            });
          case 3:
            response = _context10.v;
            if (!response.ok) {
              _context10.n = 5;
              break;
            }
            _context10.n = 4;
            return response.json();
          case 4:
            data = _context10.v;
            render(data.restore);
            _context10.n = 6;
            break;
          case 5:
            if (response.status === 401 || response.status === 403) {
              if (panel) panel.hidden = true;
            }
          case 6:
            _context10.n = 8;
            break;
          case 7:
            _context10.p = 7;
            _t12 = _context10.v;
            if (last && message && identity(last) !== dismissed) message.textContent = 'انقطع اتصال الخادم؛ انتظار عودته لمتابعة الاستعادة. آخر حالة: ' + (last.message || last.phase);
          case 8:
            _context10.p = 8;
            if (!stopped) timer = setTimeout(poll, document.hidden ? 15000 : last && ['completed', 'failed'].includes(last.state) ? 5000 : 2000);
            return _context10.f(8);
          case 9:
            return _context10.a(2);
        }
      }, _callee1, null, [[1, 7, 8, 9]]);
    }));
    return _poll3.apply(this, arguments);
  }
  window.addEventListener('pagehide', () => {
    stopped = true;
    clearTimeout(timer);
  });
  window.addEventListener('pageshow', () => {
    if (stopped) {
      stopped = false;
      poll();
    }
  });
  poll();
})();
(function () {
  'use strict';

  var categories = [['system', 'سجل الاستراحة والنظام'], ['users', 'سجل المستخدمين'], ['content', 'سجل مزامنة المحتوى والأقسام'], ['metadata', 'سجل بيانات المحتوى والترجمة'], ['artwork', 'سجل الصور والأيقونات'], ['backup', 'سجل النسخ الاحتياطي والاستعادة'], ['trailer', 'سجل تحميل الإعلانات'], ['broadcast', 'سجل البث المباشر']];
  var host = null,
    busy = false;
  function category(event) {
    var kind = String(event.utype || 'system'),
      message = String(event.msg || '');
    if (kind === 'users' || kind === 'user') return 'users';
    if (categories.some(pair => pair[0] === kind) && kind !== 'system') return kind;
    if (kind === 'scan' || kind === 'sync') return 'content';
    if (/نسخ|نسخة|استرجاع|استعادة|صيانة القاعدة/.test(message)) return 'backup';
    if (/أيقون|ايقون|بوستر|صورة|صور/.test(message)) return 'artwork';
    if (/بيانات|ترجم|TMDB|Gemini/.test(message)) return 'metadata';
    if (/إعلان|اعلان|Trailer|trailer/.test(message)) return 'trailer';
    if (/البث/.test(message)) return 'broadcast';
    if (/مزامنة|مزامنه|فحص المسار|فحص المجلد|مسح القسم/.test(message)) return 'content';
    return 'system';
  }
  function refresh() {
    return _refresh.apply(this, arguments);
  }
  function _refresh() {
    _refresh = _asyncToGenerator(_regenerator().m(function _callee10() {
      var itemsPage, view, trailersPage, pageKey, _host, target, visibleCategories, response, events, _iterator8, _step8, _step8$value, id, title, section, heading, rows, _iterator9, _step9, legacy, grouped, _iterator0, _step0, event, _iterator1, _step1, _step1$value, _id, _rows, _view, ordered, key, scroll, empty, _iterator10, _step10, _event, row, date, _t13, _t14;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.p = _context11.n) {
          case 0:
            if (!document.hidden) {
              _context11.n = 1;
              break;
            }
            return _context11.a(2);
          case 1:
            itemsPage = location.pathname === '/admin/items', view = new URLSearchParams(location.search).get('view'), trailersPage = itemsPage && view === 'trailers', pageKey = location.pathname + location.search;
            if (!(itemsPage && view && view !== 'trailers' || !itemsPage && location.pathname !== '/admin/events')) {
              _context11.n = 2;
              break;
            }
            (_host = host) === null || _host === void 0 || _host.remove();
            host = null;
            return _context11.a(2);
          case 2:
            target = document.querySelector(trailersPage ? '#zain-trailer-history-slot' : itemsPage ? '.items-cont' : '.localevents-cont');
            if (!(!target || busy)) {
              _context11.n = 3;
              break;
            }
            return _context11.a(2);
          case 3:
            if (host && (host.parentElement !== target || host.dataset.pageKey !== pageKey)) {
              host.remove();
              host = null;
            }
            visibleCategories = itemsPage ? categories.filter(([id]) => id === (trailersPage ? 'trailer' : 'metadata')) : categories;
            busy = true;
            _context11.p = 4;
            _context11.n = 5;
            return fetch('/admin/api/getAllEvents', {
              credentials: 'same-origin',
              cache: 'no-store'
            });
          case 5:
            response = _context11.v;
            if (response.ok) {
              _context11.n = 6;
              break;
            }
            throw Error('تعذر قراءة السجلات');
          case 6:
            _context11.n = 7;
            return response.json();
          case 7:
            events = _context11.v;
            if (Array.isArray(events)) {
              _context11.n = 8;
              break;
            }
            throw Error('تعذر قراءة السجلات');
          case 8:
            if (!(!target.isConnected || location.pathname + location.search !== pageKey)) {
              _context11.n = 9;
              break;
            }
            return _context11.a(2);
          case 9:
            if (!host || !host.isConnected) {
              host = document.createElement('div');
              host.dataset.pageKey = pageKey;
              host.id = trailersPage ? 'zain-trailer-event-logs' : itemsPage ? 'zain-item-event-logs' : 'zain-separated-events';
              host.dir = 'rtl';
              host.style.cssText = 'clear:both;padding:12px 0';
              _iterator8 = _createForOfIteratorHelper(visibleCategories);
              try {
                for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
                  _step8$value = _slicedToArray(_step8.value, 2), id = _step8$value[0], title = _step8$value[1];
                  section = document.createElement('section'), heading = document.createElement('h2'), rows = document.createElement('div');
                  section.id = 'zain-log-' + id;
                  section.style.cssText = 'background:#182134;border:1px solid #44526a;border-radius:9px;padding:14px;margin:14px 0';
                  heading.textContent = title;
                  heading.style.cssText = 'font-size:19px;margin:0 0 12px';
                  rows.dataset.zainLogRows = id;
                  rows.style.cssText = 'max-height:320px;overflow:auto;line-height:1.8;overflow-wrap:anywhere';
                  section.append(heading, rows);
                  host.append(section);
                }
              } catch (err) {
                _iterator8.e(err);
              } finally {
                _iterator8.f();
              }
              target.append(host);
            }
            _iterator9 = _createForOfIteratorHelper(itemsPage ? [] : target.querySelectorAll('.cont-ev'));
            try {
              for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
                legacy = _step9.value;
                legacy.parentElement.style.display = 'none';
              }
            } catch (err) {
              _iterator9.e(err);
            } finally {
              _iterator9.f();
            }
            grouped = new Map(categories.map(([id]) => [id, []]));
            _iterator0 = _createForOfIteratorHelper(events);
            try {
              for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
                event = _step0.value;
                grouped.get(category(event)).push(event);
              }
            } catch (err) {
              _iterator0.e(err);
            } finally {
              _iterator0.f();
            }
            _iterator1 = _createForOfIteratorHelper(grouped);
            _context11.p = 10;
            _iterator1.s();
          case 11:
            if ((_step1 = _iterator1.n()).done) {
              _context11.n = 15;
              break;
            }
            _step1$value = _slicedToArray(_step1.value, 2), _id = _step1$value[0], _rows = _step1$value[1];
            _view = host.querySelector('[data-zain-log-rows="' + _id + '"]');
            if (_view) {
              _context11.n = 12;
              break;
            }
            return _context11.a(3, 14);
          case 12:
            ordered = _rows.slice().sort((a, b) => Number(b.createdAt) - Number(a.createdAt)), key = JSON.stringify(ordered);
            if (!(_view._key === key)) {
              _context11.n = 13;
              break;
            }
            return _context11.a(3, 14);
          case 13:
            _view._key = key;
            scroll = _view.scrollTop;
            _view.replaceChildren();
            if (!ordered.length) {
              empty = document.createElement('p');
              empty.textContent = 'لا توجد أحداث مسجلة لهذا العمل';
              _view.append(empty);
            }
            _iterator10 = _createForOfIteratorHelper(ordered);
            try {
              for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
                _event = _step10.value;
                row = document.createElement('p'), date = new Date(Number(_event.createdAt) * 1000);
                row.style.cssText = 'margin:7px 0;padding:5px 0;border-bottom:1px solid #303d54';
                if (['error', 'danger', 'warning'].includes(_event.type)) row.style.color = '#ffcca0';
                row.textContent = (Number.isFinite(date.getTime()) ? date.toLocaleString('ar') + ' — ' : '') + String(_event.msg || '');
                _view.append(row);
              }
            } catch (err) {
              _iterator10.e(err);
            } finally {
              _iterator10.f();
            }
            _view.scrollTop = scroll;
          case 14:
            _context11.n = 11;
            break;
          case 15:
            _context11.n = 17;
            break;
          case 16:
            _context11.p = 16;
            _t13 = _context11.v;
            _iterator1.e(_t13);
          case 17:
            _context11.p = 17;
            _iterator1.f();
            return _context11.f(17);
          case 18:
            _context11.n = 20;
            break;
          case 19:
            _context11.p = 19;
            _t14 = _context11.v;
          case 20:
            _context11.p = 20;
            busy = false;
            return _context11.f(20);
          case 21:
            return _context11.a(2);
        }
      }, _callee10, null, [[10, 16, 17, 18], [4, 19, 20, 21]]);
    }));
    return _refresh.apply(this, arguments);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });
  window.addEventListener('popstate', refresh);
  window.addEventListener('focus', refresh);
  setInterval(refresh, 5000);
  refresh();
})();