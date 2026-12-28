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

var _document$currentScri;
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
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
 * @name 回避聚合 (HuiBi Aggregate)
 * @version 0.0.1
 * @description 融合多源之精华，全平台母带/全景声，智能缓存+并发/顺序Fallback，支持酷我代理解密、ChKSz API。
 * @author 回避
 * @homepage https://github.com/your-repo/HuiBiAggregate
 * @license MIT
 * @update 2026-08-18
 * @changelog
 *   - 基于星澜 v3.2.0 与星海 v3.2.13 深度融合
 *   - 新增用户配置区域（酷我代理解密、ChKSz apikey）
 *   - 引入Token认证与客户端头（星海）
 *   - 保留全部后端池
 *   - 保留LRU缓存 + 并发/顺序Fallback
 *   - 保留_u()混淆编码
 *   - v0.0.1: 智能音质降级，超时5s，音质匹配校验，高音质后端优先
 *   - 移除自动更新检查
 *   - 酷狗速度优化：高音质8s超时，低音质3s超时
 *   - 强制最高音质优先，拒绝降级到低音质
 *
 * ==================== 借鉴源标注 ====================
 * 本音源综合以下开源音源之优点创作而成：
 * 1. 独家音源 v5        - 动态配置思想、指纹/版本校验、混淆编码
 * 2. 屿溪-终章          - 咪咕24bit/母带、酷狗/酷我官方接口、长青海棠
 * 3. K×H测试·暗香浮动夜  - 混淆编码、日志脱敏、音质降级链、API分组并发竞速、
 *                          QQ越权、ygking、残像、星海聚合、yunmge、念心、
 *                          HelloWorld签名、FishAPI签名、FFAPI、酷我代理解密、
 *                          Token认证、LRU缓存
 * 4. 玉宁熙-Pro          - 缓存系统、版本检查、音质分平台定义
 * 5. 星海音乐源 v2.2.8   - 动态源配置、服务器状态检查、音质映射
 * 6. 星澜聚合音源 v3.2.0 - QQ/WY/KW/KG/MG 全平台后端池、SHA256纯JS实现、
 *                          Promise.any并发、网易云EAPI加密
 * 7. 星海音乐源 v3.2.13  - ChKSz API 支持、酷我代理解密配置、GD API音质映射
 * ====================================================
 */

var _globalThis$lx = globalThis.lx,
  EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
  request = _globalThis$lx.request,
  on = _globalThis$lx.on,
  send = _globalThis$lx.send,
  utils = _globalThis$lx.utils,
  env = _globalThis$lx.env,
  version = _globalThis$lx.version,
  currentScriptInfo = _globalThis$lx.currentScriptInfo;

// ==================== 用户配置区域 ====================
var USER_CONFIG = {
  kwDecrypt: {
    url: '',
    allowEncryptedLossless: false,
    urlParamName: 'url',
    ekeyParamName: 'ekey'
  },
  chksz: {
    apikey: '',
    enableNetease: true,
    enableQQ: true
  },
  debug: false
};

// ==================== 解码函数 ====================
var _u = function _u(str) {
  return str.split('').map(function (c) {
    return String.fromCharCode(c.charCodeAt(0) + 5);
  }).join('');
};

// ==================== 解析头部注解（支持 Cookie） ====================
var currentScript = currentScriptInfo ? currentScriptInfo.rawScript : typeof document !== 'undefined' ? ((_document$currentScri = document.currentScript) === null || _document$currentScri === void 0 ? void 0 : _document$currentScri.textContent) || '' : '';
var parseHeader = function parseHeader(str) {
  var _exec;
  var comment = (_exec = /^\/\*!(?:.|\n)+?\*\//.exec(str)) === null || _exec === void 0 ? void 0 : _exec[0];
  if (!comment) return {};
  var result = {};
  var pairs = [{
    key: 'tx_cookie',
    regex: /\*\s*@tx_cookie\s+(.+)/
  }, {
    key: 'wy_cookie',
    regex: /\*\s*@wy_cookie\s+(.+)/
  }];
  for (var _i = 0, _pairs = pairs; _i < _pairs.length; _i++) {
    var _match$;
    var _pairs$_i = _pairs[_i],
      key = _pairs$_i.key,
      regex = _pairs$_i.regex;
    var match = regex.exec(comment);
    var val = match === null || match === void 0 || (_match$ = match[1]) === null || _match$ === void 0 ? void 0 : _match$.trim();
    result[key] = !val || val === 'null' ? '' : val;
  }
  return result;
};
var config = parseHeader(currentScript);
var TX_COOKIE = config.tx_cookie;
var WY_COOKIE = config.wy_cookie;
var HAS_TX_COOKIE = !!TX_COOKIE;
var HAS_WY_COOKIE = !!WY_COOKIE;

// ==================== 音质列表（固定全音质） ====================
var MUSIC_QUALITY = {
  tx: ['128k', '192k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'],
  wy: ['128k', '192k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master'],
  kw: ['128k', '192k', '320k', 'flac', 'flac24bit'],
  kg: ['128k', '192k', '320k', 'flac', 'hires', 'atmos', 'master'],
  mg: ['128k', '320k', 'flac']
};
var MUSIC_SOURCE = Object.keys(MUSIC_QUALITY);
var QUALITY_PRIORITY = ['master', 'atmos_plus', 'atmos', 'hires', 'flac24bit', 'flac', '320k', '192k', '128k'];

// ==================== 工具函数 ====================
var httpFetch = function httpFetch(url) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return new Promise(function (resolve, reject) {
    // 默认超时，高音质单独控制
    var timeout = options.timeout || 5000;
    var finalOptions = _objectSpread(_objectSpread({}, options), {}, {
      timeout
    });
    request(url, finalOptions, function (err, resp) {
      if (err) return reject(err);
      var body = resp.body;
      if (typeof body === 'string') {
        var trimmed = body.trim();
        if (trimmed.startsWith('{') || trimmed.startsWith('[') || trimmed.startsWith('"')) {
          try {
            body = JSON.parse(trimmed);
          } catch (e) {}
        }
      }
      resolve({
        body,
        statusCode: resp.statusCode,
        headers: resp.headers || {}
      });
    });
  });
};
var md5 = function md5(str) {
  return utils.crypto.md5(str);
};
var randomGuid = function randomGuid() {
  var hex = '0123456789abcdef';
  var guid = '';
  for (var i = 0; i < 32; i++) guid += hex[Math.floor(Math.random() * 16)];
  return guid;
};
var aesEncrypt = function aesEncrypt(data, key, iv, mode) {
  if (!version) mode = mode.split('-').pop();
  return utils.crypto.aesEncrypt(data, mode, key, iv);
};
var buf2hex = function buf2hex(buffer) {
  return version ? utils.buffer.bufToString(buffer, 'hex') : _toConsumableArray(new Uint8Array(buffer)).map(function (x) {
    return x.toString(16).padStart(2, '0');
  }).join('');
};
var wyEapi = function wyEapi(url, object) {
  var eapiKey = 'e82ckenh8dichen8';
  var text = _typeof(object) === 'object' ? JSON.stringify(object) : object;
  var digest = md5('nobody' + url + 'use' + text + 'md5forencrypt');
  var data = url + '-36cd479b6b5-' + text + '-36cd479b6b5-' + digest;
  return {
    params: buf2hex(aesEncrypt(data, eapiKey, '', 'aes-128-ecb')).toUpperCase()
  };
};
var objToForm = function objToForm(obj) {
  return Object.keys(obj).map(function (k) {
    return encodeURIComponent(k) + '=' + encodeURIComponent(obj[k]);
  }).join('&');
};
var extractUrl = function extractUrl(obj, paths) {
  var _iterator = _createForOfIteratorHelper(paths),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var path = _step.value;
      var val = obj;
      var _iterator2 = _createForOfIteratorHelper(path),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var key = _step2.value;
          if (val == null) {
            val = undefined;
            break;
          }
          val = val[key];
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      if (Array.isArray(val)) val = val[0];
      if (typeof val === 'string' && (val.startsWith(_u('cook5**')) || val.startsWith(_u('cookn5**')))) return val;
      if (typeof val === 'string' && val.startsWith('//')) return 'https:' + val;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return '';
};
var cleanUrl = function cleanUrl(url) {
  if (!url) return '';
  var s = String(url).replace(/\\?u0026/gi, '&').replace(/\\&/g, '&').replace(/\$/g, '&');
  var idx = s.indexOf('?');
  return idx > 0 ? s.substring(0, idx) : s;
};
var qualityToLevel = function qualityToLevel(quality) {
  var map = {
    '128k': 'standard',
    '192k': 'standard',
    '320k': 'exhigh',
    'flac': 'lossless',
    'flac24bit': 'lossless',
    'hires': 'lossless',
    'atmos': 'lossless',
    'atmos_plus': 'lossless',
    'master': 'lossless'
  };
  return map[quality] || 'standard';
};
var simpleGetQueryParam = function simpleGetQueryParam(url, key) {
  if (typeof url !== 'string' || !url) return null;
  var qIdx = url.indexOf('?');
  if (qIdx < 0) return null;
  var query = url.substring(qIdx + 1).split('#')[0];
  var pairs = query.split('&');
  var _iterator3 = _createForOfIteratorHelper(pairs),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var p = _step3.value;
      var eq = p.indexOf('=');
      if (eq < 0) continue;
      if (p.substring(0, eq) === key) return decodeURIComponent(p.substring(eq + 1));
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return null;
};

// ==================== 音质匹配校验（严格） ====================
var qualityMatch = function qualityMatch(url, quality) {
  if (!url) return false;
  var lower = url.toLowerCase();
  // 高音质不得是 .mp3，必须包含 .flac 或 .mflac 或 .wav 等无损格式
  if (quality === 'master' || quality === 'hires' || quality === 'flac24bit' || quality === 'atmos' || quality === 'atmos_plus') {
    return !lower.includes('.mp3') && (lower.includes('.flac') || lower.includes('.mflac') || lower.includes('.wav'));
  }
  if (quality === 'flac') {
    return lower.includes('.flac') && !lower.includes('.mp3');
  }
  // 128k/192k/320k 允许 mp3 或其它，但一般 mp3
  return true;
};

// ==================== SHA256 ====================
var HEX_CHARS = '0123456789abcdef'.split('');
function Sha256() {
  this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  this.h0 = 0x6a09e667;
  this.h1 = 0xbb67ae85;
  this.h2 = 0x3c6ef372;
  this.h3 = 0xa54ff53a;
  this.h4 = 0x510e527f;
  this.h5 = 0x9b05688c;
  this.h6 = 0x1f83d9ab;
  this.h7 = 0x5be0cd19;
  this.block = this.start = this.bytes = this.hBytes = 0;
  this.finalized = this.hashed = false;
  this.first = true;
}
Sha256.prototype.update = function (message) {
  if (this.finalized) return;
  var notString = typeof message !== 'string';
  var blocks = this.blocks;
  for (var i = 0; i < message.length; i++) {
    if (this.hashed) {
      this.hashed = false;
      blocks[0] = this.block;
      blocks[16] = blocks[1] = blocks[2] = blocks[3] = blocks[4] = blocks[5] = blocks[6] = blocks[7] = blocks[8] = blocks[9] = blocks[10] = blocks[11] = blocks[12] = blocks[13] = blocks[14] = blocks[15] = 0;
    }
    var code = notString ? message[i] : message.charCodeAt(i);
    blocks[this.start >> 2] |= code << 24 - this.start % 4 * 8;
    this.start++;
    if (this.start === 64) {
      this.block = blocks[16];
      this.start = 0;
      this.hash();
      this.hashed = true;
    }
  }
  this.bytes += message.length;
  if (this.bytes > 4294967295) {
    this.hBytes += this.bytes / 4294967296 << 0;
    this.bytes = this.bytes % 4294967296;
  }
  return this;
};
Sha256.prototype.finalize = function () {
  if (this.finalized) return;
  this.finalized = true;
  var blocks = this.blocks;
  var i = this.start;
  blocks[16] = this.block;
  blocks[i >> 2] |= 0x80 << 24 - i % 4 * 8;
  this.block = blocks[16];
  if (i >= 56) {
    if (!this.hashed) this.hash();
    blocks[0] = this.block;
    blocks[16] = blocks[1] = blocks[2] = blocks[3] = blocks[4] = blocks[5] = blocks[6] = blocks[7] = blocks[8] = blocks[9] = blocks[10] = blocks[11] = blocks[12] = blocks[13] = blocks[14] = blocks[15] = 0;
  }
  blocks[14] = this.hBytes << 3 | this.bytes >>> 29;
  blocks[15] = this.bytes << 3;
  this.hash();
};
Sha256.prototype.hash = function () {
  var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  var a = this.h0,
    b = this.h1,
    c = this.h2,
    d = this.h3,
    e = this.h4,
    f = this.h5,
    g = this.h6,
    h = this.h7,
    blocks = this.blocks;
  for (var j = 0; j < 64; j++) {
    if (j >= 16) {
      var w0 = blocks[j - 15];
      var w1 = blocks[j - 2];
      var s0 = (w0 >>> 7 | w0 << 25) ^ (w0 >>> 18 | w0 << 14) ^ w0 >>> 3;
      var s1 = (w1 >>> 17 | w1 << 15) ^ (w1 >>> 19 | w1 << 13) ^ w1 >>> 10;
      blocks[j] = blocks[j - 16] + s0 + blocks[j - 7] + s1;
    }
    var S1 = (e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7);
    var ch = e & f ^ ~e & g;
    var temp1 = h + S1 + ch + K[j] + (blocks[j] >>> 0);
    var S0 = (a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10);
    var maj = a & b ^ a & c ^ b & c;
    var temp2 = S0 + maj;
    h = g;
    g = f;
    f = e;
    e = d + temp1 >>> 0;
    d = c;
    c = b;
    b = a;
    a = temp1 + temp2 >>> 0;
  }
  this.h0 = this.h0 + a >>> 0;
  this.h1 = this.h1 + b >>> 0;
  this.h2 = this.h2 + c >>> 0;
  this.h3 = this.h3 + d >>> 0;
  this.h4 = this.h4 + e >>> 0;
  this.h5 = this.h5 + f >>> 0;
  this.h6 = this.h6 + g >>> 0;
  this.h7 = this.h7 + h >>> 0;
};
Sha256.prototype.hex = function () {
  this.finalize();
  var h0 = this.h0,
    h1 = this.h1,
    h2 = this.h2,
    h3 = this.h3,
    h4 = this.h4,
    h5 = this.h5,
    h6 = this.h6,
    h7 = this.h7;
  return HEX_CHARS[h0 >> 28 & 0x0F] + HEX_CHARS[h0 >> 24 & 0x0F] + HEX_CHARS[h0 >> 20 & 0x0F] + HEX_CHARS[h0 >> 16 & 0x0F] + HEX_CHARS[h0 >> 12 & 0x0F] + HEX_CHARS[h0 >> 8 & 0x0F] + HEX_CHARS[h0 >> 4 & 0x0F] + HEX_CHARS[h0 & 0x0F] + HEX_CHARS[h1 >> 28 & 0x0F] + HEX_CHARS[h1 >> 24 & 0x0F] + HEX_CHARS[h1 >> 20 & 0x0F] + HEX_CHARS[h1 >> 16 & 0x0F] + HEX_CHARS[h1 >> 12 & 0x0F] + HEX_CHARS[h1 >> 8 & 0x0F] + HEX_CHARS[h1 >> 4 & 0x0F] + HEX_CHARS[h1 & 0x0F] + HEX_CHARS[h2 >> 28 & 0x0F] + HEX_CHARS[h2 >> 24 & 0x0F] + HEX_CHARS[h2 >> 20 & 0x0F] + HEX_CHARS[h2 >> 16 & 0x0F] + HEX_CHARS[h2 >> 12 & 0x0F] + HEX_CHARS[h2 >> 8 & 0x0F] + HEX_CHARS[h2 >> 4 & 0x0F] + HEX_CHARS[h2 & 0x0F] + HEX_CHARS[h3 >> 28 & 0x0F] + HEX_CHARS[h3 >> 24 & 0x0F] + HEX_CHARS[h3 >> 20 & 0x0F] + HEX_CHARS[h3 >> 16 & 0x0F] + HEX_CHARS[h3 >> 12 & 0x0F] + HEX_CHARS[h3 >> 8 & 0x0F] + HEX_CHARS[h3 >> 4 & 0x0F] + HEX_CHARS[h3 & 0x0F] + HEX_CHARS[h4 >> 28 & 0x0F] + HEX_CHARS[h4 >> 24 & 0x0F] + HEX_CHARS[h4 >> 20 & 0x0F] + HEX_CHARS[h4 >> 16 & 0x0F] + HEX_CHARS[h4 >> 12 & 0x0F] + HEX_CHARS[h4 >> 8 & 0x0F] + HEX_CHARS[h4 >> 4 & 0x0F] + HEX_CHARS[h4 & 0x0F] + HEX_CHARS[h5 >> 28 & 0x0F] + HEX_CHARS[h5 >> 24 & 0x0F] + HEX_CHARS[h5 >> 20 & 0x0F] + HEX_CHARS[h5 >> 16 & 0x0F] + HEX_CHARS[h5 >> 12 & 0x0F] + HEX_CHARS[h5 >> 8 & 0x0F] + HEX_CHARS[h5 >> 4 & 0x0F] + HEX_CHARS[h5 & 0x0F] + HEX_CHARS[h6 >> 28 & 0x0F] + HEX_CHARS[h6 >> 24 & 0x0F] + HEX_CHARS[h6 >> 20 & 0x0F] + HEX_CHARS[h6 >> 16 & 0x0F] + HEX_CHARS[h6 >> 12 & 0x0F] + HEX_CHARS[h6 >> 8 & 0x0F] + HEX_CHARS[h6 >> 4 & 0x0F] + HEX_CHARS[h6 & 0x0F] + HEX_CHARS[h7 >> 28 & 0x0F] + HEX_CHARS[h7 >> 24 & 0x0F] + HEX_CHARS[h7 >> 20 & 0x0F] + HEX_CHARS[h7 >> 16 & 0x0F] + HEX_CHARS[h7 >> 12 & 0x0F] + HEX_CHARS[h7 >> 8 & 0x0F] + HEX_CHARS[h7 >> 4 & 0x0F] + HEX_CHARS[h7 & 0x0F];
};
var sha256 = function sha256(message) {
  return new Sha256().update(message).hex();
};

