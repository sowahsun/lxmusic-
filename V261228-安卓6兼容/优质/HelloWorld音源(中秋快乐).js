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
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
/*!
 * @name 𝖧౿ᥣᥣ𝗈 Ԝ𝗈𝗋ᥣᑯ
 * @author hello world
 * @version 260925
 * @description 每天都要开心哦,无论如何...
 * 1004342496←有bug就说(应该没有🤓)或者催更
 */

var ENABLE_CACHE = true;
var CACHE_TTL = 20 * 60 * 1000;
var TIMEOUT = 10000;
var RACE_APIS = false;
var CONFIG = {
  kw: {
    name: '酷我音乐',
    apis: [{
      api: 'https://musicserver.haitangw.cc/v1/music/resolve-url',
      idField: ['hash', 'songmid', 'rid', 'id'],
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
      },
      before: function () {
        var deviceId = '',
          token = '',
          tokenTs = 0;
        var SCRIPT = 'YYMusicSource',
          VER = 'v1.0.0';
        return function (params) {
          if (!deviceId) deviceId = 'lx-online-' + Math.random().toString(36).substring(2, 8) + Date.now().toString(36).slice(-4);
          if (!token || Date.now() - tokenTs > 5 * 60 * 1000) {
            var payload = {
              device_id: deviceId,
              ip: '0.0.0.0',
              timestamp: Math.floor(Date.now() / 1000),
              random: Math.random().toString(36).substring(2, 12)
            };
            try {
              var _globalThis$lx;
              if ((_globalThis$lx = globalThis.lx) !== null && _globalThis$lx !== void 0 && (_globalThis$lx = _globalThis$lx.utils) !== null && _globalThis$lx !== void 0 && (_globalThis$lx = _globalThis$lx.buffer) !== null && _globalThis$lx !== void 0 && _globalThis$lx.from) {
                var buf = globalThis.lx.utils.buffer.from(JSON.stringify(payload), 'utf-8');
                token = globalThis.lx.utils.buffer.bufToString(buf, 'base64');
              } else {
                token = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
              }
            } catch (e) {
              token = '';
            }
            tokenTs = Date.now();
          }
          params.headers = params.headers || {};
          params.headers['X-Token'] = token;
          params.headers['X-Client'] = `${SCRIPT}/${VER} (Android)`;
          return params;
        };
      }()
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
      },
      before: function () {
        var deviceId = '',
          token = '',
          tokenTs = 0;
        var SCRIPT = 'YYMusicSource',
          VER = 'v1.0.0';
        return function (params) {
          if (!deviceId) deviceId = 'lx-online-' + Math.random().toString(36).substring(2, 8) + Date.now().toString(36).slice(-4);
          if (!token || Date.now() - tokenTs > 5 * 60 * 1000) {
            var payload = {
              device_id: deviceId,
              ip: '0.0.0.0',
              timestamp: Math.floor(Date.now() / 1000),
              random: Math.random().toString(36).substring(2, 12)
            };
            try {
              var _globalThis$lx2;
              if ((_globalThis$lx2 = globalThis.lx) !== null && _globalThis$lx2 !== void 0 && (_globalThis$lx2 = _globalThis$lx2.utils) !== null && _globalThis$lx2 !== void 0 && (_globalThis$lx2 = _globalThis$lx2.buffer) !== null && _globalThis$lx2 !== void 0 && _globalThis$lx2.from) {
                var buf = globalThis.lx.utils.buffer.from(JSON.stringify(payload), 'utf-8');
                token = globalThis.lx.utils.buffer.bufToString(buf, 'base64');
              } else {
                token = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
              }
            } catch (e) {
              token = '';
            }
            tokenTs = Date.now();
          }
          params.headers = params.headers || {};
          params.headers['X-Token'] = token;
          params.headers['X-Client'] = `${SCRIPT}/${VER} (Android)`;
          return params;
        };
      }()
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
        for (var _i = 0, _fields = fields; _i < _fields.length; _i++) {
          var f = _fields[_i];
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
        if (data.code === 200 && data.url) return data.url;
        throw new Error(data.message || '无数据');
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
      },
      before: function () {
        var deviceId = '',
          token = '',
          tokenTs = 0;
        var SCRIPT = 'YYMusicSource',
          VER = 'v1.0.0';
        return function (params) {
          if (!deviceId) deviceId = 'lx-online-' + Math.random().toString(36).substring(2, 8) + Date.now().toString(36).slice(-4);
          if (!token || Date.now() - tokenTs > 5 * 60 * 1000) {
            var payload = {
              device_id: deviceId,
              ip: '0.0.0.0',
              timestamp: Math.floor(Date.now() / 1000),
              random: Math.random().toString(36).substring(2, 12)
            };
            try {
              var _globalThis$lx3;
              if ((_globalThis$lx3 = globalThis.lx) !== null && _globalThis$lx3 !== void 0 && (_globalThis$lx3 = _globalThis$lx3.utils) !== null && _globalThis$lx3 !== void 0 && (_globalThis$lx3 = _globalThis$lx3.buffer) !== null && _globalThis$lx3 !== void 0 && _globalThis$lx3.from) {
                var buf = globalThis.lx.utils.buffer.from(JSON.stringify(payload), 'utf-8');
                token = globalThis.lx.utils.buffer.bufToString(buf, 'base64');
              } else {
                token = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
              }
            } catch (e) {
              token = '';
            }
            tokenTs = Date.now();
          }
          params.headers = params.headers || {};
          params.headers['X-Token'] = token;
          params.headers['X-Client'] = `${SCRIPT}/${VER} (Android)`;
          return params;
        };
      }()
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
        if (data.code === 200 && data.url) return data.url;
        throw new Error(data.message || 'mcp 无数据');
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
      },
      before: function () {
        var deviceId = '',
          token = '',
          tokenTs = 0;
        var SCRIPT = 'YYMusicSource',
          VER = 'v1.0.0';
        return function (params) {
          if (!deviceId) deviceId = 'lx-online-' + Math.random().toString(36).substring(2, 8) + Date.now().toString(36).slice(-4);
          if (!token || Date.now() - tokenTs > 5 * 60 * 1000) {
            var payload = {
              device_id: deviceId,
              ip: '0.0.0.0',
              timestamp: Math.floor(Date.now() / 1000),
              random: Math.random().toString(36).substring(2, 12)
            };
            try {
              var _globalThis$lx4;
              if ((_globalThis$lx4 = globalThis.lx) !== null && _globalThis$lx4 !== void 0 && (_globalThis$lx4 = _globalThis$lx4.utils) !== null && _globalThis$lx4 !== void 0 && (_globalThis$lx4 = _globalThis$lx4.buffer) !== null && _globalThis$lx4 !== void 0 && _globalThis$lx4.from) {
                var buf = globalThis.lx.utils.buffer.from(JSON.stringify(payload), 'utf-8');
                token = globalThis.lx.utils.buffer.bufToString(buf, 'base64');
              } else {
                token = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
              }
            } catch (e) {
              token = '';
            }
            tokenTs = Date.now();
          }
          params.headers = params.headers || {};
          params.headers['X-Token'] = token;
          params.headers['X-Client'] = `${SCRIPT}/${VER} (Android)`;
          return params;
        };
      }()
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
var _globalThis$lx5 = globalThis.lx,
  EVENT_NAMES = _globalThis$lx5.EVENT_NAMES,
  request = _globalThis$lx5.request,
  on = _globalThis$lx5.on,
  send = _globalThis$lx5.send;
var cache = Object.create(null);
var sourceKeys = Object.keys(CONFIG);
var getCache = function getCache(k) {
  var _cache$k;
  return ENABLE_CACHE && ((_cache$k = cache[k]) === null || _cache$k === void 0 ? void 0 : _cache$k.expire) > Date.now() ? cache[k].data : (delete cache[k], null);
};
var setCache = function setCache(k, d) {
  return ENABLE_CACHE && (cache[k] = {
    data: d,
    expire: Date.now() + CACHE_TTL
  });
};
var httpRequest = function httpRequest(url) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return new Promise(function (resolve, reject) {
    var timer = setTimeout(function () {
      return reject(new Error('请求超时'));
    }, options.timeout || TIMEOUT);
    request(url, _objectSpread({
      method: options.method || 'GET',
      headers: _objectSpread({
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
      }, options.headers)
    }, options.body !== undefined ? {
      body: options.body
    } : {}), function (err, resp) {
      clearTimeout(timer);
      if (err) return reject(err instanceof Error ? err : new Error(String(err)));
      if (!resp) return reject(new Error('空响应'));
      resolve({
        body: resp.body,
        statusCode: resp.statusCode || resp.status || 200,
        url: resp.url
      });
    });
  });
};
var getField = function getField(obj, path) {
  return path.split('.').reduce(function (val, p) {
    return val == null ? undefined : Array.isArray(val) ? /^\d+$/.test(p) ? val[+p] : val.map(function (v) {
      return v === null || v === void 0 ? void 0 : v[p];
    }).find(function (v) {
      return v != null && v !== '';
    }) : val[p];
  }, obj);
};
var asUrl = function asUrl(v) {
  return typeof v === 'string' && /^(https?:)?\/\//.test(v.trim()) ? v.trim().startsWith('//') ? 'https:' + v.trim() : v.trim() : null;
};
var findUrl = function findUrl(data, fields) {
  return data == null ? null : asUrl(data) || fields.map(function (f) {
    return asUrl(getField(data, f));
  }).find(Boolean) || null;
};
var getSongId = function getSongId(info, fields) {
  var _fields$map$find$toSt, _fields$map$find;
  return (_fields$map$find$toSt = (_fields$map$find = fields.map(function (f) {
    return getField(info, f);
  }).find(function (v) {
    return v !== undefined && v !== null && v !== '';
  })) === null || _fields$map$find === void 0 ? void 0 : _fields$map$find.toString()) !== null && _fields$map$find$toSt !== void 0 ? _fields$map$find$toSt : '';
};
var qualitys = Object.create(null);
var sources = Object.create(null);
var idFieldsBySource = Object.create(null);
sourceKeys.forEach(function (s) {
  var apiList = CONFIG[s].apis || [];
  var qs = _toConsumableArray(new Set(apiList.flatMap(function (a) {
    return Object.keys(a.quality || {});
  })));
  qualitys[s] = qs.reduce(function (acc, q) {
    return acc[q] = q, acc;
  }, {});
  sources[s] = {
    name: CONFIG[s].name,
    type: 'music',
    actions: ['musicUrl'],
    qualitys: qs
  };
  idFieldsBySource[s] = _toConsumableArray(new Set(apiList.flatMap(function (a) {
    return a.idField || [];
  })));
});
qualitys.local = {};
sources.local = {
  name: '本地音乐',
  type: 'music',
  actions: ['musicUrl', 'lyric', 'pic'],
  qualitys: []
};
var FALLBACK = {
  master: ['master', 'atmos_plus', 'atmos', 'hires', 'flac24bit', 'flac', '320k', '128k'],
  atmos_plus: ['atmos_plus', 'atmos', 'hires', 'flac24bit', 'flac', '320k', '128k'],
  atmos: ['atmos', 'hires', 'flac24bit', 'flac', '320k', '128k'],
  hires: ['hires', 'flac24bit', 'flac', '320k', '128k'],
  flac24bit: ['flac24bit', 'flac', '320k', '128k'],
  flac: ['flac', '320k', '128k'],
  '320k': ['320k', '128k'],
  '128k': ['128k']
};
var _substitute = function substitute(val, map) {
  return typeof val === 'string' ? val.replace(/\{(id|quality|keyword)\}/g, function (_, k) {
    var _map$k;
    return (_map$k = map[k]) !== null && _map$k !== void 0 ? _map$k : '';
  }) : Array.isArray(val) ? val.map(function (v) {
    return _substitute(v, map);
  }) : val && _typeof(val) === 'object' ? Object.fromEntries(Object.entries(val).map(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      k = _ref2[0],
      v = _ref2[1];
    return [k, _substitute(v, map)];
  })) : val;
};
var hasPlaceholder = function hasPlaceholder(api, name) {
  return [api.api, api.body, api.headers].some(function (v) {
    return v && JSON.stringify(v).includes(`{${name}}`);
  });
};
var resolveRedirectUrl = function resolveRedirectUrl(resp, baseUrl) {
  return resp.url ? asUrl(resp.url) || function () {
    try {
      return new URL(resp.url, baseUrl).href;
    } catch (_unused) {
      return null;
    }
  }() : null;
};
var buildParams = function buildParams(api, info, quality, keyword) {
  var needsId = hasPlaceholder(api, 'id');
  var needsKeyword = hasPlaceholder(api, 'keyword');
  var id = needsId ? getSongId(info, api.idField) : '';
  if (needsId && !id) throw new Error('缺少id字段');
  if (needsKeyword && !keyword) throw new Error('缺少歌曲名');
  var map = {
    id,
    keyword,
    quality: api.quality ? api.quality[quality] : quality
  };
  var params = {
    url: _substitute(api.api, map),
    headers: api.headers ? _substitute(api.headers, map) : undefined,
    body: api.body ? _substitute(api.body, map) : undefined
  };
  if (typeof api.before === 'function') params = api.before(params) || params;
  if (!params.url || /\{[^}]*\}/.test(params.url)) throw new Error('URL模板未配置');
  return params;
};
var runRaw = /*#__PURE__*/function () {
  var _runRaw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(api, params) {
    var tryMethod, firstMethod, resp, abs, _t;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          if (!(api.followRedirect === false)) {
            _context2.n = 1;
            break;
          }
          return _context2.a(2, params.url);
        case 1:
          tryMethod = /*#__PURE__*/function () {
            var _tryMethod = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(method) {
              var r, err;
              return _regenerator().w(function (_context) {
                while (1) switch (_context.n) {
                  case 0:
                    _context.n = 1;
                    return httpRequest(params.url, {
                      method,
                      headers: params.headers,
                      timeout: api.timeout
                    });
                  case 1:
                    r = _context.v;
                    if (!(r.statusCode >= 400)) {
                      _context.n = 2;
                      break;
                    }
                    err = new Error(`状态码${r.statusCode}`);
                    err.statusCode = r.statusCode;
                    throw err;
                  case 2:
                    return _context.a(2, r);
                }
              }, _callee);
            }));
            function tryMethod(_x3) {
              return _tryMethod.apply(this, arguments);
            }
            return tryMethod;
          }();
          firstMethod = api.method || 'HEAD';
          _context2.p = 2;
          _context2.n = 3;
          return tryMethod(firstMethod);
        case 3:
          resp = _context2.v;
          _context2.n = 7;
          break;
        case 4:
          _context2.p = 4;
          _t = _context2.v;
          if (!(firstMethod === 'GET' || _t.statusCode !== 405)) {
            _context2.n = 5;
            break;
          }
          throw _t;
        case 5:
          _context2.n = 6;
          return tryMethod('GET');
        case 6:
          resp = _context2.v;
        case 7:
          if (![301, 302, 303, 307, 308].includes(resp.statusCode)) {
            _context2.n = 8;
            break;
          }
          abs = resolveRedirectUrl(resp, params.url);
          if (!abs) {
            _context2.n = 8;
            break;
          }
          return _context2.a(2, abs);
        case 8:
          return _context2.a(2, params.url);
      }
    }, _callee2, null, [[2, 4]]);
  }));
  function runRaw(_x, _x2) {
    return _runRaw.apply(this, arguments);
  }
  return runRaw;
}();
var runStandard = /*#__PURE__*/function () {
  var _runStandard = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(api, params) {
    var resp, abs, direct, data, parsed, u, result;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.n = 1;
          return httpRequest(params.url, {
            method: api.method || 'GET',
            headers: params.headers,
            body: params.body,
            timeout: api.timeout
          });
        case 1:
          resp = _context3.v;
          if (!(api.followRedirect !== false && [301, 302, 303, 307, 308].includes(resp.statusCode))) {
            _context3.n = 2;
            break;
          }
          abs = resolveRedirectUrl(resp, params.url);
          if (!abs) {
            _context3.n = 2;
            break;
          }
          return _context3.a(2, abs);
        case 2:
          direct = asUrl(resp.body);
          if (!direct) {
            _context3.n = 3;
            break;
          }
          return _context3.a(2, direct);
        case 3:
          data = typeof resp.body === 'string' ? JSON.parse(resp.body) : resp.body;
          parsed = typeof api.after === 'function' ? api.after(data) : data;
          if (!(typeof parsed === 'string')) {
            _context3.n = 4;
            break;
          }
          u = asUrl(parsed);
          if (!u) {
            _context3.n = 4;
            break;
          }
          return _context3.a(2, u);
        case 4:
          result = findUrl(parsed, api.urlField || ['url', 'data.url', 'playUrl']);
          if (!result) {
            _context3.n = 5;
            break;
          }
          return _context3.a(2, result);
        case 5:
          throw new Error('响应中未找到有效链接');
        case 6:
          return _context3.a(2);
      }
    }, _callee3);
  }));
  function runStandard(_x4, _x5) {
    return _runStandard.apply(this, arguments);
  }
  return runStandard;
}();
var tryApi = /*#__PURE__*/function () {
  var _tryApi = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(s, info, quality) {
    var apiList, keyword, run, fails, _iterator, _step, api, _t3, _t4, _t5;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          apiList = CONFIG[s].apis;
          if (apiList !== null && apiList !== void 0 && apiList.length) {
            _context5.n = 1;
            break;
          }
          throw new Error('无API配置');
        case 1:
          keyword = encodeURIComponent(info.name || info.songname || '');
          run = /*#__PURE__*/function () {
            var _run = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(api) {
              var tag, params, _t2;
              return _regenerator().w(function (_context4) {
                while (1) switch (_context4.p = _context4.n) {
                  case 0:
                    tag = api.api.split('?')[0].split('/').pop() || 'api';
                    if (!(api.quality && !api.quality[quality])) {
                      _context4.n = 1;
                      break;
                    }
                    throw new Error(`${tag}:不支持${quality}`);
                  case 1:
                    _context4.p = 1;
                    params = buildParams(api, info, quality, keyword);
                    _context4.n = 2;
                    return api.raw ? runRaw(api, params) : runStandard(api, params);
                  case 2:
                    return _context4.a(2, _context4.v);
                  case 3:
                    _context4.p = 3;
                    _t2 = _context4.v;
                    throw new Error(`${tag}:${_t2.message}`);
                  case 4:
                    return _context4.a(2);
                }
              }, _callee4, null, [[1, 3]]);
            }));
            function run(_x9) {
              return _run.apply(this, arguments);
            }
            return run;
          }();
          if (!RACE_APIS) {
            _context5.n = 5;
            break;
          }
          _context5.p = 2;
          _context5.n = 3;
          return Promise.any(apiList.map(run));
        case 3:
          return _context5.a(2, _context5.v);
        case 4:
          _context5.p = 4;
          _t3 = _context5.v;
          throw new Error(`所有API均失败(${quality}) [${(_t3.errors || [_t3]).map(function (e) {
            return e.message || String(e);
          }).join(' | ')}]`);
        case 5:
          fails = [];
          _iterator = _createForOfIteratorHelper(apiList);
          _context5.p = 6;
          _iterator.s();
        case 7:
          if ((_step = _iterator.n()).done) {
            _context5.n = 12;
            break;
          }
          api = _step.value;
          _context5.p = 8;
          _context5.n = 9;
          return run(api);
        case 9:
          return _context5.a(2, _context5.v);
        case 10:
          _context5.p = 10;
          _t4 = _context5.v;
          fails.push(_t4.message || String(_t4));
        case 11:
          _context5.n = 7;
          break;
        case 12:
          _context5.n = 14;
          break;
        case 13:
          _context5.p = 13;
          _t5 = _context5.v;
          _iterator.e(_t5);
        case 14:
          _context5.p = 14;
          _iterator.f();
          return _context5.f(14);
        case 15:
          throw new Error(`所有API均失败(${quality}) [${fails.join(' | ')}]`);
        case 16:
          return _context5.a(2);
      }
    }, _callee5, null, [[8, 10], [6, 13, 14, 15], [2, 4]]);
  }));
  function tryApi(_x6, _x7, _x8) {
    return _tryApi.apply(this, arguments);
  }
  return tryApi;
}();
var inflight = Object.create(null);
var apis = sourceKeys.reduce(function (acc, s) {
  acc[s] = {
    musicUrl(info, quality) {
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
        var identity, key, cached, run;
        return _regenerator().w(function (_context7) {
          while (1) switch (_context7.p = _context7.n) {
            case 0:
              if (info) {
                _context7.n = 1;
                break;
              }
              throw new Error('缺少musicInfo');
            case 1:
              identity = getSongId(info, idFieldsBySource[s]) || [info.name, info.singer || info.artist].filter(Boolean).join('-');
              key = `${s}_${identity || `anon${Math.random().toString(36).slice(2)}`}_${quality}`;
              cached = getCache(key);
              if (!cached) {
                _context7.n = 2;
                break;
              }
              return _context7.a(2, cached);
            case 2:
              if (!inflight[key]) {
                _context7.n = 3;
                break;
              }
              return _context7.a(2, inflight[key]);
            case 3:
              run = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
                var fails, _iterator2, _step2, q, result, _t6, _t7;
                return _regenerator().w(function (_context6) {
                  while (1) switch (_context6.p = _context6.n) {
                    case 0:
                      fails = [];
                      _iterator2 = _createForOfIteratorHelper(FALLBACK[quality] || [quality]);
                      _context6.p = 1;
                      _iterator2.s();
                    case 2:
                      if ((_step2 = _iterator2.n()).done) {
                        _context6.n = 8;
                        break;
                      }
                      q = _step2.value;
                      if (qualitys[s].hasOwnProperty(q)) {
                        _context6.n = 3;
                        break;
                      }
                      return _context6.a(3, 7);
                    case 3:
                      _context6.p = 3;
                      _context6.n = 4;
                      return tryApi(s, info, q);
                    case 4:
                      result = _context6.v;
                      if (!result) {
                        _context6.n = 5;
                        break;
                      }
                      setCache(key, result);
                      return _context6.a(2, result);
                    case 5:
                      _context6.n = 7;
                      break;
                    case 6:
                      _context6.p = 6;
                      _t6 = _context6.v;
                      fails.push(_t6.message || String(_t6));
                    case 7:
                      _context6.n = 2;
                      break;
                    case 8:
                      _context6.n = 10;
                      break;
                    case 9:
                      _context6.p = 9;
                      _t7 = _context6.v;
                      _iterator2.e(_t7);
                    case 10:
                      _context6.p = 10;
                      _iterator2.f();
                      return _context6.f(10);
                    case 11:
                      throw new Error(fails.length ? fails.join(' || ') : '所有音质均失败');
                    case 12:
                      return _context6.a(2);
                  }
                }, _callee6, null, [[3, 6], [1, 9, 10, 11]]);
              }))();
              inflight[key] = run;
              _context7.p = 4;
              _context7.n = 5;
              return run;
            case 5:
              return _context7.a(2, _context7.v);
            case 6:
              _context7.p = 6;
              delete inflight[key];
              return _context7.f(6);
            case 7:
              return _context7.a(2);
          }
        }, _callee7, null, [[4,, 6, 7]]);
      }))();
    }
  };
  return acc;
}, {});
on(EVENT_NAMES.request, function () {
  var _qualitys$source;
  var _ref4 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    source = _ref4.source,
    action = _ref4.action,
    info = _ref4.info;
  if (!apis[source] || action !== 'musicUrl') return Promise.reject('不支持');
  if (!((_qualitys$source = qualitys[source]) !== null && _qualitys$source !== void 0 && _qualitys$source[info === null || info === void 0 ? void 0 : info.type])) return Promise.reject(`不支持的音质: ${info === null || info === void 0 ? void 0 : info.type}`);
  return apis[source].musicUrl(info.musicInfo, info.type).catch(function (e) {
    return Promise.reject(e.message);
  });
});
send(EVENT_NAMES.inited, {
  openDevTools: false,
  sources
});