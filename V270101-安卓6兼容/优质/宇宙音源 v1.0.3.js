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

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/*!
 * @name 宇宙音源
 * @author Toskysun
 * @description 超级无敌究极至尊拼好源！交流群：1064805856。
 * @version 1.0.3
 */
;
(function () {
  'use strict';

  var _globalThis$lx = globalThis.lx,
    EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
    on = _globalThis$lx.on,
    send = _globalThis$lx.send,
    request = _globalThis$lx.request,
    utils = _globalThis$lx.utils;
  var enc = encodeURIComponent;
  var names = {
    tx: 'QQ音乐',
    wy: '网易云音乐',
    kw: '酷我音乐',
    kg: '酷狗音乐',
    mg: '咪咕音乐',
    qs: '汽水音乐'
  };
  var qqLevels = {
    '128k': 6,
    '320k': 8,
    flac: 10,
    flac24bit: 10,
    hires: 14,
    atmos: 13,
    atmos_plus: 16,
    master: 14
  };
  var rates = {
    '128k': 128,
    '320k': 320,
    flac: 740
  };
  var cache = new Map();
  var pending = new Map();
  var cooldown = new Map();
  function get(url) {
    var headers = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var timeout = url.startsWith(xhBase) ? 8500 : /vkeys\.cn|haitangw\./.test(url) ? 6000 : 4000;
    return new Promise(function (resolve, reject) {
      var cancel;
      var timer = setTimeout(function () {
        reject(Error('请求超时'));
        if (typeof cancel === 'function') cancel();
      }, timeout);
      try {
        cancel = request(url, {
          method: 'GET',
          headers,
          timeout
        }, function (err, response, body) {
          var _response$body;
          clearTimeout(timer);
          if (err || (response === null || response === void 0 ? void 0 : response.statusCode) >= 400) {
            if (url.startsWith(xhBase) && [401, 403].includes(response === null || response === void 0 ? void 0 : response.statusCode)) cache.delete('xh-session');
            return reject(Error('接口不可用'));
          }
          var data = (_response$body = response === null || response === void 0 ? void 0 : response.body) !== null && _response$body !== void 0 ? _response$body : body;
          if (typeof data === 'string') {
            try {
              data = JSON.parse(data);
            } catch (_unused) {}
          }
          resolve(data);
        });
      } catch (err) {
        clearTimeout(timer);
        reject(err);
      }
    });
  }
  function audioResult(root, url) {
    var _parts$find, _parts$find2;
    var data = root === null || root === void 0 ? void 0 : root.data;
    var parts = [data === null || data === void 0 ? void 0 : data.data, data, root, data === null || data === void 0 ? void 0 : data.extra, root === null || root === void 0 ? void 0 : root.extra].filter(Boolean);
    url = url || ((_parts$find = parts.find(function (x) {
      return typeof x.url === 'string';
    })) === null || _parts$find === void 0 ? void 0 : _parts$find.url);
    var param = function param(name) {
      var match = typeof url === 'string' && url.match(new RegExp('[?&]' + name + '=([^&#]+)', 'i'));
      if (!match) return '';
      try {
        return decodeURIComponent(match[1]);
      } catch (_unused2) {
        return '';
      }
    };
    var ekey = parts.map(function (x) {
      return x.ekey || x.eKey;
    }).find(function (x) {
      return typeof x === 'string' && x.trim();
    }) || param('ekey');
    var format = ((_parts$find2 = parts.find(function (x) {
      return typeof x.format === 'string' && x.format;
    })) === null || _parts$find2 === void 0 ? void 0 : _parts$find2.format) || param('format');
    var protectedStream = parts.some(function (x) {
      return [1, '1', true, 'true'].includes(x.encrypted);
    });
    return {
      url,
      ekey,
      format,
      protectedStream
    };
  }
  function validate(value, q) {
    var _url$split$0$match;
    var _ref = typeof value === 'string' ? audioResult(null, value) : value,
      url = _ref.url,
      ekey = _ref.ekey,
      format = _ref.format,
      protectedStream = _ref.protectedStream;
    if (typeof url !== 'string' || url.length > 2048 || !/^https?:\/\/[^\s/?#]+\/[^\s]+$/i.test(url)) throw Error('无播放地址');
    var ext = ((_url$split$0$match = url.split(/[?#]/)[0].match(/\.([\w]+)$/)) === null || _url$split$0$match === void 0 || (_url$split$0$match = _url$split$0$match[1]) === null || _url$split$0$match === void 0 ? void 0 : _url$split$0$match.toLowerCase()) || '';
    var declared = String(format || '').toLowerCase().replace(/^\./, '');
    var encrypted = [ext, declared].find(function (f) {
      return /^(mflac0?|mgg[01]?|mmp[34]|qmc(flac|ogg|[023]))$/.test(f);
    });
    if (/^(jpg|jpeg|png|webp|gif|html?|json|lrc)$/.test(ext)) throw Error('非音频');
    if (!q.endsWith('k') && [ext, declared].some(function (f) {
      return /^(mp3|aac|m4a|ogg|mgg[01]?|mmp[34]|qmcogg|wma|opus|mp4)$/.test(f);
    })) throw Error('音质不符');
    var key = typeof ekey === 'string' ? ekey.trim() : '';
    if ((encrypted || protectedStream) && key.length < 32) throw Error('加密音频缺少有效 ekey');
    if (key.length >= 32) return {
      url,
      ekey: key,
      format: encrypted || declared || ext,
      quality: q
    };
    return url;
  }
  function cached(key, load) {
    var hit = cache.get(key);
    if (hit && hit.until > Date.now()) return hit.url;
    if (!pending.has(key)) {
      var result = load().then(function (url) {
        if (cache.size >= 160) cache.delete(cache.keys().next().value);
        cache.set(key, {
          url,
          until: Date.now() + 120000
        });
        return url;
      }).finally(function () {
        return pending.delete(key);
      });
      pending.set(key, result);
    }
    return pending.get(key);
  }
  function qq(id, q) {
    var level = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : qqLevels[q];
    return cached(JSON.stringify(['vkeys', id, level]), /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var item;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return qqUrl(id, q, level);
          case 1:
            item = _context.v;
            validate(item, q);
            return _context.a(2, item);
        }
      }, _callee);
    })));
  }
  function qqUrl(_x, _x2, _x3) {
    return _qqUrl.apply(this, arguments);
  }
  function _qqUrl() {
    _qqUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(id, q, level) {
      var result, data, kbps;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            _context16.n = 1;
            return get('https://api.vkeys.cn/music/tencent/song/link?mid=' + id + '&quality=' + level);
          case 1:
            result = _context16.v;
            data = result.data;
            if (!(data !== null && data !== void 0 && data.songMID && enc(data.songMID) !== id)) {
              _context16.n = 2;
              break;
            }
            throw Error('歌曲不符');
          case 2:
            kbps = parseInt(data === null || data === void 0 ? void 0 : data.kbps, 10);
            if (!(kbps && kbps < (q === '128k' ? 110 : q === '320k' ? 270 : 330))) {
              _context16.n = 3;
              break;
            }
            throw Error('码率偏低');
          case 3:
            return _context16.a(2, audioResult(result, (data === null || data === void 0 ? void 0 : data.url) || (data === null || data === void 0 ? void 0 : data.link)));
        }
      }, _callee16);
    }));
    return _qqUrl.apply(this, arguments);
  }
  function normalize(value) {
    return String(value || '').replace(/&amp;/g, '&').replace(/\s+/g, '').toLowerCase();
  }
  function matches(m, name, singer, seconds) {
    var duration = /^\d+:\d+$/.test(m.interval) ? m.interval.split(':').reduce(function (a, b) {
      return a * 60 + Number(b);
    }, 0) : 0;
    return normalize(name) === normalize(m.name) && normalize(singer) === normalize(m.singer) && (!duration || !seconds || Math.abs(duration - seconds) <= 5);
  }
  function matchNetease(_x4) {
    return _matchNetease.apply(this, arguments);
  }
  function _matchNetease() {
    _matchNetease = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(m) {
      var query, _i3, _arr2, path, data, hit, _t0;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.p = _context17.n) {
          case 0:
            query = '?type=1&limit=20&s=' + enc(m.name + ' ' + m.singer);
            _i3 = 0, _arr2 = ['get', 'get/web'];
          case 1:
            if (!(_i3 < _arr2.length)) {
              _context17.n = 7;
              break;
            }
            path = _arr2[_i3];
            _context17.p = 2;
            _context17.n = 3;
            return get('https://music.163.com/api/search/' + path + query);
          case 3:
            data = _context17.v;
            hit = data.result.songs.find(function (x) {
              return matches(m, x.name, x.artists.map(function (a) {
                return a.name;
              }).join('、'), x.duration / 1000);
            });
            if (!(hit !== null && hit !== void 0 && hit.id)) {
              _context17.n = 4;
              break;
            }
            return _context17.a(2, enc(hit.id));
          case 4:
            _context17.n = 6;
            break;
          case 5:
            _context17.p = 5;
            _t0 = _context17.v;
          case 6:
            _i3++;
            _context17.n = 1;
            break;
          case 7:
            throw Error('网易云无匹配版本');
          case 8:
            return _context17.a(2);
        }
      }, _callee17, null, [[2, 5]]);
    }));
    return _matchNetease.apply(this, arguments);
  }
  function miguInfo(_x5) {
    return _miguInfo.apply(this, arguments);
  }
  function _miguInfo() {
    _miguInfo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(m) {
      var _data$resource;
      var id, data, song;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.n) {
          case 0:
            id = m.copyrightId;
            if (!(!id || m.name && m.singer)) {
              _context18.n = 1;
              break;
            }
            return _context18.a(2, m);
          case 1:
            _context18.n = 2;
            return get('https://c.musicapp.migu.cn/MIGUM2.0/v1.0/content/resourceinfo.do?resourceType=2&copyrightId=' + enc(id));
          case 2:
            data = _context18.v;
            song = (_data$resource = data.resource) === null || _data$resource === void 0 ? void 0 : _data$resource.find(function (x) {
              return String(x.copyrightId) === String(id);
            });
            if (!(!(song !== null && song !== void 0 && song.songName) || !song.singer)) {
              _context18.n = 3;
              break;
            }
            throw Error('咪咕歌曲信息不完整');
          case 3:
            if (!(m.name && normalize(m.name) !== normalize(song.songName) || m.singer && normalize(m.singer) !== normalize(song.singer))) {
              _context18.n = 4;
              break;
            }
            throw Error('咪咕歌曲信息不符');
          case 4:
            return _context18.a(2, _objectSpread(_objectSpread({}, m), {}, {
              name: song.songName,
              singer: song.singer
            }));
        }
      }, _callee18);
    }));
    return _miguInfo.apply(this, arguments);
  }
  function matchKugou(_x6, _x7) {
    return _matchKugou.apply(this, arguments);
  }
  function _matchKugou() {
    _matchKugou = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(m, q) {
      var data, hit, field;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.n) {
          case 0:
            _context19.n = 1;
            return get('https://songsearch.kugou.com/song_search_v2?page=1&pagesize=20&keyword=' + enc(m.name + ' ' + m.singer));
          case 1:
            data = _context19.v;
            hit = data.data.lists.find(function (x) {
              return matches(m, x.SongName, x.SingerName, x.Duration);
            });
            field = {
              '128k': 'FileHash',
              '320k': 'HQFileHash',
              flac: 'SQFileHash'
            }[q];
            if (!(!(hit !== null && hit !== void 0 && hit[field]) || m.hash && normalize(m.hash) !== normalize(hit.FileHash))) {
              _context19.n = 2;
              break;
            }
            throw Error('酷狗无匹配版本');
          case 2:
            return _context19.a(2, kugou({
              _types: {
                [q]: {
                  hash: hit[field]
                }
              }
            }, q));
        }
      }, _callee19);
    }));
    return _matchKugou.apply(this, arguments);
  }
  function matchQQ(_x8) {
    return _matchQQ.apply(this, arguments);
  }
  function _matchQQ() {
    _matchQQ = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(m) {
      var data, hit;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.n) {
          case 0:
            if (!(!m.name || !m.singer)) {
              _context20.n = 1;
              break;
            }
            throw Error('缺少匹配信息');
          case 1:
            _context20.n = 2;
            return get('https://c.y.qq.com/soso/fcgi-bin/client_search_cp?format=json&p=1&n=10&w=' + enc(m.name + ' ' + m.singer));
          case 2:
            data = _context20.v;
            hit = data.data.song.list.find(function (x) {
              return matches(m, x.songname, x.singer.map(function (a) {
                return a.name;
              }).join('、'), x.interval);
            });
            if (hit !== null && hit !== void 0 && hit.songmid) {
              _context20.n = 3;
              break;
            }
            throw Error('未找到同一版本');
          case 3:
            return _context20.a(2, enc(hit.songmid));
        }
      }, _callee20);
    }));
    return _matchQQ.apply(this, arguments);
  }
  function luna(_x9, _x0, _x1) {
    return _luna.apply(this, arguments);
  }
  function _luna() {
    _luna = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(id, q, endpoint) {
      var data, player, raw, model, quality, item;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.n) {
          case 0:
            _context21.n = 1;
            return get('https://beta-luna.douyin.com/luna/h5/' + endpoint + '?track_id=' + id + '&device_platform=web');
          case 1:
            data = _context21.v;
            player = (data.seo_track || data).track_player;
            raw = player.video_model || player.videoModel;
            model = typeof raw === 'string' ? JSON.parse(raw) : raw;
            quality = q === '320k' ? 'highest' : 'higher';
            item = model.video_list.find(function (x) {
              var _x$video_meta;
              return ((_x$video_meta = x.video_meta) === null || _x$video_meta === void 0 ? void 0 : _x$video_meta.quality) === quality;
            });
            return _context21.a(2, (item === null || item === void 0 ? void 0 : item.main_url) || (item === null || item === void 0 ? void 0 : item.backup_url));
        }
      }, _callee21);
    }));
    return _luna.apply(this, arguments);
  }
  function kugou(_x10, _x11) {
    return _kugou.apply(this, arguments);
  }
  function _kugou() {
    _kugou = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(m, q) {
      var _m$_types4, _data$data;
      var hash, key, data, urls;
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.n) {
          case 0:
            hash = ((_m$_types4 = m._types) === null || _m$_types4 === void 0 || (_m$_types4 = _m$_types4[q]) === null || _m$_types4 === void 0 ? void 0 : _m$_types4.hash) || (q === '128k' ? m.hash : null);
            if (hash) {
              _context22.n = 1;
              break;
            }
            throw Error('缺少对应音质哈希');
          case 1:
            key = utils.crypto.md5(hash + 'kgcloudv2');
            _context22.n = 2;
            return get('https://trackercdn.kugou.com/i/v2/?cdnBackup=1&behavior=download&pid=1&cmd=21&appid=1001&hash=' + enc(hash) + '&key=' + enc(key));
          case 2:
            data = _context22.v;
            urls = data.mp3Url || data.url || ((_data$data = data.data) === null || _data$data === void 0 ? void 0 : _data$data.url);
            return _context22.a(2, audioResult(data, Array.isArray(urls) ? urls[0] : urls));
        }
      }, _callee22);
    }));
    return _kugou.apply(this, arguments);
  }
  var xhBase = 'https://yy.kxwa.top/lx/api/';
  var xhHeaders = {
    'User-Agent': 'lx-music',
    'X-Client': 'LX-Music-Mobile'
  };
  var device = 'lx-online-' + Math.random().toString(36).slice(2, 12);
  function xinghai(_x12, _x13, _x14) {
    return _xinghai.apply(this, arguments);
  }
  function _xinghai() {
    _xinghai = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(source, m, q) {
      var _m$_types5;
      var songmid, params, hash, query, token;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.n) {
          case 0:
            songmid = m.songmid || m.id || m.hash;
            params = source === 'kg' ? {
              source,
              quality: q,
              songmid,
              albumId: m.albumId || '',
              mainHash: m.hash || ''
            } : {
              source,
              name: m.name || '',
              singer: m.singer || '',
              songmid,
              interval: m.interval || '',
              albumName: m.albumName || '',
              quality: q
            };
            hash = (_m$_types5 = m._types) === null || _m$_types5 === void 0 || (_m$_types5 = _m$_types5[q]) === null || _m$_types5 === void 0 ? void 0 : _m$_types5.hash;
            if (source === 'kg' && hash) params.hash = hash;
            query = Object.keys(params).map(function (k) {
              return k + '=' + enc(params[k]);
            }).join('&');
            _context25.n = 1;
            return cached('xh-session', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23() {
              var _ticket$data;
              var ticket;
              return _regenerator().w(function (_context23) {
                while (1) switch (_context23.n) {
                  case 0:
                    _context23.n = 1;
                    return get(xhBase + 'token.php?device_id=' + device, xhHeaders);
                  case 1:
                    ticket = _context23.v;
                    if (ticket !== null && ticket !== void 0 && (_ticket$data = ticket.data) !== null && _ticket$data !== void 0 && _ticket$data.token) {
                      _context23.n = 2;
                      break;
                    }
                    throw Error('会话不可用');
                  case 2:
                    return _context23.a(2, ticket.data.token);
                }
              }, _callee23);
            })));
          case 1:
            token = _context25.v;
            return _context25.a(2, cached('xh:' + query, /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24() {
              var _item$url;
              var result, item, header, magic;
              return _regenerator().w(function (_context24) {
                while (1) switch (_context24.n) {
                  case 0:
                    _context24.n = 1;
                    return get(xhBase + '?' + query, _objectSpread(_objectSpread({}, xhHeaders), {}, {
                      'X-Token': token
                    }));
                  case 1:
                    result = _context24.v;
                    if (result.code === 401 || result.code === 403) cache.delete('xh-session');
                    if (!(result.code !== 200 || result.quality && result.quality !== q || source === 'kw' && q === 'hires' && result.quality !== q)) {
                      _context24.n = 2;
                      break;
                    }
                    throw Error('未取得指定音质');
                  case 2:
                    item = audioResult(result);
                    if (!(source === 'kw' && !item.ekey && (_item$url = item.url) !== null && _item$url !== void 0 && _item$url.startsWith(xhBase + 'kwplay.php?') && (result.encrypted || item.format === 'mflac'))) {
                      _context24.n = 5;
                      break;
                    }
                    _context24.n = 3;
                    return get(item.url, {
                      Range: 'bytes=0-3'
                    });
                  case 3:
                    header = _context24.v;
                    magic = typeof header === 'string' ? header.slice(0, 4) : _callSpread(String.fromCharCode, String, _toConsumableArray(new Uint8Array(header).slice(0, 4)));
                    if (!(magic !== 'fLaC')) {
                      _context24.n = 4;
                      break;
                    }
                    throw Error('无法确认代理音频格式');
                  case 4:
                    item.format = 'flac';
                    item.protectedStream = false;
                  case 5:
                    validate(item, q);
                    return _context24.a(2, item);
                }
              }, _callee24);
            }))));
        }
      }, _callee25);
    }));
    return _xinghai.apply(this, arguments);
  }
  function originalTrack(_x15) {
    return _originalTrack.apply(this, arguments);
  }
  function _originalTrack() {
    _originalTrack = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(id) {
      var _page$seo_track, _urls$index, _urls$index2;
      var page, vid, ticket, data, model, tracks, urls, index;
      return _regenerator().w(function (_context26) {
        while (1) switch (_context26.n) {
          case 0:
            _context26.n = 1;
            return get('https://beta-luna.douyin.com/luna/h5/seo_track?track_id=' + id + '&device_platform=web');
          case 1:
            page = _context26.v;
            vid = (_page$seo_track = page.seo_track) === null || _page$seo_track === void 0 || (_page$seo_track = _page$seo_track.track) === null || _page$seo_track === void 0 ? void 0 : _page$seo_track.vid;
            if (vid) {
              _context26.n = 2;
              break;
            }
            throw Error('没有汽水资源编号');
          case 2:
            _context26.n = 3;
            return get('https://api-vehicle.volcengine.com/v1/video/url?video_id=' + enc(vid) + '&codec_type=6&format_type=0', {
              'User-Agent': 'okhttp/3.12.13',
              Accept: 'application/json'
            });
          case 3:
            ticket = _context26.v;
            data = ticket.data;
            model = typeof data.video_model === 'string' ? JSON.parse(data.video_model) : data.video_model;
            tracks = Object.values(model.video_list || {});
            urls = Object.values(data.video_list || {});
            index = tracks.findIndex(function (x) {
              return x.quality === 'original' && x.vtype === 'wav' && (!x.encryption_method || x.encryption_method === 'none');
            });
            if (!(index < 0 || tracks.length !== urls.length)) {
              _context26.n = 4;
              break;
            }
            throw Error('没有原始 WAV');
          case 4:
            return _context26.a(2, ((_urls$index = urls[index]) === null || _urls$index === void 0 ? void 0 : _urls$index.main_url) || ((_urls$index2 = urls[index]) === null || _urls$index2 === void 0 ? void 0 : _urls$index2.backup_url));
        }
      }, _callee26);
    }));
    return _originalTrack.apply(this, arguments);
  }
  function miguNative(_x16, _x17) {
    return _miguNative.apply(this, arguments);
  }
  function _miguNative() {
    _miguNative = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(m, q) {
      var _result$data;
      var song, tone, result;
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.n) {
          case 0:
            song = m.songmid || m.songId;
            tone = {
              '128k': 'PQ',
              '320k': 'HQ',
              flac: 'SQ'
            }[q];
            _context27.n = 1;
            return get('https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.4?netType=01&resourceType=2&songId=' + enc(song) + '&toneFlag=' + tone, {
              'User-Agent': 'okhttp/3.12.12',
              channel: '014000D'
            });
          case 1:
            result = _context27.v;
            if (!(((_result$data = result.data) === null || _result$data === void 0 ? void 0 : _result$data.audioFormatType) !== tone)) {
              _context27.n = 2;
              break;
            }
            throw Error('咪咕未返回指定档位');
          case 2:
            return _context27.a(2, audioResult(result));
        }
      }, _callee27);
    }));
    return _miguNative.apply(this, arguments);
  }
  var netease = {
    official: function () {
      var _official = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(id, q) {
        var result, row;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _context2.n = 1;
              return get('https://music.163.com/api/song/enhance/player/url?ids=%5B' + id + '%5D&br=' + rates[q] * 1000);
            case 1:
              result = _context2.v;
              row = result.data[0];
              if (!(row.freeTrialInfo || row.br < rates[q] * 1000)) {
                _context2.n = 2;
                break;
              }
              throw Error('试听或降档');
            case 2:
              return _context2.a(2, audioResult(result, row.url));
          }
        }, _callee2);
      }));
      function official(_x18, _x19) {
        return _official.apply(this, arguments);
      }
      return official;
    }(),
    bai: function () {
      var _bai = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(id, q) {
        var _t;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              _t = audioResult;
              _context3.n = 1;
              return get('http://106.55.0.102/baimusic/musicurl.php?source=wy&musicId=' + id + '&quality=' + q);
            case 1:
              return _context3.a(2, _t(_context3.v));
          }
        }, _callee3);
      }));
      function bai(_x20, _x21) {
        return _bai.apply(this, arguments);
      }
      return bai;
    }(),
    gd: function () {
      var _gd = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(id, q) {
        var _t2;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              _t2 = audioResult;
              _context4.n = 1;
              return get('https://music-api.gdstudio.xyz/api.php?types=url&source=netease&id=' + id + '&br=' + rates[q]);
            case 1:
              return _context4.a(2, _t2(_context4.v));
          }
        }, _callee4);
      }));
      function gd(_x22, _x23) {
        return _gd.apply(this, arguments);
      }
      return gd;
    }(),
    haitang: function () {
      var _haitang = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(id) {
        var _t3;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.n) {
            case 0:
              _t3 = audioResult;
              _context5.n = 1;
              return get('https://musicapi.haitangw.net/music/wy_song_kw.php?id=' + id + '&level=lossless');
            case 1:
              return _context5.a(2, _t3(_context5.v));
          }
        }, _callee5);
      }));
      function haitang(_x24) {
        return _haitang.apply(this, arguments);
      }
      return haitang;
    }(),
    bugpk: function () {
      var _bugpk = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(id) {
        var _t4;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.n) {
            case 0:
              _t4 = audioResult;
              _context6.n = 1;
              return get('https://api.bugpk.com/api/163_music?ids=' + id + '&level=standard&type=json');
            case 1:
              return _context6.a(2, _t4(_context6.v));
          }
        }, _callee6);
      }));
      function bugpk(_x25) {
        return _bugpk.apply(this, arguments);
      }
      return bugpk;
    }(),
    meting: function meting(id, q) {
      return 'https://api.qijieya.cn/meting/?server=netease&type=url&id=' + id + '&br=' + rates[q];
    },
    outer: function outer(id) {
      return 'https://music.163.com/song/media/outer/url?id=' + id + '.mp3';
    }
  };
  var byQuality = {
    '128k': ['official', 'gd', 'bai', 'bugpk', 'outer', 'meting'],
    '320k': ['bai', 'official', 'gd', 'meting'],
    flac: ['gd', 'bai', 'haitang']
  };
  function routes(source, m, q) {
    var _m$_types;
    var list = [];
    var add = function add(name, run) {
      return list.push({
        name,
        run
      });
    };
    var raw = m.songmid || m.trackId || m.songId || m.id;
    var id = enc(source === 'kw' ? String(raw || '').replace(/^MUSIC_/, '') : raw || '');
    if (source === 'mg' && (m.songmid || m.songId)) add('miguNative', function () {
      return miguNative(m, q);
    });
    if (id && source === 'wy' && !rates[q]) {
      var level = q === 'master' ? 'master' : 'atmos';
      add('baiHD', function () {
        return netease.bai(id, level);
      });
      add('xinghai', function () {
        return xinghai(source, m, level);
      });
      return list;
    }
    if (source === 'kg' && !rates[q]) {
      var _level = q === 'hires' || q === 'flac24bit' ? 'master' : q;
      if (m.hash) add('xinghai', function () {
        return xinghai(source, m, _level);
      });
      return list;
    }
    if (id && source === 'qs' && q === 'master') {
      add('original', function () {
        return originalTrack(id);
      });
      return list;
    }
    if (id && source === 'wy') {
      var _iterator = _createForOfIteratorHelper(byQuality[q] || []),
        _step;
      try {
        var _loop = function _loop() {
          var name = _step.value;
          add(name, function () {
            return netease[name](id, q);
          });
        };
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          _loop();
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    if (id && source === 'kw' && !rates[q]) {
      add('xinghaiKw', function () {
        return xinghai('kw', _objectSpread(_objectSpread({}, m), {}, {
          songmid: decodeURIComponent(id)
        }), q === 'flac24bit' ? 'hires' : q);
      });
      return list;
    }
    if (id && source === 'kw') {
      var br = {
        '128k': '128kmp3',
        '320k': '320kmp3',
        flac: '2000kflac'
      }[q];
      var mobile = /*#__PURE__*/function () {
        var _mobile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(url) {
          var result, data;
          return _regenerator().w(function (_context7) {
            while (1) switch (_context7.n) {
              case 0:
                _context7.n = 1;
                return get(url);
              case 1:
                result = _context7.v;
                data = result.data;
                if (!(data.rid && enc(String(data.rid).replace(/^MUSIC_/, '')) !== id)) {
                  _context7.n = 2;
                  break;
                }
                throw Error('歌曲不符');
              case 2:
                if (Number(data.bitrate) >= (q === '128k' ? 120 : q === '320k' ? 280 : 400)) {
                  _context7.n = 3;
                  break;
                }
                throw Error('码率偏低');
              case 3:
                return _context7.a(2, audioResult(result));
            }
          }, _callee7);
        }));
        function mobile(_x26) {
          return _mobile.apply(this, arguments);
        }
        return mobile;
      }();
      add('jiakong', function () {
        return mobile('https://mobi.kuwo.cn/mobi.s?f=web&rid=' + id + '&br=' + br + '&source=jiakong&type=convert_url_with_sign&surl=1');
      });
      add('kuwoMobile', function () {
        return mobile('https://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayerhd_ar_6.6.6.6_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' + id + '&br=' + br);
      });
      add('kuwo', function () {
        return mobile('http://mobi.kuwo.cn/mobi.s?f=web&user=0&source=__8_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' + id + '&br=' + br);
      });
      if (q === 'flac') {
        var lossless = /*#__PURE__*/function () {
          var _lossless = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(host) {
            var result, data, item;
            return _regenerator().w(function (_context8) {
              while (1) switch (_context8.n) {
                case 0:
                  _context8.n = 1;
                  return get('https://' + host + '/music/kw.php?type=json&id=' + id + '&level=lossless');
                case 1:
                  result = _context8.v;
                  data = result.data || result;
                  if (!(data.rid && enc(String(data.rid).replace(/^MUSIC_/, '')) !== id)) {
                    _context8.n = 2;
                    break;
                  }
                  throw Error('歌曲不符');
                case 2:
                  item = audioResult(result);
                  if (!(!item.ekey && !/\.flac(?:[?#]|$)/i.test(item.url) && item.format !== 'flac')) {
                    _context8.n = 3;
                    break;
                  }
                  throw Error('未确认无损格式');
                case 3:
                  return _context8.a(2, item);
              }
            }, _callee8);
          }));
          function lossless(_x27) {
            return _lossless.apply(this, arguments);
          }
          return lossless;
        }();
        add('haitangFlac', function () {
          return lossless('musicapi.haitangw.net');
        });
        add('haitangMirrorFlac', function () {
          return lossless('music.haitangw.cc');
        });
        add('xinghaiKw', function () {
          return xinghai('kw', _objectSpread(_objectSpread({}, m), {}, {
            songmid: decodeURIComponent(id)
          }), q);
        });
      }
      if (q === '128k') {
        add('haitangMirror', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
          return _regenerator().w(function (_context9) {
            while (1) switch (_context9.n) {
              case 0:
                _context9.n = 1;
                return get('https://music.haitangw.cc/music/kw.php?type=json&id=' + id);
              case 1:
                return _context9.a(2, _context9.v.data.url);
            }
          }, _callee9);
        })));
        add('nmobiBackup', function () {
          return mobile('http://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayerhd_ar_6.6.6.6_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' + id + '&br=' + br);
        });
        add('kuwoAnti', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
          return _regenerator().w(function (_context0) {
            while (1) switch (_context0.n) {
              case 0:
                _context0.n = 1;
                return get('http://antiserver.kuwo.cn/anti.s?type=convert_url3&rid=MUSIC_' + id + '&format=mp3');
              case 1:
                return _context0.a(2, _context0.v.url);
            }
          }, _callee0);
        })));
        if (m.name && m.singer) add('oiKuwo', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
          var query, _yield$get, data;
          return _regenerator().w(function (_context1) {
            while (1) switch (_context1.n) {
              case 0:
                query = enc(m.name + ' ' + m.singer);
                _context1.n = 1;
                return get('https://oiapi.net/api/Kuwo?msg=' + query + '&n=1&br=7');
              case 1:
                _yield$get = _context1.v;
                data = _yield$get.data;
                if (!(enc(String(data.rid).replace(/^MUSIC_/, '')) !== id || !matches(m, data.song, data.singer, Number(data.time)))) {
                  _context1.n = 2;
                  break;
                }
                throw Error('版本不符');
              case 2:
                if (!(Number(data.bitrate) < 120)) {
                  _context1.n = 3;
                  break;
                }
                throw Error('码率偏低');
              case 3:
                return _context1.a(2, data.url);
            }
          }, _callee1);
        })));
        add('haitangKw', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
          return _regenerator().w(function (_context10) {
            while (1) switch (_context10.n) {
              case 0:
                _context10.n = 1;
                return get('https://musicapi.haitangw.net/music/kw.php?type=json&id=' + id + '&level=standard');
              case 1:
                return _context10.a(2, _context10.v.data.url);
            }
          }, _callee10);
        })));
      }
    }
    if (source === 'kg' && ((_m$_types = m._types) !== null && _m$_types !== void 0 && (_m$_types = _m$_types[q]) !== null && _m$_types !== void 0 && _m$_types.hash || q === '128k' && m.hash)) add('kugou', function () {
      return kugou(m, q);
    });
    if (source === 'qs' && id) {
      var _loop2 = function _loop2() {
        var endpoint = _arr[_i];
        add(endpoint, function () {
          return luna(id, q, endpoint);
        });
      };
      for (var _i = 0, _arr = ['track_v2', 'seo_track']; _i < _arr.length; _i++) {
        _loop2();
      }
      if (q === '128k') add('share', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
        var html, raw;
        return _regenerator().w(function (_context11) {
          while (1) switch (_context11.n) {
            case 0:
              _context11.n = 1;
              return get('https://music.douyin.com/qishui/share/track?track_id=' + id);
            case 1:
              html = _context11.v;
              raw = html.match(/_ROUTER_DATA\s*=\s*(\{[\s\S]*?\});/);
              return _context11.a(2, JSON.parse(raw[1]).loaderData.track_page.audioWithLyricsOption.url);
          }
        }, _callee11);
      })));
    }
    if (source === 'tx' && id) {
      add('qq', function () {
        return qq(id, q);
      });
      if (q === '320k') add('qqOgg', function () {
        return qq(id, q, 9);
      });
    }
    if (source !== 'tx' && source !== 'qs' && m.name && m.singer) {
      var matched;
      var match = function match() {
        return matched || (matched = matchQQ(m));
      };
      add('sameSong', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
        var _t5;
        return _regenerator().w(function (_context12) {
          while (1) switch (_context12.n) {
            case 0:
              _t5 = qq;
              _context12.n = 1;
              return match();
            case 1:
              return _context12.a(2, _t5(_context12.v, q));
          }
        }, _callee12);
      })));
      if (q === '320k') add('sameSongOgg', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
        var _t6;
        return _regenerator().w(function (_context13) {
          while (1) switch (_context13.n) {
            case 0:
              _t6 = qq;
              _context13.n = 1;
              return match();
            case 1:
              return _context13.a(2, _t6(_context13.v, q, 9));
          }
        }, _callee13);
      })));
    }
    if (m.name && m.singer && rates[q] && source !== 'qs') {
      var _m$_types2;
      if (source !== 'wy') {
        var _match;
        var wyId = function wyId() {
          return _match || (_match = matchNetease(m));
        };
        var _iterator2 = _createForOfIteratorHelper(byQuality[q].slice(0, 2)),
          _step2;
        try {
          var _loop3 = function _loop3() {
            var name = _step2.value;
            add('wy-' + name, /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
              var _t7, _t8, _t9;
              return _regenerator().w(function (_context14) {
                while (1) switch (_context14.n) {
                  case 0:
                    _t7 = netease;
                    _t8 = name;
                    _t9 = _t7[_t8];
                    _context14.n = 1;
                    return wyId();
                  case 1:
                    return _context14.a(2, _t9.call(_t7, _context14.v, q));
                }
              }, _callee14);
            })));
          };
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            _loop3();
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
      if (!((_m$_types2 = m._types) !== null && _m$_types2 !== void 0 && (_m$_types2 = _m$_types2[q]) !== null && _m$_types2 !== void 0 && _m$_types2.hash) && (source !== 'kg' || q !== '128k')) add('kgMatch', function () {
        return matchKugou(m, q);
      });
    }
    return list;
  }
  function resolve(_x28, _x29, _x30) {
    return _resolve.apply(this, arguments);
  }
  function _resolve() {
    _resolve = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(source, m, q) {
      var key, song, chain, active, deadline, _iterator3, _step3, item, url, _t1, _t10, _t11, _t12;
      return _regenerator().w(function (_context28) {
        while (1) switch (_context28.p = _context28.n) {
          case 0:
            key = source + ':' + q + ':';
            if (!(source === 'mg')) {
              _context28.n = 2;
              break;
            }
            _context28.n = 1;
            return miguInfo(m);
          case 1:
            _t1 = _context28.v;
            _context28.n = 3;
            break;
          case 2:
            _t1 = m;
          case 3:
            song = _t1;
            chain = routes(source, song, q);
            active = function active(item) {
              return (cooldown.get(key + item.name) || 0) > Date.now();
            };
            chain.sort(function (a, b) {
              return Number(active(a)) - Number(active(b));
            });
            deadline = Date.now() + 14000;
            _iterator3 = _createForOfIteratorHelper(chain);
            _context28.p = 4;
            _iterator3.s();
          case 5:
            if ((_step3 = _iterator3.n()).done) {
              _context28.n = 10;
              break;
            }
            item = _step3.value;
            if (!(Date.now() > deadline)) {
              _context28.n = 6;
              break;
            }
            return _context28.a(3, 10);
          case 6:
            _context28.p = 6;
            _t10 = validate;
            _context28.n = 7;
            return item.run();
          case 7:
            url = _t10(_context28.v, q);
            cooldown.delete(key + item.name);
            return _context28.a(2, url);
          case 8:
            _context28.p = 8;
            _t11 = _context28.v;
            cooldown.set(key + item.name, Date.now() + 30000);
          case 9:
            _context28.n = 5;
            break;
          case 10:
            _context28.n = 12;
            break;
          case 11:
            _context28.p = 11;
            _t12 = _context28.v;
            _iterator3.e(_t12);
          case 12:
            _context28.p = 12;
            _iterator3.f();
            return _context28.f(12);
          case 13:
            throw Error(names[source] + ' ' + q + ' 无可用链接');
          case 14:
            return _context28.a(2);
        }
      }, _callee28, null, [[6, 8], [4, 11, 12, 13]]);
    }));
    return _resolve.apply(this, arguments);
  }
  var sources = {};
  for (var _i2 = 0, _Object$keys = Object.keys(names); _i2 < _Object$keys.length; _i2++) {
    var source = _Object$keys[_i2];
    var qualitys = source === 'qs' ? ['128k', '320k', 'master'] : source === 'tx' ? Object.keys(qqLevels) : source === 'kw' ? [].concat(_toConsumableArray(Object.keys(rates)), ['flac24bit', 'hires']) : ['wy', 'kg'].includes(source) ? [].concat(_toConsumableArray(Object.keys(rates)), ['flac24bit', 'hires', 'atmos', 'master']) : Object.keys(rates);
    sources[source] = {
      name: names[source],
      type: 'music',
      actions: ['musicUrl'],
      qualitys
    };
  }
  on(EVENT_NAMES.request, /*#__PURE__*/function () {
    var _ref10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(_ref1) {
      var _sources$source, _m$_types3;
      var source, action, info, q, m, key;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            source = _ref1.source, action = _ref1.action, info = _ref1.info;
            q = (info === null || info === void 0 ? void 0 : info.type) || '320k';
            if (!(action !== 'musicUrl' || !((_sources$source = sources[source]) !== null && _sources$source !== void 0 && (_sources$source = _sources$source.qualitys) !== null && _sources$source !== void 0 && _sources$source.includes(q)))) {
              _context15.n = 1;
              break;
            }
            throw Error('不支持的请求');
          case 1:
            m = info.musicInfo || {};
            key = JSON.stringify([source, q, m.songmid, m.songId, m.id, m.hash, m.trackId, m.copyrightId, m.albumId, m.name, m.singer, m.interval, (_m$_types3 = m._types) === null || _m$_types3 === void 0 || (_m$_types3 = _m$_types3[q]) === null || _m$_types3 === void 0 ? void 0 : _m$_types3.hash]);
            return _context15.a(2, cached(key, function () {
              return resolve(source, m, q);
            }));
        }
      }, _callee15);
    }));
    return function (_x31) {
      return _ref10.apply(this, arguments);
    };
  }());
  send(EVENT_NAMES.inited, {
    status: true,
    sources
  });
})();