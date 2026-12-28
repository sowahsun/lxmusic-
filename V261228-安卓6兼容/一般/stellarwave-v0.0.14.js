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

function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/**
 * @name 新星澜音乐源
 * @description 聚合五平台多后端自动兜底的自定义音源
 * @version 0.0.14
 * @author 曦&無名&云汀（Miao-moe）
 * @homepage https://github.com/Miao-moe/Stellarwave-Music-Source
 * @tx_cookie null
 * @wy_cookie null
 * @wanfeng_key null
 * @yunmge_token null
 * @apizero_key null
 * @changelog
 *   - v0.0.14 按维护者确认：自建咪咕 H5 v2.4 的 token 原本即完整（含点号），请求时
 *     必须带上 Koneko/ynx/des 防爬请求头才能返回数据，实测已返回可播直链。新增咪咕
 *     歌曲 ID 搜索解析兜底：LX musicInfo 缺少真实 contentId 时，先经咪咕公开搜索接口
 *     按歌名+歌手匹配拿到真实 contentId/copyrightId 再请求 H5 v2.4（结果带缓存），
 *     避免 copyrightId 冒充 contentId 导致上游 500。网易后端按当日实测微调梯队顺序。
 *   - v0.0.13 按维护对话提取上游 API 重建后端链：脚本正文保持明文可读，仅将 API 密钥/Token
 *     以「XOR + Base64」加密存储，运行时解密使用；按 2026-11 实测把已验证可用的后端
 *     （酷我官方/nmobi、vkeys、HelloWorld、gdstudio(网易) 等）排到优先层；每平台保留更多
 *     兜底后端并按可用性分超时档；音质列表与脚本结构对齐洛雪官方自定义源文档（桌面+移动）。
 *   - 配置项说明：@tx_cookie / @wy_cookie 为可选平台 Cookie（解锁高音质，按账号权限）；
 *     @wanfeng_key / @yunmge_token / @apizero_key 填写后优先使用你的密钥，不填写则使用
 *     内置加密默认值。自建咪咕 H5 v2.4 为维护者固定接口，不需要用户填写。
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

// ==================== 基础工具 ====================
var httpFetch = function httpFetch(url) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return new Promise(function (resolve, reject) {
    request(url, options, function (err, resp) {
      if (err) return reject(err);
      var body = resp.body;
      if (typeof body === 'string') {
        try {
          body = JSON.parse(body);
        } catch (e) {/* 保留原始字符串 */}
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

// Promise.any 兼容封装（移动端 JS 引擎可能未实现 ES2021 的 Promise.any）
var promiseAny = function promiseAny(promises) {
  return new Promise(function (resolve, reject) {
    var list = promises || [];
    var pending = list.length;
    var errors = new Array(pending);
    if (!pending) return reject(new Error('无可用后端'));
    list.forEach(function (p, i) {
      Promise.resolve(p).then(resolve, function (e) {
        errors[i] = e;
        pending -= 1;
        if (!pending) reject(new Error(errors.map(function (x) {
          return x && x.message || String(x);
        }).join('; ')));
      });
    });
  });
};
var objToForm = function objToForm(obj) {
  return Object.keys(obj || {}).map(function (k) {
    return encodeURIComponent(k) + '=' + encodeURIComponent(obj[k]);
  }).join('&');
};

// ==================== 密钥保险库 ====================
// 设计约定（勿改逻辑）：脚本正文全部明文可读，只有 API 密钥/Token 不以明文出现，
// 统一以「XOR(VAULT_SEED) + Base64」形式存放在 KEY_VAULT，运行时由 unlockKey 还原。
// 注意：该方案用于避免密钥被扫描工具直接命中，属于混淆存储，无法对抗刻意逆向。
var VAULT_SEED = 'StellarWave@2026#vault';
var B64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
var b64Decode = function b64Decode(str) {
  var clean = String(str || '').replace(/=+$/, '');
  var bytes = [];
  var bits = 0;
  var acc = 0;
  for (var i = 0; i < clean.length; i++) {
    var idx = B64_ALPHABET.indexOf(clean.charAt(i));
    if (idx < 0) continue;
    acc = acc << 6 | idx;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      bytes.push(acc >> bits & 0xff);
    }
  }
  return bytes;
};
var unlockKey = function unlockKey(packed) {
  var bytes = b64Decode(packed);
  var out = '';
  for (var i = 0; i < bytes.length; i++) {
    out += String.fromCharCode(bytes[i] ^ VAULT_SEED.charCodeAt(i % VAULT_SEED.length));
  }
  return out;
};
var KEY_VAULT = {
  wanfeng: 'ZRdXXFhXR29YTwd0BgMFVxFOVBAOTGZEVl1eBRE0BEc=',
  // 晚风 API 默认密钥
  yunmge: 'MgQMQVwHRjRYTlJ0AFVRUxNGAkMPQmsWVQ4NB0M0UkRVcQZTUFUWFQVHXhVgQVVeCgRLbg==',
  // 云萌阁默认 token
  miguToken: 'GBsLCQcOOzsOAAA5XUVyBBNEV1tCWn1aXFVBPg==',
  // 自建咪咕 H5 v2.4 token
  miguKoneko: 'GhgKGgkYHSI=',
  // 固定防爬 header: Koneko
  miguYnx: 'GhgKGgkYHSI=',
  // 固定防爬 header: ynx
  miguDes: 'YURXWiUNHSEEDwo1e0dTWFdPWDwYUyAnKiMjLj0kERMGKVNc',
  // 固定防爬 header: des
  hyw: 'HjspLSJMMBYoPCw=',
  // HYWmusic 公益卡密
  ak317: 'CT9SWj0rMR4pQzUQe3N4eWwuND0=',
  // 317ak ckey
  canxiang: 'MBULFAUAHDA+AgorV15tBBNEVw==' // 残像 API token
};

// ==================== 头部配置解析（用户填写优先，默认值兜底） ====================
var currentScript = currentScriptInfo ? currentScriptInfo.rawScript : typeof document !== 'undefined' ? document.currentScript ? document.currentScript.textContent : '' : '';
var parseHeader = function parseHeader(str) {
  var comment = /^\/\*\*(?:.|\n)+?\*\//.exec(str);
  var source = comment ? comment[0] : String(str || '');
  var result = {};
  var pairs = [{
    key: 'tx_cookie',
    regex: /\*\s*@tx_cookie\s+(.+)/
  }, {
    key: 'wy_cookie',
    regex: /\*\s*@wy_cookie\s+(.+)/
  }, {
    key: 'wanfeng_key',
    regex: /\*\s*@wanfeng_key\s+(.+)/
  }, {
    key: 'yunmge_token',
    regex: /\*\s*@yunmge_token\s+(.+)/
  }, {
    key: 'apizero_key',
    regex: /\*\s*@apizero_key\s+(.+)/
  }];
  for (var _i = 0, _pairs = pairs; _i < _pairs.length; _i++) {
    var _pairs$_i = _pairs[_i],
      key = _pairs$_i.key,
      regex = _pairs$_i.regex;
    var match = regex.exec(source);
    var val = match ? match[1].trim() : '';
    result[key] = !val || val === 'null' ? '' : val;
  }
  return result;
};
var config = parseHeader(currentScript);
var TX_COOKIE = config.tx_cookie;
var WY_COOKIE = config.wy_cookie;
var HAS_TX_COOKIE = !!TX_COOKIE;
var HAS_WY_COOKIE = !!WY_COOKIE;

// 用户密钥优先，内置加密默认值兜底
var WANFENG_KEY = config.wanfeng_key || unlockKey(KEY_VAULT.wanfeng);
var YUNMGE_TOKEN = config.yunmge_token || unlockKey(KEY_VAULT.yunmge);
var APIZERO_KEY = config.apizero_key || '';

// 自建咪咕 H5 v2.4：维护者固定接口，带固定防爬 headers，不需要用户填写（v0.0.12 约定）
var MIGU_H5V24_BASE = 'http://111.170.163.118:3037/migu/url/h5v2.4';
var MIGU_H5V24_TOKEN = unlockKey(KEY_VAULT.miguToken);
var MIGU_H5V24_KONEKO = unlockKey(KEY_VAULT.miguKoneko);
var MIGU_H5V24_YNX = unlockKey(KEY_VAULT.miguYnx);
var MIGU_H5V24_DES = unlockKey(KEY_VAULT.miguDes);

// 其余密钥（卡密/ckey/token 同样只走保险库）
var HYW_CARD_KEY = unlockKey(KEY_VAULT.hyw);
var AK317_CKEY = unlockKey(KEY_VAULT.ak317);
var CANXIANG_TOKEN = unlockKey(KEY_VAULT.canxiang);
var HYW_API_BASE = 'http://103.79.184.97';

// ==================== 音质列表（对齐官方自定义源文档有效值） ====================
var MUSIC_QUALITY = {
  tx: ['128k', '320k', 'flac', 'flac24bit'],
  wy: ['128k', '320k', 'flac', 'flac24bit'],
  kw: ['128k', '320k', 'flac', 'flac24bit'],
  kg: ['128k', '320k', 'flac', 'flac24bit'],
  mg: ['128k', '320k', 'flac', 'flac24bit']
};
var MUSIC_SOURCE = Object.keys(MUSIC_QUALITY);
var LOWEST_QUALITY = '128k';

