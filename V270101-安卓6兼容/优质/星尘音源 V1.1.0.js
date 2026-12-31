/* ===== Chrome 44 / Android 6.0 兼容垫片（放在音源代码之前） =====
   只补老 WebView 缺的，现代环境已有的一概不动。 */
if (typeof globalThis === 'undefined') { window.globalThis = window; }
(function () {
  if (!Array.from) {
    Array.from = function (a, fn, th) {
      var r = [], i = 0, it, v;
      if (a == null) throw new TypeError('Array.from requires an array-like object');
      if (typeof Symbol !== 'undefined' && a[Symbol.iterator]) {
        it = a[Symbol.iterator]();
        while (!(v = it.next()).done) r.push(fn ? fn.call(th, v.value, i++) : v.value);
        return r;
      }
      var len = a.length >>> 0;
      for (; i < len; i++) r.push(fn ? fn.call(th, a[i], i) : a[i]);
      return r;
    };
  }
  if (!Array.prototype.includes) {
    Array.prototype.includes = function (v, from) {
      var len = this.length >>> 0, i = from | 0;
      if (i < 0) i = Math.max(len + i, 0);
      for (; i < len; i++) if (this[i] === v || (v !== v && this[i] !== this[i])) return true;
      return false;
    };
  }
  if (!Array.prototype.find) {
    Array.prototype.find = function (fn, th) {
      for (var i = 0, len = this.length >>> 0; i < len; i++)
        if (i in this && fn.call(th, this[i], i, this)) return this[i];
      return undefined;
    };
  }
  if (!Array.prototype.findIndex) {
    Array.prototype.findIndex = function (fn, th) {
      for (var i = 0, len = this.length >>> 0; i < len; i++)
        if (i in this && fn.call(th, this[i], i, this)) return i;
      return -1;
    };
  }
  if (!Array.prototype.flat) {
    Array.prototype.flat = function (depth) {
      var d = depth === undefined ? 1 : depth, out = [];
      (function walk(a, n) {
        for (var i = 0; i < a.length; i++) {
          if (Array.isArray(a[i]) && n > 0) walk(a[i], n - 1); else out.push(a[i]);
        }
      })(this, d);
      return out;
    };
  }
  if (!Array.prototype.flatMap) {
    Array.prototype.flatMap = function (fn, th) {
      var out = [];
      for (var i = 0, len = this.length >>> 0; i < len; i++) {
        if (i in this) {
          var v = fn.call(th, this[i], i, this);
          if (Array.isArray(v)) out.push.apply(out, v); else out.push(v);
        }
      }
      return out;
    };
  }
  if (!Object.entries) {
    Object.entries = function (o) {
      var r = [];
      for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) r.push([k, o[k]]);
      return r;
    };
  }
  if (!Object.values) {
    Object.values = function (o) {
      var r = [];
      for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) r.push(o[k]);
      return r;
    };
  }
  if (!Object.fromEntries) {
    Object.fromEntries = function (entries) {
      var o = {};
      for (var i = 0; i < entries.length; i++) o[entries[i][0]] = entries[i][1];
      return o;
    };
  }
  if (typeof Promise !== 'undefined' && !Promise.any) {
    Promise.any = function (promises) {
      return new Promise(function (resolve, reject) {
        var errs = [], pending = 0, settled = false;
        var list = Array.prototype.slice.call(promises);
        if (!list.length) {
          var e = new Error('All promises were rejected');
          e.name = 'AggregateError'; e.errors = [];
          reject(e); return;
        }
        list.forEach(function (p, i) {
          pending++;
          Promise.resolve(p).then(function (v) {
            if (!settled) { settled = true; resolve(v); }
          }, function (err) {
            errs[i] = err; pending--;
            if (pending === 0 && !settled) {
              var ae = new Error('All promises were rejected');
              ae.name = 'AggregateError'; ae.errors = errs;
              reject(ae);
            }
          });
        });
      });
    };
  }
  if (typeof Promise !== 'undefined' && Promise.prototype && !Promise.prototype.finally) {
    Promise.prototype.finally = function (fn) {
      var C = this.constructor;
      return this.then(function (v) { return C.resolve(fn()).then(function () { return v; }); },
        function (e) { return C.resolve(fn()).then(function () { throw e; }); });
    };
  }
})();

function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _regeneratorKeys(e) { var n = Object(e), r = []; for (var t in n) r.unshift(t); return function e() { for (; r.length;) if ((t = r.pop()) in n) return e.value = t, e.done = !1, e; return e.done = !0, e; }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/*
 * @name 星尘音乐源
 * @description 全平台多源音源 · 星尘自研调度内核，多接口竞速、校验、缓存、打分
 * @version 1.1.0
 * @base 星尘音乐源·终章 1.1.0 (2026-11-15)
 * @note 竞速调度引擎统一接口池 std_* 子源并发择优，自动降级、宿主与后缀校验、体积防伪
 */
var _globalThis$lx = globalThis.lx,
  EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
  request = _globalThis$lx.request,
  on = _globalThis$lx.on,
  send = _globalThis$lx.send;
var XINGCHEN_KEY = '199c87dfb00e56ff8fd604c8adadafcece8f08d490a327ba78067bc1a3736663';
var NKI_KEY = 'ed34917b6e3ca97d609a82e73c82599c176a07a4bcad5f5f7ab4ee95b3fa90ba';
var HYW_KEY = '6C1F-53W0-GRKI-EVFG';
var CUNYU_TOKEN = 'mwu4zgfLyMiYmMzIzdm5mZiYnZbLzwm4';
var MIGU_KEY = '60b0413e3e00aecbd56257f60e803e02';
var IKUN_KEY = 'IKM-P18300001-HBtJk8EzMwCBW1v6-t4';
var IKUN_KEY2 = 'IKM-P79900001-787LKHVGzFxOQFIc-vM';
var CACHE_TTL = 20 * 60 * 1000;
var CACHE_MAX = 300;
var INFLIGHT_MAX = 5;
var PENDING_MAX = 6;
var PENDING_MAX_AGE = 120 * 1000;
var STATS_DECAY = 0.99;
var STATS_LIMIT = 200;
var MIN_SAMPLES = 3;
var NO_SOURCE_TTL = 30 * 60 * 1000;
var PLAY_LEVEL = '320k';
var STRICT_LEVELS = ['master', 'jymaster', 'hires', 'flac24bit', 'flac', 'atmos', 'atmos_plus', 'sky', 'jyeffect'];
var PLAY_TOTAL_TIMEOUT = 8000;
var DOWNLOAD_TOTAL_TIMEOUT = 10000;
var SIZE_PROBE_TIMEOUT = 5000;
var LOG_SUBSOURCE = false;
var STRICT_HOST = false;
var STRICT_SUFFIX = true;
var ENABLE_SIZE_CHECK = true;
var LOG_SIZE_CHECK = true;
var SOURCE_STEP_GAP = 0;
var KW_FALLBACK = {
  tx: true,
  wy: true,
  kg: true,
  mg: true
};
var KW_FALLBACK_DELAY = 500;
var ENABLE_MIGU_MAGIC = true;
var MIGU_REVERSE_RULES = {
  'hires': [{
    re: /\/歌曲下载\/flac\//i,
    to: '/歌曲下载/flac_24bit/',
    ext: '.flac'
  }, {
    re: /\/标清高清\/MP3_(128|320)_16_Stero\//i,
    to: '/歌曲下载/flac_24bit/',
    ext: '.flac'
  }, {
    re: /\/歌曲下载\/MP3_(128|320)_16_Stero\//i,
    to: '/歌曲下载/flac_24bit/',
    ext: '.flac'
  }],
  'flac24bit': [{
    re: /\/歌曲下载\/flac\//i,
    to: '/歌曲下载/flac_24bit/',
    ext: '.flac'
  }, {
    re: /\/标清高清\/MP3_(128|320)_16_Stero\//i,
    to: '/歌曲下载/flac_24bit/',
    ext: '.flac'
  }, {
    re: /\/歌曲下载\/MP3_(128|320)_16_Stero\//i,
    to: '/歌曲下载/flac_24bit/',
    ext: '.flac'
  }],
  'flac': [{
    re: /\/歌曲下载\/flac_24bit\//i,
    to: '/歌曲下载/flac/',
    ext: '.flac'
  }, {
    re: /\/标清高清\/MP3_(128|320)_16_Stero\//i,
    to: '/歌曲下载/flac/',
    ext: '.flac'
  }, {
    re: /\/歌曲下载\/MP3_(128|320)_16_Stero\//i,
    to: '/歌曲下载/flac/',
    ext: '.flac'
  }],
  '320k': [{
    re: /\/歌曲下载\/flac_24bit\//i,
    to: '/标清高清/MP3_320_16_Stero/',
    ext: '.mp3'
  }, {
    re: /\/歌曲下载\/flac\//i,
    to: '/标清高清/MP3_320_16_Stero/',
    ext: '.mp3'
  }, {
    re: /\/标清高清\/MP3_128_16_Stero\//i,
    to: '/标清高清/MP3_320_16_Stero/',
    ext: '.mp3'
  }, {
    re: /\/歌曲下载\/MP3_(128|320)_16_Stero\//i,
    to: '/标清高清/MP3_320_16_Stero/',
    ext: '.mp3'
  }],
  '128k': [{
    re: /\/歌曲下载\/flac_24bit\//i,
    to: '/标清高清/MP3_128_16_Stero/',
    ext: '.mp3'
  }, {
    re: /\/歌曲下载\/flac\//i,
    to: '/标清高清/MP3_128_16_Stero/',
    ext: '.mp3'
  }, {
    re: /\/标清高清\/MP3_320_16_Stero\//i,
    to: '/标清高清/MP3_128_16_Stero/',
    ext: '.mp3'
  }, {
    re: /\/歌曲下载\/MP3_(128|320)_16_Stero\//i,
    to: '/标清高清/MP3_128_16_Stero/',
    ext: '.mp3'
  }],
  'master': [],
  'atmos': [],
  'atmos_plus': []
};
var PLAY_ORDER = {
  tx: ['tx_cy', 'tx_ly', 'tx_yx', 'tx_ht', 'tx_ikun', 'tx_nki', 'tx_tang', 'tx_xhs', 'tx_hyw', 'tx_ikun2', 'tx_zddyr', 'tx_anime'],
  wy: ['wy_cy', 'wy_ikun', 'wy_ikun_key', 'wy_nx', 'wy_hyw', 'wy_ht', 'wy_ht2', 'wy_ht3', 'wy_zddyr', 'wy_qgg', 'wy_nanorocky', 'wy_bugpk', 'wy_xt', 'wy_xtv2', 'wy_ikun2', 'wy_gdstudio', 'wy_anime', 'wy_cy2'],
  kg: ['kg_ht', 'kg_zddyr', 'kg_hyw', 'kg_ikun', 'kg_ikun2', 'kg_anime'],
  kw: ['kw_mobi', 'kw_car', 'kw_zx', 'kw_ht', 'kw_ikun', 'kw_ikun2', 'kw_anime'],
  mg: ['mg_sy', 'mg_wen', 'mg_zddyr', 'mg_zddyr2']
};
var DOWNLOAD_ORDER = {
  tx: {
    master: ['tx_yx', 'tx_ly', 'tx_ht', 'tx_zddyr', 'tx_ikun', 'tx_ikun2', 'tx_anime'],
    atmos_plus: ['tx_ly', 'tx_yx', 'tx_ht', 'tx_ikun', 'tx_ikun2'],
    atmos: ['tx_ly', 'tx_yx', 'tx_ht', 'tx_ikun', 'tx_ikun2', 'tx_anime', 'tx_tang'],
    jyeffect: ['tx_ly'],
    sky: ['tx_ly'],
    hires: ['tx_ly', 'tx_yx', 'tx_ikun', 'tx_ikun2', 'tx_tang'],
    flac24bit: ['tx_ly', 'tx_ht', 'tx_hyw', 'tx_yx', 'tx_ikun', 'tx_ikun2', 'tx_tang'],
    flac: ['tx_ly', 'tx_ht', 'tx_hyw', 'tx_yx', 'tx_ikun', 'tx_ikun2', 'tx_cy', 'tx_tang', 'tx_anime']
  },
  wy: {
    master: ['wy_ikun', 'wy_ikun_key', 'wy_ht', 'wy_ht2', 'wy_ht3', 'wy_nanorocky', 'wy_bugpk', 'wy_ikun2'],
    jymaster: ['wy_ikun', 'wy_ikun_key', 'wy_ht', 'wy_ht2', 'wy_ht3', 'wy_nanorocky', 'wy_bugpk', 'wy_ikun2'],
    atmos: ['wy_nx', 'wy_ht', 'wy_ht2', 'wy_ht3', 'wy_ikun', 'wy_ikun_key', 'wy_nanorocky', 'wy_bugpk', 'wy_ikun2'],
    sky: ['wy_nx', 'wy_ht', 'wy_ht2', 'wy_ht3', 'wy_nanorocky', 'wy_bugpk', 'wy_cy2'],
    jyeffect: ['wy_nx', 'wy_ht', 'wy_ht2', 'wy_ht3', 'wy_nanorocky', 'wy_bugpk'],
    atmos_plus: ['wy_cy', 'wy_nx', 'wy_ht', 'wy_ht2', 'wy_ht3', 'wy_zddyr', 'wy_nanorocky', 'wy_bugpk', 'wy_ikun', 'wy_ikun_key', 'wy_ikun2', 'wy_cy2'],
    hires: ['wy_cy', 'wy_ikun', 'wy_ikun_key', 'wy_nx', 'wy_ht', 'wy_ht2', 'wy_ht3', 'wy_hyw', 'wy_zddyr', 'wy_qgg', 'wy_nanorocky', 'wy_bugpk', 'wy_xt', 'wy_xtv2', 'wy_ikun2'],
    flac24bit: ['wy_cy', 'wy_ikun', 'wy_ikun_key', 'wy_nx', 'wy_ht', 'wy_ht2', 'wy_ht3', 'wy_hyw', 'wy_zddyr', 'wy_qgg', 'wy_nanorocky', 'wy_bugpk', 'wy_xt', 'wy_xtv2', 'wy_ikun2'],
    flac: ['wy_ht', 'wy_ht2', 'wy_ht3', 'wy_nx', 'wy_ikun', 'wy_ikun_key', 'wy_cy', 'wy_hyw', 'wy_zddyr', 'wy_qgg', 'wy_nanorocky', 'wy_bugpk', 'wy_xt', 'wy_xtv2', 'wy_ikun2', 'wy_gdstudio', 'wy_cy2']
  },
  kg: {
    master: ['kg_ht', 'kg_zddyr', 'kg_ikun', 'kg_ikun2', 'kg_anime'],
    hires: ['kg_hyw', 'kg_ht', 'kg_zddyr', 'kg_ikun', 'kg_ikun2'],
    atmos: ['kg_ht', 'kg_ikun', 'kg_ikun2'],
    flac24bit: ['kg_hyw', 'kg_ht', 'kg_zddyr', 'kg_ikun', 'kg_ikun2'],
    flac: ['kg_ht', 'kg_zddyr', 'kg_hyw', 'kg_ikun', 'kg_ikun2', 'kg_anime']
  },
  kw: {
    master: ['kw_zx', 'kw_mobi', 'kw_ht', 'kw_ikun', 'kw_ikun2'],
    atmos_plus: ['kw_zx', 'kw_mobi', 'kw_ht', 'kw_ikun', 'kw_ikun2'],
    atmos: ['kw_zx', 'kw_mobi', 'kw_ht', 'kw_ikun', 'kw_ikun2'],
    hires: ['kw_car', 'kw_mobi', 'kw_ht', 'kw_ikun', 'kw_ikun2'],
    flac24bit: ['kw_car', 'kw_mobi', 'kw_ht', 'kw_ikun', 'kw_ikun2'],
    flac: ['kw_car', 'kw_mobi', 'kw_ht', 'kw_ikun', 'kw_ikun2', 'kw_anime']
  },
  mg: {
    hires: ['mg_wen', 'mg_sy', 'mg_zddyr', 'mg_zddyr2'],
    flac24bit: ['mg_wen', 'mg_sy', 'mg_zddyr', 'mg_zddyr2'],
    flac: ['mg_wen', 'mg_sy', 'mg_zddyr', 'mg_zddyr2']
  }
};
var PLATFORM_HOSTS = {
  tx: ['stream.qqmusic.qq.com', 'qqmusic.qq.com', 'bdycdn.cn', 'bdycdn.com', 'tc.qq.com', 'isure6.ptqqmusic.gitv.tv', 'aqqmusic.tc.qq.com', 'ws.stream.qqmusic.qq.com'],
  wy: ['music.126.net', '126.net', 'metingapi.nanorocky.top', 'kuwo.cn', 'kuwo.com', '175.27.166.236'],
  kg: ['kugou.com', 'bdycdn.cn', 'bdycdn.com', 'kuwo.cn', 'kuwo.com', '175.27.166.236'],
  kw: ['kuwo.cn', 'kuwo.com', '175.27.166.236'],
  mg: ['migu.cn', 'freetyst.nf.migu.cn', 'kuwo.cn', 'kuwo.com', '175.27.166.236']
};
function hostOk(url, platform) {
  if (!url || !platform) return false;
  var hosts = PLATFORM_HOSTS[platform];
  if (!hosts) return true;
  var low = String(url).toLowerCase();
  for (var i = 0; i < hosts.length; i++) if (low.indexOf(hosts[i]) >= 0) return true;
  return false;
}
function suffixOk(url, quality) {
  var lowUrl = String(url).toLowerCase();
  if (lowUrl.indexOf('.mflac') >= 0 || lowUrl.indexOf('mgg') >= 0) {
    return false;
  }
  var isLossless = STRICT_LEVELS.indexOf(quality) >= 0;
  if (!isLossless) return true;
  if (quality === 'atmos' || quality === 'atmos_plus') {
    if (lowUrl.indexOf('.mp3') >= 0) return false;
    return true;
  }
  if (lowUrl.indexOf('.mp3') >= 0 || lowUrl.indexOf('.m4a') >= 0 || lowUrl.indexOf('m800') >= 0) {
    return false;
  }
  return true;
}
function isTrialUrl(url) {
  var low = String(url || '').toLowerCase();
  var features = [];
  if (/music\.163\.com\/song\/media\/outer\/url/i.test(low)) features.push('网易云外链');
  if (/\/outer\/url/i.test(low) || /\/song\/media\/outer/i.test(low)) features.push('外链跳转器');
  if (/fcg_pyq_play/i.test(low)) features.push('非音频网页');
  if (/\/rs02[0-9a-z]+\.mp3/i.test(low)) features.push('QQ铃声截断(RS02)');
  if (/trial|试听|audition|preview|free.?trial/i.test(low)) features.push('trial关键词');
  if (/_30\.(mp3|flac|m4a|aac)|30s\.(mp3|flac|m4a|aac)|short\.(mp3|flac|m4a)/i.test(low)) features.push('30s文件');
  if (/cdn-img\.gitcode\.com/i.test(low)) features.push('gitcode假试听');
  return features.length > 0 ? features.join(', ') : null;
}
function log() {
  if (!LOG_SUBSOURCE) return;
  try {
    var a = Array.prototype.slice.call(arguments);
    console.log.apply(console, a);
  } catch (e) {}
}
function isValidUrl(u) {
  return typeof u === 'string' && /^https?:\/\//i.test(u);
}
function httpsToHttp(u) {
  return String(u || '').replace(/^https:\/\//i, 'http://');
}
function b64Encode(str) {
  try {
    var lxBuf = globalThis.lx && globalThis.lx.utils && globalThis.lx.utils.buffer;
    if (lxBuf && lxBuf.from) return lxBuf.bufToString(lxBuf.from(str, 'utf-8'), 'base64');
  } catch (e) {}
  try {
    if (typeof Buffer !== 'undefined') return Buffer.from(str, 'utf-8').toString('base64');
  } catch (e) {}
  try {
    return btoa(unescape(encodeURIComponent(str)));
  } catch (e) {
    return '';
  }
}
function parseSize(s) {
  if (!s) return 0;
  if (typeof s === 'number') return s > 0 ? s : 0;
  var m = String(s).trim().match(/^([\d.]+)\s*([KMGT]?)B?$/i);
  if (!m) return 0;
  var n = parseFloat(m[1]);
  var unit = (m[2] || '').toUpperCase();
  var mul = {
    '': 1,
    K: 1024,
    M: 1048576,
    G: 1073741824,
    T: 1099511627776
  }[unit] || 1;
  return n * mul;
}
function fmtMB(n) {
  return (n / 1048576).toFixed(1) + 'M';
}
function expectedSize(mi, quality) {
  if (!mi) return 0;
  var aliases = {
    'hires': ['hires', 'flac24bit'],
    'flac24bit': ['flac24bit', 'hires'],
    'master': ['master', 'flac24bit'],
    'atmos': ['atmos', 'flac24bit'],
    'atmos_plus': ['atmos_plus', 'flac24bit'],
    'sky': ['sky', 'flac24bit'],
    'jyeffect': ['jyeffect', 'flac24bit']
  };
  var checkKeys = aliases[quality] || [quality];
  if (mi._types) {
    for (var i = 0; i < checkKeys.length; i++) {
      var k = checkKeys[i];
      if (mi._types[k] && mi._types[k].size) {
        return parseSize(mi._types[k].size);
      }
    }
  }
  if (Array.isArray(mi.types)) {
    for (var _i2 = 0; _i2 < checkKeys.length; _i2++) {
      var _k = checkKeys[_i2];
      for (var j = 0; j < mi.types.length; j++) {
        if (mi.types[j].type === _k) return parseSize(mi.types[j].size);
      }
    }
  }
  return 0;
}
function probeUrl(_x) {
  return _probeUrl.apply(this, arguments);
}
function _probeUrl() {
  _probeUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(url) {
    var finalRes, h, cr, m, size, _t3;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          _context4.p = 0;
          _context4.n = 1;
          return httpRequest(url, {
            method: 'GET',
            headers: {
              'Range': 'bytes=0-0',
              'User-Agent': 'Mozilla/5.0 (Linux; Android 13)'
            },
            timeout: SIZE_PROBE_TIMEOUT
          });
        case 1:
          finalRes = _context4.v;
          h = finalRes.headers || {};
          cr = String(h['content-range'] || '');
          m = cr.match(/\/(\d+)/);
          size = 0;
          if (m) size = parseInt(m[1], 10);else if (h['content-length']) size = parseInt(h['content-length'], 10) || 0;
          return _context4.a(2, {
            size: size
          });
        case 2:
          _context4.p = 2;
          _t3 = _context4.v;
          return _context4.a(2, {
            size: 0
          });
      }
    }, _callee4, null, [[0, 2]]);
  }));
  return _probeUrl.apply(this, arguments);
}
function httpRequest(url, options) {
  options = options || {
    method: 'GET'
  };
  return new Promise(function (resolve, reject) {
    request(url, Object.assign({
      timeout: 12000
    }, options), function (err, res) {
      if (err) return reject(new Error('请求错误: ' + err.message));
      var body = res && res.body;
      if (typeof body === 'string') {
        var t = body.trim();
        if (t.charAt(0) === '{' || t.charAt(0) === '[') {
          try {
            body = JSON.parse(t);
          } catch (e) {}
        }
      }
      resolve({
        statusCode: res && res.statusCode || 0,
        headers: res && res.headers || {},
        body: body
      });
    });
  });
}
function httpGet(_x2, _x3, _x4) {
  return _httpGet.apply(this, arguments);
}
function _httpGet() {
  _httpGet = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(url, params, headers) {
    var full, qs, opts, res;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          full = url;
          if (params) {
            qs = Object.keys(params).filter(function (k) {
              return params[k] !== undefined && params[k] !== null;
            }).map(function (k) {
              return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
            }).join('&');
            if (qs) full += (url.indexOf('?') >= 0 ? '&' : '?') + qs;
          }
          opts = {
            method: 'GET'
          };
          if (headers) opts.headers = headers;
          _context5.n = 1;
          return httpRequest(full, opts);
        case 1:
          res = _context5.v;
          if (!(res.statusCode >= 400)) {
            _context5.n = 2;
            break;
          }
          throw new Error('HTTP ' + res.statusCode);
        case 2:
          return _context5.a(2, res.body);
      }
    }, _callee5);
  }));
  return _httpGet.apply(this, arguments);
}
function httpPost(_x5, _x6, _x7) {
  return _httpPost.apply(this, arguments);
}
function _httpPost() {
  _httpPost = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(url, body, headers) {
    var opts, res;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          opts = {
            method: 'POST',
            headers: Object.assign({
              'Content-Type': 'application/json'
            }, headers || {}),
            body: JSON.stringify(body)
          };
          _context6.n = 1;
          return httpRequest(url, opts);
        case 1:
          res = _context6.v;
          if (!(res.statusCode >= 400)) {
            _context6.n = 2;
            break;
          }
          throw new Error('HTTP ' + res.statusCode);
        case 2:
          return _context6.a(2, res.body);
      }
    }, _callee6);
  }));
  return _httpPost.apply(this, arguments);
}
function pickField(obj, paths) {
  for (var i = 0; i < paths.length; i++) {
    var ks = paths[i].split('.');
    var v = obj;
    for (var j = 0; j < ks.length; j++) {
      if (v == null) {
        v = undefined;
        break;
      }
      var k = ks[j];
      var m = k.match(/^([^\[]+)\[(\d+)\]$/);
      if (m) {
        var t = v[m[1]];
        v = t == null ? undefined : t[parseInt(m[2], 10)];
      } else v = v[k];
    }
    if (isValidUrl(v)) return httpsToHttp(v);
  }
  return null;
}
function idOf(mi, platform) {
  if (!mi) return '';
  var cand = '';
  if (platform === 'tx') cand = mi.songmid || mi.mid || mi.id || '';else if (platform === 'kg') cand = mi.hash || mi.songmid || String(mi.id || '').replace(/^kg_/, '') || '';else if (platform === 'mg') cand = mi.copyrightId || mi.songmid || mi.id || '';else cand = mi.songmid || mi.id || '';
  return String(cand).replace(/^(kw_|qq_|wy_|kg_|mg_)/, '');
}
function miguCopyrightId(mi) {
  if (!mi) return '';
  if (mi.copyrightId) return String(mi.copyrightId);
  var raw = String(mi.id || mi.songmid || '').replace(/^mg_/, '');
  if (raw && /[A-Za-z]/.test(raw)) return raw;
  return '';
}
function miguInternalId(_x8) {
  return _miguInternalId.apply(this, arguments);
}
function _miguInternalId() {
  _miguInternalId = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(mi) {
    var cid, info, _t4;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          cid = miguCopyrightId(mi);
          if (!cid) {
            _context7.n = 5;
            break;
          }
          _context7.p = 1;
          _context7.n = 2;
          return httpGet('http://101.200.224.166/musicfree/index.php', {
            key: MIGU_KEY,
            action: 'musicInfo',
            copyright_id: cid
          });
        case 2:
          info = _context7.v;
          if (!(info && info.music && info.music.id)) {
            _context7.n = 3;
            break;
          }
          return _context7.a(2, String(info.music.id));
        case 3:
          _context7.n = 5;
          break;
        case 4:
          _context7.p = 4;
          _t4 = _context7.v;
        case 5:
          return _context7.a(2, idOf(mi, 'mg'));
      }
    }, _callee7, null, [[1, 4]]);
  }));
  return _miguInternalId.apply(this, arguments);
}
var xhTk = '',
  xhTs = 0,
  xhPrm = null;