// ==================== Fish API 签名 ====================
var FISH_DOMAIN = 'music.gdstudio.xyz';
var FISH_VERSION = '20260510';
var fishSign = /*#__PURE__*/function () {
  var _fishSign = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(secret) {
    var timeRes, timeStr, signInput;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.n = 1;
          return httpFetch(_u('cookn5**') + FISH_DOMAIN + '/time', {
            method: 'GET',
            timeout: 3000
          });
        case 1:
          timeRes = _context.v;
          timeStr = String(Number(timeRes.body) || Date.now()).slice(0, 9);
          signInput = FISH_DOMAIN + '|' + FISH_VERSION + '|' + timeStr + '|' + secret;
          return _context.a(2, md5(signInput).slice(-8).toUpperCase());
      }
    }, _callee);
  }));
  function fishSign(_x) {
    return _fishSign.apply(this, arguments);
  }
  return fishSign;
}();
var fishPost = /*#__PURE__*/function () {
  var _fishPost = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(params, secret) {
    var sign, body, res;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return fishSign(secret);
        case 1:
          sign = _context2.v;
          params.s = sign;
          body = objToForm(params);
          _context2.n = 2;
          return httpFetch(_u('cookn5**') + FISH_DOMAIN + '/api.php', {
            method: 'POST',
            timeout: 5000,
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
              Origin: _u('cookn5**') + FISH_DOMAIN,
              Referer: _u('cookn5**') + FISH_DOMAIN + '/',
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
              'X-Requested-With': 'XMLHttpRequest'
            },
            body: body
          });
        case 2:
          res = _context2.v;
          return _context2.a(2, res.body);
      }
    }, _callee2);
  }));
  function fishPost(_x2, _x3) {
    return _fishPost.apply(this, arguments);
  }
  return fishPost;
}();

// ==================== Hello World 常量 ====================
var HELLO_WORLD_API_KEY = 'lxmusic';
var HELLO_WORLD_SECRET_KEY = 'JaJ?a7Nwk_Fgj?2o:znAkst';
var HELLO_WORLD_SCRIPT_MD5 = '1888f9865338afe6d5534b35171c61a4';
var HELLO_WORLD_API_URL = _u('cookn5**33)gshpnd^)si((adln3n');
var helloWorldSign = function helloWorldSign(requestPath) {
  return sha256(requestPath + HELLO_WORLD_SCRIPT_MD5 + HELLO_WORLD_SECRET_KEY);
};
var HYW_API_BASE = _u('cook5**,+.)24),3/)42');
var HYW_CARD_KEY = 'MOLAN-BAIJI';

// ==================== QQ 文件配置 ====================
var TX_FILE_CONFIG = {
  '128k': {
    s: 'M500',
    e: '.mp3',
    br: '128k'
  },
  '320k': {
    s: 'M800',
    e: '.mp3',
    br: '320k'
  },
  flac: {
    s: 'F000',
    e: '.flac',
    br: 'flac'
  },
  flac24bit: {
    s: 'AI00',
    e: '.flac',
    br: 'flac24bit'
  },
  hires: {
    s: 'AI00',
    e: '.flac',
    br: 'hires'
  },
  atmos: {
    s: 'AI00',
    e: '.flac',
    br: 'atmos'
  },
  atmos_plus: {
    s: 'AI00',
    e: '.flac',
    br: 'atmos'
  },
  master: {
    s: 'AI00',
    e: '.flac',
    br: 'master'
  }
};

// ==================== 网易云音质映射 ====================
var WY_LEVEL_MAP = {
  '128k': 'standard',
  '320k': 'exhigh',
  flac: 'lossless',
  flac24bit: 'hires',
  hires: 'hires',
  atmos: 'sky',
  master: 'jymaster'
};

// ==================== 酷我音质 Level 映射 ====================
var KW_LEVEL_MAP = {
  '128k': '128k',
  '192k': '128k',
  '320k': '320k',
  flac: 'lossless',
  flac24bit: 'lossless'
};
var KW_STREAM_LEVEL_MAP = {
  '128k': '128k',
  '192k': '128k',
  '320k': '320k',
  flac: 'flac',
  flac24bit: 'flac',
  hires: 'hires',
  atmos: 'atmos',
  atmos_plus: 'atmos_plus',
  master: 'master'
};

// ==================== 酷狗音质 Level 映射 ====================
var KG_LEVEL_MAP = {
  '128k': 'standard',
  '192k': 'standard',
  '320k': 'exhigh',
  flac: 'lossless',
  flac24bit: 'hires',
  hires: 'hires',
  atmos: 'atmos',
  atmos_plus: 'atmos',
  master: 'clear'
};

// ==================== QQ越权（3重策略） ====================
var getQQExploit = /*#__PURE__*/function () {
  var _getQQExploit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(songId, quality, musicInfo) {
    var songmid, mediaMid, prefixMap, prefix, extMap, ext, midForFile, qqKey, qqUin, pgv_pvid, qqCookie, filename, bodyA, _d$hot, resp, d, variants, _i2, _variants, v, _d$req_, param, apiData, url, _resp, _d, _d$req_0$data$sip, sip, _d2$hot, bodyC, _resp2, _d2, _t, _t2, _t3;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          songmid = songId || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id);
          if (songmid) {
            _context3.n = 1;
            break;
          }
          throw new Error('QQ越权: 缺少 songmid');
        case 1:
          mediaMid = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.mediaMid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.strMediaMid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.media_mid) || '';
          prefixMap = {
            '128k': 'M500',
            '192k': 'M800',
            '320k': 'M800',
            'flac': 'F000',
            'flac24bit': 'RS01',
            'hires': 'RS01',
            'atmos': 'atmosphere',
            'atmos_plus': 'atmosphere',
            'master': 'AIM00'
          };
          prefix = prefixMap[quality] || 'M800';
          extMap = {
            'M500': 'mp3',
            'M800': 'mp3',
            'F000': 'flac',
            'RS01': 'flac',
            'AIM00': 'mflac',
            'atmosphere': 'flac'
          };
          ext = extMap[prefix] || 'mp3';
          midForFile = mediaMid || songmid;
          qqKey = '1984LZXvCR';
          qqUin = '1234567890';
          pgv_pvid = Math.floor(Math.random() * 10000000000).toString();
          qqCookie = `qm_keyst=${qqKey}; uin=o${qqUin}; pgv_pvid=${pgv_pvid}; qqmusic_key=${qqKey}; qqmusic_uin=o${qqUin}; psrf_qqaccess_token=${qqKey}; ts_uid=${pgv_pvid}; psi=${pgv_pvid}`;
          filename = `${prefix}${midForFile}.${ext}`;
          bodyA = {
            comm: {
              ct: 19,
              cv: 0,
              guid: pgv_pvid,
              tmeAppID: 'qqmusic',
              qq: qqUin
            },
            hot: {
              method: 'CgiGetHotVkey',
              module: 'music.vkey.GetEVkey',
              param: {
                filename: [filename],
                songmid: [songmid]
              }
            },
            ekey: {
              method: 'GetEkey',
              module: 'music.vkey.GetEVkey',
              param: {
                finfo: [{
                  filename,
                  mid: midForFile || '0'
                }]
              }
            }
          };
          _context3.p = 2;
          _context3.n = 3;
          return httpFetch(_u('cookn5**po)t)ll)^jh*^bd(]di*hpnd^p)a^b'), {
            method: 'POST',
            timeout: 5000,
            headers: {
              'Content-Type': 'application/json',
              'Referer': _u('cookn5**t)ll)^jh*'),
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
              'Cookie': qqCookie
            },
            body: JSON.stringify(bodyA)
          });
        case 3:
          resp = _context3.v;
          d = resp.body;
          if (!(d !== null && d !== void 0 && (_d$hot = d.hot) !== null && _d$hot !== void 0 && (_d$hot = _d$hot.data) !== null && _d$hot !== void 0 && (_d$hot = _d$hot.urls) !== null && _d$hot !== void 0 && (_d$hot = _d$hot[0]) !== null && _d$hot !== void 0 && _d$hot.purl)) {
            _context3.n = 4;
            break;
          }
          return _context3.a(2, _u('cookn5**_g)nom`\\h)llhpnd^)ll)^jh*') + d.hot.data.urls[0].purl);
        case 4:
          _context3.n = 6;
          break;
        case 5:
          _context3.p = 5;
          _t = _context3.v;
        case 6:
          variants = [{
            filename: `${prefix}${songmid}${songmid}.${ext}`,
            uin: qqUin,
            loginflag: 1
          }, {
            filename: `${prefix}${songmid}.${ext}`,
            uin: qqUin,
            loginflag: 1
          }, {
            filename: `${prefix}${songmid}${songmid}.${ext}`,
            uin: '',
            loginflag: 1
          }, {
            filename: `${prefix}${songmid}.${ext}`,
            uin: '',
            loginflag: 1
          }];
          _i2 = 0, _variants = variants;
        case 7:
          if (!(_i2 < _variants.length)) {
            _context3.n = 13;
            break;
          }
          v = _variants[_i2];
          _context3.p = 8;
          param = {
            filename: [v.filename],
            songmid: [songmid],
            songtype: [0],
            uin: v.uin,
            loginflag: v.loginflag,
            platform: '23',
            firstlogin: 1,
            newver: 1,
            nohash: 0,
            cms: 0
          };
          apiData = JSON.stringify({
            comm: _objectSpread({
              uin: v.uin ? parseInt(v.uin) : 0,
              format: 'json',
              ct: 23,
              cv: 0
            }, v.uin ? {
              qq: v.uin
            } : {}),
            req_0: {
              module: 'vkey.GetVkeyServer',
              method: 'CgiGetVkey',
              param
            }
          });
          url = _u('cookn5**p)t)ll)^jh*^bd(]di*hpnd^p)a^b:ajmh\\o8enji!_\\o\\8') + encodeURIComponent(apiData);
          _context3.n = 9;
          return httpFetch(url, {
            method: 'GET',
            timeout: 5000,
            headers: {
              'Referer': _u('cookn5**t)ll)^jh*'),
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
              'Cookie': qqCookie
            }
          });
        case 9:
          _resp = _context3.v;
          _d = _resp.body;
          if (!((_d === null || _d === void 0 ? void 0 : _d.code) === 0 && _d !== null && _d !== void 0 && (_d$req_ = _d.req_0) !== null && _d$req_ !== void 0 && (_d$req_ = _d$req_.data) !== null && _d$req_ !== void 0 && (_d$req_ = _d$req_.midurlinfo) !== null && _d$req_ !== void 0 && (_d$req_ = _d$req_[0]) !== null && _d$req_ !== void 0 && _d$req_.purl)) {
            _context3.n = 10;
            break;
          }
          sip = ((_d$req_0$data$sip = _d.req_0.data.sip) === null || _d$req_0$data$sip === void 0 ? void 0 : _d$req_0$data$sip[0]) || _u('cookn5**_g)nom`\\h)llhpnd^)ll)^jh*');
          return _context3.a(2, sip + _d.req_0.data.midurlinfo[0].purl);
        case 10:
          _context3.n = 12;
          break;
        case 11:
          _context3.p = 11;
          _t2 = _context3.v;
        case 12:
          _i2++;
          _context3.n = 7;
          break;
        case 13:
          _context3.p = 13;
          bodyC = {
            comm: {
              ct: 19,
              cv: 0,
              guid: pgv_pvid,
              tmeAppID: 'qqmusic',
              qq: qqUin
            },
            hot: {
              method: 'CgiGetHotVkey',
              module: 'music.vkey.GetEVkey',
              param: {
                filename: [filename],
                songmid: [songmid]
              }
            }
          };
          _context3.n = 14;
          return httpFetch(_u('cookn5**po)t)ll)^jh*^bd(]di*hpnd^p)a^b'), {
            method: 'POST',
            timeout: 5000,
            headers: {
              'Content-Type': 'application/json',
              'Referer': _u('cookn5**t)ll)^jh*'),
              'User-Agent': 'Mozilla/5.0 QQMusic/2201',
              'Cookie': qqCookie
            },
            body: JSON.stringify(bodyC)
          });
        case 14:
          _resp2 = _context3.v;
          _d2 = _resp2.body;
          if (!(_d2 !== null && _d2 !== void 0 && (_d2$hot = _d2.hot) !== null && _d2$hot !== void 0 && (_d2$hot = _d2$hot.data) !== null && _d2$hot !== void 0 && (_d2$hot = _d2$hot.urls) !== null && _d2$hot !== void 0 && (_d2$hot = _d2$hot[0]) !== null && _d2$hot !== void 0 && _d2$hot.purl)) {
            _context3.n = 15;
            break;
          }
          return _context3.a(2, _u('cookn5**_g)nom`\\h)llhpnd^)ll)^jh*') + _d2.hot.data.urls[0].purl);
        case 15:
          _context3.n = 17;
          break;
        case 16:
          _context3.p = 16;
          _t3 = _context3.v;
        case 17:
          throw new Error('QQ越权全部失败');
        case 18:
          return _context3.a(2);
      }
    }, _callee3, null, [[13, 16], [8, 11], [2, 5]]);
  }));
  function getQQExploit(_x4, _x5, _x6) {
    return _getQQExploit.apply(this, arguments);
  }
  return getQQExploit;
}();

// -------- ygking QQ --------
var getYgkingTx = /*#__PURE__*/function () {
  var _getYgkingTx = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(songId, quality, musicInfo) {
    var _d$data;
    var mid, qMap, q, url, resp, d;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          mid = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.strMediaMid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.mediaMid) || songId;
          if (mid) {
            _context4.n = 1;
            break;
          }
          throw new Error('ygking: 缺少 mid');
        case 1:
          qMap = {
            '128k': '128',
            '192k': '320',
            '320k': '320',
            'flac': 'flac',
            'flac24bit': 'hires',
            'hires': 'hires',
            'master': 'master',
            'atmos': 'master',
            'atmos_plus': 'master'
          };
          q = qMap[quality] || '320';
          url = _u('cookn5**\\kd)tbfdib)^i*\\kd*njib*pmg:hd_8') + encodeURIComponent(mid) + _u('!lp\\gdot8') + q;
          _context4.n = 2;
          return httpFetch(url, {
            method: 'GET',
            timeout: 5000
          });
        case 2:
          resp = _context4.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 0 && d !== null && d !== void 0 && (_d$data = d.data) !== null && _d$data !== void 0 && _d$data[mid])) {
            _context4.n = 3;
            break;
          }
          return _context4.a(2, d.data[mid]);
        case 3:
          throw new Error('ygking 失败');
        case 4:
          return _context4.a(2);
      }
    }, _callee4);
  }));
  function getYgkingTx(_x7, _x8, _x9) {
    return _getYgkingTx.apply(this, arguments);
  }
  return getYgkingTx;
}();