// ==================== 各平台音质参数映射 ====================
var TX_FILE_CONFIG = {
  '128k': {
    s: 'M500',
    e: '.mp3'
  },
  '320k': {
    s: 'M800',
    e: '.mp3'
  },
  flac: {
    s: 'F000',
    e: '.flac'
  },
  flac24bit: {
    s: 'AI00',
    e: '.flac'
  }
};
var WY_LEVEL_MAP = {
  '128k': 'standard',
  '320k': 'exhigh',
  flac: 'lossless',
  flac24bit: 'hires'
};
var KW_BR_MAP = {
  '128k': '128kmp3',
  '320k': '320kmp3',
  flac: '2000kflac',
  flac24bit: '4000kflac'
};
var KW_STREAM_LEVEL_MAP = {
  '128k': '128k',
  '320k': '320k',
  flac: 'flac',
  flac24bit: 'flac'
};
var KW_MMP_BR_MAP = {
  '128k': '128',
  '320k': '320',
  flac: 'flac',
  flac24bit: 'hires'
};
var KW_APIZERO_Q_MAP = {
  '128k': 'h',
  '320k': 'p',
  flac: 'ff',
  flac24bit: 'ff'
};
var KG_LEVEL_MAP = {
  '128k': 'standard',
  '320k': 'exhigh',
  flac: 'lossless',
  flac24bit: 'hires'
};
var MG_TONE_FLAG_MAP = {
  '128k': 'PQ',
  '320k': 'HQ',
  flac: 'SQ',
  flac24bit: 'ZQ'
};
var WY_FISH_BR_MAP = {
  '128k': 128,
  '320k': 320,
  flac: 740,
  flac24bit: 999
};

// ==================== LRU 缓存（6 小时 / 300 条） ====================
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
  urlCache.delete(key);
  urlCache.set(key, entry); // 刷新 LRU 顺序
  return entry.url;
};
var setCachedUrl = function setCachedUrl(key, url) {
  if (urlCache.has(key)) urlCache.delete(key);
  urlCache.set(key, {
    url,
    timestamp: Date.now()
  });
  if (urlCache.size > CACHE_MAX_SIZE) {
    var firstKey = urlCache.keys().next().value;
    urlCache.delete(firstKey);
  }
};
var buildCacheKey = function buildCacheKey(source, songId, quality) {
  return source + '_' + songId + '_' + quality;
};

// ==================== URL 提取与过滤 ====================
var normalizeUrl = function normalizeUrl(url) {
  return typeof url === 'string' ? url.trim().replace(/\\u0026/g, '&') : '';
};
var getUrlHost = function getUrlHost(url) {
  var m = /^https?:\/\/([^/\s?#]+)/i.exec(String(url || ''));
  return m ? m[1].toLowerCase() : '';
};

// 通用字段提取：按候选路径依次取首个有效 URL
var extractUrl = function extractUrl(d, paths) {
  if (!d) return '';
  var _iterator = _createForOfIteratorHelper(paths),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var path = _step.value;
      var cur = d;
      var ok = true;
      var _iterator2 = _createForOfIteratorHelper(path),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var seg = _step2.value;
          if (cur && _typeof(cur) === 'object' && seg in cur) cur = cur[seg];else {
            ok = false;
            break;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      if (ok && typeof cur === 'string' && cur.startsWith('http')) return cur;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return '';
};
var extractAnyPlayableUrl = function extractAnyPlayableUrl(d) {
  return extractUrl(d, [['url'], ['play_url'], ['playUrl'], ['music_url'], ['data'], ['data', 'url'], ['data', 'play_url'], ['data', 'playUrl'], ['data', 'music_url'], ['data', 'data', 'url'], ['data', 'data', 'play_url'], ['result', 'url'], ['result', 'play_url']]);
};

// 酷我部分后端会返回需要 Referer/Cookie 防盗链的地址，LX 播放器无法携带这些头，
// 这里不做绕过，只识别高风险链接并继续尝试其他后端。
var isKuwoHotlinkRiskUrl = function isKuwoHotlinkRiskUrl(url) {
  var u = normalizeUrl(url);
  var host = getUrlHost(u);
  if (!host) return true;
  if (host === 'www.kuwo.cn' || host === 'kuwo.cn' || host === 'mobi.kuwo.cn' || host === 'nmobi.kuwo.cn' || host === 'antiserver.kuwo.cn') return true;
  if (u.includes('/url?') || u.includes('/mobi.s') || u.includes('/anti.s')) return true;
  if (/防盗链|盗链|forbidden|unauthorized/i.test(u)) return true;
  return false;
};
var isMiguInvalidUrl = function isMiguInvalidUrl(url) {
  var u = normalizeUrl(url);
  if (!u) return true;
  if (/防盗链|盗链|forbidden|unauthorized|无权限|会员|vip/i.test(u)) return true;
  return false;
};
var isPlayableUrl = function isPlayableUrl(url) {
  var source = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var u = normalizeUrl(url);
  if (!(u.startsWith('http://') || u.startsWith('https://'))) return false;
  if (source === 'kw' && isKuwoHotlinkRiskUrl(u)) return false;
  if (source === 'mg' && isMiguInvalidUrl(u)) return false;
  return true;
};

// ==================== 网易云官方 EAPI 加密 ====================
var aesEncrypt = function aesEncrypt(data, key, iv, mode) {
  if (!version) mode = mode.split('-').pop();
  return utils.crypto.aesEncrypt(data, mode, key, iv);
};
var buf2hex = function buf2hex(buffer) {
  if (version) return utils.buffer.bufToString(buffer, 'hex');
  return _toConsumableArray(new Uint8Array(buffer)).map(function (x) {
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

// ==================== gdstudio 通用（网易已验证可用） ====================
// 公开接口：GET https://music-api.gdstudio.xyz/api.php?types=url&source=netease&id=&br=
// 2026-11 实测 source 仅支持 netease；其余平台由其他后端兜底。
var gdstudioNetease = /*#__PURE__*/function () {
  var _gdstudioNetease = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(songmid, quality) {
    var br, res, url;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          br = WY_FISH_BR_MAP[quality];
          if (br) {
            _context.n = 1;
            break;
          }
          throw new Error('gdstudio 不支持的音质');
        case 1:
          _context.n = 2;
          return httpFetch('https://music-api.gdstudio.xyz/api.php?types=url&source=netease&id=' + encodeURIComponent(songmid) + '&br=' + br, {
            method: 'GET',
            timeout: 10000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
              Accept: 'application/json'
            }
          });
        case 2:
          res = _context.v;
          url = normalizeUrl(res.body && res.body.url);
          if (url.startsWith('http')) {
            _context.n = 3;
            break;
          }
          throw new Error('gdstudio: 无数据');
        case 3:
          return _context.a(2, url);
      }
    }, _callee);
  }));
  function gdstudioNetease(_x, _x2) {
    return _gdstudioNetease.apply(this, arguments);
  }
  return gdstudioNetease;
}();

// 旧版签名接口（music.gdstudio.xyz，2026-11 实测已无响应，保留为最后兜底）
var FISH_DOMAIN = 'music.gdstudio.xyz';
var FISH_VERSION = '20260510';
var fishSign = /*#__PURE__*/function () {
  var _fishSign = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(secret) {
    var timeRes, timeStr, signInput;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return httpFetch('https://' + FISH_DOMAIN + '/time', {
            method: 'GET',
            timeout: 6000
          });
        case 1:
          timeRes = _context2.v;
          timeStr = String(Number(timeRes.body) || Date.now()).slice(0, 9);
          signInput = FISH_DOMAIN + '|' + FISH_VERSION + '|' + timeStr + '|' + secret;
          return _context2.a(2, md5(signInput).slice(-8).toUpperCase());
      }
    }, _callee2);
  }));
  function fishSign(_x3) {
    return _fishSign.apply(this, arguments);
  }
  return fishSign;
}();
var fishPost = /*#__PURE__*/function () {
  var _fishPost = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(params, secret) {
    var sign, res;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.n = 1;
          return fishSign(secret);
        case 1:
          sign = _context3.v;
          params.s = sign;
          _context3.n = 2;
          return httpFetch('https://' + FISH_DOMAIN + '/api.php', {
            method: 'POST',
            timeout: 6000,
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
              Origin: 'https://' + FISH_DOMAIN,
              Referer: 'https://' + FISH_DOMAIN + '/',
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
              'X-Requested-With': 'XMLHttpRequest'
            },
            body: objToForm(params)
          });
        case 2:
          res = _context3.v;
          return _context3.a(2, res.body);
      }
    }, _callee3);
  }));
  function fishPost(_x4, _x5) {
    return _fishPost.apply(this, arguments);
  }
  return fishPost;
}();

// ==================== HYWmusic 通用公益接口 ====================
var getHywUrl = /*#__PURE__*/function () {
  var _getHywUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(source, songId, quality) {
    var res, d;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return httpFetch(HYW_API_BASE + '/api/music/url?source=' + source + '&songId=' + encodeURIComponent(songId) + '&quality=' + encodeURIComponent(quality) + '&key=' + encodeURIComponent(HYW_CARD_KEY), {
            method: 'GET',
            timeout: 8000,
            headers: {
              'User-Agent': 'Mozilla/5.0',
              Accept: 'application/json',
              'X-Card-Key': HYW_CARD_KEY
            }
          });
        case 1:
          res = _context4.v;
          d = res.body;
          if (!(d && d.code === 200)) {
            _context4.n = 3;
            break;
          }
          if (!d.url) {
            _context4.n = 2;
            break;
          }
          return _context4.a(2, d.url);
        case 2:
          if (!(d.data && d.data.url)) {
            _context4.n = 3;
            break;
          }
          return _context4.a(2, d.data.url);
        case 3:
          throw new Error('HYWmusic: ' + (d && (d.message || d.msg) || '无数据'));
        case 4:
          return _context4.a(2);
      }
    }, _callee4);
  }));
  function getHywUrl(_x6, _x7, _x8) {
    return _getHywUrl.apply(this, arguments);
  }
  return getHywUrl;
}();