function xhGetTk() {
  return _xhGetTk.apply(this, arguments);
}
function _xhGetTk() {
  _xhGetTk = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          if (!(xhTk && Date.now() - xhTs < 240000)) {
            _context9.n = 1;
            break;
          }
          return _context9.a(2, xhTk);
        case 1:
          if (!xhPrm) {
            _context9.n = 2;
            break;
          }
          return _context9.a(2, xhPrm);
        case 2:
          xhPrm = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
            var _r$data;
            var r;
            return _regenerator().w(function (_context8) {
              while (1) switch (_context8.n) {
                case 0:
                  _context8.n = 1;
                  return httpGet('https://yy.zddyr.top/lx/api/token.php', {
                    device_id: 'lx-online-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4)
                  }, {
                    'User-Agent': 'lx-music',
                    'X-Client': 'XingChenMusicSource/v3.2.17 (Android)'
                  });
                case 1:
                  r = _context8.v;
                  if (r !== null && r !== void 0 && (_r$data = r.data) !== null && _r$data !== void 0 && _r$data.token) {
                    _context8.n = 2;
                    break;
                  }
                  throw new Error('token.php 无 token');
                case 2:
                  xhTk = r.data.token;
                  xhTs = Date.now();
                  return _context8.a(2, xhTk);
              }
            }, _callee8);
          }))().finally(function () {
            xhPrm = null;
          });
          return _context9.a(2, xhPrm);
      }
    }, _callee9);
  }));
  return _xhGetTk.apply(this, arguments);
}
var urlCache = new Map();
var sidMap = new Map();
var noSourceMap = new Map();
var inflight = {};
var pending = [];
var currentPlayingKey = null;
var stats = {
  play: {},
  download: {}
};
function markNoSource(source, mid) {
  if (!mid) return;
  noSourceMap.set(source + ':' + mid, Date.now() + NO_SOURCE_TTL);
}
function isNoSource(source, mid) {
  if (!mid) return false;
  var key = source + ':' + mid;
  var expire = noSourceMap.get(key);
  if (!expire) return false;
  if (Date.now() > expire) {
    noSourceMap.delete(key);
    return false;
  }
  return true;
}
function scoreKey(sid, quality) {
  return quality ? sid + '@' + quality : sid;
}
function recOk(action, key, ms) {
  var s = stats[action];
  if (!s[key]) s[key] = {
    ok: 0,
    fail: 0,
    ms: 0,
    n: 0
  };
  var e = s[key];
  if (e.n >= STATS_LIMIT) {
    e.ok *= .5;
    e.fail *= .5;
    e.ms *= .5;
    e.n *= .5;
  }
  e.ok = e.ok * STATS_DECAY + 1;
  e.fail *= STATS_DECAY;
  e.ms = e.ms * STATS_DECAY + (ms || 0);
  e.n = e.n * STATS_DECAY + 1;
}
function recFail(action, key) {
  var s = stats[action];
  if (!s[key]) s[key] = {
    ok: 0,
    fail: 0,
    ms: 0,
    n: 0
  };
  var e = s[key];
  if (e.n >= STATS_LIMIT) {
    e.ok *= .5;
    e.fail *= .5;
    e.ms *= .5;
    e.n *= .5;
  }
  e.fail = e.fail * STATS_DECAY + 1;
  e.ok *= STATS_DECAY;
  e.n = e.n * STATS_DECAY + 1;
}
function sortByScore(action, list, quality) {
  list.sort(function (a, b) {
    var sa = stats[action][scoreKey(a, quality)] || stats[action][a];
    var sb = stats[action][scoreKey(b, quality)] || stats[action][b];
    if (!sa && !sb) return 0;
    if (!sa) return -1;
    if (!sb) return 1;
    var ra = sa.ok / (sa.ok + sa.fail + 1);
    var rb = sb.ok / (sb.ok + sb.fail + 1);
    if (Math.abs(ra - rb) > 0.1) return rb - ra;
    var msA = sa.n > 0 ? sa.ms / sa.n : Infinity;
    var msB = sb.n > 0 ? sb.ms / sb.n : Infinity;
    return msA - msB;
  });
  return list;
}
function buildCacheKey(source, mi, quality) {
  var id = '';
  if (source === 'kg') id = mi && (mi.hash || mi.songmid || String(mi.id || '').replace(/^kg_/, '')) || '';else if (source === 'mg') id = mi && (mi.copyrightId || mi.songmid || mi.id) || '';else id = mi && (mi.songmid || mi.id || mi.mid) || '';
  var title = mi && (mi.title || mi.name) || '';
  var artist = mi && (mi.artist || mi.singer) || '';
  var fb = title + '|' + artist;
  return source + ':' + (id || fb) + ':' + quality;
}
function getCachedUrl(key) {
  var item = urlCache.get(key);
  if (!item) return null;
  if (Date.now() > item.expireAt) {
    urlCache.delete(key);
    sidMap.delete(String(item.url));
    return null;
  }
  return item.url;
}
function setCachedUrl(key, url) {
  if (!isValidUrl(url)) return false;
  var isPhp = url.toLowerCase().indexOf('.php') >= 0;
  urlCache.set(key, {
    url: url,
    expireAt: Date.now() + Math.max(60 * 1000, isPhp ? CACHE_TTL - 15 * 60 * 1000 : CACHE_TTL),
    ts: Date.now()
  });
  if (urlCache.size > CACHE_MAX) {
    var arr = [];
    urlCache.forEach(function (v, k) {
      arr.push([k, v]);
    });
    arr.sort(function (a, b) {
      return a[1].ts - b[1].ts;
    });
    for (var i = 0; i < arr.length - CACHE_MAX; i++) {
      var evicted = urlCache.get(arr[i][0]);
      if (evicted) sidMap.delete(String(evicted.url));
      urlCache.delete(arr[i][0]);
    }
  }
  return true;
}
function cleanupCache() {
  var now = Date.now();
  var toDel = [];
  urlCache.forEach(function (v, k) {
    if (now > v.expireAt) toDel.push(k);
  });
  for (var i = 0; i < toDel.length; i++) {
    var v = urlCache.get(toDel[i]);
    if (v) sidMap.delete(String(v.url));
    urlCache.delete(toDel[i]);
  }
  noSourceMap.forEach(function (expire, key) {
    if (now > expire) noSourceMap.delete(key);
  });
}
function isPendingExpired(e) {
  return Date.now() - e.pendingTs >= PENDING_MAX_AGE;
}
function cleanupExpiredPending() {
  for (var i = pending.length - 1; i >= 0; i--) {
    if (isPendingExpired(pending[i])) {
      var e = pending.splice(i, 1)[0];
      if (e.reject) e.reject(new Error('pending timeout'));
    }
  }
}
function pumpPendingToInflight() {
  cleanupExpiredPending();
  while (Object.keys(inflight).length < INFLIGHT_MAX && pending.length > 0) {
    var e = pending.shift();
    if (isPendingExpired(e)) {
      if (e.reject) e.reject(new Error('pending timeout'));
      continue;
    }
    startInflight(e);
  }
}
function startInflight(entry) {
  entry.ts = Date.now();
  inflight[entry.id] = entry;
  _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var url, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          url = null;
          _context.p = 1;
          _context.n = 2;
          return fetchUrlBySource(entry.source, entry.musicInfo, entry.quality);
        case 2:
          url = _context.v;
          _context.n = 4;
          break;
        case 3:
          _context.p = 3;
          _t = _context.v;
          log(' ⛔ 获取失败 | ' + entry.id + ' | ' + _t.message);
        case 4:
          if (isValidUrl(url)) {
            setCachedUrl(entry.key, url);
            log(' ✅ 获取成功 | ' + entry.id);
            if (entry.resolve) entry.resolve(url);
          } else {
            if (entry.reject) entry.reject(new Error('音源返回了无效的播放地址'));
          }
          if (inflight[entry.id] === entry) delete inflight[entry.id];
          pumpPendingToInflight();
        case 5:
          return _context.a(2);
      }
    }, _callee, null, [[1, 3]]);
  }))();
}
function evictOldestInflight(protectId) {
  while (Object.keys(inflight).length >= INFLIGHT_MAX) {
    var oid = null,
      ots = Infinity;
    for (var id in inflight) {
      if (id === protectId || id === currentPlayingKey) continue;
      if (inflight[id].ts < ots) {
        ots = inflight[id].ts;
        oid = id;
      }
    }
    if (!oid) break;
    var e = inflight[oid];
    e.pendingTs = Date.now();
    delete inflight[oid];
    if (pending.length >= PENDING_MAX) {
      var d = pending.shift();
      if (d.reject) d.reject(new Error('pending overflow'));
    }
    pending.push(e);
  }
}
function getOrFetchUrl(_x9, _x0, _x1) {
  return _getOrFetchUrl.apply(this, arguments);
}
function _getOrFetchUrl() {
  _getOrFetchUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(source, mi, quality) {
    var key, c, id, i, e, rp, rf, promise, entry, _t5, _t6;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.n) {
        case 0:
          key = buildCacheKey(source, mi, quality);
          currentPlayingKey = key;
          c = getCachedUrl(key);
          if (!c) {
            _context0.n = 1;
            break;
          }
          log(' 💾 命中缓存 | ' + key);
          return _context0.a(2, Promise.resolve({
            _url: c,
            _fromCache: true
          }));
        case 1:
          _t5 = _regeneratorKeys(inflight);
        case 2:
          if ((_t6 = _t5()).done) {
            _context0.n = 4;
            break;
          }
          id = _t6.value;
          if (!(inflight[id].key === key)) {
            _context0.n = 3;
            break;
          }
          return _context0.a(2, inflight[id].promise.then(function (u) {
            return {
              _url: u,
              _fromCache: false
            };
          }));
        case 3:
          _context0.n = 2;
          break;
        case 4:
          i = 0;
        case 5:
          if (!(i < pending.length)) {
            _context0.n = 8;
            break;
          }
          if (!(pending[i].key === key)) {
            _context0.n = 7;
            break;
          }
          e = pending.splice(i, 1)[0];
          if (!isPendingExpired(e)) {
            _context0.n = 6;
            break;
          }
          if (e.reject) e.reject(new Error('pending timeout'));
          return _context0.a(3, 8);
        case 6:
          if (Object.keys(inflight).length >= INFLIGHT_MAX) evictOldestInflight(key);
          startInflight(e);
          return _context0.a(2, e.promise.then(function (u) {
            return {
              _url: u,
              _fromCache: false
            };
          }));
        case 7:
          i++;
          _context0.n = 5;
          break;
        case 8:
          cleanupExpiredPending();
          promise = new Promise(function (res, rej) {
            rp = res;
            rf = rej;
          });
          entry = {
            id: key,
            key: key,
            source: source,
            musicInfo: mi,
            quality: quality,
            promise: promise,
            resolve: rp,
            reject: rf,
            ts: 0,
            pendingTs: 0
          };
          if (Object.keys(inflight).length >= INFLIGHT_MAX) evictOldestInflight(key);
          startInflight(entry);
          return _context0.a(2, promise.then(function (u) {
            return {
              _url: u,
              _fromCache: false
            };
          }));
      }
    }, _callee0);
  }));
  return _getOrFetchUrl.apply(this, arguments);
}
function ikun_common(_x10, _x11, _x12, _x13) {
  return _ikun_common.apply(this, arguments);
}
function _ikun_common() {
  _ikun_common = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(mi, source, q, useKey) {
    var id, headers, r;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          id = idOf(mi, source);
          headers = {
            'User-Agent': 'lx-music-desktop/2.10.1'
          };
          if (useKey) headers['X-Api-Key'] = IKUN_KEY;
          _context1.n = 1;
          return httpPost('https://c.wwwweb.top/music/url', {
            source: source,
            musicId: id,
            quality: q
          }, headers);
        case 1:
          r = _context1.v;
          if (!(!r || r.code !== 200)) {
            _context1.n = 2;
            break;
          }
          throw new Error('ikun获取URL失败');
        case 2:
          if (isValidUrl(r.url)) {
            _context1.n = 3;
            break;
          }
          throw new Error('ikun无URL');
        case 3:
          return _context1.a(2, httpsToHttp(r.url));
      }
    }, _callee1);
  }));
  return _ikun_common.apply(this, arguments);
}
function tx_ikun(_x14, _x15) {
  return _tx_ikun.apply(this, arguments);
}
function _tx_ikun() {
  _tx_ikun = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(mi, q) {
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          return _context10.a(2, ikun_common(mi, 'tx', q, true));
      }
    }, _callee10);
  }));
  return _tx_ikun.apply(this, arguments);
}
function wy_ikun(_x16, _x17) {
  return _wy_ikun.apply(this, arguments);
}
function _wy_ikun() {
  _wy_ikun = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(mi, q) {
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.n) {
        case 0:
          return _context11.a(2, ikun_common(mi, 'wy', q, false));
      }
    }, _callee11);
  }));
  return _wy_ikun.apply(this, arguments);
}
function wy_ikun_key(_x18, _x19) {
  return _wy_ikun_key.apply(this, arguments);
}
function _wy_ikun_key() {
  _wy_ikun_key = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(mi, q) {
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.n) {
        case 0:
          return _context12.a(2, ikun_common(mi, 'wy', q, true));
      }
    }, _callee12);
  }));
  return _wy_ikun_key.apply(this, arguments);
}
function kg_ikun(_x20, _x21) {
  return _kg_ikun.apply(this, arguments);
}
function _kg_ikun() {
  _kg_ikun = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(mi, q) {
    return _regenerator().w(function (_context13) {
      while (1) switch (_context13.n) {
        case 0:
          return _context13.a(2, ikun_common(mi, 'kg', q, true));
      }
    }, _callee13);
  }));
  return _kg_ikun.apply(this, arguments);
}
function kw_ikun(_x22, _x23) {
  return _kw_ikun.apply(this, arguments);
}
function _kw_ikun() {
  _kw_ikun = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(mi, q) {
    return _regenerator().w(function (_context14) {
      while (1) switch (_context14.n) {
        case 0:
          return _context14.a(2, ikun_common(mi, 'kw', q, true));
      }
    }, _callee14);
  }));
  return _kw_ikun.apply(this, arguments);
}
var IKUN2_QUALITY = {
  tx: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'],
  wy: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master', 'jymaster'],
  kg: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master'],
  kw: ['128k', '320k', 'flac', 'flac24bit', 'hires']
};
function ikun2_common(_x24, _x25, _x26) {
  return _ikun2_common.apply(this, arguments);
}
function _ikun2_common() {
  _ikun2_common = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(mi, source, q) {
    var supported, id, r;
    return _regenerator().w(function (_context15) {
      while (1) switch (_context15.n) {
        case 0:
          supported = IKUN2_QUALITY[source];
          if (!(!supported || supported.indexOf(q) < 0)) {
            _context15.n = 1;
            break;
          }
          throw new Error('ikun2不支持 ' + q);
        case 1:
          id = idOf(mi, source);
          if (id) {
            _context15.n = 2;
            break;
          }
          throw new Error('ikun2缺ID');
        case 2:
          _context15.n = 3;
          return httpPost('https://c.wwwweb.top/music/url', {
            source: source,
            musicId: id,
            quality: q
          }, {
            'User-Agent': 'lx-music-desktop/2.10.1',
            'X-Api-Key': IKUN_KEY2
          });
        case 3:
          r = _context15.v;
          if (!(!r || r.code !== 200)) {
            _context15.n = 4;
            break;
          }
          throw new Error('ikun2获取URL失败');
        case 4:
          if (isValidUrl(r.url)) {
            _context15.n = 5;
            break;
          }
          throw new Error('ikun2无URL');
        case 5:
          return _context15.a(2, httpsToHttp(r.url));
      }
    }, _callee15);
  }));
  return _ikun2_common.apply(this, arguments);
}
function tx_ikun2(_x27, _x28) {
  return _tx_ikun2.apply(this, arguments);
}
function _tx_ikun2() {
  _tx_ikun2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(mi, q) {
    return _regenerator().w(function (_context16) {
      while (1) switch (_context16.n) {
        case 0:
          return _context16.a(2, ikun2_common(mi, 'tx', q));
      }
    }, _callee16);
  }));
  return _tx_ikun2.apply(this, arguments);
}
function wy_ikun2(_x29, _x30) {
  return _wy_ikun2.apply(this, arguments);
}
function _wy_ikun2() {
  _wy_ikun2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(mi, q) {
    return _regenerator().w(function (_context17) {
      while (1) switch (_context17.n) {
        case 0:
          return _context17.a(2, ikun2_common(mi, 'wy', q));
      }
    }, _callee17);
  }));
  return _wy_ikun2.apply(this, arguments);
}
function kg_ikun2(_x31, _x32) {
  return _kg_ikun2.apply(this, arguments);
}
function _kg_ikun2() {
  _kg_ikun2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(mi, q) {
    return _regenerator().w(function (_context18) {
      while (1) switch (_context18.n) {
        case 0:
          return _context18.a(2, ikun2_common(mi, 'kg', q));
      }
    }, _callee18);
  }));
  return _kg_ikun2.apply(this, arguments);
}
function kw_ikun2(_x33, _x34) {
  return _kw_ikun2.apply(this, arguments);
}
function _kw_ikun2() {
  _kw_ikun2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(mi, q) {
    return _regenerator().w(function (_context19) {
      while (1) switch (_context19.n) {
        case 0:
          return _context19.a(2, ikun2_common(mi, 'kw', q));
      }
    }, _callee19);
  }));
  return _kw_ikun2.apply(this, arguments);
}
function tx_anime(_x35, _x36) {
  return _tx_anime.apply(this, arguments);
}
function _tx_anime() {
  _tx_anime = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(mi, q) {
    var mid, map, r;
    return _regenerator().w(function (_context20) {
      while (1) switch (_context20.n) {
        case 0:
          mid = idOf(mi, 'tx');
          if (mid) {
            _context20.n = 1;
            break;
          }
          throw new Error('anime缺mid');
        case 1:
          map = {
            '128k': '128k',
            '320k': '192k',
            'flac': 'flac',
            'master': 'master',
            'atmos': '320k'
          };
          _context20.n = 2;
          return httpPost('https://animemusic.bzxhkj.com/v1/index.php/music/url?key=', {
            source: 'tx',
            musicId: mid,
            quality: map[q] || q
          }, {
            'User-Agent': 'lx-music-desktop/2.10.1',
            'X-Api-Key': ''
          });
        case 2:
          r = _context20.v;
          if (!(!r || r.code !== 200)) {
            _context20.n = 3;
            break;
          }
          throw new Error('anime获取URL失败');
        case 3:
          if (isValidUrl(r.url)) {
            _context20.n = 4;
            break;
          }
          throw new Error('anime无URL');
        case 4:
          return _context20.a(2, httpsToHttp(r.url));
      }
    }, _callee20);
  }));
  return _tx_anime.apply(this, arguments);
}
function wy_anime(_x37, _x38) {
  return _wy_anime.apply(this, arguments);
}
function _wy_anime() {
  _wy_anime = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(mi, q) {
    var id, map, r;
    return _regenerator().w(function (_context21) {
      while (1) switch (_context21.n) {
        case 0:
          id = idOf(mi, 'wy');
          if (id) {
            _context21.n = 1;
            break;
          }
          throw new Error('anime缺id');
        case 1:
          map = {
            '128k': '128k'
          };
          _context21.n = 2;
          return httpPost('https://animemusic.bzxhkj.com/v1/index.php/music/url?key=', {
            source: 'wy',
            musicId: id,
            quality: map[q] || q
          }, {
            'User-Agent': 'lx-music-desktop/2.10.1',
            'X-Api-Key': ''
          });
        case 2:
          r = _context21.v;
          if (!(!r || r.code !== 200)) {
            _context21.n = 3;
            break;
          }
          throw new Error('anime获取URL失败');
        case 3:
          if (isValidUrl(r.url)) {
            _context21.n = 4;
            break;
          }
          throw new Error('anime无URL');
        case 4:
          return _context21.a(2, httpsToHttp(r.url));
      }
    }, _callee21);
  }));
  return _wy_anime.apply(this, arguments);
}
function kg_anime(_x39, _x40) {
  return _kg_anime.apply(this, arguments);
}
function _kg_anime() {
  _kg_anime = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(mi, q) {
    var hash, map, r;
    return _regenerator().w(function (_context22) {
      while (1) switch (_context22.n) {
        case 0:
          hash = idOf(mi, 'kg');
          if (hash) {
            _context22.n = 1;
            break;
          }
          throw new Error('anime缺hash');
        case 1:
          map = {
            '128k': '128k',
            '320k': '320k',
            'flac': 'flac',
            'master': 'master'
          };
          _context22.n = 2;
          return httpPost('https://animemusic.bzxhkj.com/v1/index.php/music/url?key=', {
            source: 'kg',
            musicId: hash,
            quality: map[q] || q
          }, {
            'User-Agent': 'lx-music-desktop/2.10.1',
            'X-Api-Key': ''
          });
        case 2:
          r = _context22.v;
          if (!(!r || r.code !== 200)) {
            _context22.n = 3;
            break;
          }
          throw new Error('anime获取URL失败');
        case 3:
          if (isValidUrl(r.url)) {
            _context22.n = 4;
            break;
          }
          throw new Error('anime无URL');
        case 4:
          return _context22.a(2, httpsToHttp(r.url));
      }
    }, _callee22);
  }));
  return _kg_anime.apply(this, arguments);
}
function kw_anime(_x41, _x42) {
  return _kw_anime.apply(this, arguments);
}
function _kw_anime() {
  _kw_anime = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(mi, q) {
    var rid, map, r;
    return _regenerator().w(function (_context23) {
      while (1) switch (_context23.n) {
        case 0:
          rid = idOf(mi, 'kw');
          if (rid) {
            _context23.n = 1;
            break;
          }
          throw new Error('anime缺rid');
        case 1:
          map = {
            '128k': '128k',
            '320k': '192k',
            'flac': 'flac'
          };
          _context23.n = 2;
          return httpPost('https://animemusic.bzxhkj.com/v1/index.php/music/url?key=', {
            source: 'kw',
            musicId: rid,
            quality: map[q] || q
          }, {
            'User-Agent': 'lx-music-desktop/2.10.1',
            'X-Api-Key': ''
          });
        case 2:
          r = _context23.v;
          if (!(!r || r.code !== 200)) {
            _context23.n = 3;
            break;
          }
          throw new Error('anime获取URL失败');
        case 3:
          if (isValidUrl(r.url)) {
            _context23.n = 4;
            break;
          }
          throw new Error('anime无URL');
        case 4:
          return _context23.a(2, httpsToHttp(r.url));
      }
    }, _callee23);
  }));
  return _kw_anime.apply(this, arguments);
}
function qq_cy(_x43, _x44) {
  return _qq_cy.apply(this, arguments);
}
function _qq_cy() {
  _qq_cy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(mi, q) {
    var mid, map, r;
    return _regenerator().w(function (_context24) {
      while (1) switch (_context24.n) {
        case 0:
          mid = idOf(mi, 'tx');
          if (!isNoSource('tx_cy', mid)) {
            _context24.n = 1;
            break;
          }
          throw new Error('迟言已标记无源');
        case 1:
          map = {
            '128k': 'm4a',
            '320k': '320k',
            'flac': 'flac',
            'flac24bit': 'flac'
          };
          _context24.n = 2;
          return httpGet('https://cyapi.top/API/qq_music.php', {
            apikey: XINGCHEN_KEY,
            type: 'json',
            mid: mid,
            quality: map[q] || '320k'
          });
        case 2:
          r = _context24.v;
          if (!(!r || !isValidUrl(r.url))) {
            _context24.n = 3;
            break;
          }
          markNoSource('tx_cy', mid);
          throw new Error('迟言无URL');
        case 3:
          if (/stream\.qqmusic\.qq\.com/i.test(r.url)) {
            _context24.n = 4;
            break;
          }
          markNoSource('tx_cy', mid);
          throw new Error('迟言假链接');
        case 4:
          return _context24.a(2, httpsToHttp(r.url));
      }
    }, _callee24);
  }));
  return _qq_cy.apply(this, arguments);
}
function qq_xhs(_x45) {
  return _qq_xhs.apply(this, arguments);
}
function _qq_xhs() {
  _qq_xhs = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(mi) {
    var mid, r;
    return _regenerator().w(function (_context25) {
      while (1) switch (_context25.n) {
        case 0:
          mid = idOf(mi, 'tx');
          _context25.n = 1;
          return httpGet('https://api.xunhuisi.store/API/QQMusic/Song.php', {
            id: mid,
            quality: 'high',
            type: 'json'
          });
        case 1:
          r = _context25.v;
          if (!(!r || !isValidUrl(r.music_url))) {
            _context25.n = 2;
            break;
          }
          throw new Error('巡回寺无URL');
        case 2:
          return _context25.a(2, httpsToHttp(r.music_url));
      }
    }, _callee25);
  }));
  return _qq_xhs.apply(this, arguments);
}
function qq_hyw(_x46, _x47) {
  return _qq_hyw.apply(this, arguments);
}
function _qq_hyw() {
  _qq_hyw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(mi, q) {
    var mid, r, u;
    return _regenerator().w(function (_context26) {
      while (1) switch (_context26.n) {
        case 0:
          mid = idOf(mi, 'tx');
          _context26.n = 1;
          return httpGet('http://103.79.184.97/api/music/url', {
            source: 'tx',
            songId: mid,
            quality: q,
            key: HYW_KEY
          }, {
            'User-Agent': 'Mozilla/5.0',
            'X-Card-Key': HYW_KEY
          });
        case 1:
          r = _context26.v;
          u = pickField(r, ['url', 'data.url']);
          if (u) {
            _context26.n = 2;
            break;
          }
          throw new Error('HYW无URL');
        case 2:
          return _context26.a(2, u);
      }
    }, _callee26);
  }));
  return _qq_hyw.apply(this, arguments);
}
function qq_tang(_x48, _x49) {
  return _qq_tang.apply(this, arguments);
}
function _qq_tang() {
  _qq_tang = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(mi, q) {
    var mid, r, map, field;
    return _regenerator().w(function (_context27) {
      while (1) switch (_context27.n) {
        case 0:
          mid = idOf(mi, 'tx');
          _context27.n = 1;
          return httpGet('https://tang.api.s01s.cn/music_open_api.php', {
            mid: mid
          });
        case 1:
          r = _context27.v;
          if (!(!r || _typeof(r) !== 'object')) {
            _context27.n = 2;
            break;
          }
          throw new Error('tang无响应');
        case 2:
          map = {
            'master': 'song_play_url_sq',
            'jymaster': 'song_play_url_sq',
            'atmos_plus': 'song_play_url_pq',
            'atmos': 'song_play_url_pq',
            'jyeffect': 'song_play_url_pq',
            'sky': 'song_play_url_pq',
            'flac24bit': 'song_play_url_sq',
            'hires': 'song_play_url_sq',
            'flac': 'song_play_url_sq',
            '320k': 'song_play_url_hq',
            '128k': 'song_play_url_standard'
          };
          field = map.hasOwnProperty(q) ? map[q] : 'song_play_url_sq';
          if (!(r[field] && typeof r[field] === 'string' && r[field].trim())) {
            _context27.n = 3;
            break;
          }
          return _context27.a(2, httpsToHttp(r[field].trim()));
        case 3:
          throw new Error('tang无 ' + q + ' 链接');
        case 4:
          return _context27.a(2);
      }
    }, _callee27);
  }));
  return _qq_tang.apply(this, arguments);
}
function qq_ht(_x50, _x51) {
  return _qq_ht.apply(this, arguments);
}
function _qq_ht() {
  _qq_ht = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(mi, q) {
    var mid, map, r, u;
    return _regenerator().w(function (_context28) {
      while (1) switch (_context28.n) {
        case 0:
          mid = idOf(mi, 'tx');
          map = {
            master: 'jymaster',
            atmos_plus: '2999',
            atmos: 'jyeffect',
            flac: 'lossless',
            flac24bit: 'lossless',
            '320k': 'exhigh',
            '128k': 'standard'
          };
          _context28.n = 1;
          return httpPost('https://musicserver.haitangw.cc/v1/music/resolve-url', {
            source: 'tx',
            rid: mid,
            level: map[q] || 'exhigh'
          }, {
            'User-Agent': 'Mozilla/5.0'
          });
        case 1:
          r = _context28.v;
          u = pickField(r, ['data.url']);
          if (u) {
            _context28.n = 2;
            break;
          }
          throw new Error('长青海棠无URL');
        case 2:
          return _context28.a(2, u);
      }
    }, _callee28);
  }));
  return _qq_ht.apply(this, arguments);
}
function qq_nki(_x52) {
  return _qq_nki.apply(this, arguments);
}
function _qq_nki() {
  _qq_nki = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29(mi) {
    var mid, kw, r, u;
    return _regenerator().w(function (_context29) {
      while (1) switch (_context29.n) {
        case 0:
          mid = idOf(mi, 'tx');
          kw = mi && mi.title || mid;
          _context29.n = 1;
          return httpGet('https://api.nki.pw/API/music_open_api.php', {
            apikey: NKI_KEY,
            msg: kw,
            mid: mid,
            n: 1,
            json: 1
          });
        case 1:
          r = _context29.v;
          u = pickField(r, ['song_play_url_sq', 'song_play_url_pq', 'song_play_url_hq', 'song_play_url_standard', 'song_play_url_fq']);
          if (u) {
            _context29.n = 2;
            break;
          }
          throw new Error('西瓜糖无URL');
        case 2:
          return _context29.a(2, u);
      }
    }, _callee29);
  }));
  return _qq_nki.apply(this, arguments);
}
function qq_yx(_x53, _x54) {
  return _qq_yx.apply(this, arguments);
}
function _qq_yx() {
  _qq_yx = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(mi, q) {
    var title, wantMid, singer, mainSinger, kw, map, type, pFast, pList, isMatch, fallbackUrl, r1, item, u, list, r2, hit, i, _i6, targetNum, r3, _u, _t7, _t8, _t9;
    return _regenerator().w(function (_context30) {
      while (1) switch (_context30.p = _context30.n) {
        case 0:
          isMatch = function _isMatch(item) {
            if (!item) return false;
            var rTitle = String(item.song || '').trim().toLowerCase();
            var rSinger = String(item.singer || '').trim().toLowerCase();
            var wTitle = title.trim().toLowerCase();
            var wSinger = mainSinger.toLowerCase();
            var titleMatch = rTitle === wTitle;
            var singerMatch = !wSinger || rSinger.indexOf(wSinger) >= 0 || wSinger.indexOf(rSinger) >= 0;
            return titleMatch && singerMatch;
          };
          title = mi && (mi.title || mi.name) || '';
          if (title) {
            _context30.n = 1;
            break;
          }
          throw new Error('云汐缺歌名');
        case 1:
          wantMid = idOf(mi, 'tx');
          singer = mi && (mi.artist || mi.singer) || '';
          mainSinger = singer.split(/[\/&、,，]/)[0].trim();
          kw = mainSinger ? title + ' ' + mainSinger : title;
          map = {
            '128k': '1',
            '192k': '1',
            '320k': '1',
            'flac': '4',
            'flac24bit': '4',
            'master': '5',
            'jymaster': '5',
            'hires': '5',
            'atmos_plus': '7',
            'atmos': '1'
          };
          type = map[q] || '1';
          log(' [yx] ▶ 云汐双路并发 | 目标 mid=' + wantMid + ' | kw="' + kw + '" | type=' + type);
          pFast = httpGet('https://a.aa.cab/qq.music', {
            msg: kw,
            num: 1,
            n: 1,
            type: type,
            html: 'true'
          }).catch(function (e) {
            throw new Error('极速失败: ' + e.message);
          });
          pList = httpGet('https://a.aa.cab/qq.music', {
            msg: kw,
            num: 10,
            type: type,
            html: 'true'
          }).catch(function (e) {
            throw new Error('列表失败: ' + e.message);
          });
          fallbackUrl = null;
          _context30.p = 2;
          _context30.n = 3;
          return pFast;
        case 3:
          r1 = _context30.v;
          item = r1 && r1.data && (Array.isArray(r1.data) ? r1.data[0] : r1.data);
          if (!item) {
            _context30.n = 4;
            break;
          }
          u = pickField(r1, ['data.music', 'data.data.music', 'music', 'playUrl', 'url', 'data.url']);
          if (u) fallbackUrl = u;
          if (!isMatch(item)) {
            _context30.n = 4;
            break;
          }
          log(' [yx] 🎯 极速命中 | ' + item.song + ' - ' + item.singer);
          if (!fallbackUrl) {
            _context30.n = 4;
            break;
          }
          return _context30.a(2, fallbackUrl);
        case 4:
          _context30.n = 6;
          break;
        case 5:
          _context30.p = 5;
          _t7 = _context30.v;
          log(' [yx] ⚠️ 极速错误: ' + _t7.message);
        case 6:
          list = [];
          _context30.p = 7;
          _context30.n = 8;
          return pList;
        case 8:
          r2 = _context30.v;
          if (r2 && Array.isArray(r2.data)) list = r2.data;else if (r2 && r2.data && r2.data.mid) list = [r2.data];else if (r2 && Array.isArray(r2.data.list)) list = r2.data.list;
          _context30.n = 10;
          break;
        case 9:
          _context30.p = 9;
          _t8 = _context30.v;
          log(' [yx] ⚠️ 列表错误: ' + _t8.message);
        case 10:
          hit = null;
          if (!(list.length > 0)) {
            _context30.n = 17;
            break;
          }
          if (!wantMid) {
            _context30.n = 13;
            break;
          }
          i = 0;
        case 11:
          if (!(i < list.length)) {
            _context30.n = 13;
            break;
          }
          if (!(String(list[i].mid) === String(wantMid))) {
            _context30.n = 12;
            break;
          }
          hit = list[i];
          log(' [yx] 🎯 列表命中 MID | n=' + hit.num);
          return _context30.a(3, 13);
        case 12:
          i++;
          _context30.n = 11;
          break;
        case 13:
          if (hit) {
            _context30.n = 16;
            break;
          }
          _i6 = 0;
        case 14:
          if (!(_i6 < list.length)) {
            _context30.n = 16;
            break;
          }
          if (!isMatch(list[_i6])) {
            _context30.n = 15;
            break;
          }
          hit = list[_i6];
          log(' [yx] 🎯 列表模糊命中 | ' + hit.song + ' | n=' + hit.num);
          return _context30.a(3, 16);
        case 15:
          _i6++;
          _context30.n = 14;
          break;
        case 16:
          if (!hit) {
            hit = list[0];
            log(' [yx] ⚠️ 强行兜底取第 1 首 | ' + hit.song + ' | n=' + hit.num);
          }
        case 17:
          if (!hit) {
            _context30.n = 22;
            break;
          }
          _context30.p = 18;
          targetNum = hit.num;
          _context30.n = 19;
          return httpGet('https://a.aa.cab/qq.music', {
            msg: kw,
            num: targetNum,
            n: targetNum,
            type: type,
            html: 'true'
          });
        case 19:
          r3 = _context30.v;
          _u = pickField(r3, ['data.music', 'data.data.music', 'music', 'playUrl', 'url', 'data.url']);
          if (!_u) {
            _context30.n = 20;
            break;
          }
          log(' [yx] ✅ 列表取链成功 (num=' + targetNum + ', n=' + targetNum + ')');
          return _context30.a(2, _u);
        case 20:
          _context30.n = 22;
          break;
        case 21:
          _context30.p = 21;
          _t9 = _context30.v;
          log(' [yx] ⚠️ 列表取链失败: ' + _t9.message);
        case 22:
          if (!fallbackUrl) {
            _context30.n = 23;
            break;
          }
          log(' [yx] 🚑 兜底使用极速备用链接');
          return _context30.a(2, fallbackUrl);
        case 23:
          throw new Error('云汐彻底无源');
        case 24:
          return _context30.a(2);
      }
    }, _callee30, null, [[18, 21], [7, 9], [2, 5]]);
  }));
  return _qq_yx.apply(this, arguments);
}
function qq_zddyr(_x55, _x56) {
  return _qq_zddyr.apply(this, arguments);
}
function _qq_zddyr() {
  _qq_zddyr = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31(mi, q) {
    var mid, map, quality, token, r, u;
    return _regenerator().w(function (_context31) {
      while (1) switch (_context31.n) {
        case 0:
          mid = idOf(mi, 'tx');
          map = {
            master: 'master',
            hires: 'hires',
            flac: 'flac',
            '320k': '320k',
            '128k': '128k'
          };
          quality = map[q] || '320k';
          _context31.n = 1;
          return xhGetTk();
        case 1:
          token = _context31.v;
          _context31.n = 2;
          return httpGet('https://yy.zddyr.top/lx/api/', {
            source: 'tx',
            songmid: mid,
            quality: quality
          }, {
            'X-Token': token,
            'X-Client': 'XingChenMusicSource/v3.2.17 (Android)',
            'User-Agent': 'lx-music'
          });
        case 2:
          r = _context31.v;
          u = pickField(r, ['url', 'data.url']);
          if (u) {
            _context31.n = 3;
            break;
          }
          throw new Error('星尘(tx)无URL: ' + (r && r.msg || ''));
        case 3:
          return _context31.a(2, u);
      }
    }, _callee31);
  }));
  return _qq_zddyr.apply(this, arguments);
}
function tx_ly(_x57, _x58) {
  return _tx_ly.apply(this, arguments);
}
function _tx_ly() {
  _tx_ly = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(mi, q) {
    var mid, map, quality, url, r, qualityStr;
    return _regenerator().w(function (_context32) {
      while (1) switch (_context32.n) {
        case 0:
          mid = idOf(mi, 'tx');
          map = {
            '128k': '4',
            '320k': '8',
            flac: '10',
            flac24bit: '16',
            hires: '16',
            atmos: '12',
            master: '16'
          };
          quality = map[q] || '8';
          url = `https://api.vkeys.cn/v2/music/tencent/geturl?mid=${mid}&quality=${quality}`;
          _context32.n = 1;
          return httpGet(url);
        case 1:
          r = _context32.v;
          if (!(!r || r.code !== 200 || !r.data || !r.data.url)) {
            _context32.n = 2;
            break;
          }
          throw new Error('落月无URL');
        case 2:
          qualityStr = r.data.quality || '';
          if (!(qualityStr.indexOf('试听') >= 0)) {
            _context32.n = 3;
            break;
          }
          throw new Error('落月返回了试听片段');
        case 3:
          return _context32.a(2, httpsToHttp(r.data.url));
      }
    }, _callee32);
  }));
  return _tx_ly.apply(this, arguments);
}
function wy_cy(_x59, _x60) {
  return _wy_cy.apply(this, arguments);
}
function _wy_cy() {
  _wy_cy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(mi, q) {
    var id, map, r, u;
    return _regenerator().w(function (_context33) {
      while (1) switch (_context33.n) {
        case 0:
          id = idOf(mi, 'wy');
          map = {
            master: 'jymaster',
            jymaster: 'jymaster',
            atmos: 'hires',
            atmos_plus: 'lossless',
            sky: 'lossless',
            jyeffect: 'lossless',
            hires: 'hires',
            flac24bit: 'hires',
            flac: 'lossless',
            '320k': 'exhigh',
            '128k': 'standard'
          };
          _context33.n = 1;
          return httpGet('https://www.cunyuapi.top/163music_play', {
            id: id,
            quality: map[q] || 'exhigh',
            api_token: CUNYU_TOKEN
          });
        case 1:
          r = _context33.v;
          u = r && r.song_file_url;
          if (isValidUrl(u)) {
            _context33.n = 2;
            break;
          }
          throw new Error('存雨无URL');
        case 2:
          return _context33.a(2, httpsToHttp(u));
      }
    }, _callee33);
  }));
  return _wy_cy.apply(this, arguments);
}
function wy_xt(_x61, _x62) {
  return _wy_xt.apply(this, arguments);
}
function _wy_xt() {
  _wy_xt = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(mi, q) {
    var id, map, yz, url, res;
    return _regenerator().w(function (_context34) {
      while (1) switch (_context34.n) {
        case 0:
          id = idOf(mi, 'wy');
          if (!(!id || !/^\d+$/.test(id))) {
            _context34.n = 1;
            break;
          }
          throw new Error('xt: 缺少有效数字 ID');
        case 1:
          map = {
            '128k': 1,
            '320k': 2,
            'flac': 3,
            'flac24bit': 4,
            'hires': 4,
            'atmos': 5,
            'atmos_plus': 5,
            'master': 7,
            'jymaster': 7
          };
          yz = map[q] || 7;
          url = `https://api.s0o1.com/API/wyy_music/?id=${id}&yz=${yz}`;
          _context34.n = 2;
          return httpGet(url);
        case 2:
          res = _context34.v;
          if (!(!res || !res.data || !res.data.url)) {
            _context34.n = 3;
            break;
          }
          throw new Error('xt 接口未返回 URL');
        case 3:
          return _context34.a(2, res.data.url.replace(/^https:\/\//i, 'http://'));
      }
    }, _callee34);
  }));
  return _wy_xt.apply(this, arguments);
}
function wy_xtv2(_x63, _x64) {
  return _wy_xtv.apply(this, arguments);
}
function _wy_xtv() {
  _wy_xtv = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(mi, q) {
    var id, map, level, url, res;
    return _regenerator().w(function (_context35) {
      while (1) switch (_context35.n) {
        case 0:
          id = idOf(mi, 'wy');
          if (!(!id || !/^\d+$/.test(id))) {
            _context35.n = 1;
            break;
          }
          throw new Error('xtv2: 缺少有效数字 ID');
        case 1:
          map = {
            '128k': 'standard',
            '320k': 'exhigh',
            'flac': 'lossless',
            'flac24bit': 'hires',
            'hires': 'hires',
            'atmos': 'jyeffect',
            'atmos_plus': 'jyeffect',
            'master': 'jymaster',
            'jymaster': 'jymaster'
          };
          level = map[q] || 'lossless';
          url = `https://api.s0o1.com/API/wyy_v2/?action=song&url=${id}&level=${level}&type=json`;
          _context35.n = 2;
          return httpGet(url);
        case 2:
          res = _context35.v;
          if (!(!res || res.status !== 200 || !res.data || !res.data.url)) {
            _context35.n = 3;
            break;
          }
          throw new Error('xtv2 接口未返回 URL');
        case 3:
          return _context35.a(2, res.data.url.replace(/^https:\/\//i, 'http://'));
      }
    }, _callee35);
  }));
  return _wy_xtv.apply(this, arguments);
}
function wy_nx(_x65, _x66) {
  return _wy_nx.apply(this, arguments);
}
function _wy_nx() {
  _wy_nx = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36(mi, q) {
    var id, map, r;
    return _regenerator().w(function (_context36) {
      while (1) switch (_context36.n) {
        case 0:
          id = idOf(mi, 'wy');
          map = {
            master: 'jymaster',
            jymaster: 'jymaster',
            atmos: 'jyeffect',
            atmos_plus: 'lossless',
            sky: 'lossless',
            jyeffect: 'lossless',
            hires: 'hires',
            flac24bit: 'hires',
            flac: 'lossless',
            '320k': 'exhigh',
            '128k': 'standard'
          };
          _context36.n = 1;
          return httpGet('https://mcp.nianxinxz.com/share/ceshi/wy.php', {
            id: id,
            level: map[q] || 'exhigh'
          });
        case 1:
          r = _context36.v;
          if (!(!r || r.code !== 200)) {
            _context36.n = 2;
            break;
          }
          throw new Error('念心无数据');
        case 2:
          if (isValidUrl(r.url)) {
            _context36.n = 3;
            break;
          }
          throw new Error('念心无URL');
        case 3:
          return _context36.a(2, httpsToHttp(r.url));
      }
    }, _callee36);
  }));
  return _wy_nx.apply(this, arguments);
}
function wy_cy2(_x67, _x68) {
  return _wy_cy2.apply(this, arguments);
}
function _wy_cy2() {
  _wy_cy2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37(mi, q) {
    var id, songName, singerName, msg, searchData, list, targetN, idIndex, i, data;
    return _regenerator().w(function (_context37) {
      while (1) switch (_context37.n) {
        case 0:
          id = idOf(mi, 'wy');
          if (id) {
            _context37.n = 1;
            break;
          }
          throw new Error('迟言缺ID');
        case 1:
          songName = mi && (mi.title || mi.name) || '';
          singerName = mi && (mi.artist || mi.singer) || '';
          msg = `${songName} ${singerName}`.trim();
          if (msg) {
            _context37.n = 2;
            break;
          }
          throw new Error('迟言缺搜索词');
        case 2:
          _context37.n = 3;
          return httpGet('https://cyapi.top/API/netease.php', {
            apikey: XINGCHEN_KEY,
            msg: msg,
            type: 'json'
          });
        case 3:
          searchData = _context37.v;
          list = searchData && searchData.list ? searchData.list : [];
          if (list.length) {
            _context37.n = 4;
            break;
          }
          throw new Error('迟言搜索无结果');
        case 4:
          targetN = 1;
          idIndex = list.findIndex(function (item) {
            return String(item.id) === String(id);
          });
          if (!(idIndex !== -1)) {
            _context37.n = 5;
            break;
          }
          targetN = idIndex + 1;
          _context37.n = 8;
          break;
        case 5:
          i = 0;
        case 6:
          if (!(i < list.length)) {
            _context37.n = 8;
            break;
          }
          if (!((list[i].name || '').includes(songName) && (list[i].artists || '').includes(singerName))) {
            _context37.n = 7;
            break;
          }
          targetN = i + 1;
          return _context37.a(3, 8);
        case 7:
          i++;
          _context37.n = 6;
          break;
        case 8:
          _context37.n = 9;
          return httpGet('https://cyapi.top/API/netease.php', {
            apikey: XINGCHEN_KEY,
            msg: msg,
            n: String(targetN),
            type: 'json'
          });
        case 9:
          data = _context37.v;
          if (!(!data || !isValidUrl(data.url))) {
            _context37.n = 10;
            break;
          }
          throw new Error('迟言无URL');
        case 10:
          return _context37.a(2, httpsToHttp(data.url));
      }
    }, _callee37);
  }));
  return _wy_cy2.apply(this, arguments);
}
function wy_ht(_x69, _x70) {
  return _wy_ht.apply(this, arguments);
}
function _wy_ht() {
  _wy_ht = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38(mi, q) {
    var id, map, r, u;
    return _regenerator().w(function (_context38) {
      while (1) switch (_context38.n) {
        case 0:
          id = idOf(mi, 'wy');
          map = {
            master: 'jymaster',
            jymaster: 'jymaster',
            atmos: 'jyeffect',
            atmos_plus: 'lossless',
            sky: 'lossless',
            jyeffect: 'lossless',
            hires: 'hires',
            flac24bit: 'hires',
            flac: 'lossless',
            '320k': 'exhigh',
            '128k': 'standard'
          };
          _context38.n = 1;
          return httpPost('https://musicserver.haitangw.cc/v1/music/resolve-url', {
            source: 'wy',
            rid: id,
            level: map[q] || 'exhigh'
          }, {
            'User-Agent': 'Mozilla/5.0'
          });
        case 1:
          r = _context38.v;
          u = pickField(r, ['data.url']);
          if (u) {
            _context38.n = 2;
            break;
          }
          throw new Error('长青海棠无URL');
        case 2:
          return _context38.a(2, u);
      }
    }, _callee38);
  }));
  return _wy_ht.apply(this, arguments);
}
function wy_ht2(_x71, _x72) {
  return _wy_ht2.apply(this, arguments);
}
function _wy_ht2() {
  _wy_ht2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39(mi, q) {
    var _r$data2;
    var id, map, level, r, u;
    return _regenerator().w(function (_context39) {
      while (1) switch (_context39.n) {
        case 0:
          id = idOf(mi, 'wy');
          map = {
            'master': 'jymaster',
            'jymaster': 'jymaster',
            'atmos': 'sky',
            'atmos_plus': 'lossless',
            'sky': 'sky',
            'jyeffect': 'jyeffect',
            'hires': 'hires',
            'flac24bit': 'hires',
            'flac': 'lossless',
            '320k': 'exhigh',
            '128k': 'standard'
          };
          level = map[q];
          if (level) {
            _context39.n = 1;
            break;
          }
          throw new Error('海棠(net)不支持 ' + q);
        case 1:
          _context39.n = 2;
          return httpGet('https://musicapi.haitangw.net/music/wy_song_kw.php', {
            type: 'json',
            id: id,
            level: level
          });
        case 2:
          r = _context39.v;
          u = r === null || r === void 0 || (_r$data2 = r.data) === null || _r$data2 === void 0 ? void 0 : _r$data2.url;
          if (isValidUrl(u)) {
            _context39.n = 3;
            break;
          }
          throw new Error('海棠(net)无URL');
        case 3:
          return _context39.a(2, httpsToHttp(u));
      }
    }, _callee39);
  }));
  return _wy_ht2.apply(this, arguments);
}
function wy_ht3(_x73, _x74) {
  return _wy_ht3.apply(this, arguments);
}
function _wy_ht3() {
  _wy_ht3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40(mi, q) {
    var _r$data3;
    var id, map, level, r, u;
    return _regenerator().w(function (_context40) {
      while (1) switch (_context40.n) {
        case 0:
          id = idOf(mi, 'wy');
          map = {
            'master': 'jymaster',
            'jymaster': 'jymaster',
            'atmos': 'sky',
            'atmos_plus': 'lossless',
            'sky': 'sky',
            'jyeffect': 'jyeffect',
            'hires': 'hires',
            'flac24bit': 'hires',
            'flac': 'lossless',
            '320k': 'exhigh',
            '128k': 'standard'
          };
          level = map[q];
          if (level) {
            _context40.n = 1;
            break;
          }
          throw new Error('海棠(cc)不支持 ' + q);
        case 1:
          _context40.n = 2;
          return httpGet('https://music.haitangw.cc/music/wy_song_kw.php', {
            type: 'json',
            id: id,
            level: level
          });
        case 2:
          r = _context40.v;
          u = r === null || r === void 0 || (_r$data3 = r.data) === null || _r$data3 === void 0 ? void 0 : _r$data3.url;
          if (isValidUrl(u)) {
            _context40.n = 3;
            break;
          }
          throw new Error('海棠(cc)无URL');
        case 3:
          return _context40.a(2, httpsToHttp(u));
      }
    }, _callee40);
  }));
  return _wy_ht3.apply(this, arguments);
}
function wy_hyw(_x75, _x76) {
  return _wy_hyw.apply(this, arguments);
}
function _wy_hyw() {
  _wy_hyw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee41(mi, q) {
    var id, r, u;
    return _regenerator().w(function (_context41) {
      while (1) switch (_context41.n) {
        case 0:
          id = idOf(mi, 'wy');
          _context41.n = 1;
          return httpGet('http://103.79.184.97/api/music/url', {
            platform: 'wy',
            songId: id,
            quality: q,
            key: HYW_KEY
          }, {
            'User-Agent': 'lx-music-mobile/2.0.0',
            'X-Card-Key': HYW_KEY
          });
        case 1:
          r = _context41.v;
          u = pickField(r, ['url', 'data.url', 'data']);
          if (u) {
            _context41.n = 2;
            break;
          }
          throw new Error('HYW无URL');
        case 2:
          return _context41.a(2, u);
      }
    }, _callee41);
  }));
  return _wy_hyw.apply(this, arguments);
}
function wy_zddyr(_x77, _x78) {
  return _wy_zddyr.apply(this, arguments);
}
function _wy_zddyr() {
  _wy_zddyr = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee42(mi, q) {
    var id, map, quality, token, r, u;
    return _regenerator().w(function (_context42) {
      while (1) switch (_context42.n) {
        case 0:
          id = idOf(mi, 'wy');
          map = {
            hires: 'hires',
            flac: 'flac',
            '320k': '320k',
            '128k': '128k'
          };
          quality = map[q];
          if (quality) {
            _context42.n = 1;
            break;
          }
          throw new Error('星尘(wy)不支持 ' + q);
        case 1:
          _context42.n = 2;
          return xhGetTk();
        case 2:
          token = _context42.v;
          _context42.n = 3;
          return httpGet('https://yy.zddyr.top/lx/api/', {
            source: 'wy',
            songmid: id,
            quality: quality
          }, {
            'X-Token': token,
            'X-Client': 'XingChenMusicSource/v3.2.17 (Android)',
            'User-Agent': 'lx-music'
          });
        case 3:
          r = _context42.v;
          u = pickField(r, ['url', 'data.url']);
          if (u) {
            _context42.n = 4;
            break;
          }
          throw new Error('星尘(wy)无URL');
        case 4:
          return _context42.a(2, u);
      }
    }, _callee42);
  }));
  return _wy_zddyr.apply(this, arguments);
}
function wy_qgg(_x79, _x80) {
  return _wy_qgg.apply(this, arguments);
}
function _wy_qgg() {
  _wy_qgg = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee43(mi, q) {
    var id, map, level, r, u;
    return _regenerator().w(function (_context43) {
      while (1) switch (_context43.n) {
        case 0:
          id = idOf(mi, 'wy');
          map = {
            '128k': 'standard',
            '320k': 'exhigh',
            flac: 'lossless',
            flac24bit: 'hires'
          };
          level = map[q];
          if (level) {
            _context43.n = 1;
            break;
          }
          throw new Error('芩鬼鬼不支持 ' + q);
        case 1:
          _context43.n = 2;
          return httpGet('https://api.cenguigui.cn/api/netease/music_v1.php', {
            id: id,
            type: 'json',
            level: level
          });
        case 2:
          r = _context43.v;
          u = pickField(r, ['data.url']);
          if (u) {
            _context43.n = 3;
            break;
          }
          throw new Error('芩鬼鬼无URL');
        case 3:
          return _context43.a(2, u);
      }
    }, _callee43);
  }));
  return _wy_qgg.apply(this, arguments);
}
function wy_nanorocky(_x81, _x82) {
  return _wy_nanorocky.apply(this, arguments);
}
function _wy_nanorocky() {
  _wy_nanorocky = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee44(mi, q) {
    var id, map, br, url;
    return _regenerator().w(function (_context44) {
      while (1) switch (_context44.n) {
        case 0:
          id = idOf(mi, 'wy');
          map = {
            '128k': '128',
            '320k': '320',
            flac: '999',
            flac24bit: '999',
            hires: '1999',
            atmos: '2999',
            master: '9999'
          };
          br = map[q] || '320';
          url = `https://metingapi.nanorocky.top/?server=netease&type=url&br=${br}&id=${id}`;
          return _context44.a(2, new Promise(function (resolve, reject) {
            httpRequest(url, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'Range': 'bytes=0-10',
                'User-Agent': 'Mozilla/5.0'
              }
            }, function (err, res) {
              if (err) return resolve(url);
              if (res.statusCode === 200 || res.statusCode === 206) return resolve(url);
              reject(new Error('nanorocky状态码异常: ' + res.statusCode));
            });
          }));
      }
    }, _callee44);
  }));
  return _wy_nanorocky.apply(this, arguments);
}
function wy_bugpk(_x83, _x84) {
  return _wy_bugpk.apply(this, arguments);
}
function _wy_bugpk() {
  _wy_bugpk = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee45(mi, q) {
    var id, map, level, res;
    return _regenerator().w(function (_context45) {
      while (1) switch (_context45.n) {
        case 0:
          id = idOf(mi, 'wy');
          map = {
            master: 'jymaster',
            atmos: 'sky',
            hires: 'hires',
            flac24bit: 'lossless',
            flac: 'lossless',
            '320k': 'exhigh',
            '128k': 'standard'
          };
          level = map[q] || 'standard';
          _context45.n = 1;
          return httpRequest(`https://api.bugpk.com/api/163_music?type=json&ids=${id}&level=${level}`, {
            method: 'GET',
            timeout: 15000
          });
        case 1:
          res = _context45.v;
          if (!(res.body && res.body.status === 200 && res.body.url)) {
            _context45.n = 2;
            break;
          }
          return _context45.a(2, httpsToHttp(res.body.url));
        case 2:
          throw new Error('BugPk无有效URL');
        case 3:
          return _context45.a(2);
      }
    }, _callee45);
  }));
  return _wy_bugpk.apply(this, arguments);
}
function wy_gdstudio(_x85, _x86) {
  return _wy_gdstudio.apply(this, arguments);
}
function _wy_gdstudio() {
  _wy_gdstudio = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee47(mi, q) {
    var id, map, br, base, API, call, _call, _t0, _t1, _t10, _t11;
    return _regenerator().w(function (_context47) {
      while (1) switch (_context47.p = _context47.n) {
        case 0:
          _call = function _call3() {
            _call = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee46(b) {
              var r;
              return _regenerator().w(function (_context46) {
                while (1) switch (_context46.n) {
                  case 0:
                    _context46.n = 1;
                    return httpGet(API, Object.assign({
                      br: b
                    }, base));
                  case 1:
                    r = _context46.v;
                    if (!(!r || !isValidUrl(r.url))) {
                      _context46.n = 2;
                      break;
                    }
                    throw new Error('gdstudio无URL');
                  case 2:
                    return _context46.a(2, r.url);
                }
              }, _callee46);
            }));
            return _call.apply(this, arguments);
          };
          call = function _call2(_x135) {
            return _call.apply(this, arguments);
          };
          id = idOf(mi, 'wy');
          if (id) {
            _context47.n = 1;
            break;
          }
          throw new Error('gdstudio缺ID');
        case 1:
          map = {
            '128k': 128,
            '320k': 320,
            flac: 1411
          };
          br = map[q] || 1411;
          base = {
            use_xbridge3: 'true',
            loader_name: 'forest',
            need_sec_link: '1',
            sec_link_scene: 'im',
            theme: 'light',
            types: 'url',
            source: 'netease',
            id: id
          };
          API = 'https://music-api.gdstudio.xyz/api.php';
          _context47.p = 2;
          _context47.n = 3;
          return call(br);
        case 3:
          return _context47.a(2, _context47.v);
        case 4:
          _context47.p = 4;
          _t0 = _context47.v;
          _context47.n = 5;
          return new Promise(function (res) {
            setTimeout(res, 1200);
          });
        case 5:
          _context47.p = 5;
          _context47.n = 6;
          return call(br);
        case 6:
          return _context47.a(2, _context47.v);
        case 7:
          _context47.p = 7;
          _t1 = _context47.v;
          if (!(br !== 320)) {
            _context47.n = 11;
            break;
          }
          _context47.p = 8;
          _context47.n = 9;
          return call(320);
        case 9:
          return _context47.a(2, _context47.v);
        case 10:
          _context47.p = 10;
          _t10 = _context47.v;
        case 11:
          if (!(br !== 128)) {
            _context47.n = 15;
            break;
          }
          _context47.p = 12;
          _context47.n = 13;
          return call(128);
        case 13:
          return _context47.a(2, _context47.v);
        case 14:
          _context47.p = 14;
          _t11 = _context47.v;
        case 15:
          throw new Error('gdstudio失败');
        case 16:
          return _context47.a(2);
      }
    }, _callee47, null, [[12, 14], [8, 10], [5, 7], [2, 4]]);
  }));
  return _wy_gdstudio.apply(this, arguments);
}
function kg_ht(_x87, _x88) {
  return _kg_ht.apply(this, arguments);
}
function _kg_ht() {
  _kg_ht = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee48(mi, q) {
    var hash, map, level, r, u;
    return _regenerator().w(function (_context48) {
      while (1) switch (_context48.n) {
        case 0:
          hash = idOf(mi, 'kg');
          map = {
            master: 'master',
            jymaster: 'jymaster',
            hires: 'hires',
            atmos: 'atmos',
            flac24bit: 'flac24bit',
            flac: 'lossless',
            '320k': '320k',
            '128k': '128k'
          };
          level = map[q] || '320k';
          _context48.n = 1;
          return httpPost('https://musicserver.haitangw.cc/v1/music/resolve-url', {
            source: 'kg',
            rid: hash,
            level: level
          }, {
            'User-Agent': 'Mozilla/5.0'
          });
        case 1:
          r = _context48.v;
          u = pickField(r, ['data.url']);
          if (u) {
            _context48.n = 2;
            break;
          }
          throw new Error('长青海棠无URL');
        case 2:
          return _context48.a(2, u);
      }
    }, _callee48);
  }));
  return _kg_ht.apply(this, arguments);
}
function kg_zddyr(_x89, _x90) {
  return _kg_zddyr.apply(this, arguments);
}
function _kg_zddyr() {
  _kg_zddyr = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee49(mi, q) {
    var hash, map, quality, token, r;
    return _regenerator().w(function (_context49) {
      while (1) switch (_context49.n) {
        case 0:
          hash = idOf(mi, 'kg');
          map = {
            master: 'master',
            hires: 'hires',
            flac24bit: 'hires',
            flac: 'flac',
            '320k': '320k',
            '128k': '128k'
          };
          quality = map[q] || '320k';
          _context49.n = 1;
          return xhGetTk();
        case 1:
          token = _context49.v;
          _context49.n = 2;
          return httpGet('https://yy.zddyr.top/lx/api/', {
            source: 'kg',
            mainHash: hash,
            quality: quality
          }, {
            'X-Token': token,
            'X-Client': 'XingChenMusicSource/v3.2.17 (Android)',
            'User-Agent': 'lx-music'
          });
        case 2:
          r = _context49.v;
          if (!(!r || !isValidUrl(r.url))) {
            _context49.n = 3;
            break;
          }
          throw new Error('星尘无URL');
        case 3:
          return _context49.a(2, httpsToHttp(r.url));
      }
    }, _callee49);
  }));
  return _kg_zddyr.apply(this, arguments);
}
function kg_hyw(_x91, _x92) {
  return _kg_hyw.apply(this, arguments);
}
function _kg_hyw() {
  _kg_hyw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee50(mi, q) {
    var hash, map, quality, url, res, u;
    return _regenerator().w(function (_context50) {
      while (1) switch (_context50.n) {
        case 0:
          hash = idOf(mi, 'kg');
          map = {
            master: 'master',
            hires: 'hires',
            flac24bit: 'hires',
            flac: 'flac',
            '320k': '320k',
            '128k': '128k'
          };
          quality = map[q] || '320k';
          url = 'http://103.79.184.97/api/music/url?source=kg&songId=' + encodeURIComponent(hash) + '&quality=' + encodeURIComponent(quality) + '&key=' + encodeURIComponent(HYW_KEY);
          _context50.n = 1;
          return httpRequest(url, {
            method: 'GET',
            headers: {
              'User-Agent': 'Mozilla/5.0',
              'X-Card-Key': HYW_KEY
            },
            timeout: 3000
          });
        case 1:
          res = _context50.v;
          u = pickField(res.body, ['url', 'data.url']);
          if (u) {
            _context50.n = 2;
            break;
          }
          throw new Error('HYW无URL');
        case 2:
          return _context50.a(2, u);
      }
    }, _callee50);
  }));
  return _kg_hyw.apply(this, arguments);
}
function sync_kw(_x93, _x94) {
  return _sync_kw.apply(this, arguments);
}
function _sync_kw() {
  _sync_kw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee51(mi, q) {
    var _ref6;
    var expectedDuration, parts, mainArtist, title, keywordArr, list, _i7, _keywordArr, keyword, url, res, s, rid, stripHtml, wT, wA, wTNoSp, wANoSp, exactMatch, durationMatch, closestDurationItem, minDiff, _iterator, _step, o, curRid, rTitle, rArtist, rDuration, rTitleNoSp, rArtistNoSp, diff, titleOk, artistOk, item, isLossless, firstValid, kwMi, _t12, _t13;
    return _regenerator().w(function (_context51) {
      while (1) switch (_context51.p = _context51.n) {
        case 0:
          if (!(mi.source === 'kw')) {
            _context51.n = 1;
            break;
          }
          throw new Error('同平台无需兜底');
        case 1:
          _context51.n = 2;
          return new Promise(function (resolve) {
            return setTimeout(resolve, KW_FALLBACK_DELAY);
          });
        case 2:
          if (!mi.__is_resolved) {
            _context51.n = 3;
            break;
          }
          throw new Error('静默退出');
        case 3:
          expectedDuration = 0;
          if (mi.interval) {
            if (typeof mi.interval === 'string' && mi.interval.indexOf(':') > -1) {
              parts = mi.interval.split(':');
              if (parts.length === 2) expectedDuration = (parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10)) * 1000;
            } else {
              expectedDuration = Number(mi.interval || 0);
              if (expectedDuration > 0 && expectedDuration < 10000) expectedDuration *= 1000;
            }
          }
          mainArtist = String(mi.artist || mi.singer || '').split(/[\/&、,，]/)[0].trim();
          title = mi.title || mi.name || '';
          keywordArr = [];
          if (title && mainArtist) keywordArr.push(title + ' ' + mainArtist);
          if (title) keywordArr.push(title);
          list = [];
          _i7 = 0, _keywordArr = keywordArr;
        case 4:
          if (!(_i7 < _keywordArr.length)) {
            _context51.n = 10;
            break;
          }
          keyword = _keywordArr[_i7];
          url = 'http://search.kuwo.cn/r.s?client=kt&all=' + encodeURIComponent(keyword) + '&pn=0&rn=30&uid=794762570&ver=kwplayer_ar_9.2.2.1&vipver=1' + '&show_copyright_off=1&newver=1&ft=music&cluster=0&strategy=2012' + '&encoding=utf8&rformat=json&vermerge=1&mobi=1&issubtitle=1&_=' + Date.now();
          _context51.p = 5;
          _context51.n = 6;
          return httpGet(url, null, {
            'User-Agent': 'Mozilla/5.0'
          });
        case 6:
          res = _context51.v;
          if (typeof res === 'string') {
            s = res.trim();
            if (s.charAt(0) === '(') s = s.slice(1);
            if (s.charAt(s.length - 1) === ')') s = s.slice(0, -1);
            try {
              res = JSON.parse(s);
            } catch (e) {
              try {
                res = JSON.parse(s.replace(/'/g, '"'));
              } catch (e2) {}
            }
          }
          if (!(res && res.abslist && res.abslist.length > 0)) {
            _context51.n = 7;
            break;
          }
          list = res.abslist;
          return _context51.a(3, 10);
        case 7:
          _context51.n = 9;
          break;
        case 8:
          _context51.p = 8;
          _t12 = _context51.v;
        case 9:
          _i7++;
          _context51.n = 4;
          break;
        case 10:
          if (list.length) {
            _context51.n = 11;
            break;
          }
          throw new Error('搜索无结果');
        case 11:
          rid = '';
          stripHtml = function stripHtml(s) {
            return String(s || '').replace(/&nbsp;/g, ' ').replace(/<[^>]+>/g, '').trim();
          };
          wT = stripHtml(mi.title || mi.name || '').toLowerCase();
          wA = stripHtml(mainArtist).toLowerCase();
          wTNoSp = wT.replace(/\s+/g, '');
          wANoSp = wA.replace(/\s+/g, '');
          exactMatch = null, durationMatch = null;
          closestDurationItem = null;
          minDiff = Infinity;
          _iterator = _createForOfIteratorHelper(list);
          _context51.p = 12;
          _iterator.s();
        case 13:
          if ((_step = _iterator.n()).done) {
            _context51.n = 16;
            break;
          }
          o = _step.value;
          curRid = o.MUSICRID ? String(o.MUSICRID).replace(/^MUSIC_/, '') : o.DC_TARGETID || o.rid || '';
          if (curRid) {
            _context51.n = 14;
            break;
          }
          return _context51.a(3, 15);
        case 14:
          rTitle = stripHtml(o.SONGNAME || o.NAME || '').toLowerCase();
          rArtist = stripHtml(o.ARTIST || o.FARTIST || '').toLowerCase();
          rDuration = Number(o.DURATION || 0) * 1000;
          rTitleNoSp = rTitle.replace(/\s+/g, '');
          rArtistNoSp = rArtist.replace(/\s+/g, '');
          if (expectedDuration && rDuration) {
            diff = Math.abs(rDuration - expectedDuration);
            if (diff < minDiff) {
              minDiff = diff;
              closestDurationItem = {
                rid: curRid,
                duration: rDuration
              };
            }
          }
          titleOk = false;
          if (rTitle === wT || rTitle.indexOf(wT) >= 0) {
            titleOk = true;
          } else if (rTitleNoSp === wTNoSp || rTitleNoSp.indexOf(wTNoSp) >= 0) {
            titleOk = true;
          } else if (wTNoSp.indexOf(rTitleNoSp) >= 0) {
            if (rTitleNoSp.length >= 2 && rTitleNoSp.length >= wTNoSp.length * 0.5) {
              titleOk = true;
            }
          }
          artistOk = false;
          if (!wA || rArtist.indexOf(wA) >= 0 || wA.indexOf(rArtist) >= 0) {
            artistOk = true;
          } else if (wANoSp && (rArtistNoSp.indexOf(wANoSp) >= 0 || wANoSp.indexOf(rArtistNoSp) >= 0)) {
            artistOk = true;
          }
          if (!(titleOk && artistOk)) {
            _context51.n = 15;
            break;
          }
          item = {
            rid: curRid,
            duration: rDuration
          };
          if (!exactMatch) exactMatch = item;
          if (!(expectedDuration && item.duration && Math.abs(item.duration - expectedDuration) < 5000)) {
            _context51.n = 15;
            break;
          }
          durationMatch = item;
          return _context51.a(3, 16);
        case 15:
          _context51.n = 13;
          break;
        case 16:
          _context51.n = 18;
          break;
        case 17:
          _context51.p = 17;
          _t13 = _context51.v;
          _iterator.e(_t13);
        case 18:
          _context51.p = 18;
          _iterator.f();
          return _context51.f(18);
        case 19:
          rid = (_ref6 = durationMatch || exactMatch) === null || _ref6 === void 0 ? void 0 : _ref6.rid;
          isLossless = STRICT_LEVELS.indexOf(q) >= 0;
          if (!rid && !isLossless) {
            if (closestDurationItem) {
              rid = closestDurationItem.rid;
            } else {
              firstValid = list.find(function (o) {
                return o.MUSICRID || o.DC_TARGETID || o.rid;
              });
              if (firstValid) {
                rid = firstValid.MUSICRID ? String(firstValid.MUSICRID).replace(/^MUSIC_/, '') : firstValid.DC_TARGETID || firstValid.rid;
              }
            }
          }
          if (rid) {
            _context51.n = 20;
            break;
          }
          throw new Error('未匹配到合适音源');
        case 20:
          if (!mi.__is_resolved) {
            _context51.n = 21;
            break;
          }
          throw new Error('静默退出');
        case 21:
          kwMi = Object.assign({}, mi, {
            rid: rid,
            songmid: rid,
            id: 'kw_' + rid
          });
          _context51.n = 22;
          return kw_mobi(kwMi, q);
        case 22:
          return _context51.a(2, _context51.v);
      }
    }, _callee51, null, [[12, 17, 18, 19], [5, 8]]);
  }));
  return _sync_kw.apply(this, arguments);
}
function kw_mobi(_x95, _x96) {
  return _kw_mobi.apply(this, arguments);
}
function _kw_mobi() {
  _kw_mobi = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee52(mi, q) {
    var rid, map, r, u;
    return _regenerator().w(function (_context52) {
      while (1) switch (_context52.n) {
        case 0:
          rid = idOf(mi, 'kw');
          map = {
            master: '20900kmflac',
            atmos_plus: '20501kmflac',
            atmos: '20201kmflac',
            hires: '2000kflac',
            flac24bit: '2000kflac',
            flac: '2000kflac',
            '320k': '320kmp3',
            '128k': '128kmp3'
          };
          _context52.n = 1;
          return httpGet('http://nmobi.kuwo.cn/mobi.s', {
            f: 'web',
            user: 0,
            source: 'kwplayerhd_ar_6.6.6.6_tianbao_T1A_qirui.apk',
            type: 'convert_url_with_sign',
            rid: rid,
            br: map[q] || '320kmp3'
          }, {
            'User-Agent': 'Mozilla/5.0 (Linux; Android) AppleWebKit/537.36'
          });
        case 1:
          r = _context52.v;
          u = pickField(r, ['data.url']);
          if (u) {
            _context52.n = 2;
            break;
          }
          throw new Error('酷我手机无URL');
        case 2:
          return _context52.a(2, u);
      }
    }, _callee52);
  }));
  return _kw_mobi.apply(this, arguments);
}
function kw_car(_x97, _x98) {
  return _kw_car.apply(this, arguments);
}
function _kw_car() {
  _kw_car = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee53(mi, q) {
    var rid, map, r, u;
    return _regenerator().w(function (_context53) {
      while (1) switch (_context53.n) {
        case 0:
          rid = idOf(mi, 'kw');
          map = {
            '128k': '128kmp3',
            '320k': '320kmp3',
            flac: '2000kflac',
            flac24bit: '2000kflac',
            hires: '2000kflac'
          };
          _context53.n = 1;
          return httpGet('http://mobi.kuwo.cn/mobi.s', {
            f: 'web',
            user: 0,
            source: 'kwplayercar_ar_6.0.0.9_B_jiakong_vh.apk',
            type: 'convert_url_with_sign',
            br: map[q] || '320kmp3',
            sig: 0,
            rid: rid
          }, {
            'User-Agent': 'Mozilla/5.0 (Linux; Android) AppleWebKit/537.36'
          });
        case 1:
          r = _context53.v;
          u = pickField(r, ['data.url']);
          if (u) {
            _context53.n = 2;
            break;
          }
          throw new Error('酷我车机无URL');
        case 2:
          return _context53.a(2, u);
      }
    }, _callee53);
  }));
  return _kw_car.apply(this, arguments);
}
function kw_zx(_x99, _x100) {
  return _kw_zx.apply(this, arguments);
}
function _kw_zx() {
  _kw_zx = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee54(mi, q) {
    var rid, map, level;
    return _regenerator().w(function (_context54) {
      while (1) switch (_context54.n) {
        case 0:
          rid = idOf(mi, 'kw');
          map = {
            master: 'master',
            atmos_plus: 'atmos_plus',
            atmos: 'atmos'
          };
          level = map[q];
          if (level) {
            _context54.n = 1;
            break;
          }
          throw new Error('酷我专线不支持 ' + q);
        case 1:
          return _context54.a(2, 'http://175.27.166.236:8928/kwstream?id=' + encodeURIComponent(rid) + '&level=' + encodeURIComponent(level) + '&stream=1');
      }
    }, _callee54);
  }));
  return _kw_zx.apply(this, arguments);
}
function kw_ht(_x101, _x102) {
  return _kw_ht.apply(this, arguments);
}
function _kw_ht() {
  _kw_ht = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee55(mi, q) {
    var rid, map, level, r, u;
    return _regenerator().w(function (_context55) {
      while (1) switch (_context55.n) {
        case 0:
          rid = idOf(mi, 'kw');
          map = {
            master: 'master',
            atmos_plus: 'atmos_plus',
            atmos: 'atmos'
          };
          level = map[q];
          if (level) {
            _context55.n = 1;
            break;
          }
          throw new Error('长青海棠(kw)不支持 ' + q);
        case 1:
          _context55.n = 2;
          return httpPost('https://musicserver.haitangw.cc/v1/music/resolve-url', {
            source: 'kw',
            rid: rid,
            level: level
          }, {
            'User-Agent': 'Mozilla/5.0'
          });
        case 2:
          r = _context55.v;
          u = pickField(r, ['data.url']);
          if (u) {
            _context55.n = 3;
            break;
          }
          throw new Error('长青海棠(kw)无URL');
        case 3:
          return _context55.a(2, u);
      }
    }, _callee55);
  }));
  return _kw_ht.apply(this, arguments);
}
function mg_wen(_x103, _x104) {
  return _mg_wen.apply(this, arguments);
}
function _mg_wen() {
  _mg_wen = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee56(mi, q) {
    var map, quality, realId, r;
    return _regenerator().w(function (_context56) {
      while (1) switch (_context56.n) {
        case 0:
          map = {
            '128k': 'PQ',
            '320k': 'HQ',
            flac: 'SQ',
            flac24bit: 'SQ',
            hires: 'SQ',
            master: 'SQ',
            atmos: 'SQ',
            atmos_plus: 'SQ'
          };
          quality = map[q] || 'HQ';
          _context56.n = 1;
          return miguInternalId(mi);
        case 1:
          realId = _context56.v;
          _context56.n = 2;
          return httpGet('http://101.200.224.166/musicfree/index.php', {
            key: MIGU_KEY,
            action: 'musicSource',
            id: realId,
            quality: quality
          });
        case 2:
          r = _context56.v;
          if (!(!r || !isValidUrl(r.url))) {
            _context56.n = 3;
            break;
          }
          throw new Error('温部署无URL');
        case 3:
          return _context56.a(2, httpsToHttp(r.url));
      }
    }, _callee56);
  }));
  return _mg_wen.apply(this, arguments);
}
function mg_sy(_x105, _x106) {
  return _mg_sy.apply(this, arguments);
}
function _mg_sy() {
  _mg_sy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee57(mi, q) {
    var rawTitle, rawArtist, title, kw, map, br, r;
    return _regenerator().w(function (_context57) {
      while (1) switch (_context57.n) {
        case 0:
          rawTitle = mi && (mi.title || mi.name) || '';
          rawArtist = mi && (mi.artist || mi.singer) || '';
          title = String(rawTitle).replace(/[（(][^）)]*[）)]/g, '').replace(/[-—]\s*/g, ' ').replace(/\s+/g, ' ').trim();
          kw = [title, rawArtist].filter(Boolean).join(' ').trim();
          map = {
            '128k': 'PQ',
            '320k': 'HQ',
            flac: 'SQ',
            flac24bit: 'ZQ24',
            hires: 'ZQ24',
            master: 'ZQ32',
            atmos: 'ZQ24',
            atmos_plus: 'ZQ32'
          };
          br = map[q] || 'HQ';
          if (kw) {
            _context57.n = 1;
            break;
          }
          throw new Error('星尘溯音缺关键词(' + br + ')');
        case 1:
          _context57.n = 2;
          return httpGet('https://oiapi.net/api/MiGu_Music', {
            msg: kw,
            br: br,
            n: 1
          });
        case 2:
          r = _context57.v;
          if (!(!r || r.code !== 1 || !r.data || !r.data.url)) {
            _context57.n = 3;
            break;
          }
          throw new Error('星尘溯音无URL(' + br + ') code=' + (r && r.code) + ' kw="' + kw + '"');
        case 3:
          return _context57.a(2, r.data.url);
      }
    }, _callee57);
  }));
  return _mg_sy.apply(this, arguments);
}
function mg_zddyr(_x107, _x108) {
  return _mg_zddyr.apply(this, arguments);
}
function _mg_zddyr() {
  _mg_zddyr = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee58(mi, q) {
    var map, quality, realId, token, name, singer, url, r;
    return _regenerator().w(function (_context58) {
      while (1) switch (_context58.n) {
        case 0:
          map = {
            '128k': '128k',
            '320k': '320k',
            flac: 'flac',
            flac24bit: 'flac',
            hires: 'flac'
          };
          quality = map[q] || '320k';
          _context58.n = 1;
          return miguInternalId(mi);
        case 1:
          realId = _context58.v;
          _context58.n = 2;
          return xhGetTk();
        case 2:
          token = _context58.v;
          name = mi && (mi.title || mi.name) || '';
          singer = mi && (mi.artist || mi.singer) || '';
          url = 'https://yy.zddyr.top/lx/api/?source=migu' + '&name=' + encodeURIComponent(name) + '&singer=' + encodeURIComponent(singer) + '&songmid=' + encodeURIComponent(realId) + '&quality=' + encodeURIComponent(quality);
          _context58.n = 3;
          return httpGet(url, null, {
            'X-Token': token,
            'X-Client': 'XingChenMusicSource/v3.2.17 (Android)',
            'User-Agent': 'lx-music'
          });
        case 3:
          r = _context58.v;
          if (!(!r || !isValidUrl(r.url))) {
            _context58.n = 4;
            break;
          }
          throw new Error('星尘无URL');
        case 4:
          return _context58.a(2, httpsToHttp(r.url));
      }
    }, _callee58);
  }));
  return _mg_zddyr.apply(this, arguments);
}
function mg_zddyr2(_x109, _x110) {
  return _mg_zddyr2.apply(this, arguments);
}
function _mg_zddyr2() {
  _mg_zddyr2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee59(mi, q) {
    var map, quality, realId, url, r;
    return _regenerator().w(function (_context59) {
      while (1) switch (_context59.n) {
        case 0:
          map = {
            '128k': '128k',
            '320k': '320k',
            flac: 'flac',
            flac24bit: 'flac',
            hires: 'flac'
          };
          quality = map[q] || '320k';
          _context59.n = 1;
          return miguInternalId(mi);
        case 1:
          realId = _context59.v;
          url = 'https://yy.zddyr.top/lx/api/?source=migu' + '&songmid=' + encodeURIComponent(realId) + '&quality=' + encodeURIComponent(quality);
          _context59.n = 2;
          return httpGet(url);
        case 2:
          r = _context59.v;
          if (!(!r || !isValidUrl(r.url))) {
            _context59.n = 3;
            break;
          }
          throw new Error('星尘2无URL');
        case 3:
          return _context59.a(2, httpsToHttp(r.url));
      }
    }, _callee59);
  }));
  return _mg_zddyr2.apply(this, arguments);
}
function serialTry(_x111, _x112, _x113, _x114, _x115, _x116) {
  return _serialTry.apply(this, arguments);
}
function _serialTry() {
  _serialTry = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee61(candidates, mi, q, platform, action, totalTimeoutMs) {
    var startTs, isLossless, expSize;
    return _regenerator().w(function (_context61) {
      while (1) switch (_context61.n) {
        case 0:
          if (!(candidates.length === 0)) {
            _context61.n = 1;
            break;
          }
          throw new Error('无候选源');
        case 1:
          startTs = Date.now();
          isLossless = STRICT_LEVELS.indexOf(q) >= 0;
          expSize = isLossless ? expectedSize(mi, q) : 0;
          return _context61.a(2, new Promise(function (resolve, reject) {
            var done = false;
            var activeCount = 0;
            var firedCount = 0;
            var totalCount = candidates.length;
            var errors = [];
            var timers = [];
            timers.push(setTimeout(function () {
              if (done) return;
              done = true;
              clearTimers();
              reject(new Error(platform + (action === 'download' ? '严格模式' : '播放') + '全部失败: ' + errors.join(' | ')));
            }, totalTimeoutMs));
            function clearTimers() {
              for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]);
              timers.length = 0;
            }
            function recordFail(cand, reason) {
              if (done) return;
              errors.push(cand.sid + ':' + reason);
              recFail(action, scoreKey(cand.sid, q));
            }
            function checkAllFailed() {
              if (!done && firedCount === totalCount && activeCount === 0) {
                done = true;
                clearTimers();
                reject(new Error(platform + (action === 'download' ? '严格模式' : '播放') + '全部失败: ' + errors.join(' | ')));
              }
            }
            function fireAll() {
              if (done) return;
              var _loop = function _loop() {
                var cand = candidates[i];
                timers.push(setTimeout(function () {
                  if (done) {
                    firedCount++;
                    checkAllFailed();
                    return;
                  }
                  firedCount++;
                  activeCount++;
                  handleCandidate(cand).finally(function () {
                    activeCount--;
                    checkAllFailed();
                  });
                }, i * SOURCE_STEP_GAP));
              };
              for (var i = 0; i < candidates.length; i++) {
                _loop();
              }
            }
            function handleCandidate(_x136) {
              return _handleCandidate.apply(this, arguments);
            }
            function _handleCandidate() {
              _handleCandidate = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee60(cand) {
                var elapsed, left, perTimeout, t0, url, isMiguFixed, rules, decoded, i, rule, suffix, lowUrl, match, trialFeature, finalProbe, actualMB, expMB, minRule1, maxRule1, baseTen, minRule2, maxRule2, minMB, maxMB, _actualMB, _lowUrl, isInvalid, ms, _t14;
                return _regenerator().w(function (_context60) {
                  while (1) switch (_context60.p = _context60.n) {
                    case 0:
                      elapsed = Date.now() - startTs;
                      left = totalTimeoutMs - elapsed;
                      if (!(left <= 800)) {
                        _context60.n = 1;
                        break;
                      }
                      recordFail(cand, '总超时');
                      return _context60.a(2);
                    case 1:
                      perTimeout = left;
                      if (!done) log(' 🔄 [' + cand.sid + '] 尝试 | ' + q + ' | 剩余总超时 ' + perTimeout + 'ms');
                      t0 = Date.now();
                      _context60.p = 2;
                      _context60.n = 3;
                      return Promise.race([cand.fn(mi, q), new Promise(function (_, rej) {
                        setTimeout(function () {
                          rej(new Error('总超时'));
                        }, perTimeout);
                      })]);
                    case 3:
                      url = _context60.v;
                      _context60.n = 6;
                      break;
                    case 4:
                      _context60.p = 4;
                      _t14 = _context60.v;
                      if (!done) {
                        _context60.n = 5;
                        break;
                      }
                      return _context60.a(2);
                    case 5:
                      recordFail(cand, _t14.message);
                      log(' ❌ [' + cand.sid + '] 失败 | ' + _t14.message);
                      return _context60.a(2);
                    case 6:
                      if (!done) {
                        _context60.n = 7;
                        break;
                      }
                      return _context60.a(2);
                    case 7:
                      if (isValidUrl(url)) {
                        _context60.n = 8;
                        break;
                      }
                      recordFail(cand, '无效URL');
                      log(' ❌ [' + cand.sid + '] 无效URL');
                      return _context60.a(2);
                    case 8:
                      isMiguFixed = false;
                      if (!(platform === 'mg' && ENABLE_MIGU_MAGIC)) {
                        _context60.n = 11;
                        break;
                      }
                      rules = MIGU_REVERSE_RULES[q] || [];
                      if (!(rules.length > 0)) {
                        _context60.n = 11;
                        break;
                      }
                      decoded = decodeURIComponent(url);
                      i = 0;
                    case 9:
                      if (!(i < rules.length)) {
                        _context60.n = 11;
                        break;
                      }
                      rule = rules[i];
                      if (!rule.re.test(decoded)) {
                        _context60.n = 10;
                        break;
                      }
                      decoded = decoded.replace(rule.re, rule.to);
                      decoded = decoded.replace(/\.(mp3|m4a|flac|wav)(?=\?|$)/i, rule.ext);
                      url = encodeURI(decoded);
                      isMiguFixed = true;
                      log(` 🔄 [${cand.sid}] 反推命中: ${q}`);
                      return _context60.a(3, 11);
                    case 10:
                      i++;
                      _context60.n = 9;
                      break;
                    case 11:
                      if (!(STRICT_HOST && !hostOk(url, platform))) {
                        _context60.n = 12;
                        break;
                      }
                      recordFail(cand, '串台');
                      log(' ❌ [' + cand.sid + '] 串台 | ' + url.slice(0, 80));
                      return _context60.a(2);
                    case 12:
                      if (!(STRICT_SUFFIX && !suffixOk(url, q))) {
                        _context60.n = 13;
                        break;
                      }
                      recordFail(cand, '格式不符');
                      suffix = 'unknown';
                      lowUrl = url.toLowerCase();
                      if (lowUrl.includes('.mflac')) suffix = 'mflac';else if (lowUrl.includes('mgg')) suffix = 'mgg';else if (lowUrl.includes('.mp3')) suffix = 'mp3';else if (lowUrl.includes('.m4a')) suffix = 'm4a';else if (lowUrl.includes('m800')) suffix = 'm800';else {
                        match = lowUrl.match(/\.([a-z0-9]+)(?:\?|$)/);
                        if (match) suffix = match[1];
                      }
                      log(' 🚫 [' + cand.sid + '] 格式不符 ' + q + ' → ' + suffix);
                      return _context60.a(2);
                    case 13:
                      trialFeature = isTrialUrl(url);
                      if (!trialFeature) {
                        _context60.n = 14;
                        break;
                      }
                      recordFail(cand, trialFeature);
                      log(' 🚫 [' + cand.sid + '] 拦截: ' + trialFeature + ' → ' + url.slice(0, 80));
                      return _context60.a(2);
                    case 14:
                      if (!(ENABLE_SIZE_CHECK && isLossless)) {
                        _context60.n = 21;
                        break;
                      }
                      _context60.n = 15;
                      return probeUrl(url);
                    case 15:
                      finalProbe = _context60.v;
                      if (!(finalProbe.size === 0)) {
                        _context60.n = 16;
                        break;
                      }
                      recordFail(cand, '测不出体积');
                      if (LOG_SIZE_CHECK) log(' 📉 [' + cand.sid + '] 测不出体积 判定为假货/外链 直接踢掉');
                      return _context60.a(2);
                    case 16:
                      if (!(expSize > 0)) {
                        _context60.n = 19;
                        break;
                      }
                      actualMB = finalProbe.size / 1048576;
                      expMB = expSize / 1048576;
                      minRule1 = Math.max(0, expMB - 5);
                      maxRule1 = expMB + 5;
                      baseTen = Math.floor(expMB / 10) * 10;
                      minRule2 = baseTen === 0 ? 0 : baseTen;
                      maxRule2 = baseTen + 10;
                      minMB = Math.min(minRule1, minRule2);
                      maxMB = Math.max(maxRule1, maxRule2);
                      if (!(actualMB < minMB || actualMB > maxMB)) {
                        _context60.n = 17;
                        break;
                      }
                      recordFail(cand, '体积不符');
                      if (LOG_SIZE_CHECK) log(' 🚫 [' + cand.sid + '] 体积异常 | 实际: ' + actualMB.toFixed(1) + 'MB | 预期: ' + expMB.toFixed(1) + 'MB | 合法区间: ' + minMB.toFixed(1) + '~' + maxMB.toFixed(1) + 'MB | 直接踢掉');
                      return _context60.a(2);
                    case 17:
                      if (LOG_SIZE_CHECK) log(' 🎯 [' + cand.sid + '] 体积通过 | 实际: ' + actualMB.toFixed(1) + 'MB | 落在 ' + minMB.toFixed(1) + '~' + maxMB.toFixed(1) + 'MB');
                    case 18:
                      _context60.n = 21;
                      break;
                    case 19:
                      _actualMB = finalProbe.size / 1048576;
                      _lowUrl = url.toLowerCase();
                      isInvalid = false;
                      if (q === 'atmos' || q === 'atmos_plus') {
                        if (_lowUrl.includes('.mp3')) {
                          recordFail(cand, '假全景声(MP3)');
                          if (LOG_SIZE_CHECK) log(' 🚫 [' + cand.sid + '] 体积校验失败: 请求全景声却返回了 MP3');
                          isInvalid = true;
                        } else if (_actualMB < 5) {
                          recordFail(cand, '体积过小(盲测)');
                          if (LOG_SIZE_CHECK) log(' 🚫 [' + cand.sid + '] 未知预期体积 但实际只有 ' + _actualMB.toFixed(1) + 'MB 直接踢掉');
                          isInvalid = true;
                        } else if (_actualMB > 250) {
                          recordFail(cand, '体积过大(盲测)');
                          if (LOG_SIZE_CHECK) log(' 🚫 [' + cand.sid + '] 未知预期体积 但实际高达 ' + _actualMB.toFixed(1) + 'MB 直接踢掉');
                          isInvalid = true;
                        }
                      } else {
                        if (_lowUrl.includes('.mp3') || _lowUrl.includes('.m4a')) {
                          recordFail(cand, '假无损(MP3/M4A)');
                          if (LOG_SIZE_CHECK) log(' 🚫 [' + cand.sid + '] 体积校验失败: 请求无损却返回了 MP3/M4A');
                          isInvalid = true;
                        } else if (_actualMB < 10) {
                          recordFail(cand, '体积过小(盲测)');
                          if (LOG_SIZE_CHECK) log(' 🚫 [' + cand.sid + '] 未知预期体积 但实际只有 ' + _actualMB.toFixed(1) + 'MB 直接踢掉');
                          isInvalid = true;
                        } else if (_actualMB > 600) {
                          recordFail(cand, '体积过大(盲测)');
                          if (LOG_SIZE_CHECK) log(' 🚫 [' + cand.sid + '] 未知预期体积 但实际高达 ' + _actualMB.toFixed(1) + 'MB 直接踢掉');
                          isInvalid = true;
                        }
                      }
                      if (!isInvalid) {
                        _context60.n = 20;
                        break;
                      }
                      return _context60.a(2);
                    case 20:
                      if (LOG_SIZE_CHECK) log(' 🎯 [' + cand.sid + '] 盲测通过 | 实际: ' + _actualMB.toFixed(1) + 'MB (未知预期)');
                    case 21:
                      if (!done) {
                        _context60.n = 22;
                        break;
                      }
                      return _context60.a(2);
                    case 22:
                      ms = Date.now() - t0;
                      recOk(action, scoreKey(cand.sid, q), ms);
                      log(' ✅ [' + cand.sid + '] 成功 | ' + q + ' | ' + ms + 'ms | ' + url.slice(0, 120));
                      sidMap.set(String(url), cand.sid);
                      done = true;
                      mi.__is_resolved = true;
                      clearTimers();
                      resolve(url);
                    case 23:
                      return _context60.a(2);
                  }
                }, _callee60, null, [[2, 4]]);
              }));
              return _handleCandidate.apply(this, arguments);
            }
            fireAll();
          }));
      }
    }, _callee61);
  }));
  return _serialTry.apply(this, arguments);
}
function txGetUrl(_x117, _x118) {
  return _txGetUrl.apply(this, arguments);
}
function _txGetUrl() {
  _txGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee62(mi, quality) {
    var isStrict, q, action, FN_MAP, list, _own, _i, candidates, i, timeout;
    return _regenerator().w(function (_context62) {
      while (1) switch (_context62.n) {
        case 0:
          isStrict = STRICT_LEVELS.indexOf(quality) >= 0;
          q = isStrict ? quality : PLAY_LEVEL;
          action = isStrict ? 'download' : 'play';
          FN_MAP = {
            tx_cy: qq_cy,
            tx_xhs: qq_xhs,
            tx_hyw: qq_hyw,
            tx_tang: qq_tang,
            tx_ht: qq_ht,
            tx_nki: qq_nki,
            tx_yx: qq_yx,
            tx_zddyr: qq_zddyr,
            tx_ly: tx_ly,
            tx_ikun: tx_ikun,
            tx_ikun2: tx_ikun2,
            tx_anime: tx_anime,
            sync_kw: sync_kw
          };
          xcCandidates('tx', q).forEach(function (_c) {
            FN_MAP[_c.sid] = _c.fn;
          });
          list = isStrict ? (DOWNLOAD_ORDER.tx[q] || DOWNLOAD_ORDER.tx.flac || []).slice() : PLAY_ORDER.tx.slice();
          list = sortByScore(action, list, q);
          _own = {};
          for (_i = 0; _i < list.length; _i++) _own[list[_i]] = 1;
          list = list.concat(xcCandidates('tx', q, _own).map(function (c) {
            return c.sid;
          }));
          if (KW_FALLBACK.tx) list.push('sync_kw');
          candidates = [];
          for (i = 0; i < list.length; i++) if (FN_MAP[list[i]]) candidates.push({
            sid: list[i],
            fn: FN_MAP[list[i]]
          });
          timeout = isStrict ? DOWNLOAD_TOTAL_TIMEOUT : PLAY_TOTAL_TIMEOUT;
          _context62.n = 1;
          return serialTry(candidates, mi, q, 'tx', action, timeout);
        case 1:
          return _context62.a(2, _context62.v);
      }
    }, _callee62);
  }));
  return _txGetUrl.apply(this, arguments);
}
function wyGetUrl(_x119, _x120) {
  return _wyGetUrl.apply(this, arguments);
}
function _wyGetUrl() {
  _wyGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee63(mi, quality) {
    var isStrict, q, action, FN_MAP, list, _own, _i, candidates, i, timeout;
    return _regenerator().w(function (_context63) {
      while (1) switch (_context63.n) {
        case 0:
          isStrict = STRICT_LEVELS.indexOf(quality) >= 0;
          q = isStrict ? quality : PLAY_LEVEL;
          action = isStrict ? 'download' : 'play';
          FN_MAP = {
            wy_cy: wy_cy,
            wy_cy2: wy_cy2,
            wy_ikun: wy_ikun,
            wy_ikun_key: wy_ikun_key,
            wy_nx: wy_nx,
            wy_ht: wy_ht,
            wy_ht2: wy_ht2,
            wy_ht3: wy_ht3,
            wy_hyw: wy_hyw,
            wy_zddyr: wy_zddyr,
            wy_qgg: wy_qgg,
            wy_nanorocky: wy_nanorocky,
            wy_bugpk: wy_bugpk,
            wy_xt: wy_xt,
            wy_xtv2: wy_xtv2,
            wy_ikun2: wy_ikun2,
            wy_gdstudio: wy_gdstudio,
            wy_anime: wy_anime,
            sync_kw: sync_kw
          };
          xcCandidates('wy', q).forEach(function (_c) {
            FN_MAP[_c.sid] = _c.fn;
          });
          list = isStrict ? (DOWNLOAD_ORDER.wy[q] || DOWNLOAD_ORDER.wy.flac || []).slice() : PLAY_ORDER.wy.slice();
          list = sortByScore(action, list, q);
          _own = {};
          for (_i = 0; _i < list.length; _i++) _own[list[_i]] = 1;
          list = list.concat(xcCandidates('wy', q, _own).map(function (c) {
            return c.sid;
          }));
          if (KW_FALLBACK.wy) list.push('sync_kw');
          candidates = [];
          for (i = 0; i < list.length; i++) {
            if (FN_MAP[list[i]]) candidates.push({
              sid: list[i],
              fn: FN_MAP[list[i]]
            });
          }
          timeout = isStrict ? DOWNLOAD_TOTAL_TIMEOUT : PLAY_TOTAL_TIMEOUT;
          _context63.n = 1;
          return serialTry(candidates, mi, q, 'wy', action, timeout);
        case 1:
          return _context63.a(2, _context63.v);
      }
    }, _callee63);
  }));
  return _wyGetUrl.apply(this, arguments);
}
function kgGetUrl(_x121, _x122) {
  return _kgGetUrl.apply(this, arguments);
}
function _kgGetUrl() {
  _kgGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee64(mi, quality) {
    var isStrict, q, action, FN_MAP, list, _own, _i, candidates, i, timeout;
    return _regenerator().w(function (_context64) {
      while (1) switch (_context64.n) {
        case 0:
          isStrict = STRICT_LEVELS.indexOf(quality) >= 0;
          q = isStrict ? quality : PLAY_LEVEL;
          action = isStrict ? 'download' : 'play';
          FN_MAP = {
            kg_ht: kg_ht,
            kg_zddyr: kg_zddyr,
            kg_hyw: kg_hyw,
            kg_ikun: kg_ikun,
            kg_ikun2: kg_ikun2,
            kg_anime: kg_anime,
            sync_kw: sync_kw
          };
          xcCandidates('kg', q).forEach(function (_c) {
            FN_MAP[_c.sid] = _c.fn;
          });
          list = isStrict ? (DOWNLOAD_ORDER.kg[q] || DOWNLOAD_ORDER.kg.flac || []).slice() : PLAY_ORDER.kg.slice();
          list = sortByScore(action, list, q);
          _own = {};
          for (_i = 0; _i < list.length; _i++) _own[list[_i]] = 1;
          list = list.concat(xcCandidates('kg', q, _own).map(function (c) {
            return c.sid;
          }));
          if (KW_FALLBACK.kg) list.push('sync_kw');
          candidates = [];
          for (i = 0; i < list.length; i++) if (FN_MAP[list[i]]) candidates.push({
            sid: list[i],
            fn: FN_MAP[list[i]]
          });
          timeout = isStrict ? DOWNLOAD_TOTAL_TIMEOUT : PLAY_TOTAL_TIMEOUT;
          _context64.n = 1;
          return serialTry(candidates, mi, q, 'kg', action, timeout);
        case 1:
          return _context64.a(2, _context64.v);
      }
    }, _callee64);
  }));
  return _kgGetUrl.apply(this, arguments);
}
function kwGetUrl(_x123, _x124) {
  return _kwGetUrl.apply(this, arguments);
}
function _kwGetUrl() {
  _kwGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee65(mi, quality) {
    var isStrict, q, action, FN_MAP, list, _own, _i, candidates, i, timeout;
    return _regenerator().w(function (_context65) {
      while (1) switch (_context65.n) {
        case 0:
          isStrict = STRICT_LEVELS.indexOf(quality) >= 0;
          q = isStrict ? quality : PLAY_LEVEL;
          action = isStrict ? 'download' : 'play';
          FN_MAP = {
            kw_mobi: kw_mobi,
            kw_car: kw_car,
            kw_zx: kw_zx,
            kw_ht: kw_ht,
            kw_ikun: kw_ikun,
            kw_ikun2: kw_ikun2,
            kw_anime: kw_anime
          };
          xcCandidates('kw', q).forEach(function (_c) {
            FN_MAP[_c.sid] = _c.fn;
          });
          list = isStrict ? (DOWNLOAD_ORDER.kw[q] || DOWNLOAD_ORDER.kw.flac || []).slice() : PLAY_ORDER.kw.slice();
          list = sortByScore(action, list, q);
          _own = {};
          for (_i = 0; _i < list.length; _i++) _own[list[_i]] = 1;
          list = list.concat(xcCandidates('kw', q, _own).map(function (c) {
            return c.sid;
          }));
          candidates = [];
          for (i = 0; i < list.length; i++) if (FN_MAP[list[i]]) candidates.push({
            sid: list[i],
            fn: FN_MAP[list[i]]
          });
          timeout = isStrict ? DOWNLOAD_TOTAL_TIMEOUT : PLAY_TOTAL_TIMEOUT;
          _context65.n = 1;
          return serialTry(candidates, mi, q, 'kw', action, timeout);
        case 1:
          return _context65.a(2, _context65.v);
      }
    }, _callee65);
  }));
  return _kwGetUrl.apply(this, arguments);
}
function mgGetUrl(_x125, _x126) {
  return _mgGetUrl.apply(this, arguments);
}
function _mgGetUrl() {
  _mgGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee66(mi, quality) {
    var isStrict, q, action, FN_MAP, list, _own, _i, candidates, i, timeout;
    return _regenerator().w(function (_context66) {
      while (1) switch (_context66.n) {
        case 0:
          isStrict = STRICT_LEVELS.indexOf(quality) >= 0;
          q = isStrict ? quality : PLAY_LEVEL;
          action = isStrict ? 'download' : 'play';
          FN_MAP = {
            mg_sy: mg_sy,
            mg_wen: mg_wen,
            mg_zddyr: mg_zddyr,
            mg_zddyr2: mg_zddyr2,
            sync_kw: sync_kw
          };
          xcCandidates('mg', q).forEach(function (_c) {
            FN_MAP[_c.sid] = _c.fn;
          });
          list = isStrict ? (DOWNLOAD_ORDER.mg[q] || DOWNLOAD_ORDER.mg.flac || []).slice() : PLAY_ORDER.mg.slice();
          list = sortByScore(action, list, q);
          _own = {};
          for (_i = 0; _i < list.length; _i++) _own[list[_i]] = 1;
          list = list.concat(xcCandidates('mg', q, _own).map(function (c) {
            return c.sid;
          }));
          if (KW_FALLBACK.mg) list.push('sync_kw');
          candidates = [];
          for (i = 0; i < list.length; i++) if (FN_MAP[list[i]]) candidates.push({
            sid: list[i],
            fn: FN_MAP[list[i]]
          });
          timeout = isStrict ? DOWNLOAD_TOTAL_TIMEOUT : PLAY_TOTAL_TIMEOUT;
          _context66.n = 1;
          return serialTry(candidates, mi, q, 'mg', action, timeout);
        case 1:
          return _context66.a(2, _context66.v);
      }
    }, _callee66);
  }));
  return _mgGetUrl.apply(this, arguments);
}
var SOURCE_GETTERS = {
  tx: txGetUrl,
  wy: wyGetUrl,
  kg: kgGetUrl,
  kw: kwGetUrl,
  mg: mgGetUrl
};
function fetchUrlBySource(_x127, _x128, _x129) {
  return _fetchUrlBySource.apply(this, arguments);
}
function _fetchUrlBySource() {
  _fetchUrlBySource = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee67(source, mi, quality) {
    var getter;
    return _regenerator().w(function (_context67) {
      while (1) switch (_context67.n) {
        case 0:
          getter = SOURCE_GETTERS[source];
          if (getter) {
            _context67.n = 1;
            break;
          }
          throw new Error('未知音源: ' + source);
        case 1:
          _context67.n = 2;
          return getter(mi, quality);
        case 2:
          return _context67.a(2, _context67.v);
      }
    }, _callee67);
  }));
  return _fetchUrlBySource.apply(this, arguments);
}
function cleanupCache() {
  var now = Date.now();
  if (urlCache.size > CACHE_MAX) {
    var keys = Array.from(urlCache.keys());
    for (var i = 0; i < keys.length && urlCache.size > CACHE_MAX; i++) {
      var v = urlCache.get(keys[i]);
      if (!v || (v.expire || 0) < now) urlCache.delete(keys[i]);
    }
  }
  var ks = Array.from(noSourceMap.keys());
  for (var _i3 = 0; _i3 < ks.length; _i3++) {
    var _v = noSourceMap.get(ks[_i3]);
    if (_v && _v.expire && _v.expire < now) noSourceMap.delete(ks[_i3]);
  }
}
var XC_CONFIG = {
  kw: {
    name: '酷我音乐',
    apis: [{
      api: 'https://musicserver.haitangw.cc/v1/music/resolve-url',
      idField: ['hash', 'rid', 'songId', 'songmid', 'id'],
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0'
      },
      body: {
        source: 'kw',
        rid: '{id}',
        level: '{quality}'
      },
      urlField: ['data.url'],
      quality: {
        atmos: 'atmos',
        atmos_plus: 'atmos_plus',
        master: 'master'
      }
    }, {
      api: 'http://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayerhd_ar_6.6.6.6_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid={id}&br={quality}',
      idField: ['rid', 'hash', 'songId', 'id', 'songmid'],
      urlField: ['data.url'],
      quality: {
        '128k': '128kmp3',
        '320k': '320kmp3',
        flac: '2000kflac',
        flac24bit: '4000kflac',
        hires: '4000kflac',
        atmos: '20201kmflac',
        atmos_plus: '20501kmflac',
        master: '20900kmflac'
      },
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android) AppleWebKit/537.36'
      }
    }]
  },
  kg: {
    name: '酷狗音乐',
    apis: [{
      api: 'http://103.79.184.97/api/music/url?source=kg&songId={id}&quality={quality}&key=6C1F-53W0-GRKI-EVFG',
      idField: ['hash', 'songmid', 'id', 'rid'],
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'X-Card-Key': '6C1F-53W0-GRKI-EVFG'
      },
      urlField: ['url', 'data.url'],
      quality: {
        '128k': '128k',
        '320k': '320k',
        flac: 'flac'
      }
    }, {
      api: 'https://yy.zddyr.top/lx/api/?source=kg&quality={quality}&mainHash={id}',
      idField: ['hash', 'songmid', 'id', 'rid'],
      urlField: ['url'],
      quality: {
        '128k': '128k',
        '320k': '320k',
        flac: 'flac',
        hires: 'hires'
      }
    }, {
      api: 'https://musicserver.haitangw.cc/v1/music/resolve-url',
      idField: ['hash', 'songmid', 'id', 'rid'],
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0'
      },
      body: {
        source: 'kg',
        rid: '{id}',
        level: '{quality}'
      },
      urlField: ['data.url'],
      quality: {
        '128k': 'standard',
        '320k': 'exhigh',
        flac: 'lossless',
        hires: 'hires',
        atmos: 'atmos',
        master: 'clear'
      }
    }]
  },
  tx: {
    name: 'QQ音乐',
    apis: [{
      api: 'http://103.79.184.97/api/music/url?source=tx&songId={id}&quality={quality}&key=6C1F-53W0-GRKI-EVFG',
      idField: ['songmid', 'id', 'hash'],
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'X-Card-Key': '6C1F-53W0-GRKI-EVFG'
      },
      urlField: ['url', 'data.url'],
      quality: {
        '128k': '128k',
        '320k': '320k',
        flac: 'flac',
        flac24bit: 'flac24bit'
      }
    }, {
      api: 'https://yy.zddyr.top/lx/api/?source=tx&songmid={id}&quality={quality}',
      idField: ['songmid', 'id', 'hash'],
      urlField: ['url'],
      quality: {
        '128k': '128k',
        '320k': '320k',
        flac: 'flac',
        hires: 'hires'
      }
    }, {
      api: 'https://tang.api.s01s.cn/music_open_api.php?mid={id}',
      idField: ['songmid', 'id', 'hash'],
      urlField: ['song_play_url_pq', 'song_play_url_sq', 'song_play_url_hq', 'song_play_url_standard', 'song_play_url', 'song_play_url_fq'],
      quality: {
        '128k': 'song_play_url_standard',
        '320k': 'song_play_url_hq',
        flac: 'song_play_url_sq',
        flac24bit: 'song_play_url_pq',
        atmos: 'song_play_url_pq'
      },
      after: function after(data) {
        if (!data) throw new Error('tang 无响应');
        var fields = ['song_play_url_pq', 'song_play_url_sq', 'song_play_url_hq', 'song_play_url_standard', 'song_play_url', 'song_play_url_fq'];
        for (var _i4 = 0, _fields = fields; _i4 < _fields.length; _i4++) {
          var f = _fields[_i4];
          if (typeof data[f] === 'string' && data[f].trim()) return data[f].trim();
        }
        throw new Error('tang 无链接');
      }
    }, {
      api: 'https://musicserver.haitangw.cc/v1/music/resolve-url',
      idField: ['songmid', 'id', 'hash'],
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0'
      },
      body: {
        source: 'tx',
        rid: '{id}',
        level: '{quality}'
      },
      urlField: ['data.url'],
      quality: {
        '128k': 'standard',
        '320k': 'exhigh',
        flac: 'lossless',
        flac24bit: 'hires',
        hires: 'hires',
        atmos: '1999',
        atmos_plus: '2999',
        master: 'jymaster'
      }
    }, {
      api: 'https://a.aa.cab/qq.music?msg={keyword}&n=1&type={quality}',
      idField: ['songmid', 'id', 'hash'],
      urlField: ['data.music', 'playUrl', 'url', 'data.url'],
      quality: {
        '128k': '0',
        '320k': '1',
        flac: '4',
        master: '5'
      }
    }]
  },
  wy: {
    name: '网易云音乐',
    apis: [{
      api: 'https://c.wwwweb.top/music/url',
      idField: ['hash', 'songmid'],
      urlField: ['url'],
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'lx-music-desktop/2.10.1'
      },
      body: {
        source: 'wy',
        musicId: '{id}',
        quality: '{quality}'
      },
      quality: {
        '128k': '128k',
        '320k': '320k',
        flac: 'flac',
        flac24bit: 'flac24bit',
        hires: 'hires',
        atmos: 'atmos',
        master: 'master'
      },
      after: function after(data) {
        if (data && data.code === 200 && data.url) return data.url;
        throw new Error(data && data.message || '无数据');
      }
    }, {
      api: 'https://musicserver.haitangw.cc/v1/music/resolve-url',
      idField: ['songmid', 'id', 'hash'],
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0'
      },
      body: {
        source: 'wy',
        rid: '{id}',
        level: '{quality}'
      },
      urlField: ['data.url'],
      quality: {
        '128k': 'standard',
        '320k': 'exhigh',
        flac: 'lossless',
        flac24bit: 'hires',
        hires: 'hires',
        atmos: 'jyeffect',
        master: 'jymaster'
      }
    }, {
      api: 'https://yy.zddyr.top/lx/api/?source=wy&songmid={id}&quality={quality}',
      idField: ['hash', 'songmid', 'id'],
      urlField: ['url', 'data.url'],
      quality: {
        '128k': '128k',
        '320k': '320k',
        flac: 'flac',
        hires: 'hires'
      }
    }, {
      api: 'https://mcp.nianxinxz.com/share/ceshi/wy.php?id={id}&level={quality}',
      idField: ['hash', 'songmid', 'id'],
      urlField: ['url'],
      quality: {
        '128k': 'standard',
        '320k': 'exhigh',
        flac: 'lossless',
        flac24bit: 'hires',
        hires: 'hires',
        master: 'jymaster',
        atmos: 'jyeffect'
      },
      after: function after(data) {
        if (data && data.code === 200 && data.url) return data.url;
        throw new Error(data && data.message || 'mcp 无数据');
      }
    }, {
      api: 'http://103.79.184.97/api/music/url?platform=wy&songId={id}&quality={quality}&key=6C1F-53W0-GRKI-EVFG',
      idField: ['songmid', 'songId', 'id', 'hash'],
      urlField: ['url', 'data.url', 'data'],
      quality: {
        '128k': '128k',
        '320k': '320k',
        flac: 'flac',
        flac24bit: 'flac24bit',
        hires: 'hires'
      },
      headers: {
        'User-Agent': 'lx-music-mobile/2.0.0',
        'X-Card-Key': '6C1F-53W0-GRKI-EVFG'
      }
    }]
  },
  mg: {
    name: '咪咕音乐',
    apis: [{
      api: 'https://yy.zddyr.top/lx/api/?source=migu&songmid={id}&quality={quality}',
      idField: ['songmid', 'id', 'hash'],
      urlField: ['url', 'data.url'],
      quality: {
        '128k': '128k',
        '320k': '320k',
        flac: 'flac',
        hires: 'hires'
      }
    }, {
      api: 'https://oiapi.net/api/MiGu_Music?msg={keyword}&br={quality}&n=1',
      idField: ['songmid', 'id', 'hash'],
      urlField: ['data.url', 'url'],
      quality: {
        '128k': 'LQ',
        '320k': 'HQ',
        flac: 'SQ',
        hires: 'SQ'
      }
    }]
  }
};
var XC_CHAIN = {
  master: ['master', 'atmos_plus', 'atmos'],
  jymaster: ['master', 'atmos_plus', 'atmos', 'jymaster'],
  atmos_plus: ['atmos_plus', 'atmos'],
  atmos: ['atmos'],
  sky: ['atmos_plus', 'atmos'],
  jyeffect: ['atmos'],
  hires: ['hires', 'flac24bit', 'flac'],
  flac24bit: ['flac24bit', 'flac'],
  flac: ['flac'],
  '320k': ['320k'],
  '128k': ['128k']
};
var _xcSubst = function xcSubst(val, map) {
  return typeof val === 'string' ? val.replace(/\{(id|quality|keyword)\}/g, function (_, k) {
    var _map$k;
    return (_map$k = map[k]) !== null && _map$k !== void 0 ? _map$k : '';
  }) : Array.isArray(val) ? val.map(function (v) {
    return _xcSubst(v, map);
  }) : val && _typeof(val) === 'object' ? Object.fromEntries(Object.entries(val).map(function (_ref2) {
    var _ref3 = _slicedToArray(_ref2, 2),
      k = _ref3[0],
      v = _ref3[1];
    return [k, _xcSubst(v, map)];
  })) : val;
};
var xcHas = function xcHas(api, name) {
  return [api.api, api.body, api.headers].some(function (v) {
    return v && JSON.stringify(v).includes('{' + name + '}');
  });
};
function xcMakeFn(platform, api, levelMap) {
  return /*#__PURE__*/function () {
    var _xcApi = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(mi, q) {
      var level, needId, needKw, id, kw, map, url, headers, data, out, parsed;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            level = levelMap[q];
            if (level) {
              _context2.n = 1;
              break;
            }
            throw new Error('不支持 ' + q);
          case 1:
            needId = xcHas(api, 'id');
            needKw = xcHas(api, 'keyword');
            id = needId ? idOf(mi, platform) : '';
            if (!(needId && !id)) {
              _context2.n = 2;
              break;
            }
            throw new Error('缺少ID');
          case 2:
            kw = needKw ? encodeURIComponent(mi.name || mi.title || mi.songname || '') : '';
            if (!(needKw && !kw)) {
              _context2.n = 3;
              break;
            }
            throw new Error('缺少歌曲名');
          case 3:
            map = {
              id: id,
              keyword: kw,
              quality: api.quality[level]
            };
            url = _xcSubst(api.api, map);
            headers = api.headers ? _xcSubst(api.headers, map) : {
              'User-Agent': 'Mozilla/5.0'
            };
            if (!((api.method || 'GET') === 'POST')) {
              _context2.n = 5;
              break;
            }
            _context2.n = 4;
            return httpPost(url, api.body ? _xcSubst(api.body, map) : {}, headers);
          case 4:
            data = _context2.v;
            _context2.n = 7;
            break;
          case 5:
            _context2.n = 6;
            return httpGet(url, null, headers);
          case 6:
            data = _context2.v;
          case 7:
            out = null;
            if (typeof api.after === 'function') {
              parsed = api.after(data);
              out = typeof parsed === 'string' ? parsed : pickField(parsed, api.urlField || ['url']);
            } else {
              out = pickField(data, api.urlField || ['url', 'data.url']);
            }
            if (out) {
              _context2.n = 8;
              break;
            }
            throw new Error('无URL');
          case 8:
            return _context2.a(2, httpsToHttp(out));
        }
      }, _callee2);
    }));
    function xcApi(_x130, _x131) {
      return _xcApi.apply(this, arguments);
    }
    return xcApi;
  }();
}
var XC_SOURCES = function compile() {
  var out = {};
  Object.keys(XC_CONFIG).forEach(function (p) {
    var byLevel = {};
    XC_CONFIG[p].apis.forEach(function (api, i) {
      var sid = 'std_' + p + '_' + (api.method === 'POST' ? 'p' : 'g') + i;
      var declared = Object.keys(api.quality || {});
      var levelMap = {};
      Object.keys(XC_CHAIN).forEach(function (want) {
        for (var _i5 = 0; _i5 < XC_CHAIN[want].length; _i5++) {
          var lv = XC_CHAIN[want][_i5];
          if (declared.indexOf(lv) >= 0) {
            levelMap[want] = lv;
            break;
          }
        }
      });
      if (!Object.keys(levelMap).length) return;
      var fn = xcMakeFn(p, api, levelMap);
      Object.keys(levelMap).forEach(function (lv) {
        (byLevel[lv] = byLevel[lv] || []).push({
          sid: sid,
          fn: fn
        });
      });
    });
    out[p] = byLevel;
  });
  return out;
}();
function xcCandidates(platform, q, existingSids) {
  var arr = (XC_SOURCES[platform] || {})[q] || [];
  var seen = {},
    list = [];
  for (var i = 0; i < arr.length; i++) {
    if (seen[arr[i].sid]) continue;
    if (existingSids && existingSids[arr[i].sid]) continue;
    seen[arr[i].sid] = 1;
    list.push(arr[i]);
  }
  return list;
}
function syncQualityTable() {
  var ORDER = ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master', 'jymaster', 'sky', 'jyeffect'];
  Object.keys(XC_SOURCES).forEach(function (p) {
    if (!sourceConfig[p]) return;
    var set = {};
    sourceConfig[p].qualitys.forEach(function (q) {
      set[q] = 1;
    });
    Object.keys(XC_SOURCES[p]).forEach(function (lv) {
      if ((XC_SOURCES[p][lv] || []).length) set[lv] = 1;
    });
    sourceConfig[p].qualitys = ORDER.filter(function (q) {
      return set[q];
    });
  });
}
var sourceConfig = {
  tx: {
    name: 'QQ音乐',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master', 'jyeffect', 'sky', 'jymaster']
  },
  wy: {
    name: '网易云',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master', 'jymaster', 'sky', 'jyeffect']
  },
  kg: {
    name: '酷狗',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master', 'jymaster', 'sky']
  },
  kw: {
    name: '酷我',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master']
  },
  mg: {
    name: '咪咕',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master']
  }
};
syncQualityTable();
var handleGetMusicUrl = /*#__PURE__*/function () {
  var _handleGetMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(source, musicInfo, quality) {
    var _ref4, _musicInfo$hash;
    var songId, title, singer, t0, supported, targetQuality, hostSize, expLog, pack, url, fromCache, cost, sid, _t2;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          songId = (_ref4 = (_musicInfo$hash = musicInfo.hash) !== null && _musicInfo$hash !== void 0 ? _musicInfo$hash : musicInfo.songmid) !== null && _ref4 !== void 0 ? _ref4 : musicInfo.id;
          if (songId) {
            _context3.n = 1;
            break;
          }
          throw new Error('无法获取歌曲ID');
        case 1:
          title = musicInfo.title || musicInfo.name || '未知歌曲';
          singer = musicInfo.artist || musicInfo.singer || '未知歌手';
          t0 = Date.now();
          supported = sourceConfig[source] ? sourceConfig[source].qualitys : ['128k'];
          targetQuality = supported.indexOf(quality) >= 0 ? quality : supported[supported.length - 1] || '128k';
          hostSize = expectedSize(musicInfo, targetQuality);
          expLog = hostSize > 0 ? (hostSize / 1048576).toFixed(2) + 'mb' : '未知';
          log('--- 开始 | ' + source + ' | ' + targetQuality + ' | ' + title + ' - ' + singer + ' | id=' + songId + ' | ' + expLog);
          _context3.p = 2;
          _context3.n = 3;
          return getOrFetchUrl(source, musicInfo, targetQuality);
        case 3:
          pack = _context3.v;
          url = pack._url;
          fromCache = pack._fromCache;
          cost = Date.now() - t0;
          sid = sidMap.get(String(url)) || (fromCache ? '缓存' : '未知');
          log('--- 结束 | ' + (fromCache ? '命中缓存' : '成功') + ' | ' + cost + 'ms | 最终使用源: ' + sid + (fromCache ? ' | ' + String(url) : ''));
          return _context3.a(2, url);
        case 4:
          _context3.p = 4;
          _t2 = _context3.v;
          log('--- 结束 | 失败 | ' + (Date.now() - t0) + 'ms | ' + (_t2 && _t2.message ? _t2.message : String(_t2)).slice(0, 160));
          throw _t2;
        case 5:
          return _context3.a(2);
      }
    }, _callee3, null, [[2, 4]]);
  }));
  function handleGetMusicUrl(_x132, _x133, _x134) {
    return _handleGetMusicUrl.apply(this, arguments);
  }
  return handleGetMusicUrl;
}();
on(EVENT_NAMES.request, function (payload) {
  var action = payload.action,
    source = payload.source,
    info = payload.info;
  if (action !== 'musicUrl') return Promise.reject(new Error('action not support'));
  if (!info || !info.musicInfo) return Promise.reject(new Error('请求参数不完整'));
  cleanupCache();
  var q = info.type || PLAY_LEVEL;
  return handleGetMusicUrl(source, info.musicInfo, q);
});
send(EVENT_NAMES.inited, {
  openDevTools: false,
  sources: sourceConfig
});