// -------- 残像 WY --------
var getCanxiang = /*#__PURE__*/function () {
  var _getCanxiang = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(songId, quality, musicInfo) {
    var _d$data2;
    var id, name, singer, qMap, type, token, params, query, url, resp, d;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          id = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songId) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songId;
          name = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songName) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.name) || '';
          singer = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.singer) || '';
          qMap = {
            '128k': '128k',
            '192k': '320k',
            '320k': '320k',
            'flac': 'flac',
            'flac24bit': 'hires',
            'hires': 'hires',
            'master': 'jymaster',
            'atmos': 'jymaster',
            'atmos_plus': 'jymaster'
          };
          type = qMap[quality] || '320k';
          token = 'canxiang_token_2026';
          params = {
            token,
            type
          };
          if (!id) {
            _context5.n = 1;
            break;
          }
          params.id = String(id);
          _context5.n = 3;
          break;
        case 1:
          if (!name) {
            _context5.n = 2;
            break;
          }
          params.msg = name + (singer ? ' ' + singer : '');
          params.n = 1;
          _context5.n = 3;
          break;
        case 2:
          throw new Error('残像: 缺少 id 或歌名');
        case 3:
          query = Object.keys(params).map(function (k) {
            return k + '=' + encodeURIComponent(params[k]);
          }).join('&');
          url = _u('cookn5**\\kd)^\\isd\\ib)^i*\\kd*rtthpnd^:') + query;
          _context5.n = 4;
          return httpFetch(url, {
            method: 'GET',
            timeout: 5000
          });
        case 4:
          resp = _context5.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && (_d$data2 = d.data) !== null && _d$data2 !== void 0 && _d$data2.url)) {
            _context5.n = 5;
            break;
          }
          return _context5.a(2, d.data.url);
        case 5:
          throw new Error('残像 失败');
        case 6:
          return _context5.a(2);
      }
    }, _callee5);
  }));
  function getCanxiang(_x0, _x1, _x10) {
    return _getCanxiang.apply(this, arguments);
  }
  return getCanxiang;
}();

// -------- 星海聚合 --------
var getXinghai = /*#__PURE__*/function () {
  var _getXinghai = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(platform, songId, quality, musicInfo) {
    var sourceMap, source, id, name, singer, qMap, qualityParam, url, resp, d;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          sourceMap = {
            kw: 'kw',
            kg: 'kg',
            mg: 'migu'
          };
          source = sourceMap[platform];
          if (source) {
            _context6.n = 1;
            break;
          }
          throw new Error('星海聚合: 不支持平台 ' + platform);
        case 1:
          id = platform === 'kg' ? (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || songId : (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || songId;
          if (id) {
            _context6.n = 2;
            break;
          }
          throw new Error('星海聚合: 缺少 id');
        case 2:
          name = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.name) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songName) || '';
          singer = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.singer) || '';
          qMap = {
            '128k': '128kmp3',
            '192k': '320kmp3',
            '320k': '320kmp3',
            'flac': 'flac',
            'flac24bit': 'hires',
            'hires': 'hires',
            'master': 'flac',
            'atmos': 'flac',
            'atmos_plus': 'flac'
          };
          qualityParam = qMap[quality] || '320kmp3';
          url = _u('cookn5**\\kd)sdibc\\d)^jh*gs*\\kd*:njpm^`8') + source + _u('!i\\h`8') + encodeURIComponent(name + ' ' + singer) + _u('!njibhd_8') + encodeURIComponent(id) + _u('!lp\\gdot8') + qualityParam;
          _context6.n = 3;
          return httpFetch(url, {
            method: 'GET',
            timeout: 5000
          });
        case 3:
          resp = _context6.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && d.url)) {
            _context6.n = 4;
            break;
          }
          return _context6.a(2, d.url);
        case 4:
          throw new Error('星海聚合 失败');
        case 5:
          return _context6.a(2);
      }
    }, _callee6);
  }));
  function getXinghai(_x11, _x12, _x13, _x14) {
    return _getXinghai.apply(this, arguments);
  }
  return getXinghai;
}();
var getXinghaiKw = function getXinghaiKw(songId, quality, musicInfo) {
  return getXinghai('kw', songId, quality, musicInfo);
};
var getXinghaiKg = function getXinghaiKg(songId, quality, musicInfo) {
  return getXinghai('kg', songId, quality, musicInfo);
};
var getXinghaiMg = function getXinghaiMg(songId, quality, musicInfo) {
  return getXinghai('mg', songId, quality, musicInfo);
};

// -------- yunmge 酷我 --------
var getYunmgeKw = /*#__PURE__*/function () {
  var _getYunmgeKw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(songId, quality, musicInfo) {
    var _d$data3;
    var id, brMap, wantBr, url, resp, d, list, brOrder, _loop, _ret, _i3, _brOrder, fallback;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          id = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songId;
          if (id) {
            _context8.n = 1;
            break;
          }
          throw new Error('yunmge: 缺少 id');
        case 1:
          brMap = {
            '128k': 128,
            '192k': 192,
            '320k': 320,
            'flac': 2000,
            'flac24bit': 2000,
            'hires': 4000,
            'master': 4000
          };
          wantBr = brMap[quality] || 320;
          url = _u('cookn5**\\kd)tpihb`)^jh*fprj:f`t8tpihb`Zf`t!ojf`i8tpihb`Zojf`i!d_8') + encodeURIComponent(id);
          _context8.n = 2;
          return httpFetch(url, {
            method: 'GET',
            timeout: 5000
          });
        case 2:
          resp = _context8.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && (_d$data3 = d.data) !== null && _d$data3 !== void 0 && _d$data3.all_bitrates)) {
            _context8.n = 8;
            break;
          }
          list = d.data.all_bitrates;
          brOrder = [4000, 2000, 320, 192, 128];
          _loop = /*#__PURE__*/_regenerator().m(function _loop() {
            var br, item;
            return _regenerator().w(function (_context7) {
              while (1) switch (_context7.n) {
                case 0:
                  br = _brOrder[_i3];
                  if (!(br < wantBr)) {
                    _context7.n = 1;
                    break;
                  }
                  return _context7.a(2, 0);
                case 1:
                  item = list.find(function (b) {
                    return b.bitrate === br || String(b.bitrate) === String(br);
                  });
                  if (!(item && item.play_url)) {
                    _context7.n = 2;
                    break;
                  }
                  return _context7.a(2, {
                    v: item.play_url
                  });
                case 2:
                  return _context7.a(2);
              }
            }, _loop);
          });
          _i3 = 0, _brOrder = brOrder;
        case 3:
          if (!(_i3 < _brOrder.length)) {
            _context8.n = 7;
            break;
          }
          return _context8.d(_regeneratorValues(_loop()), 4);
        case 4:
          _ret = _context8.v;
          if (!(_ret === 0)) {
            _context8.n = 5;
            break;
          }
          return _context8.a(3, 6);
        case 5:
          if (!_ret) {
            _context8.n = 6;
            break;
          }
          return _context8.a(2, _ret.v);
        case 6:
          _i3++;
          _context8.n = 3;
          break;
        case 7:
          fallback = list.find(function (b) {
            return b.play_url;
          });
          if (!fallback) {
            _context8.n = 8;
            break;
          }
          return _context8.a(2, fallback.play_url);
        case 8:
          throw new Error('yunmge 失败');
        case 9:
          return _context8.a(2);
      }
    }, _callee7);
  }));
  function getYunmgeKw(_x15, _x16, _x17) {
    return _getYunmgeKw.apply(this, arguments);
  }
  return getYunmgeKw;
}();

// -------- 念心酷狗 --------
var getNianxinKg = /*#__PURE__*/function () {
  var _getNianxinKg = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(songId, quality, musicInfo) {
    var hash, levelMap, level, url, resp, d;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songId;
          if (hash) {
            _context9.n = 1;
            break;
          }
          throw new Error('念心: 缺少 hash');
        case 1:
          levelMap = {
            '128k': '128kmp3',
            '192k': '320kmp3',
            '320k': '320kmp3',
            'flac': '2000kflac',
            'flac24bit': '4000kflac',
            'hires': 'hires',
            'master': '4000kflac',
            'atmos': '4000kflac',
            'atmos_plus': '4000kflac'
          };
          level = levelMap[quality] || '320kmp3';
          url = _u('cookn5**h^k)id\\isdisu)^jh*fbll*fb)kck:d_8') + encodeURIComponent(hash) + _u('!g`q`g8') + level + _u('!otk`8hk.');
          _context9.n = 2;
          return httpFetch(url, {
            method: 'GET',
            timeout: 5000
          });
        case 2:
          resp = _context9.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && d.url)) {
            _context9.n = 3;
            break;
          }
          return _context9.a(2, d.url);
        case 3:
          if (!(typeof d === 'string' && d.startsWith('http'))) {
            _context9.n = 4;
            break;
          }
          return _context9.a(2, d);
        case 4:
          throw new Error('念心 失败');
        case 5:
          return _context9.a(2);
      }
    }, _callee8);
  }));
  function getNianxinKg(_x18, _x19, _x20) {
    return _getNianxinKg.apply(this, arguments);
  }
  return getNianxinKg;
}();

// ==================== FFAPI ====================
var extractFFURL = function extractFFURL(d) {
  if (!d || _typeof(d) !== 'object') return '';
  if (typeof d.url === 'string' && d.url.startsWith('http')) return d.url;
  if (d.data) {
    if (typeof d.data === 'string' && d.data.startsWith('http')) return d.data;
    if (typeof d.data.url === 'string' && d.data.url.startsWith('http')) return d.data.url;
    if (typeof d.data.play_url === 'string' && d.data.play_url.startsWith('http')) return d.data.play_url;
    if (d.data.vipmusic && typeof d.data.vipmusic.url === 'string' && d.data.vipmusic.url.startsWith('http')) return d.data.vipmusic.url;
    if (Array.isArray(d.data) && d.data[0]) {
      if (typeof d.data[0].url === 'string' && d.data[0].url.startsWith('http')) return d.data[0].url;
      if (typeof d.data[0] === 'string' && d.data[0].startsWith('http')) return d.data[0];
    }
  }
  return '';
};
var getFFAPI = /*#__PURE__*/function () {
  var _getFFAPI = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(songmid, quality, musicInfo) {
    var src, id, page, res, d, j, _t4;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          src = musicInfo && musicInfo.source || '';
          id = songmid || '';
          if (id) {
            _context0.n = 1;
            break;
          }
          return _context0.a(2, '');
        case 1:
          page = '';
          if (!(src === 'tx')) {
            _context0.n = 2;
            break;
          }
          page = 'https://y.qq.com/n/ryqq/songDetail/' + id;
          _context0.n = 7;
          break;
        case 2:
          if (!(src === 'wy')) {
            _context0.n = 3;
            break;
          }
          page = 'https://music.163.com/song?id=' + id;
          _context0.n = 7;
          break;
        case 3:
          if (!(src === 'kw')) {
            _context0.n = 4;
            break;
          }
          page = 'https://www.kuwo.cn/play_detail/' + id;
          _context0.n = 7;
          break;
        case 4:
          if (!(src === 'kg')) {
            _context0.n = 5;
            break;
          }
          page = 'https://www.kugou.com/song/#hash=' + id;
          _context0.n = 7;
          break;
        case 5:
          if (!(src === 'mg')) {
            _context0.n = 6;
            break;
          }
          page = 'https://music.migu.cn/v3/music/song/' + id;
          _context0.n = 7;
          break;
        case 6:
          return _context0.a(2, '');
        case 7:
          _context0.n = 8;
          return httpFetch('https://ffapi.cn/int/v2/songurl?url=' + encodeURIComponent(page), {
            method: 'GET',
            timeout: 5000
          });
        case 8:
          res = _context0.v;
          d = res && res.body;
          if (!(typeof d === 'string')) {
            _context0.n = 11;
            break;
          }
          _context0.p = 9;
          j = JSON.parse(d);
          return _context0.a(2, extractFFURL(j));
        case 10:
          _context0.p = 10;
          _t4 = _context0.v;
          return _context0.a(2, '');
        case 11:
          return _context0.a(2, extractFFURL(d));
      }
    }, _callee9, null, [[9, 10]]);
  }));
  function getFFAPI(_x21, _x22, _x23) {
    return _getFFAPI.apply(this, arguments);
  }
  return getFFAPI;
}();

// ==================== ChKSz 接口 ====================
var CHKSZ_CONFIG = USER_CONFIG.chksz;
var CHKSZ_NETEASE_LEVEL_MAP = {
  '128k': 'standard',
  '320k': 'exhigh',
  'flac': 'lossless',
  'hires': 'hires',
  'atmos': 'jymaster',
  'master': 'jymaster'
};
var CHKSZ_QQ_SIZE_MAP = {
  '128k': '128k',
  '192k': '320k',
  '320k': '320k',
  'flac': 'flac',
  'hires': 'hires',
  'atmos': 'master',
  'atmos_plus': 'master',
  'master': 'master'
};
var getChkszWy = /*#__PURE__*/function () {
  var _getChkszWy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(id, quality) {
    var _resp$body$data, _resp$body;
    var level, url, resp;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          level = CHKSZ_NETEASE_LEVEL_MAP[quality];
          if (level) {
            _context1.n = 1;
            break;
          }
          throw new Error('chksz不支持该品质');
        case 1:
          url = `https://api.chksz.com/api/163_music?id=${id}&level=${level}&apikey=${encodeURIComponent(CHKSZ_CONFIG.apikey)}`;
          _context1.n = 2;
          return httpFetch(url, {
            timeout: 5000
          });
        case 2:
          resp = _context1.v;
          if (!(resp.statusCode !== 200 || resp.body.code !== 200 || !((_resp$body$data = resp.body.data) !== null && _resp$body$data !== void 0 && _resp$body$data.url))) {
            _context1.n = 3;
            break;
          }
          throw new Error(`chksz网易失败: ${((_resp$body = resp.body) === null || _resp$body === void 0 ? void 0 : _resp$body.msg) || '无url'}`);
        case 3:
          return _context1.a(2, resp.body.data.url);
      }
    }, _callee0);
  }));
  function getChkszWy(_x24, _x25) {
    return _getChkszWy.apply(this, arguments);
  }
  return getChkszWy;
}();
var getChkszTx = /*#__PURE__*/function () {
  var _getChkszTx = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(mid, quality) {
    var _resp$body2;
    var size, url, resp;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          size = CHKSZ_QQ_SIZE_MAP[quality];
          if (size) {
            _context10.n = 1;
            break;
          }
          throw new Error('chksz不支持该品质');
        case 1:
          url = `https://api.chksz.com/api/qq_music?mid=${mid}&size=${size}&type=json&apikey=${encodeURIComponent(CHKSZ_CONFIG.apikey)}`;
          _context10.n = 2;
          return httpFetch(url, {
            timeout: 5000
          });
        case 2:
          resp = _context10.v;
          if (!(resp.statusCode !== 200 || resp.body.code !== 200 || !resp.body.url)) {
            _context10.n = 3;
            break;
          }
          throw new Error(`chksz QQ失败: ${((_resp$body2 = resp.body) === null || _resp$body2 === void 0 ? void 0 : _resp$body2.msg) || '无url'}`);
        case 3:
          return _context10.a(2, resp.body.url);
      }
    }, _callee1);
  }));
  function getChkszTx(_x26, _x27) {
    return _getChkszTx.apply(this, arguments);
  }
  return getChkszTx;
}();

// ==================== 酷我代理解密 ====================
var KW_DECRYPT_PROXY = USER_CONFIG.kwDecrypt;
var processKwEncryptedUrl = function processKwEncryptedUrl(data, source) {
  if (source !== 'kw' || !KW_DECRYPT_PROXY.allowEncryptedLossless) return (data === null || data === void 0 ? void 0 : data.url) || '';
  var ekey = (data === null || data === void 0 ? void 0 : data.ekey) || simpleGetQueryParam(data === null || data === void 0 ? void 0 : data.url, 'ekey') || '';
  if (!ekey || !KW_DECRYPT_PROXY.url) return (data === null || data === void 0 ? void 0 : data.url) || '';
  var rawUrl = typeof data.url === 'string' ? data.url : String(data.url);
  try {
    return `${KW_DECRYPT_PROXY.url}?${KW_DECRYPT_PROXY.urlParamName}=${encodeURIComponent(rawUrl)}&${KW_DECRYPT_PROXY.ekeyParamName}=${encodeURIComponent(ekey)}`;
  } catch (e) {
    return rawUrl;
  }
};

// ==================== Token 认证 ====================
var userToken = '';
var tokenTimestamp = 0;
var TOKEN_TTL = 5 * 60 * 1000;
var deviceId = '';
var clientHeader = '';
var generateDeviceId = function generateDeviceId() {
  return 'lx-online-' + Math.random().toString(36).substring(2, 8) + Date.now().toString(36).slice(-4);
};
var buildClientHeader = function buildClientHeader() {
  var deviceType = 'unknown';
  try {
    var p = ((env === null || env === void 0 ? void 0 : env.platform) || '').toLowerCase();
    if (p.includes('android')) deviceType = 'Android';else if (p.includes('ios')) deviceType = 'iOS';else if (p.includes('win')) deviceType = 'Windows';else if (p.includes('mac')) deviceType = 'macOS';else if (p.includes('linux')) deviceType = 'Linux';
  } catch (e) {}
  return `HuiBiAggregate/v0.0.1 (${deviceType})`;
};
var generateToken = function generateToken(ip) {
  if (!deviceId) deviceId = generateDeviceId();
  var payload = {
    device_id: deviceId,
    ip: ip || '0.0.0.0',
    timestamp: Math.floor(Date.now() / 1000),
    random: Math.random().toString(36).substring(2, 12)
  };
  tokenTimestamp = Date.now();
  try {
    var _globalThis$lx2;
    if ((_globalThis$lx2 = globalThis.lx) !== null && _globalThis$lx2 !== void 0 && (_globalThis$lx2 = _globalThis$lx2.utils) !== null && _globalThis$lx2 !== void 0 && (_globalThis$lx2 = _globalThis$lx2.buffer) !== null && _globalThis$lx2 !== void 0 && _globalThis$lx2.from) {
      var buf = globalThis.lx.utils.buffer.from(JSON.stringify(payload), 'utf-8');
      return globalThis.lx.utils.buffer.bufToString(buf, 'base64');
    }
    if (typeof Buffer !== 'undefined') return Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64');
    return btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  } catch (e) {
    return '';
  }
};
var ensureTokenFresh = function ensureTokenFresh() {
  if (!userToken || Date.now() - tokenTimestamp > TOKEN_TTL) {
    userToken = generateToken(null);
  }
};