// ==================== 星海后端（yy.zddyr.top，2026-11 实测无响应，保留兜底） ====================
var getXinghaiUrl = /*#__PURE__*/function () {
  var _getXinghaiUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(source, params) {
    var query, res, d;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          query = objToForm(Object.assign({
            source
          }, params));
          _context5.n = 1;
          return httpFetch('https://yy.zddyr.top/lx/api/?' + query, {
            method: 'GET',
            timeout: 6000,
            headers: {
              'User-Agent': 'Mozilla/5.0'
            }
          });
        case 1:
          res = _context5.v;
          d = res.body;
          if (!(d && d.code === 200 && d.url)) {
            _context5.n = 2;
            break;
          }
          return _context5.a(2, d.url);
        case 2:
          throw new Error('星海后端: ' + (d && d.msg || '无数据'));
        case 3:
          return _context5.a(2);
      }
    }, _callee5);
  }));
  function getXinghaiUrl(_x9, _x0) {
    return _getXinghaiUrl.apply(this, arguments);
  }
  return getXinghaiUrl;
}();

// ==================== QQ 音乐后端池 ====================
var TX_BACKENDS = [{
  name: 'QQ官方vkey',
  fetch: function () {
    var _fetch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(songmid, quality) {
      var fileInfo, file, reqData, headers, res, d, sip;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            fileInfo = TX_FILE_CONFIG[quality];
            if (fileInfo) {
              _context6.n = 1;
              break;
            }
            throw new Error('QQ官方vkey: 不支持的音质');
          case 1:
            file = fileInfo.s + songmid + fileInfo.e;
            reqData = {
              req_0: {
                module: 'vkey.GetVkeyServer',
                method: 'CgiGetVkey',
                param: {
                  filename: [file],
                  guid: randomGuid(),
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
              Referer: 'https://y.qq.com/'
            };
            if (HAS_TX_COOKIE) headers.Cookie = TX_COOKIE;
            _context6.n = 2;
            return httpFetch('https://u.y.qq.com/cgi-bin/musicu.fcg', {
              method: 'POST',
              timeout: 10000,
              headers,
              body: JSON.stringify(reqData)
            });
          case 2:
            res = _context6.v;
            d = res.body;
            if (!(d && d.req_0 && d.req_0.data && d.req_0.data.midurlinfo && d.req_0.data.midurlinfo[0] && d.req_0.data.midurlinfo[0].purl)) {
              _context6.n = 3;
              break;
            }
            sip = d.req_0.data.sip && d.req_0.data.sip.length ? d.req_0.data.sip : ['https://dl.stream.qqmusic.qq.com/'];
            return _context6.a(2, sip[Math.floor(Math.random() * sip.length)] + d.req_0.data.midurlinfo[0].purl);
          case 3:
            throw new Error('QQ官方vkey: 无数据');
          case 4:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    function fetch(_x1, _x10) {
      return _fetch.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'vkeys',
  fetch: function () {
    var _fetch2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(songmid, quality) {
      var qualityMap, q, res, d;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            qualityMap = {
              '128k': '8',
              '320k': '9',
              flac: '10',
              flac24bit: '16'
            };
            q = qualityMap[quality];
            if (q) {
              _context7.n = 1;
              break;
            }
            throw new Error('vkeys: 不支持的音质');
          case 1:
            _context7.n = 2;
            return httpFetch('https://api.vkeys.cn/v2/music/tencent/geturl?mid=' + encodeURIComponent(songmid) + '&quality=' + q, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 2:
            res = _context7.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context7.n = 3;
              break;
            }
            return _context7.a(2, d.data.url);
          case 3:
            if (!(d && d.data && d.data.url)) {
              _context7.n = 4;
              break;
            }
            return _context7.a(2, d.data.url);
          case 4:
            throw new Error('vkeys: ' + (d && d.message || '无数据'));
          case 5:
            return _context7.a(2);
        }
      }, _callee7);
    }));
    function fetch(_x11, _x12) {
      return _fetch2.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HelloWorld',
  fetch: function () {
    var _fetch3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(songmid, quality) {
      var musicInfo,
        name,
        singer,
        keywordText,
        keyword,
        qMap,
        type,
        res,
        d,
        url,
        _args8 = arguments;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            musicInfo = _args8.length > 2 && _args8[2] !== undefined ? _args8[2] : {};
            name = musicInfo.name || musicInfo.songName || '';
            singer = musicInfo.singer || '';
            keywordText = (name + ' ' + singer).trim();
            if (keywordText) {
              _context8.n = 1;
              break;
            }
            throw new Error('HelloWorld: 缺少歌曲名');
          case 1:
            keyword = encodeURIComponent(keywordText);
            qMap = {
              '128k': '0',
              '320k': '1',
              flac: '4',
              flac24bit: '4'
            };
            type = qMap[quality] || '1';
            _context8.n = 2;
            return httpFetch('https://a.aa.cab/qq.music?msg=' + keyword + '&n=1&type=' + type, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                Accept: 'application/json'
              }
            });
          case 2:
            res = _context8.v;
            d = res.body;
            url = extractUrl(d, [['data', 'music'], ['playUrl'], ['url'], ['data', 'url']]);
            if (!url) {
              _context8.n = 3;
              break;
            }
            return _context8.a(2, url);
          case 3:
            throw new Error('HelloWorld: 无有效链接');
          case 4:
            return _context8.a(2);
        }
      }, _callee8);
    }));
    function fetch(_x13, _x14) {
      return _fetch3.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(songmid, quality) {
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            return _context9.a(2, getHywUrl('tx', songmid, quality));
        }
      }, _callee9);
    }));
    function fetch(_x15, _x16) {
      return _fetch4.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心TX',
  fetch: function () {
    var _fetch5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            _context0.n = 1;
            return httpFetch('https://music.nxinxz.com/kgqq/tx.php?id=' + encodeURIComponent(songmid) + '&level=' + encodeURIComponent(quality) + '&type=mp3', {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context0.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith('http://') || d.startsWith('https://')))) {
              _context0.n = 2;
              break;
            }
            return _context0.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context0.n = 3;
              break;
            }
            return _context0.a(2, d.url);
          case 3:
            throw new Error('念心TX: 无数据');
          case 4:
            return _context0.a(2);
        }
      }, _callee0);
    }));
    function fetch(_x17, _x18) {
      return _fetch5.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ygking',
  fetch: function () {
    var _fetch6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(songmid, quality) {
      var qMap, res, url;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.n) {
          case 0:
            qMap = {
              '128k': '128',
              '320k': '320',
              flac: 'flac',
              flac24bit: 'flac24bit'
            };
            _context1.n = 1;
            return httpFetch('https://api.ygking.cn/api/song/url?mid=' + encodeURIComponent(songmid) + '&quality=' + (qMap[quality] || '128'), {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context1.v;
            url = extractAnyPlayableUrl(res.body);
            if (!url) {
              _context1.n = 2;
              break;
            }
            return _context1.a(2, url);
          case 2:
            throw new Error('ygking: 无数据');
          case 3:
            return _context1.a(2);
        }
      }, _callee1);
    }));
    function fetch(_x19, _x20) {
      return _fetch6.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'FishAPI旧版',
  fetch: function () {
    var _fetch7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(songmid, quality) {
      var br, result, url;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.n) {
          case 0:
            br = WY_FISH_BR_MAP[quality];
            if (br) {
              _context10.n = 1;
              break;
            }
            throw new Error('FishAPI旧版: 不支持的音质');
          case 1:
            _context10.n = 2;
            return fishPost({
              types: 'url',
              id: songmid,
              source: 'qq',
              br
            }, encodeURIComponent(songmid));
          case 2:
            result = _context10.v;
            url = result && result.url ? normalizeUrl(String(result.url)) : '';
            if (!url.startsWith('http')) {
              _context10.n = 3;
              break;
            }
            return _context10.a(2, url);
          case 3:
            throw new Error('FishAPI旧版: 无数据');
          case 4:
            return _context10.a(2);
        }
      }, _callee10);
    }));
    function fetch(_x21, _x22) {
      return _fetch7.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海TX',
  fetch: function () {
    var _fetch8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(songmid, quality) {
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.n) {
          case 0:
            return _context11.a(2, getXinghaiUrl('qq', {
              songmid,
              quality
            }));
        }
      }, _callee11);
    }));
    function fetch(_x23, _x24) {
      return _fetch8.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 网易云后端池 ====================
var WY_BACKENDS = [{
  name: '网易云官方',
  fetch: function () {
    var _fetch9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(songmid, quality) {
      var level, eapiUrl, payload, encrypted, cookieValue, res, d;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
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
            _context12.n = 1;
            return httpFetch('https://interface3.music.163.com/eapi/song/enhance/player/url/v1', {
              method: 'POST',
              timeout: 10000,
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Chrome/91.0.4472.164 NeteaseMusicDesktop/2.10.2.200154',
                Referer: 'https://music.163.com/',
                Cookie: cookieValue
              },
              body: 'params=' + encrypted.params
            });
          case 1:
            res = _context12.v;
            d = res.body;
            if (!(d && d.data && d.data[0] && d.data[0].url && !d.data[0].freeTrialInfo)) {
              _context12.n = 2;
              break;
            }
            return _context12.a(2, d.data[0].url);
          case 2:
            if (!(d && d.data && d.data[0] && d.data[0].freeTrialInfo)) {
              _context12.n = 3;
              break;
            }
            throw new Error('VIP歌曲仅试听（配置 @wy_cookie 后按账号权限获取）');
          case 3:
            throw new Error('网易云官方: 无数据');
          case 4:
            return _context12.a(2);
        }
      }, _callee12);
    }));
    function fetch(_x25, _x26) {
      return _fetch9.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ikun网易云',
  fetch: function () {
    var _fetch0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(songmid, quality) {
      var musicInfo,
        songId,
        res,
        d,
        _args13 = arguments;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            musicInfo = _args13.length > 2 && _args13[2] !== undefined ? _args13[2] : {};
            songId = musicInfo.hash != null ? musicInfo.hash : songmid;
            _context13.n = 1;
            return httpFetch('https://c.wwwweb.top/music/url', {
              method: 'POST',
              timeout: 10000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'lx-music-request/2.9.0'
              },
              body: JSON.stringify({
                source: 'wy',
                musicId: songId,
                quality
              }),
              follow_max: 5
            });
          case 1:
            res = _context13.v;
            d = res.body;
            if (!(!d || isNaN(Number(d.code)))) {
              _context13.n = 2;
              break;
            }
            throw new Error('ikun网易云: 未知错误');
          case 2:
            if (!(d.code === 200 && d.url)) {
              _context13.n = 3;
              break;
            }
            return _context13.a(2, d.url);
          case 3:
            if (!(d.code === 403)) {
              _context13.n = 4;
              break;
            }
            throw new Error('ikun网易云: 鉴权失败');
          case 4:
            if (!(d.code === 429)) {
              _context13.n = 5;
              break;
            }
            throw new Error('ikun网易云: 请求过速');
          case 5:
            throw new Error('ikun网易云: ' + (d.message || '获取URL失败'));
          case 6:
            return _context13.a(2);
        }
      }, _callee13);
    }));
    function fetch(_x27, _x28) {
      return _fetch0.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'gdstudio网易',
  fetch: function () {
    var _fetch1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(songmid, quality) {
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            return _context14.a(2, gdstudioNetease(songmid, quality));
        }
      }, _callee14);
    }));
    function fetch(_x29, _x30) {
      return _fetch1.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(songmid, quality) {
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            return _context15.a(2, getHywUrl('wy', songmid, quality));
        }
      }, _callee15);
    }));
    function fetch(_x31, _x32) {
      return _fetch10.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '笒鬼鬼',
  fetch: function () {
    var _fetch11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context16.n = 1;
            return httpFetch('https://api.cenguigui.cn/api/netease/music_v1.php?id=' + encodeURIComponent(songmid) + '&type=json&level=' + level, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context16.v;
            d = res.body;
            if (!(d && d.data && d.data.url)) {
              _context16.n = 2;
              break;
            }
            return _context16.a(2, d.data.url);
          case 2:
            if (!(d && d.url)) {
              _context16.n = 3;
              break;
            }
            return _context16.a(2, d.url);
          case 3:
            throw new Error('笒鬼鬼: 无数据');
          case 4:
            return _context16.a(2);
        }
      }, _callee16);
    }));
    function fetch(_x33, _x34) {
      return _fetch11.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '残像WY',
  fetch: function () {
    var _fetch12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(songmid, quality) {
      var res, url;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
          case 0:
            _context17.n = 1;
            return httpFetch('https://api.canxiang.cn/api/wyymusic?token=' + encodeURIComponent(CANXIANG_TOKEN) + '&type=' + encodeURIComponent(quality) + '&id=' + encodeURIComponent(songmid), {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context17.v;
            url = extractAnyPlayableUrl(res.body);
            if (!url) {
              _context17.n = 2;
              break;
            }
            return _context17.a(2, url);
          case 2:
            throw new Error('残像WY: 无数据');
          case 3:
            return _context17.a(2);
        }
      }, _callee17);
    }));
    function fetch(_x35, _x36) {
      return _fetch12.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心WY',
  fetch: function () {
    var _fetch13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.n) {
          case 0:
            _context18.n = 1;
            return httpFetch('http://music.nxinxz.com/wy.php?id=' + encodeURIComponent(songmid) + '&level=' + encodeURIComponent(quality) + '&type=mp3', {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context18.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith('http://') || d.startsWith('https://')))) {
              _context18.n = 2;
              break;
            }
            return _context18.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context18.n = 3;
              break;
            }
            return _context18.a(2, d.url);
          case 3:
            throw new Error('念心WY: 无数据');
          case 4:
            return _context18.a(2);
        }
      }, _callee18);
    }));
    function fetch(_x37, _x38) {
      return _fetch13.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海WY',
  fetch: function () {
    var _fetch14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(songmid, quality) {
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.n) {
          case 0:
            return _context19.a(2, getXinghaiUrl('netease', {
              songmid,
              quality
            }));
        }
      }, _callee19);
    }));
    function fetch(_x39, _x40) {
      return _fetch14.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 酷我后端池 ====================
var getKwKeyword = function getKwKeyword() {
  var musicInfo = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var songmid = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var name = musicInfo.name || musicInfo.songName || musicInfo.title || '';
  var singer = musicInfo.singer || musicInfo.artist || musicInfo.author || '';
  return (name + ' ' + singer).trim() || String(songmid || '');
};
var getKwRid = function getKwRid() {
  var musicInfo = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var songmid = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var rid = musicInfo.rid || musicInfo.musicrid || musicInfo.songmid || musicInfo.id || musicInfo.hash || songmid || '';
  return String(rid).replace(/^MUSIC_/, '').trim();
};
var KW_BACKENDS = [{
  name: '酷我官方',
  fetch: function () {
    var _fetch15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(songmid, quality) {
      var musicInfo,
        br,
        rid,
        res,
        d,
        _args20 = arguments;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.n) {
          case 0:
            musicInfo = _args20.length > 2 && _args20[2] !== undefined ? _args20[2] : {};
            br = KW_BR_MAP[quality];
            if (br) {
              _context20.n = 1;
              break;
            }
            throw new Error('酷我官方: 不支持的音质');
          case 1:
            rid = getKwRid(musicInfo, songmid);
            if (rid) {
              _context20.n = 2;
              break;
            }
            throw new Error('酷我官方: 缺少 rid');
          case 2:
            _context20.n = 3;
            return httpFetch('https://mobi.kuwo.cn/mobi.s?f=web&rid=' + encodeURIComponent(rid) + '&br=' + br + '&source=jiakong&type=convert_url_with_sign&surl=1', {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 3:
            res = _context20.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.surl)) {
              _context20.n = 4;
              break;
            }
            return _context20.a(2, d.data.surl);
          case 4:
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context20.n = 5;
              break;
            }
            return _context20.a(2, d.data.url);
          case 5:
            throw new Error('酷我官方: 无数据');
          case 6:
            return _context20.a(2);
        }
      }, _callee20);
    }));
    function fetch(_x41, _x42) {
      return _fetch15.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷我手机版',
  fetch: function () {
    var _fetch16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(songmid, quality) {
      var musicInfo,
        br,
        rid,
        res,
        d,
        _args21 = arguments;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.n) {
          case 0:
            musicInfo = _args21.length > 2 && _args21[2] !== undefined ? _args21[2] : {};
            br = KW_BR_MAP[quality];
            if (br) {
              _context21.n = 1;
              break;
            }
            throw new Error('酷我手机版: 不支持的音质');
          case 1:
            rid = getKwRid(musicInfo, songmid);
            if (rid) {
              _context21.n = 2;
              break;
            }
            throw new Error('酷我手机版: 缺少 rid');
          case 2:
            _context21.n = 3;
            return httpFetch('https://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayerhd_ar_4.3.0.8_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' + encodeURIComponent(rid) + '&br=' + br, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 3:
            res = _context21.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context21.n = 4;
              break;
            }
            return _context21.a(2, d.data.url);
          case 4:
            if (!(d && d.code === 200 && d.data && d.data.surl)) {
              _context21.n = 5;
              break;
            }
            return _context21.a(2, d.data.surl);
          case 5:
            throw new Error('酷我手机版: 无数据');
          case 6:
            return _context21.a(2);
        }
      }, _callee21);
    }));
    function fetch(_x43, _x44) {
      return _fetch16.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷我流媒体',
  fetch: function () {
    var _fetch17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(songmid, quality) {
      var musicInfo,
        level,
        songId,
        _args22 = arguments;
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.n) {
          case 0:
            musicInfo = _args22.length > 2 && _args22[2] !== undefined ? _args22[2] : {};
            level = KW_STREAM_LEVEL_MAP[quality];
            if (level) {
              _context22.n = 1;
              break;
            }
            throw new Error('酷我流媒体: 不支持的音质');
          case 1:
            songId = getKwRid(musicInfo, songmid);
            if (songId) {
              _context22.n = 2;
              break;
            }
            throw new Error('酷我流媒体: 找不到歌曲ID');
          case 2:
            return _context22.a(2, 'http://175.27.166.236:8928/kwstream?id=' + encodeURIComponent(songId) + '&level=' + level + '&stream=1');
        }
      }, _callee22);
    }));
    function fetch(_x45, _x46) {
      return _fetch17.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '极数本源酷我',
  fetch: function () {
    var _fetch18 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(songmid, quality) {
      var musicInfo,
        q,
        keyword,
        headers,
        musicId,
        searchUrl,
        searchRes,
        rows,
        res,
        play,
        _args23 = arguments;
      return _regenerator().w(function (_context23) {
        while (1) switch (_context23.n) {
          case 0:
            musicInfo = _args23.length > 2 && _args23[2] !== undefined ? _args23[2] : {};
            q = KW_APIZERO_Q_MAP[quality];
            if (q) {
              _context23.n = 1;
              break;
            }
            throw new Error('极数本源酷我: 不支持的音质');
          case 1:
            keyword = getKwKeyword(musicInfo, songmid);
            if (keyword) {
              _context23.n = 2;
              break;
            }
            throw new Error('极数本源酷我: 缺少关键词');
          case 2:
            headers = {
              'User-Agent': 'Mozilla/5.0',
              Accept: 'application/json'
            };
            if (APIZERO_KEY) headers['X-Api-Key'] = APIZERO_KEY;
            musicId = String(musicInfo.rid || musicInfo.musicrid || '').replace(/^MUSIC_/, '').trim();
            if (!(!musicId || !/^\d+$/.test(musicId))) {
              _context23.n = 4;
              break;
            }
            searchUrl = 'https://apione.apibyte.cn/kwmusic?action=search&type=music&page=0&size=5&quality=' + encodeURIComponent(q) + '&keyword=' + encodeURIComponent(keyword);
            _context23.n = 3;
            return httpFetch(searchUrl, {
              method: 'GET',
              timeout: 8000,
              headers
            });
          case 3:
            searchRes = _context23.v;
            rows = searchRes.body && Array.isArray(searchRes.body.data) ? searchRes.body.data : [];
            musicId = rows[0] && (rows[0].rid || rows[0].music_id || rows[0].id) || '';
          case 4:
            if (musicId) {
              _context23.n = 5;
              break;
            }
            throw new Error('极数本源酷我: 缺少 music_id');
          case 5:
            _context23.n = 6;
            return httpFetch('https://apione.apibyte.cn/kwmusic?action=music_url&music_id=' + encodeURIComponent(musicId) + '&quality=' + encodeURIComponent(q), {
              method: 'GET',
              timeout: 8000,
              headers
            });
          case 6:
            res = _context23.v;
            play = extractAnyPlayableUrl(res.body);
            if (!(play && !isKuwoHotlinkRiskUrl(play))) {
              _context23.n = 7;
              break;
            }
            return _context23.a(2, play);
          case 7:
            throw new Error('极数本源酷我: 无可用直链');
          case 8:
            return _context23.a(2);
        }
      }, _callee23);
    }));
    function fetch(_x47, _x48) {
      return _fetch18.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '云萌阁酷我',
  fetch: function () {
    var _fetch19 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(songmid, quality) {
      var musicInfo,
        keyword,
        res,
        d,
        list,
        prefer,
        picked,
        _iterator3,
        _step3,
        _loop,
        first,
        play,
        _args25 = arguments,
        _t;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.p = _context25.n) {
          case 0:
            musicInfo = _args25.length > 2 && _args25[2] !== undefined ? _args25[2] : {};
            if (YUNMGE_TOKEN) {
              _context25.n = 1;
              break;
            }
            throw new Error('云萌阁酷我: 未配置 token');
          case 1:
            keyword = getKwKeyword(musicInfo, songmid);
            if (keyword) {
              _context25.n = 2;
              break;
            }
            throw new Error('云萌阁酷我: 缺少歌曲名');
          case 2:
            _context25.n = 3;
            return httpFetch('https://api.yunmge.com/api/song_kuwo?token=' + encodeURIComponent(YUNMGE_TOKEN) + '&name=' + encodeURIComponent(keyword) + '&n=1&num=10', {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 3:
            res = _context25.v;
            d = res.body;
            list = d && d.data && d.data.all_bitrates || d && d.all_bitrates || [];
            prefer = quality === '128k' ? [128, '128', '128kmp3'] : quality === '320k' ? [320, '320', '320kmp3', 128, '128kmp3'] : [128, '128', '128kmp3', 320, '320kmp3', 2000, 'flac'];
            picked = '';
            if (!Array.isArray(list)) {
              _context25.n = 12;
              break;
            }
            _iterator3 = _createForOfIteratorHelper(prefer);
            _context25.p = 4;
            _loop = /*#__PURE__*/_regenerator().m(function _loop() {
              var p, item;
              return _regenerator().w(function (_context24) {
                while (1) switch (_context24.n) {
                  case 0:
                    p = _step3.value;
                    item = list.find(function (x) {
                      return x && (x.bitrate === p || x.label === p) && x.play_url;
                    });
                    if (!item) {
                      _context24.n = 1;
                      break;
                    }
                    picked = item.play_url;
                    return _context24.a(2, 1);
                  case 1:
                    return _context24.a(2);
                }
              }, _loop);
            });
            _iterator3.s();
          case 5:
            if ((_step3 = _iterator3.n()).done) {
              _context25.n = 8;
              break;
            }
            return _context25.d(_regeneratorValues(_loop()), 6);
          case 6:
            if (!_context25.v) {
              _context25.n = 7;
              break;
            }
            return _context25.a(3, 8);
          case 7:
            _context25.n = 5;
            break;
          case 8:
            _context25.n = 10;
            break;
          case 9:
            _context25.p = 9;
            _t = _context25.v;
            _iterator3.e(_t);
          case 10:
            _context25.p = 10;
            _iterator3.f();
            return _context25.f(10);
          case 11:
            if (!picked) {
              first = list.find(function (x) {
                return x && x.play_url;
              });
              if (first) picked = first.play_url;
            }
          case 12:
            play = picked || extractAnyPlayableUrl(d);
            if (!(play && !isKuwoHotlinkRiskUrl(play))) {
              _context25.n = 13;
              break;
            }
            return _context25.a(2, play);
          case 13:
            throw new Error('云萌阁酷我: ' + (d && d.msg || '无可用直链'));
          case 14:
            return _context25.a(2);
        }
      }, _callee24, null, [[4, 9, 10, 11]]);
    }));
    function fetch(_x49, _x50) {
      return _fetch19.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch20 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(songmid, quality) {
      return _regenerator().w(function (_context26) {
        while (1) switch (_context26.n) {
          case 0:
            return _context26.a(2, getHywUrl('kw', songmid, quality));
        }
      }, _callee25);
    }));
    function fetch(_x51, _x52) {
      return _fetch20.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '晚风酷我',
  fetch: function () {
    var _fetch21 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(songmid, quality) {
      var musicInfo,
        rid,
        keyword,
        q,
        key,
        candidates,
        errors,
        _i2,
        _candidates,
        api,
        res,
        play,
        _args27 = arguments,
        _t2;
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.p = _context27.n) {
          case 0:
            musicInfo = _args27.length > 2 && _args27[2] !== undefined ? _args27[2] : {};
            if (WANFENG_KEY) {
              _context27.n = 1;
              break;
            }
            throw new Error('晚风酷我: 未配置密钥');
          case 1:
            rid = getKwRid(musicInfo, songmid);
            keyword = getKwKeyword(musicInfo, songmid);
            q = KW_APIZERO_Q_MAP[quality] || 'h';
            key = encodeURIComponent(WANFENG_KEY);
            candidates = ['https://api.nonebot.top/api/v1/kuwo?key=' + key + '&id=' + encodeURIComponent(rid) + '&quality=' + encodeURIComponent(q), 'https://api.nonebot.top/api/v1/music/kuwo?key=' + key + '&id=' + encodeURIComponent(rid) + '&quality=' + encodeURIComponent(q), 'https://api.nonebot.top/api/v1/music/url?key=' + key + '&source=kw&songId=' + encodeURIComponent(rid) + '&quality=' + encodeURIComponent(quality), 'https://api.nonebot.top/api/v1/kuwo?key=' + key + '&name=' + encodeURIComponent(keyword) + '&quality=' + encodeURIComponent(q)];
            errors = [];
            _i2 = 0, _candidates = candidates;
          case 2:
            if (!(_i2 < _candidates.length)) {
              _context27.n = 8;
              break;
            }
            api = _candidates[_i2];
            _context27.p = 3;
            _context27.n = 4;
            return httpFetch(api, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 4:
            res = _context27.v;
            play = extractAnyPlayableUrl(res.body);
            if (!(play && !isKuwoHotlinkRiskUrl(play))) {
              _context27.n = 5;
              break;
            }
            return _context27.a(2, play);
          case 5:
            errors.push('无直链');
            _context27.n = 7;
            break;
          case 6:
            _context27.p = 6;
            _t2 = _context27.v;
            errors.push(_t2 && _t2.message || String(_t2));
          case 7:
            _i2++;
            _context27.n = 2;
            break;
          case 8:
            throw new Error('晚风酷我: ' + errors.join('; '));
          case 9:
            return _context27.a(2);
        }
      }, _callee26, null, [[3, 6]]);
    }));
    function fetch(_x53, _x54) {
      return _fetch21.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '远梦酷我(mmp)',
  fetch: function () {
    var _fetch22 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(songmid, quality) {
      var musicInfo,
        br,
        keyword,
        res,
        d,
        play,
        _args28 = arguments;
      return _regenerator().w(function (_context28) {
        while (1) switch (_context28.n) {
          case 0:
            musicInfo = _args28.length > 2 && _args28[2] !== undefined ? _args28[2] : {};
            br = KW_MMP_BR_MAP[quality];
            if (br) {
              _context28.n = 1;
              break;
            }
            throw new Error('远梦酷我: 不支持的音质');
          case 1:
            keyword = getKwKeyword(musicInfo, songmid);
            if (keyword) {
              _context28.n = 2;
              break;
            }
            throw new Error('远梦酷我: 缺少关键词');
          case 2:
            _context28.n = 3;
            return httpFetch('https://api.mmp.cc/api/kuwo?action=search_song&msg=' + encodeURIComponent(keyword) + '&pageSize=5&br=' + encodeURIComponent(br), {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 3:
            res = _context28.v;
            d = res.body;
            play = extractAnyPlayableUrl(d);
            if (!(play && !isKuwoHotlinkRiskUrl(play))) {
              _context28.n = 4;
              break;
            }
            return _context28.a(2, play);
          case 4:
            throw new Error('远梦酷我: ' + (d && d.msg || '无可用直链'));
          case 5:
            return _context28.a(2);
        }
      }, _callee27);
    }));
    function fetch(_x55, _x56) {
      return _fetch22.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海KW',
  fetch: function () {
    var _fetch23 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(songmid, quality) {
      var musicInfo,
        name,
        singer,
        _args29 = arguments;
      return _regenerator().w(function (_context29) {
        while (1) switch (_context29.n) {
          case 0:
            musicInfo = _args29.length > 2 && _args29[2] !== undefined ? _args29[2] : {};
            name = musicInfo.name || '';
            singer = musicInfo.singer || '';
            return _context29.a(2, getXinghaiUrl('kw', {
              name,
              singer,
              songmid,
              quality
            }));
        }
      }, _callee28);
    }));
    function fetch(_x57, _x58) {
      return _fetch23.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 酷狗后端池 ====================
var KG_BACKENDS = [{
  name: '酷狗官方',
  fetch: function () {
    var _fetch24 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29(songmid, quality) {
      var musicInfo,
        hash,
        albumId,
        res,
        d,
        _args30 = arguments;
      return _regenerator().w(function (_context30) {
        while (1) switch (_context30.n) {
          case 0:
            musicInfo = _args30.length > 2 && _args30[2] !== undefined ? _args30[2] : {};
            hash = musicInfo.hash || musicInfo.songmid || songmid;
            if (hash) {
              _context30.n = 1;
              break;
            }
            throw new Error('酷狗官方: 缺少 hash');
          case 1:
            albumId = musicInfo.albumId || '';
            _context30.n = 2;
            return httpFetch('https://wwwapi.kugou.com/yy/index.php?r=play/getdata&hash=' + encodeURIComponent(hash) + '&platid=4&album_id=' + encodeURIComponent(albumId) + '&mid=00000000000000000000000000000000', {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Referer: 'https://www.kugou.com/'
              }
            });
          case 2:
            res = _context30.v;
            d = res.body;
            if (!(d && d.status === 1 && d.data && d.data.play_backup_url)) {
              _context30.n = 3;
              break;
            }
            return _context30.a(2, d.data.play_backup_url);
          case 3:
            if (!(d && d.status === 1 && d.data && d.data.play_url)) {
              _context30.n = 4;
              break;
            }
            return _context30.a(2, d.data.play_url);
          case 4:
            throw new Error('酷狗官方: 无数据');
          case 5:
            return _context30.a(2);
        }
      }, _callee29);
    }));
    function fetch(_x59, _x60) {
      return _fetch24.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch25 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(songmid, quality) {
      return _regenerator().w(function (_context31) {
        while (1) switch (_context31.n) {
          case 0:
            return _context31.a(2, getHywUrl('kg', songmid, quality));
        }
      }, _callee30);
    }));
    function fetch(_x61, _x62) {
      return _fetch25.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '长青海棠',
  fetch: function () {
    var _fetch26 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31(songmid, quality) {
      var musicInfo,
        level,
        hash,
        res,
        d,
        _args32 = arguments;
      return _regenerator().w(function (_context32) {
        while (1) switch (_context32.n) {
          case 0:
            musicInfo = _args32.length > 2 && _args32[2] !== undefined ? _args32[2] : {};
            level = KG_LEVEL_MAP[quality] || 'standard';
            hash = musicInfo.hash || musicInfo.songmid || songmid;
            _context32.n = 1;
            return httpFetch('https://musicserver.haitangw.cc/v1/music/resolve-url', {
              method: 'POST',
              timeout: 6000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0'
              },
              body: JSON.stringify({
                source: 'kg',
                rid: hash,
                level
              })
            });
          case 1:
            res = _context32.v;
            d = res.body;
            if (!(d && d.code === 0 && d.data && d.data.url)) {
              _context32.n = 2;
              break;
            }
            return _context32.a(2, d.data.url);
          case 2:
            throw new Error('长青海棠: ' + (d && d.msg || '无数据'));
          case 3:
            return _context32.a(2);
        }
      }, _callee31);
    }));
    function fetch(_x63, _x64) {
      return _fetch26.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心KG',
  fetch: function () {
    var _fetch27 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context33) {
        while (1) switch (_context33.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            _context33.n = 1;
            return httpFetch('https://music.nxinxz.com/kgqq/kg.php?id=' + encodeURIComponent(songmid) + '&level=' + encodeURIComponent(level) + '&type=mp3', {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context33.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith('http://') || d.startsWith('https://')))) {
              _context33.n = 2;
              break;
            }
            return _context33.a(2, d);
          case 2:
            if (!(d && d.code === 200 && d.url)) {
              _context33.n = 3;
              break;
            }
            return _context33.a(2, d.url);
          case 3:
            throw new Error('念心KG: 无数据');
          case 4:
            return _context33.a(2);
        }
      }, _callee32);
    }));
    function fetch(_x65, _x66) {
      return _fetch27.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海KG',
  fetch: function () {
    var _fetch28 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(songmid, quality) {
      var musicInfo,
        hash,
        _args34 = arguments;
      return _regenerator().w(function (_context34) {
        while (1) switch (_context34.n) {
          case 0:
            musicInfo = _args34.length > 2 && _args34[2] !== undefined ? _args34[2] : {};
            hash = musicInfo.hash || musicInfo.songmid || songmid;
            return _context34.a(2, getXinghaiUrl('kg', {
              songmid: hash,
              quality
            }));
        }
      }, _callee33);
    }));
    function fetch(_x67, _x68) {
      return _fetch28.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 咪咕后端池 ====================
var extractMiguUrl = function extractMiguUrl(d) {
  return extractUrl(d, [['url'], ['playUrl'], ['play_url'], ['data'], ['data', 'url'], ['data', 'playUrl'], ['data', 'play_url'], ['data', 'data', 'url'], ['data', 'data', 'playUrl'], ['data', 'walkmanInfo', 'playUrl'], ['walkmanInfo', 'playUrl'], ['result', 'url'], ['result', 'playUrl']]);
};
var getMiguContentIds = function getMiguContentIds() {
  var musicInfo = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var fallback = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var contentId = musicInfo.contentId || musicInfo.content_id || musicInfo.contentid || musicInfo.songId || musicInfo.songid || musicInfo.id || fallback;
  var copyrightId = musicInfo.copyrightId || musicInfo.copyright_id || musicInfo.copyrightid || musicInfo.songmid || musicInfo.hash || fallback;
  return {
    contentId: String(contentId || '').trim(),
    copyrightId: String(copyrightId || '').trim()
  };
};

// LX 的咪咕 musicInfo 通常只带 copyrightId（songmid），没有真实 contentId；
// 而自建 H5 v2.4 接口的 contentId 必须是真实值，否则上游 500。
// 这里用咪咕公开搜索接口按「歌名 + 歌手」匹配，解析出真实 contentId/copyrightId 并缓存。
var MIGU_ID_CACHE_TTL_MS = 21600000; // 6 小时
var miguIdCache = new Map();
var fetchMiguSearch = /*#__PURE__*/function () {
  var _fetchMiguSearch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(keyword) {
    var url, res, d, rows;
    return _regenerator().w(function (_context35) {
      while (1) switch (_context35.n) {
        case 0:
          url = 'https://app.c.nf.migu.cn/MIGUM2.0/v1.0/content/search_all.do?text=' + encodeURIComponent(keyword) + '&pageNo=1&pageSize=10&searchSwitch=' + encodeURIComponent('{"song":1}');
          _context35.n = 1;
          return httpFetch(url, {
            method: 'GET',
            timeout: 8000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Linux; Android 12) AppleWebKit/537.36',
              Accept: 'application/json',
              Referer: 'https://m.music.migu.cn/'
            }
          });
        case 1:
          res = _context35.v;
          d = res.body;
          rows = d && d.songResultData && d.songResultData.result || [];
          return _context35.a(2, Array.isArray(rows) ? rows : []);
      }
    }, _callee34);
  }));
  function fetchMiguSearch(_x69) {
    return _fetchMiguSearch.apply(this, arguments);
  }
  return fetchMiguSearch;
}();
var normalizeCn = function normalizeCn(s) {
  return String(s || '').toLowerCase().replace(/\s+/g, '').replace(/[(（].*?[)）]/g, '');
};
var resolveMiguIds = /*#__PURE__*/function () {
  var _resolveMiguIds = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35() {
    var musicInfo,
      songmid,
      cacheKey,
      cached,
      name,
      singer,
      candidates,
      normName,
      normSinger,
      _i3,
      _candidates2,
      keyword,
      rows,
      hit,
      _iterator4,
      _step4,
      row,
      rowName,
      rowSinger,
      nameOk,
      singerOk,
      ids,
      guess,
      hasRealContentId,
      _args36 = arguments,
      _t3,
      _t4;
    return _regenerator().w(function (_context36) {
      while (1) switch (_context36.p = _context36.n) {
        case 0:
          musicInfo = _args36.length > 0 && _args36[0] !== undefined ? _args36[0] : {};
          songmid = _args36.length > 1 && _args36[1] !== undefined ? _args36[1] : '';
          cacheKey = 'mgid_' + songmid;
          cached = miguIdCache.get(cacheKey);
          if (!(cached && Date.now() - cached.timestamp < MIGU_ID_CACHE_TTL_MS)) {
            _context36.n = 1;
            break;
          }
          return _context36.a(2, cached.ids);
        case 1:
          // 先按歌名+歌手匹配，再按歌名匹配
          name = musicInfo.name || musicInfo.songName || musicInfo.title || '';
          singer = musicInfo.singer || musicInfo.artist || musicInfo.author || '';
          candidates = [];
          if (name && singer) candidates.push((name + ' ' + singer).trim());
          if (name) candidates.push(name);
          normName = normalizeCn(name);
          normSinger = normalizeCn(singer);
          _i3 = 0, _candidates2 = candidates;
        case 2:
          if (!(_i3 < _candidates2.length)) {
            _context36.n = 17;
            break;
          }
          keyword = _candidates2[_i3];
          rows = [];
          _context36.p = 3;
          _context36.n = 4;
          return fetchMiguSearch(keyword);
        case 4:
          rows = _context36.v;
          _context36.n = 6;
          break;
        case 5:
          _context36.p = 5;
          _t3 = _context36.v;
          rows = [];
        case 6:
          hit = null;
          _iterator4 = _createForOfIteratorHelper(rows);
          _context36.p = 7;
          _iterator4.s();
        case 8:
          if ((_step4 = _iterator4.n()).done) {
            _context36.n = 11;
            break;
          }
          row = _step4.value;
          if (!(!row || !row.contentId || !row.copyrightId)) {
            _context36.n = 9;
            break;
          }
          return _context36.a(3, 10);
        case 9:
          rowName = normalizeCn(row.name);
          rowSinger = normalizeCn((row.singers || []).map(function (x) {
            return x && x.name;
          }).join(','));
          nameOk = normName ? rowName === normName || rowName.indexOf(normName) >= 0 : true;
          singerOk = normSinger ? rowSinger.indexOf(normSinger) >= 0 : true;
          if (!(nameOk && singerOk)) {
            _context36.n = 10;
            break;
          }
          hit = row;
          return _context36.a(3, 11);
        case 10:
          _context36.n = 8;
          break;
        case 11:
          _context36.n = 13;
          break;
        case 12:
          _context36.p = 12;
          _t4 = _context36.v;
          _iterator4.e(_t4);
        case 13:
          _context36.p = 13;
          _iterator4.f();
          return _context36.f(13);
        case 14:
          if (hit) {
            _context36.n = 15;
            break;
          }
          return _context36.a(3, 16);
        case 15:
          ids = {
            contentId: String(hit.contentId).trim(),
            copyrightId: String(hit.copyrightId).trim()
          };
          miguIdCache.set(cacheKey, {
            ids,
            timestamp: Date.now()
          });
          return _context36.a(2, ids);
        case 16:
          _i3++;
          _context36.n = 2;
          break;
        case 17:
          // 搜索无结果：回退到 musicInfo 自带字段（若有真实 contentId 则可用）
          guess = getMiguContentIds(musicInfo, songmid);
          hasRealContentId = !!(musicInfo.contentId || musicInfo.content_id || musicInfo.contentid);
          if (!(hasRealContentId && guess.contentId && guess.copyrightId)) {
            _context36.n = 18;
            break;
          }
          miguIdCache.set(cacheKey, {
            ids: guess,
            timestamp: Date.now()
          });
          return _context36.a(2, guess);
        case 18:
          throw new Error('咪咕搜索解析: 未匹配到歌曲（' + String(name || songmid || '').slice(0, 40) + '）');
        case 19:
          return _context36.a(2);
      }
    }, _callee35, null, [[7, 12, 13, 14], [3, 5]]);
  }));
  function resolveMiguIds() {
    return _resolveMiguIds.apply(this, arguments);
  }
  return resolveMiguIds;
}();
var miguFetchH5v24 = /*#__PURE__*/function () {
  var _miguFetchH5v = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36(ids, toneFlag) {
    var api, res, d, play;
    return _regenerator().w(function (_context37) {
      while (1) switch (_context37.n) {
        case 0:
          api = MIGU_H5V24_BASE + '?token=' + encodeURIComponent(MIGU_H5V24_TOKEN) + '&contentId=' + encodeURIComponent(ids.contentId) + '&copyrightId=' + encodeURIComponent(ids.copyrightId) + '&toneFlag=' + encodeURIComponent(toneFlag);
          _context37.n = 1;
          return httpFetch(api, {
            method: 'GET',
            timeout: 10000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Linux; Android)',
              Koneko: MIGU_H5V24_KONEKO,
              ynx: MIGU_H5V24_YNX,
              des: MIGU_H5V24_DES,
              Accept: 'application/json'
            }
          });
        case 1:
          res = _context37.v;
          d = res.body;
          play = extractMiguUrl(d);
          if (!(play && !isMiguInvalidUrl(play))) {
            _context37.n = 2;
            break;
          }
          return _context37.a(2, play);
        case 2:
          throw new Error('自建咪咕H5v2.4: ' + (d && (d.msg || d.message) || '无可用直链'));
        case 3:
          return _context37.a(2);
      }
    }, _callee36);
  }));
  function miguFetchH5v24(_x70, _x71) {
    return _miguFetchH5v.apply(this, arguments);
  }
  return miguFetchH5v24;
}();
var MG_BACKENDS = [{
  name: '自建咪咕H5v2.4',
  fetch: function () {
    var _fetch29 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37(songmid, quality) {
      var musicInfo,
        toneFlag,
        guess,
        hasRealContentId,
        ids,
        _args38 = arguments,
        _t5;
      return _regenerator().w(function (_context38) {
        while (1) switch (_context38.p = _context38.n) {
          case 0:
            musicInfo = _args38.length > 2 && _args38[2] !== undefined ? _args38[2] : {};
            if (!(!MIGU_H5V24_BASE || !MIGU_H5V24_TOKEN)) {
              _context38.n = 1;
              break;
            }
            throw new Error('自建咪咕H5v2.4: 未配置接口');
          case 1:
            toneFlag = MG_TONE_FLAG_MAP[quality] || 'PQ'; // 优先用 musicInfo 自带的真实 contentId；失败则走搜索解析兜底
            guess = getMiguContentIds(musicInfo, songmid);
            hasRealContentId = !!(musicInfo.contentId || musicInfo.content_id || musicInfo.contentid);
            if (!(hasRealContentId && guess.contentId && guess.copyrightId)) {
              _context38.n = 5;
              break;
            }
            _context38.p = 2;
            _context38.n = 3;
            return miguFetchH5v24(guess, toneFlag);
          case 3:
            return _context38.a(2, _context38.v);
          case 4:
            _context38.p = 4;
            _t5 = _context38.v;
          case 5:
            _context38.n = 6;
            return resolveMiguIds(musicInfo, songmid);
          case 6:
            ids = _context38.v;
            return _context38.a(2, miguFetchH5v24(ids, toneFlag));
        }
      }, _callee37, null, [[2, 4]]);
    }));
    function fetch(_x72, _x73) {
      return _fetch29.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Migu直接源',
  fetch: function () {
    var _fetch30 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38(songmid, quality) {
      var musicInfo,
        level,
        ids,
        copyrightId,
        res,
        d,
        play,
        _args39 = arguments;
      return _regenerator().w(function (_context39) {
        while (1) switch (_context39.n) {
          case 0:
            musicInfo = _args39.length > 2 && _args39[2] !== undefined ? _args39[2] : {};
            level = MG_TONE_FLAG_MAP[quality] || 'PQ';
            ids = getMiguContentIds(musicInfo, songmid);
            copyrightId = ids.copyrightId || songmid;
            _context39.n = 1;
            return httpFetch('https://music.migu.cn/v3/api/music/audioPlayer/getPlayInfo?copyrightId=' + encodeURIComponent(copyrightId) + '&type=1&level=' + level, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Referer: 'https://music.migu.cn/'
              }
            });
          case 1:
            res = _context39.v;
            d = res.body;
            play = extractMiguUrl(d);
            if (!(play && !isMiguInvalidUrl(play))) {
              _context39.n = 2;
              break;
            }
            return _context39.a(2, play);
          case 2:
            throw new Error('Migu直接源: 无数据');
          case 3:
            return _context39.a(2);
        }
      }, _callee38);
    }));
    function fetch(_x74, _x75) {
      return _fetch30.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Migu API',
  fetch: function () {
    var _fetch31 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39(songmid, quality) {
      var musicInfo,
        qualityParam,
        ids,
        copyrightId,
        res,
        d,
        play,
        _args40 = arguments;
      return _regenerator().w(function (_context40) {
        while (1) switch (_context40.n) {
          case 0:
            musicInfo = _args40.length > 2 && _args40[2] !== undefined ? _args40[2] : {};
            qualityParam = MG_TONE_FLAG_MAP[quality] || 'PQ';
            ids = getMiguContentIds(musicInfo, songmid);
            copyrightId = ids.copyrightId || songmid;
            _context40.n = 1;
            return httpFetch('https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.2?copyrightId=' + encodeURIComponent(copyrightId) + '&quality=' + qualityParam, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json',
                Referer: 'https://app.c.nf.migu.cn/'
              }
            });
          case 1:
            res = _context40.v;
            d = res.body;
            play = extractMiguUrl(d);
            if (!(play && !isMiguInvalidUrl(play))) {
              _context40.n = 2;
              break;
            }
            return _context40.a(2, play);
          case 2:
            throw new Error('Migu API: ' + (d && (d.info || d.msg) || '无数据'));
          case 3:
            return _context40.a(2);
        }
      }, _callee39);
    }));
    function fetch(_x76, _x77) {
      return _fetch31.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch32 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40(songmid, quality) {
      return _regenerator().w(function (_context41) {
        while (1) switch (_context41.n) {
          case 0:
            return _context41.a(2, getHywUrl('mg', songmid, quality));
        }
      }, _callee40);
    }));
    function fetch(_x78, _x79) {
      return _fetch32.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海咪咕',
  fetch: function () {
    var _fetch33 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee41(songmid, quality) {
      return _regenerator().w(function (_context42) {
        while (1) switch (_context42.n) {
          case 0:
            return _context42.a(2, getXinghaiUrl('migu', {
              songmid,
              quality
            }));
        }
      }, _callee41);
    }));
    function fetch(_x80, _x81) {
      return _fetch33.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 歌曲 ID 提取与音质候选 ====================
var getSongIdBySource = function getSongIdBySource(source) {
  var musicInfo = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  if (source === 'kw') return getKwRid(musicInfo);
  if (source === 'kg') return musicInfo.hash || musicInfo.songmid || musicInfo.id || musicInfo.albumAudioId || '';
  if (source === 'mg') return musicInfo.copyrightId || musicInfo.copyright_id || musicInfo.contentId || musicInfo.songmid || musicInfo.id || musicInfo.hash || '';
  if (source === 'tx') return musicInfo.songmid || musicInfo.mediaMid || musicInfo.strMediaMid || musicInfo.id || musicInfo.hash || '';
  if (source === 'wy') return musicInfo.hash || musicInfo.songmid || musicInfo.id || ''; // LX 网易源 hash 即数字 id
  return musicInfo.hash || musicInfo.songmid || musicInfo.id || '';
};
var QUALITY_FALLBACK_ORDER = {
  tx: ['128k', '320k', 'flac', 'flac24bit'],
  wy: ['128k', '320k', 'flac', 'flac24bit'],
  kw: ['128k', '320k', 'flac', 'flac24bit'],
  kg: ['128k', '320k', 'flac', 'flac24bit'],
  mg: ['128k', '320k', 'flac', 'flac24bit']
};
var uniq = function uniq(arr) {
  var list = [];
  var _iterator5 = _createForOfIteratorHelper(arr),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var item = _step5.value;
      if (item && !list.includes(item)) list.push(item);
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  return list;
};
var getQualityCandidates = function getQualityCandidates(source, requestedQuality) {
  var supported = MUSIC_QUALITY[source] || [LOWEST_QUALITY];
  var base = QUALITY_FALLBACK_ORDER[source] || [LOWEST_QUALITY];
  var requested = supported.includes(requestedQuality) ? requestedQuality : LOWEST_QUALITY;
  // 网易云：无 Cookie 时优先普通音质，避免先请求会员高音质导致失败变慢
  if (source === 'wy' && !HAS_WY_COOKIE) requested = LOWEST_QUALITY;
  var candidates = uniq([requested, LOWEST_QUALITY].concat(base)).filter(function (q) {
    return supported.includes(q);
  });
  return candidates.length ? candidates : [supported[0] || LOWEST_QUALITY];
};

// ==================== 核心请求（缓存 + 分批并发兜底） ====================
var handleGetMusicUrl = /*#__PURE__*/function () {
  var _handleGetMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee43(source) {
    var musicInfo,
      quality,
      songId,
      name,
      singer,
      backends,
      qualityCandidates,
      errors,
      _iterator6,
      _step6,
      _loop2,
      _ret,
      _args45 = arguments,
      _t9;
    return _regenerator().w(function (_context45) {
      while (1) switch (_context45.p = _context45.n) {
        case 0:
          musicInfo = _args45.length > 1 && _args45[1] !== undefined ? _args45[1] : {};
          quality = _args45.length > 2 && _args45[2] !== undefined ? _args45[2] : LOWEST_QUALITY;
          songId = getSongIdBySource(source, musicInfo);
          if (!songId && source === 'mg') {
            // 咪咕兜底：musicInfo 缺少 ID 时允许纯搜索解析（按歌名+歌手）
            name = musicInfo.name || musicInfo.songName || musicInfo.title || '';
            singer = musicInfo.singer || musicInfo.artist || musicInfo.author || '';
            if ((name + singer).trim()) songId = 'search:' + name + ' ' + singer;
          }
          if (songId) {
            _context45.n = 1;
            break;
          }
          throw new Error('无法获取歌曲ID');
        case 1:
          backends = {
            tx: TX_BACKENDS,
            wy: WY_BACKENDS,
            kw: KW_BACKENDS,
            kg: KG_BACKENDS,
            mg: MG_BACKENDS
          }[source];
          if (!(!backends || !backends.length)) {
            _context45.n = 2;
            break;
          }
          throw new Error('未知音源或没有可用后端: ' + source);
        case 2:
          qualityCandidates = getQualityCandidates(source, quality);
          errors = [];
          _iterator6 = _createForOfIteratorHelper(qualityCandidates);
          _context45.p = 3;
          _loop2 = /*#__PURE__*/_regenerator().m(function _loop2() {
            var targetQuality, cacheKey, cached, result, _iterator7, _step7, backend, url, clean, _t6, _t7, _t8;
            return _regenerator().w(function (_context44) {
              while (1) switch (_context44.p = _context44.n) {
                case 0:
                  targetQuality = _step6.value;
                  cacheKey = buildCacheKey(source, songId, targetQuality);
                  cached = getCachedUrl(cacheKey);
                  if (!cached) {
                    _context44.n = 1;
                    break;
                  }
                  console.log('[新星澜] 缓存命中: ' + source + ' ' + songId + ' ' + targetQuality);
                  return _context44.a(2, {
                    v: cached
                  });
                case 1:
                  _context44.p = 1;
                  _context44.n = 2;
                  return promiseAny(backends.slice(0, 2).map(/*#__PURE__*/function () {
                    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee42(backend) {
                      var url;
                      return _regenerator().w(function (_context43) {
                        while (1) switch (_context43.n) {
                          case 0:
                            _context43.n = 1;
                            return backend.fetch(songId, targetQuality, musicInfo);
                          case 1:
                            url = _context43.v;
                            if (!isPlayableUrl(url, source)) {
                              _context43.n = 2;
                              break;
                            }
                            return _context43.a(2, normalizeUrl(url));
                          case 2:
                            throw new Error(backend.name + ' 返回无效URL');
                          case 3:
                            return _context43.a(2);
                        }
                      }, _callee42);
                    }));
                    return function (_x83) {
                      return _ref.apply(this, arguments);
                    };
                  }()));
                case 2:
                  result = _context44.v;
                  setCachedUrl(cacheKey, normalizeUrl(result));
                  return _context44.a(2, {
                    v: normalizeUrl(result)
                  });
                case 3:
                  _context44.p = 3;
                  _t6 = _context44.v;
                  if (_t6 && _t6.message) errors.push(targetQuality + ' 梯队1: ' + _t6.message);
                  // 第二梯队：剩余后端顺序尝试（按 2026-11 实测可用性排序）
                  _iterator7 = _createForOfIteratorHelper(backends.slice(2));
                  _context44.p = 4;
                  _iterator7.s();
                case 5:
                  if ((_step7 = _iterator7.n()).done) {
                    _context44.n = 11;
                    break;
                  }
                  backend = _step7.value;
                  _context44.p = 6;
                  _context44.n = 7;
                  return backend.fetch(songId, targetQuality, musicInfo);
                case 7:
                  url = _context44.v;
                  if (!isPlayableUrl(url, source)) {
                    _context44.n = 8;
                    break;
                  }
                  clean = normalizeUrl(url);
                  setCachedUrl(cacheKey, clean);
                  return _context44.a(2, {
                    v: clean
                  });
                case 8:
                  errors.push(targetQuality + ' ' + backend.name + ': 返回无效URL');
                  _context44.n = 10;
                  break;
                case 9:
                  _context44.p = 9;
                  _t7 = _context44.v;
                  errors.push(targetQuality + ' ' + backend.name + ': ' + (_t7 && _t7.message || _t7));
                case 10:
                  _context44.n = 5;
                  break;
                case 11:
                  _context44.n = 13;
                  break;
                case 12:
                  _context44.p = 12;
                  _t8 = _context44.v;
                  _iterator7.e(_t8);
                case 13:
                  _context44.p = 13;
                  _iterator7.f();
                  return _context44.f(13);
                case 14:
                  return _context44.a(2);
              }
            }, _loop2, null, [[6, 9], [4, 12, 13, 14], [1, 3]]);
          });
          _iterator6.s();
        case 4:
          if ((_step6 = _iterator6.n()).done) {
            _context45.n = 7;
            break;
          }
          return _context45.d(_regeneratorValues(_loop2()), 5);
        case 5:
          _ret = _context45.v;
          if (!_ret) {
            _context45.n = 6;
            break;
          }
          return _context45.a(2, _ret.v);
        case 6:
          _context45.n = 4;
          break;
        case 7:
          _context45.n = 9;
          break;
        case 8:
          _context45.p = 8;
          _t9 = _context45.v;
          _iterator6.e(_t9);
        case 9:
          _context45.p = 9;
          _iterator6.f();
          return _context45.f(9);
        case 10:
          throw new Error('所有后端均失败，已尝试音质：' + qualityCandidates.join(', ') + '\n' + errors.join('\n'));
        case 11:
          return _context45.a(2);
      }
    }, _callee43, null, [[3, 8, 9, 10]]);
  }));
  function handleGetMusicUrl(_x82) {
    return _handleGetMusicUrl.apply(this, arguments);
  }
  return handleGetMusicUrl;
}();