// ==================== 缓存系统 ====================
var CACHE_TTL_MS = 21600000;
var CACHE_MAX_SIZE = 300;
var urlCache = new Map();
var getCachedUrl = function getCachedUrl(key) {
  var entry = urlCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    urlCache.delete(key);
    return null;
  }
  return entry.url;
};
var setCachedUrl = function setCachedUrl(key, url) {
  urlCache.set(key, {
    url,
    timestamp: Date.now()
  });
  if (urlCache.size > CACHE_MAX_SIZE) {
    var oldest = urlCache.keys().next().value;
    if (oldest) urlCache.delete(oldest);
  }
};
var buildCacheKey = function buildCacheKey(source, songId, quality) {
  return `${source}_${songId}_${quality}`;
};

// ==================== 后端定义 ====================

// -------- QQ 音乐后端 --------
var TX_BACKENDS = [].concat(_toConsumableArray(CHKSZ_CONFIG.apikey && CHKSZ_CONFIG.enableQQ ? [{
  name: 'ChKSz QQ',
  fetch: function () {
    var _fetch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(songId, quality, info) {
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.n) {
          case 0:
            return _context11.a(2, getChkszTx((info === null || info === void 0 ? void 0 : info.songmid) || songId, quality));
        }
      }, _callee10);
    }));
    function fetch(_x28, _x29, _x30) {
      return _fetch.apply(this, arguments);
    }
    return fetch;
  }()
}] : []), [{
  name: 'ygking QQ',
  fetch: getYgkingTx
}, {
  name: 'QQ越权',
  fetch: getQQExploit
}, {
  name: 'QQ官方',
  fetch: function () {
    var _fetch2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(songmid, quality) {
      var fileInfo, guid, file, reqData, headers, res, d, sip;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            fileInfo = TX_FILE_CONFIG[quality];
            if (fileInfo) {
              _context12.n = 1;
              break;
            }
            throw new Error('不支持的音质');
          case 1:
            guid = randomGuid();
            file = fileInfo.s + songmid + fileInfo.e;
            reqData = {
              req_0: {
                module: 'vkey.GetVkeyServer',
                method: 'CgiGetVkey',
                param: {
                  filename: [file],
                  guid,
                  songmid: [songmid],
                  songtype: [0],
                  uin: '0',
                  loginflag: HAS_TX_COOKIE ? 1 : 0,
                  platform: '20'
                }
              },
              loginUin: '0',
              comm: {
                uin: '0',
                format: 'json',
                ct: 24,
                cv: 0
              }
            };
            headers = {
              'Content-Type': 'application/json',
              'User-Agent': 'Mozilla/5.0',
              Referer: _u('cookn5**t)ll)^jh*')
            };
            if (HAS_TX_COOKIE) headers.Cookie = TX_COOKIE;
            _context12.n = 2;
            return httpFetch(_u('cookn5**p)t)ll)^jh*^bd(]di*hpnd^p)a^b'), {
              method: 'POST',
              headers,
              body: JSON.stringify(reqData)
            });
          case 2:
            res = _context12.v;
            d = res.body;
            if (!(d && d.req_0 && d.req_0.data && d.req_0.data.midurlinfo && d.req_0.data.midurlinfo[0] && d.req_0.data.midurlinfo[0].purl)) {
              _context12.n = 3;
              break;
            }
            sip = d.req_0.data.sip || [_u('cookn5**dnpm`)nom`\\h)llhpnd^)ll)^jh*')];
            return _context12.a(2, sip[Math.floor(Math.random() * sip.length)] + d.req_0.data.midurlinfo[0].purl);
          case 3:
            throw new Error('QQ官方: 无数据');
          case 4:
            return _context12.a(2);
        }
      }, _callee11);
    }));
    function fetch(_x31, _x32) {
      return _fetch2.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            _context13.n = 1;
            return httpFetch(_u('cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8ll!njibhd_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context13.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context13.n = 2;
              break;
            }
            return _context13.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context13.a(2);
        }
      }, _callee12);
    }));
    function fetch(_x33, _x34) {
      return _fetch3.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海备后端',
  fetch: function () {
    var _fetch4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            _context14.n = 1;
            return httpFetch(_u('cookn5**um^_t)_k_in)jmb*gs*\\kd*\\kd)kck:njpm^`8ll!njibhd_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context14.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context14.n = 2;
              break;
            }
            return _context14.a(2, d.url);
          case 2:
            throw new Error('星海备后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context14.a(2);
        }
      }, _callee13);
    }));
    function fetch(_x35, _x36) {
      return _fetch4.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HelloWorld QQ',
  fetch: function () {
    var _fetch5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(songmid, quality, musicInfo) {
      var keyword, qMap, type, url, res, d, _d$data4, _d$data5;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            keyword = encodeURIComponent((musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.name) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songName) || '');
            if (keyword) {
              _context15.n = 1;
              break;
            }
            throw new Error('HelloWorld QQ: 缺少歌曲名');
          case 1:
            qMap = {
              '128k': '0',
              '320k': '1',
              'flac': '4',
              'master': '5'
            };
            type = qMap[quality] || '1';
            url = _u('cookn5**\\)\\\\)^\\]*ll)hpnd^:hnb8') + keyword + _u('!i8,!otk`8') + type;
            _context15.n = 2;
            return httpFetch(url, {
              method: 'GET',
              timeout: 5000
            });
          case 2:
            res = _context15.v;
            d = res.body;
            if (!d) {
              _context15.n = 6;
              break;
            }
            if (!((_d$data4 = d.data) !== null && _d$data4 !== void 0 && _d$data4.music && typeof d.data.music === 'string' && d.data.music.startsWith('http'))) {
              _context15.n = 3;
              break;
            }
            return _context15.a(2, d.data.music);
          case 3:
            if (!(d.playUrl && typeof d.playUrl === 'string' && d.playUrl.startsWith('http'))) {
              _context15.n = 4;
              break;
            }
            return _context15.a(2, d.playUrl);
          case 4:
            if (!(d.url && typeof d.url === 'string' && d.url.startsWith('http'))) {
              _context15.n = 5;
              break;
            }
            return _context15.a(2, d.url);
          case 5:
            if (!((_d$data5 = d.data) !== null && _d$data5 !== void 0 && _d$data5.url && typeof d.data.url === 'string' && d.data.url.startsWith('http'))) {
              _context15.n = 6;
              break;
            }
            return _context15.a(2, d.data.url);
          case 6:
            throw new Error('HelloWorld QQ: 无有效链接');
          case 7:
            return _context15.a(2);
        }
      }, _callee14);
    }));
    function fetch(_x37, _x38, _x39) {
      return _fetch5.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '溯音QQ',
  fetch: function () {
    var _fetch6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(songmid, quality) {
      var brMap, br, res, d, url;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            brMap = {
              '128k': '7',
              '320k': '5',
              flac: '4',
              flac24bit: '1',
              hires: '1',
              atmos: '1',
              master: '1'
            };
            br = brMap[quality] || '7';
            _context16.n = 1;
            return httpFetch(_u('cookn5**jd\\kd)i`o*\\kd*LLZHpnd^:f`t8jd\\kd(`a1,..]2(\\^-a(_^2_(323^(_.`-+2\\3-020!otk`8enji!]m8') + br + '&n=1&mid=' + songmid, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context16.v;
            d = res.body;
            url = extractUrl(d, [['data', 'music'], ['data', 'url'], ['url']]);
            if (!url) {
              _context16.n = 2;
              break;
            }
            return _context16.a(2, url);
          case 2:
            throw new Error('溯音QQ: 无数据');
          case 3:
            return _context16.a(2);
        }
      }, _callee15);
    }));
    function fetch(_x40, _x41) {
      return _fetch6.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'xcvts',
  fetch: function () {
    var _fetch7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(songmid, quality) {
      var apiKeys, qualityMap, q, errors, _i4, _apiKeys, key, res, d, url, _t5;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.p = _context17.n) {
          case 0:
            apiKeys = ['78993344b9bf1105655599009cdba3d2', 'ce778eb0d1858edfb4b2071a115f1edf'];
            qualityMap = {
              '128k': 'standard',
              '320k': 'exhigh',
              flac: 'lossless',
              flac24bit: 'hires'
            };
            q = qualityMap[quality] || 'standard';
            errors = [];
            _i4 = 0, _apiKeys = apiKeys;
          case 1:
            if (!(_i4 < _apiKeys.length)) {
              _context17.n = 7;
              break;
            }
            key = _apiKeys[_i4];
            _context17.p = 2;
            _context17.n = 3;
            return httpFetch(_u('cookn5**\\kd)s^qon)^i*\\kd*hpnd^*ll:\\kdF`t8') + key + '&mid=' + songmid + '&type=' + q, {
              method: 'GET',
              timeout: 5000
            });
          case 3:
            res = _context17.v;
            d = res.body;
            url = extractUrl(d, [['data', 'music'], ['data', 'url'], ['url']]);
            if (!url) {
              _context17.n = 4;
              break;
            }
            return _context17.a(2, url);
          case 4:
            _context17.n = 6;
            break;
          case 5:
            _context17.p = 5;
            _t5 = _context17.v;
            errors.push(_t5.message);
          case 6:
            _i4++;
            _context17.n = 1;
            break;
          case 7:
            throw new Error('xcvts: ' + errors.join(' | '));
          case 8:
            return _context17.a(2);
        }
      }, _callee16, null, [[2, 5]]);
    }));
    function fetch(_x42, _x43) {
      return _fetch7.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'vkeys',
  fetch: function () {
    var _fetch8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(songmid, quality) {
      var qualityMap, q, res, d;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.n) {
          case 0:
            qualityMap = {
              '128k': '8',
              '320k': '9',
              flac: '10',
              flac24bit: '16',
              hires: '14',
              atmos: '13',
              atmos_plus: '12',
              master: '11'
            };
            q = qualityMap[quality];
            if (q) {
              _context18.n = 1;
              break;
            }
            throw new Error('vkeys 不支持的音质');
          case 1:
            _context18.n = 2;
            return httpFetch(_u('cookn5**\\kd)qf`tn)^i*q-*hpnd^*o`i^`io*b`opmg:hd_8') + songmid + '&quality=' + q, {
              method: 'GET',
              timeout: 5000
            });
          case 2:
            res = _context18.v;
            d = res.body;
            if (!(d && d.data && d.data.url)) {
              _context18.n = 3;
              break;
            }
            return _context18.a(2, d.data.url);
          case 3:
            if (!(d && d.url)) {
              _context18.n = 4;
              break;
            }
            return _context18.a(2, d.url);
          case 4:
            throw new Error('vkeys: 无数据');
          case 5:
            return _context18.a(2);
        }
      }, _callee17);
    }));
    function fetch(_x44, _x45) {
      return _fetch8.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'vkeys旧版',
  fetch: function () {
    var _fetch9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(songmid, quality) {
      var qualityMap, q, res, d, url;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.n) {
          case 0:
            qualityMap = {
              '128k': '8',
              '320k': '9',
              flac: '10',
              flac24bit: '16',
              hires: '14',
              atmos: '13',
              atmos_plus: '12',
              master: '11'
            };
            q = qualityMap[quality];
            if (q) {
              _context19.n = 1;
              break;
            }
            throw new Error('vkeys旧版 不支持的音质');
          case 1:
            _context19.n = 2;
            return httpFetch(_u('cookn5**\\kd)qf`tn)^i*hpnd^*o`i^`io*njib*gdif:hd_8') + songmid + '&quality=' + q, {
              method: 'GET',
              timeout: 5000
            });
          case 2:
            res = _context19.v;
            d = res.body;
            url = extractUrl(d, [['data', 'url'], ['url']]);
            if (!url) {
              _context19.n = 3;
              break;
            }
            return _context19.a(2, url);
          case 3:
            throw new Error('vkeys旧版: 无数据');
          case 4:
            return _context19.a(2);
        }
      }, _callee18);
    }));
    function fetch(_x46, _x47) {
      return _fetch9.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '柳云API',
  fetch: function () {
    var _fetch0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(songmid, quality) {
      var qualityMap, q, card, cardRes, res, d, url, _t6;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.p = _context20.n) {
          case 0:
            qualityMap = {
              '128k': '128k',
              '320k': '320k',
              flac: 'flac',
              flac24bit: 'master',
              hires: 'atmos',
              atmos: 'atmos',
              atmos_plus: 'atmos',
              master: 'master'
            };
            q = qualityMap[quality] || '128k';
            card = '';
            _context20.p = 1;
            _context20.n = 2;
            return httpFetch(_u('cookn5**bdocp])^jh*>c\\mg`nKdf\\^cp*hpnd^_g*m`g`\\n`n*_jrigj\\_*f`tn*]\\dhpnd^)oso'), {
              method: 'GET',
              timeout: 5000
            });
          case 2:
            cardRes = _context20.v;
            card = String(cardRes.body || '').trim();
            _context20.n = 4;
            break;
          case 3:
            _context20.p = 3;
            _t6 = _context20.v;
          case 4:
            _context20.n = 5;
            return httpFetch(_u('cookn5**\\kd)gdptpid_^)^i*]\\dhpnd^*hpnd^pmg)kck:njpm^`8os!hpnd^D_8') + songmid + '&quality=' + q + (card ? '&card=' + encodeURIComponent(card) : ''), {
              method: 'GET',
              timeout: 5000
            });
          case 5:
            res = _context20.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url']]);
            if (!url) {
              _context20.n = 6;
              break;
            }
            return _context20.a(2, url);
          case 6:
            throw new Error('柳云API: 无数据');
          case 7:
            return _context20.a(2);
        }
      }, _callee19, null, [[1, 3]]);
    }));
    function fetch(_x48, _x49) {
      return _fetch0.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '317ak',
  fetch: function () {
    var _fetch1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(songmid, quality) {
      var brMap, br, res, d, url;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.n) {
          case 0:
            brMap = {
              '128k': '5',
              '320k': '6',
              flac: '8',
              flac24bit: '7',
              hires: '9',
              atmos: '10',
              atmos_plus: '10',
              master: '10'
            };
            br = brMap[quality] || '5';
            _context21.n = 1;
            return httpFetch(_u('cookn5**\\kd).,2\\f)^i*\\kd*tditp`*lltditp`:^f`t8UF21LE>DC0KKD>EJJSPC!d8') + songmid + '&br=' + br + '&type=json&lrc=1', {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context21.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url']]);
            if (!url) {
              _context21.n = 2;
              break;
            }
            return _context21.a(2, url);
          case 2:
            throw new Error('317ak: 无数据');
          case 3:
            return _context21.a(2);
        }
      }, _callee20);
    }));
    function fetch(_x50, _x51) {
      return _fetch1.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '玉宁熙',
  fetch: function () {
    var _fetch10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(songmid, quality) {
      var qualityMap, q, res, d;
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.n) {
          case 0:
            qualityMap = {
              '128k': '标准',
              '320k': 'HQ',
              flac: 'SQ',
              flac24bit: '母带',
              hires: '母带',
              atmos: '母带',
              master: '母带'
            };
            q = qualityMap[quality] || '标准';
            _context22.n = 1;
            return httpFetch(_u('cookn5**\\kd(q-)tp\\a`ib)^i*<KD*llhpnd^)kck:otk`8') + encodeURIComponent(q) + '&mid=' + songmid + '&apikey=3ff23523e47465224a3f48579acf41f241540ce04b6cc0b94164f37a5b6299d5', {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context22.v;
            d = res.body;
            if (!(d && d.data && d.data.music)) {
              _context22.n = 2;
              break;
            }
            return _context22.a(2, d.data.music);
          case 2:
            throw new Error('玉宁熙: 无数据');
          case 3:
            return _context22.a(2);
        }
      }, _callee21);
    }));
    function fetch(_x52, _x53) {
      return _fetch10.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '收集聚合',
  fetch: function () {
    var _fetch11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context23) {
        while (1) switch (_context23.n) {
          case 0:
            _context23.n = 1;
            return httpFetch(_u('cookn5**^t\\kd)ojk*<KD*llZhpnd^)kck:\\kdf`t8,aa_a02..a0_0.321+`1._2`/1]\\,2/.3_4a2]4_a^,3^0,]`,,+4.31a_2/^.\\,!otk`8enji!hd_8') + songmid, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context23.v;
            d = res.body;
            if (!(d && d.url)) {
              _context23.n = 2;
              break;
            }
            return _context23.a(2, d.url);
          case 2:
            throw new Error('收集聚合: 无数据');
          case 3:
            return _context23.a(2);
        }
      }, _callee22);
    }));
    function fetch(_x54, _x55) {
      return _fetch11.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'lxmusic88',
  fetch: function () {
    var _fetch12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(songmid, quality) {
      var _res, _d3, res, d, _t7;
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.p = _context24.n) {
          case 0:
            _context24.p = 0;
            _context24.n = 1;
            return httpFetch(_u('cookn5**33)gshpnd^)si((adln3n*gshpnd^q/*pmg*os*') + songmid + '/' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'x-request-key': 'lxmusic'
              }
            });
          case 1:
            _res = _context24.v;
            _d3 = _res.body;
            if (!(_d3 && (_d3.code === 0 || _d3.code === 200) && _d3.data)) {
              _context24.n = 2;
              break;
            }
            return _context24.a(2, _d3.data);
          case 2:
            if (!(_d3 && _d3.url)) {
              _context24.n = 3;
              break;
            }
            return _context24.a(2, _d3.url);
          case 3:
            _context24.n = 5;
            break;
          case 4:
            _context24.p = 4;
            _t7 = _context24.v;
          case 5:
            _context24.n = 6;
            return httpFetch(_u('cookn5**33)gshpnd^)si((adln3n*gshpnd^q.*pmg*os*') + songmid + '/' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 6:
            res = _context24.v;
            d = res.body;
            if (!(d && d.data)) {
              _context24.n = 7;
              break;
            }
            return _context24.a(2, d.data);
          case 7:
            throw new Error('lxmusic88: 无数据');
          case 8:
            return _context24.a(2);
        }
      }, _callee23, null, [[0, 4]]);
    }));
    function fetch(_x56, _x57) {
      return _fetch12.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心直链',
  fetch: function () {
    var _fetch13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.n) {
          case 0:
            _context25.n = 1;
            return httpFetch(_u('cookn5**hpnd^)isdisu)^jh*fbll*os)kck:d_8') + songmid + '&level=' + quality + '&type=mp3', {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context25.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith(_u('cook5**')) || d.startsWith(_u('cookn5**'))))) {
              _context25.n = 2;
              break;
            }
            return _context25.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context25.n = 3;
              break;
            }
            return _context25.a(2, d.url);
          case 3:
            throw new Error('念心直链: 无数据');
          case 4:
            return _context25.a(2);
        }
      }, _callee24);
    }));
    function fetch(_x58, _x59) {
      return _fetch13.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '妖狐',
  fetch: function () {
    var _fetch14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(songmid, quality) {
      var res, d, url;
      return _regenerator().w(function (_context26) {
        while (1) switch (_context26.n) {
          case 0:
            _context26.n = 1;
            return httpFetch(_u('cookn5**\\kd)t\\jcp_)^i*\\kd*hpnd^*llZkgpn:d_8') + songmid + '&level=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context26.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url']]);
            if (!url) {
              _context26.n = 2;
              break;
            }
            return _context26.a(2, url);
          case 2:
            throw new Error('妖狐: 无数据');
          case 3:
            return _context26.a(2);
        }
      }, _callee25);
    }));
    function fetch(_x60, _x61) {
      return _fetch14.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ChKsZ',
  fetch: function () {
    var _fetch15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.n) {
          case 0:
            _context27.n = 1;
            return httpFetch(_u('cookn5**\\kd)^cfnu)ojk*\\kd'), {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                source: 'qq',
                songmid,
                quality
              })
            });
          case 1:
            res = _context27.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context27.n = 2;
              break;
            }
            return _context27.a(2, d.data.url);
          case 2:
            throw new Error('ChKsZ: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context27.a(2);
        }
      }, _callee26);
    }));
    function fetch(_x62, _x63) {
      return _fetch15.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Huibq',
  fetch: function () {
    var _fetch16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context28) {
        while (1) switch (_context28.n) {
          case 0:
            _context28.n = 1;
            return httpFetch(_u('cookn5**gshpnd^\\kd)jim`i_`m)^jh*pmg*os*') + songmid + '/' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'X-Request-Key': 'share-v3'
              }
            });
          case 1:
            res = _context28.v;
            d = res.body;
            if (!(d && d.code === 0)) {
              _context28.n = 3;
              break;
            }
            if (!d.url) {
              _context28.n = 2;
              break;
            }
            return _context28.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context28.n = 3;
              break;
            }
            return _context28.a(2, d.data.url);
          case 3:
            throw new Error('Huibq: 无数据');
          case 4:
            return _context28.a(2);
        }
      }, _callee27);
    }));
    function fetch(_x64, _x65) {
      return _fetch16.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聚合API',
  fetch: function () {
    var _fetch17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context29) {
        while (1) switch (_context29.n) {
          case 0:
            _context29.n = 1;
            return httpFetch(_u('cookn5**\\kd)hpnd^)g`m_)_k_in)jmb*os'), {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                musicInfo: {
                  songmid
                },
                type: quality
              })
            });
          case 1:
            res = _context29.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context29.n = 2;
              break;
            }
            return _context29.a(2, d.data.url);
          case 2:
            throw new Error('聚合API: 无数据');
          case 3:
            return _context29.a(2);
        }
      }, _callee28);
    }));
    function fetch(_x66, _x67) {
      return _fetch17.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'FishAPI',
  fetch: function () {
    var _fetch18 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29(songmid, quality) {
      var brMap, br, result, url;
      return _regenerator().w(function (_context30) {
        while (1) switch (_context30.n) {
          case 0:
            brMap = {
              '128k': 128,
              '320k': 320,
              flac: 740,
              flac24bit: 999
            };
            br = brMap[quality];
            if (br) {
              _context30.n = 1;
              break;
            }
            throw new Error('FishAPI 不支持的音质');
          case 1:
            _context30.n = 2;
            return fishPost({
              types: 'url',
              id: songmid,
              source: 'qq',
              br: br
            }, encodeURIComponent(songmid));
          case 2:
            result = _context30.v;
            url = result && result.url ? cleanUrl(String(result.url)) : '';
            if (!url.startsWith('http')) {
              _context30.n = 3;
              break;
            }
            return _context30.a(2, url);
          case 3:
            throw new Error('FishAPI: 无数据');
          case 4:
            return _context30.a(2);
        }
      }, _callee29);
    }));
    function fetch(_x68, _x69) {
      return _fetch18.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch19 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context31) {
        while (1) switch (_context31.n) {
          case 0:
            _context31.n = 1;
            return httpFetch(HYW_API_BASE + '/api/music/url?source=tx&songId=' + songmid + '&quality=' + quality + '&key=' + HYW_CARD_KEY, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'X-Card-Key': HYW_CARD_KEY
              }
            });
          case 1:
            res = _context31.v;
            d = res.body;
            if (!(d && d.code === 200)) {
              _context31.n = 3;
              break;
            }
            if (!d.url) {
              _context31.n = 2;
              break;
            }
            return _context31.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context31.n = 3;
              break;
            }
            return _context31.a(2, d.data.url);
          case 3:
            throw new Error('HYWmusic: 无数据');
          case 4:
            return _context31.a(2);
        }
      }, _callee30);
    }));
    function fetch(_x70, _x71) {
      return _fetch19.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'FFAPI',
  fetch: getFFAPI
}]);

// -------- 网易云音乐后端 --------
var WY_BACKENDS = [].concat(_toConsumableArray(CHKSZ_CONFIG.apikey && CHKSZ_CONFIG.enableNetease ? [{
  name: 'ChKSz 网易',
  fetch: function () {
    var _fetch20 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31(songId, quality) {
      return _regenerator().w(function (_context32) {
        while (1) switch (_context32.n) {
          case 0:
            return _context32.a(2, getChkszWy(songId, quality));
        }
      }, _callee31);
    }));
    function fetch(_x72, _x73) {
      return _fetch20.apply(this, arguments);
    }
    return fetch;
  }()
}] : []), [{
  name: '残像 WY',
  fetch: function () {
    var _fetch21 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(songId, quality) {
      var info;
      return _regenerator().w(function (_context33) {
        while (1) switch (_context33.n) {
          case 0:
            info = {
              songId: songId,
              songName: '',
              singer: ''
            };
            return _context33.a(2, getCanxiang(songId, quality, info));
        }
      }, _callee32);
    }));
    function fetch(_x74, _x75) {
      return _fetch21.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '网易云官方',
  fetch: function () {
    var _fetch22 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(songmid, quality) {
      var level, targetUrl, eapiUrl, payload, encrypted, cookieValue, res, d;
      return _regenerator().w(function (_context34) {
        while (1) switch (_context34.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            targetUrl = _u('cookn5**dio`ma\\^`.)hpnd^),1.)^jh*`\\kd*njib*`ic\\i^`*kg\\t`m*pmg*q,');
            eapiUrl = '/api/song/enhance/player/url/v1';
            payload = {
              ids: [Number(songmid)],
              level,
              encodeType: 'flac',
              immerseType: 'c51'
            };
            encrypted = wyEapi(eapiUrl, payload);
            cookieValue = 'os=pc; appver=; osver=; deviceId=pyncm!';
            if (HAS_WY_COOKIE) cookieValue = WY_COOKIE + '; ' + cookieValue;
            _context34.n = 1;
            return httpFetch(targetUrl, {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Chrome/91.0.4472.164 NeteaseMusicDesktop/2.10.2.200154',
                Referer: _u('cookn5**hpnd^),1.)^jh*'),
                Cookie: cookieValue
              },
              form: encrypted
            });
          case 1:
            res = _context34.v;
            d = res.body;
            if (!(d && d.data && d.data[0] && d.data[0].url && !d.data[0].freeTrialInfo)) {
              _context34.n = 2;
              break;
            }
            return _context34.a(2, d.data[0].url);
          case 2:
            if (!(d && d.data && d.data[0] && d.data[0].freeTrialInfo)) {
              _context34.n = 3;
              break;
            }
            throw new Error('VIP歌曲仅试听（配置Cookie后可用完整版）');
          case 3:
            throw new Error('网易云官方: 无数据');
          case 4:
            return _context34.a(2);
        }
      }, _callee33);
    }));
    function fetch(_x76, _x77) {
      return _fetch22.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ChKsZ-VIP',
  fetch: function () {
    var _fetch23 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context35) {
        while (1) switch (_context35.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context35.n = 1;
            return httpFetch(_u('cookn5**\\kd)^cfnu)ojk*\\kd*,1.Zhpnd^:d_8') + songmid + '&level=' + level, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context35.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context35.n = 2;
              break;
            }
            return _context35.a(2, d.data.url);
          case 2:
            throw new Error('ChKsZ-VIP: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context35.a(2);
        }
      }, _callee34);
    }));
    function fetch(_x78, _x79) {
      return _fetch23.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '笒鬼鬼',
  fetch: function () {
    var _fetch24 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context36) {
        while (1) switch (_context36.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context36.n = 1;
            return httpFetch(_u('cookn5**\\kd)^`ibpdbpd)^i*\\kd*i`o`\\n`*hpnd^Zq,)kck:d_8') + songmid + '&type=json&level=' + level, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context36.v;
            d = res.body;
            if (!(d && d.data && d.data.url)) {
              _context36.n = 2;
              break;
            }
            return _context36.a(2, d.data.url);
          case 2:
            if (!(d && d.url)) {
              _context36.n = 3;
              break;
            }
            return _context36.a(2, d.url);
          case 3:
            throw new Error('笒鬼鬼: 无数据');
          case 4:
            return _context36.a(2);
        }
      }, _callee35);
    }));
    function fetch(_x80, _x81) {
      return _fetch24.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ikun网易云',
  fetch: function () {
    var _fetch25 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36(songmid, quality, musicInfo) {
      var _musicInfo$hash;
      var songId, res, d;
      return _regenerator().w(function (_context37) {
        while (1) switch (_context37.n) {
          case 0:
            songId = (_musicInfo$hash = musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) !== null && _musicInfo$hash !== void 0 ? _musicInfo$hash : songmid;
            _context37.n = 1;
            return httpFetch(_u('cookn5**^)rrrr`])ojk*hpnd^*pmg'), {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'lx-music-request/2.9.0',
                'X-Api-Key': ''
              },
              body: {
                source: 'wy',
                musicId: songId,
                quality: quality
              },
              follow_max: 5
            });
          case 1:
            res = _context37.v;
            d = res.body;
            if (!(!d || isNaN(Number(d.code)))) {
              _context37.n = 2;
              break;
            }
            throw new Error('ikun网易云: 未知错误');
          case 2:
            if (!(d.code === 200 && d.url)) {
              _context37.n = 3;
              break;
            }
            return _context37.a(2, d.url);
          case 3:
            if (!(d.code === 403)) {
              _context37.n = 4;
              break;
            }
            throw new Error('ikun网易云: 鉴权失败');
          case 4:
            if (!(d.code === 429)) {
              _context37.n = 5;
              break;
            }
            throw new Error('ikun网易云: 请求过速');
          case 5:
            throw new Error('ikun网易云: ' + (d.message || '获取URL失败'));
          case 6:
            return _context37.a(2);
        }
      }, _callee36);
    }));
    function fetch(_x82, _x83, _x84) {
      return _fetch25.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '溯音163',
  fetch: function () {
    var _fetch26 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context38) {
        while (1) switch (_context38.n) {
          case 0:
            _context38.n = 1;
            return httpFetch(_u('cookn5**jd\\kd)i`o*\\kd*Hpnd^Z,1.:d_8') + songmid + '&type=json', {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context38.v;
            d = res.body;
            if (!(d && d.url)) {
              _context38.n = 2;
              break;
            }
            return _context38.a(2, d.url);
          case 2:
            if (!(d && d.data && d.data[0] && d.data[0].url)) {
              _context38.n = 3;
              break;
            }
            return _context38.a(2, d.data[0].url);
          case 3:
            if (!(d && d.data && d.data.url)) {
              _context38.n = 4;
              break;
            }
            return _context38.a(2, d.data.url);
          case 4:
            throw new Error('溯音163: 无数据');
          case 5:
            return _context38.a(2);
        }
      }, _callee37);
    }));
    function fetch(_x85, _x86) {
      return _fetch26.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'toubiec',
  fetch: function () {
    var _fetch27 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context39) {
        while (1) switch (_context39.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context39.n = 1;
            return httpFetch(_u('cookn5**rt\\kd)ojp]d`^)^i*\\kd*hpnd^*pmg'), {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                Origin: _u('cookn5**rt\\kd)ojp]d`^)^i'),
                Referer: _u('cookn5**rt\\kd)ojp]d`^)^i*')
              },
              body: JSON.stringify({
                id: songmid,
                level
              })
            });
          case 1:
            res = _context39.v;
            d = res.body;
            if (!(d && d.data && d.data[0] && d.data[0].url)) {
              _context39.n = 2;
              break;
            }
            return _context39.a(2, d.data[0].url);
          case 2:
            if (!(d && d.url)) {
              _context39.n = 3;
              break;
            }
            return _context39.a(2, d.url);
          case 3:
            throw new Error('toubiec: 无数据');
          case 4:
            return _context39.a(2);
        }
      }, _callee38);
    }));
    function fetch(_x87, _x88) {
      return _fetch27.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch28 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context40) {
        while (1) switch (_context40.n) {
          case 0:
            _context40.n = 1;
            return httpFetch(_u('cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8i`o`\\n`!njibhd_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context40.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context40.n = 2;
              break;
            }
            return _context40.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context40.a(2);
        }
      }, _callee39);
    }));
    function fetch(_x89, _x90) {
      return _fetch28.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海备后端',
  fetch: function () {
    var _fetch29 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context41) {
        while (1) switch (_context41.n) {
          case 0:
            _context41.n = 1;
            return httpFetch(_u('cookn5**um^_t)_k_in)jmb*gs*\\kd*\\kd)kck:njpm^`8i`o`\\n`!njibhd_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context41.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context41.n = 2;
              break;
            }
            return _context41.a(2, d.url);
          case 2:
            throw new Error('星海备后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context41.a(2);
        }
      }, _callee40);
    }));
    function fetch(_x91, _x92) {
      return _fetch29.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'bugpk',
  fetch: function () {
    var _fetch30 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee41(songmid, quality) {
      var level, res, d, url;
      return _regenerator().w(function (_context42) {
        while (1) switch (_context42.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context42.n = 1;
            return httpFetch(_u('cookn5**\\kd)]pbkf)^jh*\\kd*,1.Zhpnd^:otk`8enji!d_n8') + songmid + '&level=' + level, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context42.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url'], ['data', 0, 'url']]);
            if (!url) {
              _context42.n = 2;
              break;
            }
            return _context42.a(2, url);
          case 2:
            throw new Error('bugpk: 无数据');
          case 3:
            return _context42.a(2);
        }
      }, _callee41);
    }));
    function fetch(_x93, _x94) {
      return _fetch30.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心直链',
  fetch: function () {
    var _fetch31 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee42(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context43) {
        while (1) switch (_context43.n) {
          case 0:
            _context43.n = 1;
            return httpFetch(_u('cook5**hpnd^)isdisu)^jh*rt)kck:d_8') + songmid + '&level=' + quality + '&type=mp3', {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context43.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith(_u('cook5**')) || d.startsWith(_u('cookn5**'))))) {
              _context43.n = 2;
              break;
            }
            return _context43.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context43.n = 3;
              break;
            }
            return _context43.a(2, d.url);
          case 3:
            throw new Error('念心直链: 无数据');
          case 4:
            return _context43.a(2);
        }
      }, _callee42);
    }));
    function fetch(_x95, _x96) {
      return _fetch31.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '妖狐',
  fetch: function () {
    var _fetch32 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee43(songmid, quality) {
      var res, d, url;
      return _regenerator().w(function (_context44) {
        while (1) switch (_context44.n) {
          case 0:
            _context44.n = 1;
            return httpFetch(_u('cookn5**\\kd)t\\jcp_)^i*\\kd*hpnd^*rtqdk:d_8') + songmid + '&level=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context44.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url']]);
            if (!url) {
              _context44.n = 2;
              break;
            }
            return _context44.a(2, url);
          case 2:
            throw new Error('妖狐: 无数据');
          case 3:
            return _context44.a(2);
        }
      }, _callee43);
    }));
    function fetch(_x97, _x98) {
      return _fetch32.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'lxmusic88',
  fetch: function () {
    var _fetch33 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee44(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context45) {
        while (1) switch (_context45.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context45.n = 1;
            return httpFetch(_u('cookn5**33)gshpnd^)si((adln3n*gshpnd^q/*pmg*rt*') + songmid + '/' + level, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'x-request-key': 'lxmusic'
              }
            });
          case 1:
            res = _context45.v;
            d = res.body;
            if (!(d && (d.code === 0 || d.code === 200))) {
              _context45.n = 3;
              break;
            }
            if (!d.data) {
              _context45.n = 2;
              break;
            }
            return _context45.a(2, d.data);
          case 2:
            if (!d.url) {
              _context45.n = 3;
              break;
            }
            return _context45.a(2, d.url);
          case 3:
            throw new Error('lxmusic88: 无数据');
          case 4:
            return _context45.a(2);
        }
      }, _callee44);
    }));
    function fetch(_x99, _x100) {
      return _fetch33.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'FishAPI',
  fetch: function () {
    var _fetch34 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee45(songmid, quality) {
      var brMap, br, result, url;
      return _regenerator().w(function (_context46) {
        while (1) switch (_context46.n) {
          case 0:
            brMap = {
              '128k': 128,
              '320k': 320,
              flac: 740,
              flac24bit: 999
            };
            br = brMap[quality];
            if (br) {
              _context46.n = 1;
              break;
            }
            throw new Error('FishAPI 不支持的音质');
          case 1:
            _context46.n = 2;
            return fishPost({
              types: 'url',
              id: songmid,
              source: 'netease',
              br: br
            }, encodeURIComponent(songmid));
          case 2:
            result = _context46.v;
            url = result && result.url ? cleanUrl(String(result.url)) : '';
            if (!url.startsWith('http')) {
              _context46.n = 3;
              break;
            }
            return _context46.a(2, url);
          case 3:
            throw new Error('FishAPI: 无数据');
          case 4:
            return _context46.a(2);
        }
      }, _callee45);
    }));
    function fetch(_x101, _x102) {
      return _fetch34.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Huibq',
  fetch: function () {
    var _fetch35 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee46(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context47) {
        while (1) switch (_context47.n) {
          case 0:
            _context47.n = 1;
            return httpFetch(_u('cookn5**gshpnd^\\kd)jim`i_`m)^jh*pmg*rt*') + songmid + '/' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'X-Request-Key': 'share-v3'
              }
            });
          case 1:
            res = _context47.v;
            d = res.body;
            if (!(d && d.code === 0)) {
              _context47.n = 3;
              break;
            }
            if (!d.url) {
              _context47.n = 2;
              break;
            }
            return _context47.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context47.n = 3;
              break;
            }
            return _context47.a(2, d.data.url);
          case 3:
            throw new Error('Huibq: 无数据');
          case 4:
            return _context47.a(2);
        }
      }, _callee46);
    }));
    function fetch(_x103, _x104) {
      return _fetch35.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聚合API',
  fetch: function () {
    var _fetch36 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee47(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context48) {
        while (1) switch (_context48.n) {
          case 0:
            _context48.n = 1;
            return httpFetch(_u('cookn5**\\kd)hpnd^)g`m_)_k_in)jmb*rt'), {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                musicInfo: {
                  songmid
                },
                type: quality
              })
            });
          case 1:
            res = _context48.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context48.n = 2;
              break;
            }
            return _context48.a(2, d.data.url);
          case 2:
            throw new Error('聚合API: 无数据');
          case 3:
            return _context48.a(2);
        }
      }, _callee47);
    }));
    function fetch(_x105, _x106) {
      return _fetch36.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch37 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee48(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context49) {
        while (1) switch (_context49.n) {
          case 0:
            _context49.n = 1;
            return httpFetch(HYW_API_BASE + '/api/music/url?source=wy&songId=' + songmid + '&quality=' + quality + '&key=' + HYW_CARD_KEY, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'X-Card-Key': HYW_CARD_KEY
              }
            });
          case 1:
            res = _context49.v;
            d = res.body;
            if (!(d && d.code === 200)) {
              _context49.n = 3;
              break;
            }
            if (!d.url) {
              _context49.n = 2;
              break;
            }
            return _context49.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context49.n = 3;
              break;
            }
            return _context49.a(2, d.data.url);
          case 3:
            throw new Error('HYWmusic: 无数据');
          case 4:
            return _context49.a(2);
        }
      }, _callee48);
    }));
    function fetch(_x107, _x108) {
      return _fetch37.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'FFAPI',
  fetch: getFFAPI
}]);