// ==================== 事件注册 ====================
on(EVENT_NAMES.request, function (_ref2) {
  var action = _ref2.action,
    source = _ref2.source,
    info = _ref2.info;
  switch (action) {
    case 'musicUrl':
      return handleGetMusicUrl(source, info.musicInfo, info.type).then(function (url) {
        return Promise.resolve(url);
      }).catch(function (err) {
        return Promise.reject(err);
      });
    default:
      return Promise.reject(new Error('action not support: ' + action));
  }
});

// ==================== 初始化 ====================
var musicSources = {};
var SOURCE_NAME_MAP = {
  tx: 'QQ音乐',
  wy: '网易云音乐',
  kw: '酷我音乐',
  kg: '酷狗音乐',
  mg: '咪咕音乐'
};
MUSIC_SOURCE.forEach(function (item) {
  musicSources[item] = {
    name: SOURCE_NAME_MAP[item] || item,
    type: 'music',
    actions: ['musicUrl'],
    qualitys: MUSIC_QUALITY[item]
  };
});
send(EVENT_NAMES.inited, {
  openDevTools: false,
  sources: musicSources
});
console.log('[新星澜] v0.0.14 音乐源已加载完成 (' + (env || 'unknown') + ')');
console.log('[新星澜] 平台: ' + MUSIC_SOURCE.join(', '));
console.log('[新星澜] QQ后端数: ' + TX_BACKENDS.length + ' | 网易: ' + WY_BACKENDS.length + ' | 酷我: ' + KW_BACKENDS.length + ' | 酷狗: ' + KG_BACKENDS.length + ' | 咪咕: ' + MG_BACKENDS.length);