// -------- 酷我音乐后端 --------
var KW_BACKENDS = [{
  name: '酷我官方',
  fetch: function () {
    var _fetch38 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee49(songmid, quality, musicInfo) {
      var brMap, br, rid, res, d;
      return _regenerator().w(function (_context50) {
        while (1) switch (_context50.n) {
          case 0:
            brMap = {
              '128k': '128kmp3',
              '192k': '128kmp3',
              '320k': '320kmp3',
              flac: '2000kflac',
              flac24bit: '4000kflac'
            };
            br = brMap[quality];
            if (br) {
              _context50.n = 1;
              break;
            }
            throw new Error('酷我官方 不支持的音质');
          case 1:
            rid = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || '';
            if (!rid && musicInfo !== null && musicInfo !== void 0 && musicInfo.musicrid) rid = String(musicInfo.musicrid).replace(/^MUSIC_/, '');
            if (!rid) rid = songmid;
            _context50.n = 2;
            return httpFetch(_u('cookn5**hj]d)fprj)^i*hj]d)n:a8r`]!md_8') + rid + '&br=' + br + '&source=jiakong&type=convert_url_with_sign&surl=1', {
              method: 'GET',
              timeout: 5000
            });
          case 2:
            res = _context50.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.surl)) {
              _context50.n = 3;
              break;
            }
            return _context50.a(2, d.data.surl);
          case 3:
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context50.n = 4;
              break;
            }
            return _context50.a(2, d.data.url);
          case 4:
            throw new Error('酷我官方: 无数据');
          case 5:
            return _context50.a(2);
        }
      }, _callee49);
    }));
    function fetch(_x109, _x110, _x111) {
      return _fetch38.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'yunmge酷我',
  fetch: getYunmgeKw
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch39 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee50(songmid, quality, musicInfo) {
      var name, singer, interval, albumName, res, d;
      return _regenerator().w(function (_context51) {
        while (1) switch (_context51.n) {
          case 0:
            name = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.name) || '';
            singer = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.singer) || '';
            interval = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.interval) || '';
            albumName = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.albumName) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.album) || '';
            _context51.n = 1;
            return httpFetch(_u('cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8fr!i\\h`8') + encodeURIComponent(name) + '&singer=' + encodeURIComponent(singer) + '&songmid=' + encodeURIComponent(songmid) + '&interval=' + encodeURIComponent(interval) + '&albumName=' + encodeURIComponent(albumName) + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context51.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context51.n = 2;
              break;
            }
            return _context51.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context51.a(2);
        }
      }, _callee50);
    }));
    function fetch(_x112, _x113, _x114) {
      return _fetch39.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海备后端',
  fetch: function () {
    var _fetch40 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee51(songmid, quality, musicInfo) {
      var name, singer, interval, albumName, res, d;
      return _regenerator().w(function (_context52) {
        while (1) switch (_context52.n) {
          case 0:
            name = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.name) || '';
            singer = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.singer) || '';
            interval = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.interval) || '';
            albumName = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.albumName) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.album) || '';
            _context52.n = 1;
            return httpFetch(_u('cookn5**um^_t)_k_in)jmb*gs*\\kd*\\kd)kck:njpm^`8fr!i\\h`8') + encodeURIComponent(name) + '&singer=' + encodeURIComponent(singer) + '&songmid=' + encodeURIComponent(songmid) + '&interval=' + encodeURIComponent(interval) + '&albumName=' + encodeURIComponent(albumName) + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context52.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context52.n = 2;
              break;
            }
            return _context52.a(2, d.url);
          case 2:
            throw new Error('星海备后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context52.a(2);
        }
      }, _callee51);
    }));
    function fetch(_x115, _x116, _x117) {
      return _fetch40.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷我流媒体',
  fetch: function () {
    var _fetch41 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee52(songmid, quality, musicInfo) {
      var level, songIdTmp, songId;
      return _regenerator().w(function (_context53) {
        while (1) switch (_context53.n) {
          case 0:
            level = KW_STREAM_LEVEL_MAP[quality] || 'master';
            songIdTmp = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songId) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.musicId) || songmid;
            if (songIdTmp) {
              _context53.n = 1;
              break;
            }
            throw new Error('酷我流媒体: 找不到歌曲ID');
          case 1:
            songId = String(songIdTmp).trim();
            return _context53.a(2, _u('cook5**,20)-2),11)-.1534-3*frnom`\\h:d_8') + encodeURIComponent(songId) + '&level=' + level + '&stream=1');
        }
      }, _callee52);
    }));
    function fetch(_x118, _x119, _x120) {
      return _fetch41.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心直链',
  fetch: function () {
    var _fetch42 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee53(songmid, quality) {
      var _res$body;
      var level, res;
      return _regenerator().w(function (_context54) {
        while (1) switch (_context54.n) {
          case 0:
            level = qualityToLevel(quality);
            _context54.n = 1;
            return httpFetch(_u('cookn5**hpnd^)isdisu)^jh*fbll*fr)kck:d_8') + songmid + '&level=' + level + '&type=mp3', {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context54.v;
            if (!(typeof res.body === 'string' && res.body.startsWith('http'))) {
              _context54.n = 2;
              break;
            }
            return _context54.a(2, res.body);
          case 2:
            if (!((_res$body = res.body) !== null && _res$body !== void 0 && _res$body.url)) {
              _context54.n = 3;
              break;
            }
            return _context54.a(2, res.body.url);
          case 3:
            throw new Error('念心直链: 无数据');
          case 4:
            return _context54.a(2);
        }
      }, _callee53);
    }));
    function fetch(_x121, _x122) {
      return _fetch42.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '笒鬼鬼',
  fetch: function () {
    var _fetch43 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee54(songmid, quality) {
      var level, res, d, url;
      return _regenerator().w(function (_context55) {
        while (1) switch (_context55.n) {
          case 0:
            level = KW_LEVEL_MAP[quality] || '128k';
            _context55.n = 1;
            return httpFetch(_u('cookn5**\\kd)^`ibpdbpd)^i*\\kd*fprj*hpnd^Zq,)kck:d_8') + songmid + '&type=song&format=json&level=' + level, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context55.v;
            d = res.body;
            url = extractUrl(d, [['data', 'url'], ['url']]);
            if (!url) {
              _context55.n = 2;
              break;
            }
            return _context55.a(2, url);
          case 2:
            throw new Error('笒鬼鬼: 无数据');
          case 3:
            return _context55.a(2);
        }
      }, _callee54);
    }));
    function fetch(_x123, _x124) {
      return _fetch43.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '妖狐',
  fetch: function () {
    var _fetch44 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee55(songmid, quality) {
      var res, d, url;
      return _regenerator().w(function (_context56) {
        while (1) switch (_context56.n) {
          case 0:
            _context56.n = 1;
            return httpFetch(_u('cookn5**\\kd)t\\jcp_)^i*\\kd*hpnd^*frqdk:d_8') + songmid + '&level=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context56.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url']]);
            if (!url) {
              _context56.n = 2;
              break;
            }
            return _context56.a(2, url);
          case 2:
            throw new Error('妖狐: 无数据');
          case 3:
            return _context56.a(2);
        }
      }, _callee55);
    }));
    function fetch(_x125, _x126) {
      return _fetch44.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聚合API',
  fetch: function () {
    var _fetch45 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee56(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context57) {
        while (1) switch (_context57.n) {
          case 0:
            _context57.n = 1;
            return httpFetch(_u('cookn5**\\kd)hpnd^)g`m_)_k_in)jmb*fr'), {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                musicInfo: {
                  songmid
                },
                type: quality
              })
            });
          case 1:
            res = _context57.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context57.n = 2;
              break;
            }
            return _context57.a(2, d.data.url);
          case 2:
            throw new Error('聚合API: 无数据');
          case 3:
            return _context57.a(2);
        }
      }, _callee56);
    }));
    function fetch(_x127, _x128) {
      return _fetch45.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷我手机版',
  fetch: function () {
    var _fetch46 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee57(songmid, quality) {
      var brMap, br, res, d;
      return _regenerator().w(function (_context58) {
        while (1) switch (_context58.n) {
          case 0:
            brMap = {
              '128k': '128kmp3',
              '192k': '128kmp3',
              '320k': '320kmp3',
              flac: '2000kflac',
              flac24bit: '4000kflac'
            };
            br = brMap[quality];
            if (br) {
              _context58.n = 1;
              break;
            }
            throw new Error('酷我手机版 不支持的音质');
          case 1:
            _context58.n = 2;
            return httpFetch(_u('cookn5**ihj]d)fprj)^i*hj]d)n:a8r`]!pn`m8+!njpm^`8frkg\\t`mc_Z\\mZ/).)+)3Zod\\i]\\jZO,<Zldmpd)\\kf!otk`8^jiq`moZpmgZrdocZndbi!md_8') + songmid + '&br=' + br, {
              method: 'GET',
              timeout: 5000
            });
          case 2:
            res = _context58.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context58.n = 3;
              break;
            }
            return _context58.a(2, d.data.url);
          case 3:
            if (!(d && d.code === 200 && d.data && d.data.surl)) {
              _context58.n = 4;
              break;
            }
            return _context58.a(2, d.data.surl);
          case 4:
            throw new Error('酷我手机版: 无数据');
          case 5:
            return _context58.a(2);
        }
      }, _callee57);
    }));
    function fetch(_x129, _x130) {
      return _fetch46.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷我车机版',
  fetch: function () {
    var _fetch47 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee58(songmid, quality) {
      var brMap, br, res, d;
      return _regenerator().w(function (_context59) {
        while (1) switch (_context59.n) {
          case 0:
            brMap = {
              '128k': '128kmp3',
              '192k': '128kmp3',
              '320k': '320kmp3',
              flac: '2000kflac',
              flac24bit: '4000kflac'
            };
            br = brMap[quality];
            if (br) {
              _context59.n = 1;
              break;
            }
            throw new Error('酷我车机版 不支持的音质');
          case 1:
            _context59.n = 2;
            return httpFetch(_u('cookn5**hj]d)fprj)^i*hj]d)n:a8r`]!pn`m8+!njpm^`8frkg\\t`m^\\mZ\\mZ1)+)+)4Z=Zed\\fjibZqc)\\kf!otk`8^jiq`moZpmgZrdocZndbi!]m8') + br + '&sig=0&rid=' + songmid, {
              method: 'GET',
              timeout: 5000
            });
          case 2:
            res = _context59.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context59.n = 3;
              break;
            }
            return _context59.a(2, d.data.url);
          case 3:
            if (!(d && d.code === 200 && d.data && d.data.surl)) {
              _context59.n = 4;
              break;
            }
            return _context59.a(2, d.data.surl);
          case 4:
            throw new Error('酷我车机版: 无数据');
          case 5:
            return _context59.a(2);
        }
      }, _callee58);
    }));
    function fetch(_x131, _x132) {
      return _fetch47.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聆澜',
  fetch: function () {
    var _fetch48 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee59(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context60) {
        while (1) switch (_context60.n) {
          case 0:
            _context60.n = 1;
            return httpFetch(_u('cookn5**njpm^`)ncdld\\ied\\ib)^i*\\kd*hpnd^*pmg:njpm^`8fr!njibD_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context60.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context60.n = 2;
              break;
            }
            return _context60.a(2, d.url);
          case 2:
            if (!(d && d.data && d.data.url)) {
              _context60.n = 3;
              break;
            }
            return _context60.a(2, d.data.url);
          case 3:
            throw new Error('聆澜: 无数据');
          case 4:
            return _context60.a(2);
        }
      }, _callee59);
    }));
    function fetch(_x133, _x134) {
      return _fetch48.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch49 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee60(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context61) {
        while (1) switch (_context61.n) {
          case 0:
            _context61.n = 1;
            return httpFetch(HYW_API_BASE + '/api/music/url?source=kw&songId=' + songmid + '&quality=' + quality + '&key=' + HYW_CARD_KEY, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'X-Card-Key': HYW_CARD_KEY
              }
            });
          case 1:
            res = _context61.v;
            d = res.body;
            if (!(d && d.code === 200)) {
              _context61.n = 3;
              break;
            }
            if (!d.url) {
              _context61.n = 2;
              break;
            }
            return _context61.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context61.n = 3;
              break;
            }
            return _context61.a(2, d.data.url);
          case 3:
            throw new Error('HYWmusic: 无数据');
          case 4:
            return _context61.a(2);
        }
      }, _callee60);
    }));
    function fetch(_x135, _x136) {
      return _fetch49.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '溯音酷我',
  fetch: function () {
    var _fetch50 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee61(songmid, quality, musicInfo) {
      var brMap, br, name, singer, keyword, res, d;
      return _regenerator().w(function (_context62) {
        while (1) switch (_context62.n) {
          case 0:
            brMap = {
              '128k': '7',
              '192k': '5',
              '320k': '5',
              flac: '1',
              flac24bit: '1'
            };
            br = brMap[quality] || '7';
            name = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.name) || '';
            singer = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.singer) || '';
            keyword = name + (singer ? ' ' + singer : '');
            if (keyword) {
              _context62.n = 1;
              break;
            }
            throw new Error('溯音酷我: 缺少歌曲名');
          case 1:
            _context62.n = 2;
            return httpFetch(_u('cookn5**jd\\kd)i`o*\\kd*Fprj:hnb8') + encodeURIComponent(keyword) + '&n=1&br=' + br, {
              method: 'GET',
              timeout: 5000
            });
          case 2:
            res = _context62.v;
            d = res.body;
            if (!(d && d.data && d.data.url)) {
              _context62.n = 3;
              break;
            }
            return _context62.a(2, d.data.url);
          case 3:
            if (!(d && d.url)) {
              _context62.n = 4;
              break;
            }
            return _context62.a(2, d.url);
          case 4:
            throw new Error('溯音酷我: 无数据');
          case 5:
            return _context62.a(2);
        }
      }, _callee61);
    }));
    function fetch(_x137, _x138, _x139) {
      return _fetch50.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HelloWorld',
  fetch: function () {
    var _fetch51 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee62(songmid, quality, musicInfo) {
      var songId, requestPath, sign, url, res, d, musicUrl;
      return _regenerator().w(function (_context63) {
        while (1) switch (_context63.n) {
          case 0:
            songId = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songmid;
            if (songId) {
              _context63.n = 1;
              break;
            }
            throw new Error('HelloWorld: 找不到歌曲ID');
          case 1:
            requestPath = '/lxmusicv4/url/kw/' + songId + '/' + quality;
            sign = helloWorldSign(requestPath);
            url = HELLO_WORLD_API_URL + requestPath + '?sign=' + sign;
            _context63.n = 2;
            return httpFetch(url, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'accept': 'application/json',
                'x-request-key': HELLO_WORLD_API_KEY
              }
            });
          case 2:
            res = _context63.v;
            d = res.body;
            if (!(d && (d.code === 0 || d.code === 200))) {
              _context63.n = 3;
              break;
            }
            musicUrl = d.data || d.url;
            if (!musicUrl) {
              _context63.n = 3;
              break;
            }
            return _context63.a(2, musicUrl);
          case 3:
            throw new Error('HelloWorld: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 4:
            return _context63.a(2);
        }
      }, _callee62);
    }));
    function fetch(_x140, _x141, _x142) {
      return _fetch51.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海酷我',
  fetch: getXinghaiKw
}, {
  name: 'FFAPI',
  fetch: getFFAPI
}];

// -------- 酷狗音乐后端（高音质后端优先） --------
var KG_BACKENDS = [
// 高音质后端（支持 master/hires/atmos）
{
  name: '星海主后端',
  fetch: function () {
    var _fetch52 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee63(songmid, quality, musicInfo) {
      var _musicInfo$_types;
      var hash, albumId, mainHash, res, d;
      return _regenerator().w(function (_context64) {
        while (1) switch (_context64.n) {
          case 0:
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 || (_musicInfo$_types = musicInfo._types) === null || _musicInfo$_types === void 0 || (_musicInfo$_types = _musicInfo$_types[quality]) === null || _musicInfo$_types === void 0 ? void 0 : _musicInfo$_types.hash) || songmid;
            albumId = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.albumId) || '';
            mainHash = hash;
            _context64.n = 1;
            return httpFetch(_u('cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8fb!lp\\gdot8') + quality + '&songmid=' + ((musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songmid) + '&albumId=' + albumId + '&mainHash=' + mainHash + '&hash=' + hash, {
              method: 'GET',
              timeout: 8000
            });
          case 1:
            res = _context64.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context64.n = 2;
              break;
            }
            return _context64.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context64.a(2);
        }
      }, _callee63);
    }));
    function fetch(_x143, _x144, _x145) {
      return _fetch52.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心KG',
  fetch: getNianxinKg
}, {
  name: '长青海棠',
  fetch: function () {
    var _fetch53 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee64(songmid, quality, musicInfo) {
      var level, hash, res, d;
      return _regenerator().w(function (_context65) {
        while (1) switch (_context65.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songmid;
            _context65.n = 1;
            return httpFetch(_u('cookn5**hpnd^n`mq`m)c\\do\\ibr)^^*q,*hpnd^*m`njgq`(pmg'), {
              method: 'POST',
              timeout: 8000,
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                source: 'kg',
                rid: hash,
                level: level
              })
            });
          case 1:
            res = _context65.v;
            d = res.body;
            if (!(d && d.code === 0 && d.data && d.data.url)) {
              _context65.n = 2;
              break;
            }
            return _context65.a(2, d.data.url);
          case 2:
            throw new Error('长青海棠: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context65.a(2);
        }
      }, _callee64);
    }));
    function fetch(_x146, _x147, _x148) {
      return _fetch53.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HelloWorld',
  fetch: function () {
    var _fetch54 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee65(songmid, quality, musicInfo) {
      var songId, requestPath, sign, url, res, d, musicUrl;
      return _regenerator().w(function (_context66) {
        while (1) switch (_context66.n) {
          case 0:
            songId = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songmid;
            if (songId) {
              _context66.n = 1;
              break;
            }
            throw new Error('HelloWorld: 找不到歌曲ID');
          case 1:
            requestPath = '/lxmusicv4/url/kg/' + songId + '/' + quality;
            sign = helloWorldSign(requestPath);
            url = HELLO_WORLD_API_URL + requestPath + '?sign=' + sign;
            _context66.n = 2;
            return httpFetch(url, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'accept': 'application/json',
                'x-request-key': HELLO_WORLD_API_KEY
              }
            });
          case 2:
            res = _context66.v;
            d = res.body;
            if (!(d && (d.code === 0 || d.code === 200))) {
              _context66.n = 3;
              break;
            }
            musicUrl = d.data || d.url;
            if (!musicUrl) {
              _context66.n = 3;
              break;
            }
            return _context66.a(2, musicUrl);
          case 3:
            throw new Error('HelloWorld: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 4:
            return _context66.a(2);
        }
      }, _callee65);
    }));
    function fetch(_x149, _x150, _x151) {
      return _fetch54.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ChKsZ',
  fetch: function () {
    var _fetch55 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee66(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context67) {
        while (1) switch (_context67.n) {
          case 0:
            _context67.n = 1;
            return httpFetch(_u('cookn5**\\kd)^cfnu)ojk*\\kd'), {
              method: 'POST',
              timeout: 8000,
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                source: 'kg',
                songmid,
                quality
              })
            });
          case 1:
            res = _context67.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context67.n = 2;
              break;
            }
            return _context67.a(2, d.data.url);
          case 2:
            throw new Error('ChKsZ: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context67.a(2);
        }
      }, _callee66);
    }));
    function fetch(_x152, _x153) {
      return _fetch55.apply(this, arguments);
    }
    return fetch;
  }()
},
// 中音质及兜底后端（降级用，超时短）
{
  name: '星海备后端',
  fetch: function () {
    var _fetch56 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee67(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context68) {
        while (1) switch (_context68.n) {
          case 0:
            _context68.n = 1;
            return httpFetch(_u('cookn5**um^_t)_k_in)jmb*gs*\\kd*\\kd)kck:njpm^`8fb!njibhd_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 3000
            });
          case 1:
            res = _context68.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context68.n = 2;
              break;
            }
            return _context68.a(2, d.url);
          case 2:
            throw new Error('星海备后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context68.a(2);
        }
      }, _callee67);
    }));
    function fetch(_x154, _x155) {
      return _fetch56.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '妖狐',
  fetch: function () {
    var _fetch57 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee68(songmid, quality) {
      var res, d, url;
      return _regenerator().w(function (_context69) {
        while (1) switch (_context69.n) {
          case 0:
            _context69.n = 1;
            return httpFetch(_u('cookn5**\\kd)t\\jcp_)^i*\\kd*hpnd^*fbqdk:d_8') + songmid + '&level=' + quality, {
              method: 'GET',
              timeout: 3000
            });
          case 1:
            res = _context69.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url']]);
            if (!url) {
              _context69.n = 2;
              break;
            }
            return _context69.a(2, url);
          case 2:
            throw new Error('妖狐: 无数据');
          case 3:
            return _context69.a(2);
        }
      }, _callee68);
    }));
    function fetch(_x156, _x157) {
      return _fetch57.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷狗官方',
  fetch: function () {
    var _fetch58 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee69(songmid, quality, musicInfo) {
      var hash, albumId, res, d;
      return _regenerator().w(function (_context70) {
        while (1) switch (_context70.n) {
          case 0:
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || songmid;
            albumId = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.albumId) || '';
            _context70.n = 1;
            return httpFetch(_u('cookn5**rrr\\kd)fpbjp)^jh*tt*di_`s)kck:m8kg\\t*b`o_\\o\\!c\\nc8') + hash + '&platid=4&album_id=' + albumId + '&mid=00000000000000000000000000000000', {
              method: 'GET',
              timeout: 3000
            });
          case 1:
            res = _context70.v;
            d = res.body;
            if (!(d && d.status === 1 && d.data && d.data.play_backup_url)) {
              _context70.n = 2;
              break;
            }
            return _context70.a(2, d.data.play_backup_url);
          case 2:
            if (!(d && d.status === 1 && d.data && d.data.play_url)) {
              _context70.n = 3;
              break;
            }
            return _context70.a(2, d.data.play_url);
          case 3:
            throw new Error('酷狗官方: 无数据');
          case 4:
            return _context70.a(2);
        }
      }, _callee69);
    }));
    function fetch(_x158, _x159, _x160) {
      return _fetch58.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '长青SVIP直链',
  fetch: function () {
    var _fetch59 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee70(songmid, quality, musicInfo) {
      var level, hash, url, res, d;
      return _regenerator().w(function (_context71) {
        while (1) switch (_context71.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songmid;
            url = _u('cookn5**hpnd^)c\\do\\ibr)^^*fbll,*fb)kck:otk`8hk.!d_8') + hash + '&level=' + level;
            _context71.n = 1;
            return httpFetch(url, {
              method: 'GET',
              timeout: 3000
            });
          case 1:
            res = _context71.v;
            d = res.body;
            if (!(typeof d === 'string' && d.startsWith('http'))) {
              _context71.n = 2;
              break;
            }
            return _context71.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context71.n = 3;
              break;
            }
            return _context71.a(2, d.url);
          case 3:
            throw new Error('长青SVIP直链: 无数据');
          case 4:
            return _context71.a(2);
        }
      }, _callee70);
    }));
    function fetch(_x161, _x162, _x163) {
      return _fetch59.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '长青POST',
  fetch: function () {
    var _fetch60 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee71(songmid, quality, musicInfo) {
      var level, hash, res, d;
      return _regenerator().w(function (_context72) {
        while (1) switch (_context72.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || songmid;
            _context72.n = 1;
            return httpFetch(_u('cook5**,20)-2),11)-.1*fbll,*fb)kck'), {
              method: 'POST',
              timeout: 3000,
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                source: 'kg',
                id: hash,
                level: level
              })
            });
          case 1:
            res = _context72.v;
            d = res.body;
            if (!(typeof d === 'string' && d.startsWith('http'))) {
              _context72.n = 2;
              break;
            }
            return _context72.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context72.n = 3;
              break;
            }
            return _context72.a(2, d.url);
          case 3:
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context72.n = 4;
              break;
            }
            return _context72.a(2, d.data.url);
          case 4:
            throw new Error('长青POST: 无数据');
          case 5:
            return _context72.a(2);
        }
      }, _callee71);
    }));
    function fetch(_x164, _x165, _x166) {
      return _fetch60.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聚合API',
  fetch: function () {
    var _fetch61 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee72(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context73) {
        while (1) switch (_context73.n) {
          case 0:
            _context73.n = 1;
            return httpFetch(_u('cookn5**\\kd)hpnd^)g`m_)_k_in)jmb*fb'), {
              method: 'POST',
              timeout: 3000,
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                musicInfo: {
                  songmid
                },
                type: quality
              })
            });
          case 1:
            res = _context73.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context73.n = 2;
              break;
            }
            return _context73.a(2, d.data.url);
          case 2:
            throw new Error('聚合API: 无数据');
          case 3:
            return _context73.a(2);
        }
      }, _callee72);
    }));
    function fetch(_x167, _x168) {
      return _fetch61.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '海棠API',
  fetch: function () {
    var _fetch62 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee73(songmid, quality, musicInfo) {
      var _musicInfo$_types2;
      var level, hash, res, d, url;
      return _regenerator().w(function (_context74) {
        while (1) switch (_context74.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 || (_musicInfo$_types2 = musicInfo._types) === null || _musicInfo$_types2 === void 0 || (_musicInfo$_types2 = _musicInfo$_types2[quality]) === null || _musicInfo$_types2 === void 0 ? void 0 : _musicInfo$_types2.hash) || songmid;
            _context74.n = 1;
            return httpFetch(_u('cookn5**hpnd^\\kd)c\\do\\ibr)i`o*fbll*fb)kck:otk`8enji!d_8') + hash + '&level=' + level, {
              method: 'GET',
              timeout: 3000
            });
          case 1:
            res = _context74.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url']]);
            if (!url) {
              _context74.n = 2;
              break;
            }
            return _context74.a(2, url);
          case 2:
            throw new Error('海棠API: 无数据');
          case 3:
            return _context74.a(2);
        }
      }, _callee73);
    }));
    function fetch(_x169, _x170, _x171) {
      return _fetch62.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聆澜',
  fetch: function () {
    var _fetch63 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee74(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context75) {
        while (1) switch (_context75.n) {
          case 0:
            _context75.n = 1;
            return httpFetch(_u('cookn5**njpm^`)ncdld\\ied\\ib)^i*\\kd*hpnd^*pmg:njpm^`8fb!njibD_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 3000
            });
          case 1:
            res = _context75.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context75.n = 2;
              break;
            }
            return _context75.a(2, d.url);
          case 2:
            if (!(d && d.data && d.data.url)) {
              _context75.n = 3;
              break;
            }
            return _context75.a(2, d.data.url);
          case 3:
            throw new Error('聆澜: 无数据');
          case 4:
            return _context75.a(2);
        }
      }, _callee74);
    }));
    function fetch(_x172, _x173) {
      return _fetch63.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch64 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee75(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context76) {
        while (1) switch (_context76.n) {
          case 0:
            _context76.n = 1;
            return httpFetch(HYW_API_BASE + '/api/music/url?source=kg&songId=' + songmid + '&quality=' + quality + '&key=' + HYW_CARD_KEY, {
              method: 'GET',
              timeout: 3000,
              headers: {
                'X-Card-Key': HYW_CARD_KEY
              }
            });
          case 1:
            res = _context76.v;
            d = res.body;
            if (!(d && d.code === 200)) {
              _context76.n = 3;
              break;
            }
            if (!d.url) {
              _context76.n = 2;
              break;
            }
            return _context76.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context76.n = 3;
              break;
            }
            return _context76.a(2, d.data.url);
          case 3:
            throw new Error('HYWmusic: 无数据');
          case 4:
            return _context76.a(2);
        }
      }, _callee75);
    }));
    function fetch(_x174, _x175) {
      return _fetch64.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海酷狗',
  fetch: getXinghaiKg
}, {
  name: 'FFAPI',
  fetch: getFFAPI
}];

// -------- 咪咕音乐后端 --------
var MG_BACKENDS = [{
  name: '星海咪咕',
  fetch: getXinghaiMg
}, {
  name: 'Migu直接源',
  fetch: function () {
    var _fetch65 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee76(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context77) {
        while (1) switch (_context77.n) {
          case 0:
            level = qualityToLevel(quality);
            _context77.n = 1;
            return httpFetch(_u('cookn5**hpnd^)hdbp)^i*q.*\\kd*hpnd^*\\p_djKg\\t`m*b`oKg\\tDiaj:^jktmdbcoD_8') + encodeURIComponent(String(songmid)) + '&level=' + level, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context77.v;
            d = res.body;
            if (!(d && d.data && d.data.playUrl)) {
              _context77.n = 2;
              break;
            }
            return _context77.a(2, d.data.playUrl);
          case 2:
            if (!(d && d.url)) {
              _context77.n = 3;
              break;
            }
            return _context77.a(2, d.url);
          case 3:
            if (!(d && d.playUrl)) {
              _context77.n = 4;
              break;
            }
            return _context77.a(2, d.playUrl);
          case 4:
            throw new Error('Migu直接源: 无数据');
          case 5:
            return _context77.a(2);
        }
      }, _callee76);
    }));
    function fetch(_x176, _x177) {
      return _fetch65.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Migu API',
  fetch: function () {
    var _fetch66 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee77(songmid, quality) {
      var levelMap, level, res, d;
      return _regenerator().w(function (_context78) {
        while (1) switch (_context78.n) {
          case 0:
            levelMap = {
              '128k': 'PQ',
              '320k': 'HQ',
              flac: 'SQ'
            };
            level = levelMap[quality] || 'HQ';
            _context78.n = 1;
            return httpFetch(_u('cookn5**\\kk)^)ia)hdbp)^i*HDBPH-)+*nom\\o`bt*gdno`i(pmg*q-)-:^jktmdbcoD_8') + encodeURIComponent(String(songmid)) + '&quality=' + level, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context78.v;
            d = res.body;
            if (!(d && d.data && d.data.url)) {
              _context78.n = 2;
              break;
            }
            return _context78.a(2, d.data.url);
          case 2:
            if (!(d && d.url)) {
              _context78.n = 3;
              break;
            }
            return _context78.a(2, d.url);
          case 3:
            if (!(d && d.data && d.data.playUrl)) {
              _context78.n = 4;
              break;
            }
            return _context78.a(2, d.data.playUrl);
          case 4:
            throw new Error('Migu API: 无数据');
          case 5:
            return _context78.a(2);
        }
      }, _callee77);
    }));
    function fetch(_x178, _x179) {
      return _fetch66.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch67 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee78(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context79) {
        while (1) switch (_context79.n) {
          case 0:
            _context79.n = 1;
            return httpFetch(_u('cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8hdbp!njibhd_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context79.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context79.n = 2;
              break;
            }
            return _context79.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context79.a(2);
        }
      }, _callee78);
    }));
    function fetch(_x180, _x181) {
      return _fetch67.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海备后端',
  fetch: function () {
    var _fetch68 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee79(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context80) {
        while (1) switch (_context80.n) {
          case 0:
            _context80.n = 1;
            return httpFetch(_u('cookn5**um^_t)_k_in)jmb*gs*\\kd*\\kd)kck:njpm^`8hdbp!njibhd_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context80.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context80.n = 2;
              break;
            }
            return _context80.a(2, d.url);
          case 2:
            throw new Error('星海备后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context80.a(2);
        }
      }, _callee79);
    }));
    function fetch(_x182, _x183) {
      return _fetch68.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聚合API',
  fetch: function () {
    var _fetch69 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee80(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context81) {
        while (1) switch (_context81.n) {
          case 0:
            _context81.n = 1;
            return httpFetch(_u('cookn5**\\kd)hpnd^)g`m_)_k_in)jmb*hb'), {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                musicInfo: {
                  songmid
                },
                type: quality
              })
            });
          case 1:
            res = _context81.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context81.n = 2;
              break;
            }
            return _context81.a(2, d.data.url);
          case 2:
            throw new Error('聚合API: 无数据');
          case 3:
            return _context81.a(2);
        }
      }, _callee80);
    }));
    function fetch(_x184, _x185) {
      return _fetch69.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心直链',
  fetch: function () {
    var _fetch70 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee81(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context82) {
        while (1) switch (_context82.n) {
          case 0:
            level = qualityToLevel(quality);
            _context82.n = 1;
            return httpFetch(_u('cook5**hpnd^)isdisu)^jh*hb)kck:d_8') + encodeURIComponent(String(songmid)) + '&level=' + level + '&type=mp3', {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context82.v;
            d = res.body;
            if (!(typeof d === 'string' && d.startsWith('http'))) {
              _context82.n = 2;
              break;
            }
            return _context82.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context82.n = 3;
              break;
            }
            return _context82.a(2, d.url);
          case 3:
            throw new Error('念心直链: 无数据');
          case 4:
            return _context82.a(2);
        }
      }, _callee81);
    }));
    function fetch(_x186, _x187) {
      return _fetch70.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聆澜',
  fetch: function () {
    var _fetch71 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee82(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context83) {
        while (1) switch (_context83.n) {
          case 0:
            _context83.n = 1;
            return httpFetch(_u('cookn5**njpm^`)ncdld\\ied\\ib)^i*\\kd*hpnd^*pmg:njpm^`8hb!njibD_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000
            });
          case 1:
            res = _context83.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context83.n = 2;
              break;
            }
            return _context83.a(2, d.url);
          case 2:
            if (!(d && d.data && d.data.url)) {
              _context83.n = 3;
              break;
            }
            return _context83.a(2, d.data.url);
          case 3:
            throw new Error('聆澜: 无数据');
          case 4:
            return _context83.a(2);
        }
      }, _callee82);
    }));
    function fetch(_x188, _x189) {
      return _fetch71.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch72 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee83(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context84) {
        while (1) switch (_context84.n) {
          case 0:
            _context84.n = 1;
            return httpFetch(HYW_API_BASE + '/api/music/url?source=mg&songId=' + songmid + '&quality=' + quality + '&key=' + HYW_CARD_KEY, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'X-Card-Key': HYW_CARD_KEY
              }
            });
          case 1:
            res = _context84.v;
            d = res.body;
            if (!(d && d.code === 200)) {
              _context84.n = 3;
              break;
            }
            if (!d.url) {
              _context84.n = 2;
              break;
            }
            return _context84.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context84.n = 3;
              break;
            }
            return _context84.a(2, d.data.url);
          case 3:
            throw new Error('HYWmusic: 无数据');
          case 4:
            return _context84.a(2);
        }
      }, _callee83);
    }));
    function fetch(_x190, _x191) {
      return _fetch72.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'FFAPI',
  fetch: getFFAPI
}];

// ==================== 核心请求函数（智能降级 + 并发/顺序Fallback） ====================
var handleGetMusicUrl = /*#__PURE__*/function () {
  var _handleGetMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee85(source, musicInfo, userQuality) {
    var _ref, _musicInfo$hash2;
    var songId, supportedQualities, startIndex, backends, startTime, _loop2, _ret2, i;
    return _regenerator().w(function (_context87) {
      while (1) switch (_context87.n) {
        case 0:
          songId = (_ref = (_musicInfo$hash2 = musicInfo.hash) !== null && _musicInfo$hash2 !== void 0 ? _musicInfo$hash2 : musicInfo.songmid) !== null && _ref !== void 0 ? _ref : musicInfo.id;
          if (songId) {
            _context87.n = 1;
            break;
          }
          throw new Error('无法获取歌曲ID');
        case 1:
          supportedQualities = MUSIC_QUALITY[source] || ['128k'];
          startIndex = QUALITY_PRIORITY.indexOf(userQuality);
          if (startIndex === -1) startIndex = QUALITY_PRIORITY.length - 1;
          backends = {
            tx: TX_BACKENDS,
            wy: WY_BACKENDS,
            kw: KW_BACKENDS,
            kg: KG_BACKENDS,
            mg: MG_BACKENDS
          }[source];
          if (backends) {
            _context87.n = 2;
            break;
          }
          throw new Error('未知音源: ' + source);
        case 2:
          startTime = Date.now();
          _loop2 = /*#__PURE__*/_regenerator().m(function _loop2() {
            var quality, cacheKey, cached, firstTierCount, firstTier, finalUrl, errors, result, _iterator4, _step4, backend, url, elapsed, _t8, _t9, _t0;
            return _regenerator().w(function (_context86) {
              while (1) switch (_context86.p = _context86.n) {
                case 0:
                  quality = QUALITY_PRIORITY[i];
                  if (supportedQualities.includes(quality)) {
                    _context86.n = 1;
                    break;
                  }
                  return _context86.a(2, 0);
                case 1:
                  cacheKey = buildCacheKey(source, songId, quality);
                  cached = getCachedUrl(cacheKey);
                  if (!cached) {
                    _context86.n = 2;
                    break;
                  }
                  console.log(`[回避聚合] 缓存命中: ${source} ${quality}`);
                  if (quality !== userQuality) console.warn(`[回避聚合] 用户请求 ${userQuality}，已降级至 ${quality}`);
                  return _context86.a(2, {
                    v: cached
                  });
                case 2:
                  console.log(`[回避聚合] 尝试音质: ${quality} (用户请求: ${userQuality})`);

                  // 对于高音质（master/hires/flac24bit/atmos），只尝试前N个高音质后端，超时设8秒
                  firstTierCount = 5;
                  if (quality === 'master' || quality === 'hires' || quality === 'flac24bit' || quality === 'atmos' || quality === 'atmos_plus') {
                    firstTierCount = 8; // 更多高音质后端
                  }
                  firstTier = backends.slice(0, firstTierCount);
                  finalUrl = null;
                  errors = [];
                  _context86.p = 3;
                  _context86.n = 4;
                  return Promise.any(firstTier.map(/*#__PURE__*/function () {
                    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee84(backend) {
                      var url;
                      return _regenerator().w(function (_context85) {
                        while (1) switch (_context85.n) {
                          case 0:
                            _context85.n = 1;
                            return backend.fetch(songId, quality, musicInfo);
                          case 1:
                            url = _context85.v;
                            if (qualityMatch(url, quality)) {
                              _context85.n = 2;
                              break;
                            }
                            throw new Error(`音质不匹配: 请求 ${quality}，但返回链接不符合高音质格式`);
                          case 2:
                            if (source === 'kw' && typeof url === 'string' && url.includes('ekey')) {
                              url = processKwEncryptedUrl({
                                url,
                                ekey: simpleGetQueryParam(url, 'ekey')
                              }, source) || url;
                            }
                            if (!(url && typeof url === 'string' && (url.startsWith('http://') || url.startsWith('https://')))) {
                              _context85.n = 3;
                              break;
                            }
                            return _context85.a(2, url);
                          case 3:
                            throw new Error(`${backend.name} 返回无效URL`);
                          case 4:
                            return _context85.a(2);
                        }
                      }, _callee84);
                    }));
                    return function (_x195) {
                      return _ref2.apply(this, arguments);
                    };
                  }()));
                case 4:
                  result = _context86.v;
                  finalUrl = result;
                  _context86.n = 6;
                  break;
                case 5:
                  _context86.p = 5;
                  _t8 = _context86.v;
                  if (_t8.errors) _t8.errors.forEach(function (e) {
                    return errors.push(e.message || e);
                  });else errors.push(_t8.message);
                case 6:
                  if (finalUrl) {
                    _context86.n = 18;
                    break;
                  }
                  // 如果高音质后端失败，再尝试剩余所有后端（可能降级），但使用较短超时
                  _iterator4 = _createForOfIteratorHelper(backends.slice(firstTierCount));
                  _context86.p = 7;
                  _iterator4.s();
                case 8:
                  if ((_step4 = _iterator4.n()).done) {
                    _context86.n = 15;
                    break;
                  }
                  backend = _step4.value;
                  _context86.p = 9;
                  _context86.n = 10;
                  return backend.fetch(songId, quality, musicInfo);
                case 10:
                  url = _context86.v;
                  if (qualityMatch(url, quality)) {
                    _context86.n = 11;
                    break;
                  }
                  throw new Error(`音质不匹配: 请求 ${quality}，但返回链接不符合`);
                case 11:
                  if (source === 'kw') url = processKwEncryptedUrl({
                    url,
                    ekey: simpleGetQueryParam(url, 'ekey')
                  }, source) || url;
                  if (!(url && typeof url === 'string' && (url.startsWith('http://') || url.startsWith('https://')))) {
                    _context86.n = 12;
                    break;
                  }
                  finalUrl = url;
                  return _context86.a(3, 15);
                case 12:
                  errors.push(`${backend.name}: 返回无效URL`);
                  _context86.n = 14;
                  break;
                case 13:
                  _context86.p = 13;
                  _t9 = _context86.v;
                  errors.push(`${backend.name}: ${_t9.message}`);
                case 14:
                  _context86.n = 8;
                  break;
                case 15:
                  _context86.n = 17;
                  break;
                case 16:
                  _context86.p = 16;
                  _t0 = _context86.v;
                  _iterator4.e(_t0);
                case 17:
                  _context86.p = 17;
                  _iterator4.f();
                  return _context86.f(17);
                case 18:
                  if (!finalUrl) {
                    _context86.n = 19;
                    break;
                  }
                  setCachedUrl(cacheKey, finalUrl);
                  elapsed = Date.now() - startTime;
                  console.log(`[回避聚合] ✅ 成功获取 ${source} ${quality} (${elapsed}ms)`);
                  if (quality !== userQuality) console.warn(`[回避聚合] ⚠️ 用户请求 ${userQuality}，已降级至 ${quality}`);
                  return _context86.a(2, {
                    v: finalUrl
                  });
                case 19:
                  console.warn(`[回避聚合] ❌ 音质 ${quality} 全部失败，尝试降级`);
                case 20:
                  return _context86.a(2);
              }
            }, _loop2, null, [[9, 13], [7, 16, 17, 18], [3, 5]]);
          });
          i = startIndex;
        case 3:
          if (!(i < QUALITY_PRIORITY.length)) {
            _context87.n = 7;
            break;
          }
          return _context87.d(_regeneratorValues(_loop2()), 4);
        case 4:
          _ret2 = _context87.v;
          if (!(_ret2 === 0)) {
            _context87.n = 5;
            break;
          }
          return _context87.a(3, 6);
        case 5:
          if (!_ret2) {
            _context87.n = 6;
            break;
          }
          return _context87.a(2, _ret2.v);
        case 6:
          i++;
          _context87.n = 3;
          break;
        case 7:
          throw new Error(`所有音质尝试失败（从 ${userQuality} 降至最低）`);
        case 8:
          return _context87.a(2);
      }
    }, _callee85);
  }));
  function handleGetMusicUrl(_x192, _x193, _x194) {
    return _handleGetMusicUrl.apply(this, arguments);
  }
  return handleGetMusicUrl;
}();

// ==================== 事件注册 ====================
on(EVENT_NAMES.request, function (_ref3) {
  var action = _ref3.action,
    source = _ref3.source,
    info = _ref3.info;
  if (action === 'musicUrl') {
    return handleGetMusicUrl(source, info.musicInfo, info.type);
  }
  return Promise.reject('action not support: ' + action);
});

// ==================== 初始化 ====================
deviceId = generateDeviceId();
clientHeader = buildClientHeader();
userToken = generateToken(null);
var sources = {};
MUSIC_SOURCE.forEach(function (item) {
  var nameMap = {
    tx: 'QQ音乐',
    wy: '网易云音乐',
    kw: '酷我音乐',
    kg: '酷狗音乐',
    mg: '咪咕音乐'
  };
  sources[item] = {
    name: nameMap[item] || item,
    type: 'music',
    actions: ['musicUrl'],
    qualitys: MUSIC_QUALITY[item]
  };
});
send(EVENT_NAMES.inited, {
  status: true,
  openDevTools: false,
  sources: sources
});
console.log('[回避聚合] v0.0.1 已加载');
console.log('[回避聚合] 平台: ' + MUSIC_SOURCE.join(', '));
console.log('[回避聚合] 缓存 TTL: ' + CACHE_TTL_MS / 3600000 + ' 小时');
if (CHKSZ_CONFIG.apikey) console.log('[回避聚合] ChKSz API 已启用');
if (KW_DECRYPT_PROXY.allowEncryptedLossless && KW_DECRYPT_PROXY.url) console.log('[回避聚合] 酷我代理解密已启用');