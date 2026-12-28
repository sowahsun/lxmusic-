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

function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/*!
 * @name         星海音乐源
 * @description  GDAPI | 聚合 | ChKSz API | 全平台支持 24bit FLAC；QQ 音源部分时段不可用（会尽量维持）｜建议与反馈：https://yy.kxwa.top/survey.php?k=192ee708d4721bc9077f8f1738296c1b
 * @version      v3.2.23
 * @author       万去了了 / 科学大魔王
 * @homepage     https://zddyr.top/
 * @see          http://gc.kxwa.top/
 * @lastUpdate   2026-12-07
 * @update       旧域名已被注册局封禁（原因不详，暂未收到邮件通知），必须更新到本版才能继续使用；如仍失败请加 QQ 群 1137764231
 * @qqgroup      1137764231（星海音乐 & 科网技术交流群）
 * @license      仅供学习交流，请支持正版
 */

var _globalThis$lx = globalThis.lx,
  EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
  request = _globalThis$lx.request,
  on = _globalThis$lx.on,
  send = _globalThis$lx.send,
  env = _globalThis$lx.env;

// ==================== 用户配置区域 ====================
var KW_DECRYPT_PROXY = {
  url: '',
  allowEncryptedLossless: false,
  urlParamName: 'url',
  ekeyParamName: 'ekey'
};
var CHKSZ_CONFIG = {
  apikey: '',
  enableNetease: true,
  enableQQ: true
};

// 卡密：预留（暂不启用）
var LICENSE_CONFIG = {
  code: ''
};
// ====================================================

var URL_CONFIG = {
  domains: {
    primary: 'yy.kxwa.top',
    // 主 API（旧域名被注册局封禁，统一走这个）
    middle: 'yy.kxwa.top',
    // 兼容字段：与主域名一致（不再使用旧域名）
    backup: 'yy.kxwa.top',
    // 备用：与主一致
    gdStudio: 'music-api.gdstudio.xyz',
    chkszNew: 'api.chksz.com'
  },
  paths: {
    backend: '/lx/api/',
    version: '/lx/versionh2.php',
    update: '/lx/vers.php',
    ip: '/ip.php',
    gdApi: '/api.php',
    chkszNetease: '/api/163_music',
    chkszQQ: '/api/qq_music'
  },
  gdParams: 'use_xbridge3=true&loader_name=forest&need_sec_link=1&sec_link_scene=im&theme=light'
};
var buildUrl = function buildUrl(domainKey, pathKey) {
  var extraQuery = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
  var domain = URL_CONFIG.domains[domainKey];
  var path = URL_CONFIG.paths[pathKey];
  if (!domain || !path) throw new Error(`URL配置错误: ${domainKey} / ${pathKey}`);
  var url = `https://${domain}${path}`;
  if (extraQuery) {
    if (extraQuery.startsWith('&') && !path.includes('?')) {
      url += '?' + extraQuery.substring(1);
    } else {
      url += extraQuery;
    }
  }
  return url;
};

// 主域名在部分地区会被 DNS 污染/拦截：网络失败或 5xx 时自动切到备用域名重试一次。
// 只作用于主 API 域名的请求，第三方接口（GD / ChkSz）不受影响。
// 自有 API 域名：统一走 yy.kxwa.top（旧域名已被注册局封禁，回退列表自动去重）
// 触发条件：网络错误 / 无响应 / 5xx；第三方接口（GD / ChkSz）不参与。
var API_HOSTS = Array.from(new Set([URL_CONFIG.domains.primary, URL_CONFIG.domains.middle, URL_CONFIG.domains.backup]));

/** 按 URL 当前所在级别，生成「本级 + 后面所有兜底级别」的尝试序列 */
var fallbackChain = function fallbackChain(url) {
  var idx = API_HOSTS.findIndex(function (h) {
    return h && url.includes(h);
  });
  if (idx < 0) return [url];
  var host = API_HOSTS[idx];
  return API_HOSTS.slice(idx).map(function (h) {
    return url.replace(host, h);
  });
};
var requestWithFallback = function requestWithFallback(url, options, callback) {
  var chain = _toConsumableArray(new Set(fallbackChain(url))).filter(Boolean);
  if (chain.length <= 1) return request(url, options, callback);
  var _tryAt = function tryAt(i) {
    request(chain[i], options, function (err, resp) {
      var failed = !!err || !resp || typeof resp.statusCode === 'number' && resp.statusCode >= 500;
      if (!failed || i + 1 >= chain.length) return callback(err, resp);
      _tryAt(i + 1);
    });
  };
  _tryAt(0);
};
var SCRIPT_VERSION = 'v3.2.23';
var SCRIPT_NAME = 'XingHaiMusicSource';
var SOURCE_MAP = {
  tx: 'qq',
  mg: 'migu',
  kw: 'kw',
  kg: 'kg',
  qs: 'qs'
};
var PLATFORM_NAMES = {
  wy: '网易云音乐',
  tx: 'QQ音乐',
  kw: '酷我音乐',
  kg: '酷狗音乐',
  mg: '咪咕音乐',
  qs: '汽水音乐'
};
var MUSIC_QUALITIES = {
  wy: ['128k', '320k', 'flac', 'hires', 'atmos', 'master'],
  tx: ['128k', '192k', '320k', 'flac', 'hires', 'atmos', 'atmos_plus', 'master'],
  // 上游没有真母带：master / hires 与 flac 拿到的是同一个文件（16bit/44.1kHz），
  // 有全景声资源的曲子还会给 4 声道有损 Ogg，兼容性反而更差。最高只留无损。
  kw: ['128k', '320k', 'flac'],
  kg: ['128k', '320k', 'flac', 'hires', 'atmos', 'master'],
  mg: ['128k', '320k', 'flac'],
  qs: ['128k', '320k', 'flac', 'spatial', 'hires']
};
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
var GD_BR_MAP = {
  '128k': '128',
  '320k': '320',
  'flac': '740',
  'hires': '999'
};
var GD_SUPPORTED_QUALITIES = new Set(['128k', '320k', 'flac', 'hires']);
var TOKEN_TTL = 4 * 60 * 1000; // 服务端有效期 5 分钟，本地提前 1 分钟换新，避开边界过期

var userIp = null;
var userToken = '';
var tokenTimestamp = 0;
var clientHeader = '';
var deviceId = '';
var availablePlatforms = [];
var extraCache = new Map();

// -------------------- 工具函数 --------------------
function isBuffer(obj) {
  return obj && _typeof(obj) === 'object' && (typeof Buffer !== 'undefined' && Buffer.isBuffer(obj) || typeof obj.constructor === 'function' && obj.constructor.name === 'Buffer');
}
function safeParseBody(body) {
  if (typeof body === 'string') {
    var trimmed = body.trim();
    if (/^[{["]/.test(trimmed)) {
      try {
        return JSON.parse(trimmed);
      } catch (e) {}
    }
    return body;
  }
  if (_typeof(body) === 'object' && body !== null) {
    try {
      if (typeof body.toString === 'function' && body.toString() !== '[object Object]') body = body.toString('utf-8');
    } catch (e) {}
    if (_typeof(body) === 'object' && !isBuffer(body)) return body;
  }
  try {
    if (isBuffer(body)) {
      var _globalThis$lx2;
      if ((_globalThis$lx2 = globalThis.lx) !== null && _globalThis$lx2 !== void 0 && (_globalThis$lx2 = _globalThis$lx2.utils) !== null && _globalThis$lx2 !== void 0 && (_globalThis$lx2 = _globalThis$lx2.buffer) !== null && _globalThis$lx2 !== void 0 && _globalThis$lx2.bufToString) body = globalThis.lx.utils.buffer.bufToString(body, 'utf-8');else if (typeof Buffer !== 'undefined') body = Buffer.from(body).toString('utf-8');else body = String(body);
    }
  } catch (e) {}
  if (typeof body === 'string') {
    var _trimmed = body.trim();
    if (/^[{["]/.test(_trimmed)) {
      try {
        return JSON.parse(_trimmed);
      } catch (e) {}
    }
  }
  return body;
}
function safeBase64Encode(str) {
  try {
    var _globalThis$lx3;
    if ((_globalThis$lx3 = globalThis.lx) !== null && _globalThis$lx3 !== void 0 && (_globalThis$lx3 = _globalThis$lx3.utils) !== null && _globalThis$lx3 !== void 0 && (_globalThis$lx3 = _globalThis$lx3.buffer) !== null && _globalThis$lx3 !== void 0 && _globalThis$lx3.from) {
      var buf = globalThis.lx.utils.buffer.from(str, 'utf-8');
      return globalThis.lx.utils.buffer.bufToString(buf, 'base64');
    }
    if (typeof Buffer !== 'undefined') return Buffer.from(str, 'utf-8').toString('base64');
    return btoa(unescape(encodeURIComponent(str)));
  } catch (e) {
    return str;
  }
}
function simpleGetQueryParam(url, key) {
  if (typeof url !== 'string' || !url) return null;
  var qIdx = url.indexOf('?');
  if (qIdx < 0) return null;
  var query = url.substring(qIdx + 1);
  var hashIdx = query.indexOf('#');
  if (hashIdx >= 0) query = query.substring(0, hashIdx);
  var pairs = query.split('&');
  var _iterator = _createForOfIteratorHelper(pairs),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var p = _step.value;
      var eq = p.indexOf('=');
      if (eq < 0) continue;
      if (p.substring(0, eq) === key) {
        try {
          return decodeURIComponent(p.substring(eq + 1));
        } catch (e) {
          return p.substring(eq + 1);
        }
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return null;
}
function generateDeviceId() {
  return 'lx-online-' + Math.random().toString(36).substring(2, 8) + Date.now().toString(36).slice(-4);
}
function buildClientHeader() {
  var deviceType = 'unknown';
  try {
    var p = ((env === null || env === void 0 ? void 0 : env.platform) || '').toLowerCase();
    if (p.includes('android')) deviceType = 'Android';else if (p.includes('ios')) deviceType = 'iOS';else if (p.includes('win')) deviceType = 'Windows';else if (p.includes('mac')) deviceType = 'macOS';else if (p.includes('linux')) deviceType = 'Linux';
  } catch (e) {}
  return `${SCRIPT_NAME}/${SCRIPT_VERSION} (${deviceType})`;
}

// 令牌只能由服务器签发（/lx/api/token.php）。
// 以前是本地拼一段 base64 就当令牌，服务端从 2026-11 起不再承认这种自签令牌，
// 必须拿服务器用私有密钥签出的 xh3. 令牌，否则一律 403。
var tokenPromise = null;
function fetchServerToken() {
  if (!deviceId) deviceId = generateDeviceId();
  var url = `${buildUrl('primary', 'backend')}token.php?device_id=${encodeURIComponent(deviceId)}`;
  return new Promise(function (resolve) {
    requestWithFallback(url, {
      method: 'GET',
      timeout: 6000,
      headers: {
        'User-Agent': 'lx-music',
        'X-Client': clientHeader || 'LX-Music-Mobile'
      }
    }, function (err, resp) {
      if (err) return resolve('');
      try {
        var b = safeParseBody(resp.body);
        var tk = b && b.data && b.data.token;
        resolve(typeof tk === 'string' ? tk : '');
      } catch (e) {
        resolve('');
      }
    });
  });
}
function ensureTokenFresh() {
  return _ensureTokenFresh.apply(this, arguments);
}
function _ensureTokenFresh() {
  _ensureTokenFresh = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
    var force,
      tk,
      _args4 = arguments,
      _t;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          force = _args4.length > 0 && _args4[0] !== undefined ? _args4[0] : false;
          if (!(!force && userToken && Date.now() - tokenTimestamp <= TOKEN_TTL)) {
            _context4.n = 1;
            break;
          }
          return _context4.a(2);
        case 1:
          if (!tokenPromise) tokenPromise = fetchServerToken();
          tk = '';
          _context4.p = 2;
          _context4.n = 3;
          return tokenPromise;
        case 3:
          tk = _context4.v;
          _context4.n = 5;
          break;
        case 4:
          _context4.p = 4;
          _t = _context4.v;
          tk = '';
        case 5:
          tokenPromise = null;
          if (tk) {
            userToken = tk;
            tokenTimestamp = Date.now();
          }
        case 6:
          return _context4.a(2);
      }
    }, _callee4, null, [[2, 4]]);
  }));
  return _ensureTokenFresh.apply(this, arguments);
} // 服务端判定令牌不可用（过期 / 换网导致 IP 不符 / 非服务器签发）时刷新一次重试
function needRefreshToken(resp) {
  var a = resp && resp.body && resp.body.auth;
  if (!a) return false;
  if (a.tk_mismatch === true) return true;
  if (a.device_id === 'untrusted-token' || a.tk_error) return true;
  return false;
}

// 所有请求都必须带服务器签发的令牌。
// 拿不到令牌就不发请求 —— 没有令牌的请求服务端一律按未授权处理，
// 与其发出去被拒，不如把原因直接抛给上层。
var _httpFetch = /*#__PURE__*/function () {
  var _httpFetch2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(url) {
    var options,
      retried,
      headers,
      code,
      out,
      _args = arguments;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          options = _args.length > 1 && _args[1] !== undefined ? _args[1] : {};
          retried = _args.length > 2 && _args[2] !== undefined ? _args[2] : false;
          _context.n = 1;
          return ensureTokenFresh();
        case 1:
          if (userToken) {
            _context.n = 2;
            break;
          }
          throw new Error('获取服务器令牌失败，请检查网络后重试');
        case 2:
          headers = _objectSpread({}, options.headers || {});
          headers['X-Token'] = userToken;
          if (clientHeader) headers['X-Client'] = clientHeader;
          code = (LICENSE_CONFIG.code || '').trim();
          if (code) headers['X-License'] = code;
          if (!headers['User-Agent']) headers['User-Agent'] = 'lx-music';
          _context.n = 3;
          return new Promise(function (resolve, reject) {
            requestWithFallback(url, _objectSpread(_objectSpread({}, options), {}, {
              headers
            }), function (err, resp) {
              if (err) return reject(err);
              resolve({
                body: safeParseBody(resp.body),
                statusCode: resp.statusCode,
                headers: resp.headers || {}
              });
            });
          });
        case 3:
          out = _context.v;
          if (!(!retried && needRefreshToken(out))) {
            _context.n = 5;
            break;
          }
          userToken = '';
          tokenTimestamp = 0;
          tokenPromise = null;
          _context.n = 4;
          return ensureTokenFresh(true);
        case 4:
          return _context.a(2, _httpFetch(url, options, true));
        case 5:
          return _context.a(2, out);
      }
    }, _callee);
  }));
  function httpFetch(_x) {
    return _httpFetch2.apply(this, arguments);
  }
  return httpFetch;
}();
function mapQuality(target, avail) {
  var pm = {
    '臻品母带': 'jymaster',
    '臻品音质2.0': 'sky',
    '臻品音质AI': 'jyeffect',
    '臻品音质': 'jyeffect',
    'Hires 无损24-Bit': 'hires',
    'Hi-Res': 'hires',
    'FLAC': 'flac',
    '320k': '320k',
    '192k': '192k',
    '128k': '128k',
    '空间音频': 'spatial',
    'Spatial': 'spatial'
  };
  if (avail.includes(target)) return target;
  var m = pm[target];
  if (m && avail.includes(m)) return m;
  var order = ['jymaster', 'sky', 'jyeffect', 'hires', 'flac24bit', 'spatial', 'master', 'flac', '320k', '192k', '128k'];
  for (var _i = 0, _order = order; _i < _order.length; _i++) {
    var q = _order[_i];
    if (avail.includes(q)) return q;
  }
  return avail[0] || '128k';
}

// -------------------- 酷我加密链接处理 --------------------
function processKwEncryptedUrl(data, source) {
  if (source !== 'kw' || !KW_DECRYPT_PROXY.allowEncryptedLossless) {
    return (data === null || data === void 0 ? void 0 : data.url) || '';
  }
  var ekey = null;
  if (data !== null && data !== void 0 && data.ekey) {
    ekey = typeof data.ekey === 'string' ? data.ekey.trim() : String(data.ekey).trim();
  }
  if (!ekey && data !== null && data !== void 0 && data.url && typeof data.url === 'string') {
    ekey = simpleGetQueryParam(data.url, 'ekey');
  }
  if (!ekey || !KW_DECRYPT_PROXY.url) {
    return (data === null || data === void 0 ? void 0 : data.url) || '';
  }
  var rawUrl = typeof data.url === 'string' ? data.url : String(data.url);
  try {
    return `${KW_DECRYPT_PROXY.url}?${KW_DECRYPT_PROXY.urlParamName}=${encodeURIComponent(rawUrl)}&${KW_DECRYPT_PROXY.ekeyParamName}=${encodeURIComponent(ekey)}`;
  } catch (e) {
    return rawUrl;
  }
}

// -------------------- 网络接口 --------------------
function fetchIp() {
  return _fetchIp.apply(this, arguments);
}
function _fetchIp() {
  _fetchIp = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    var _r$body, r, _t2;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          _context5.p = 0;
          _context5.n = 1;
          return _httpFetch(buildUrl('primary', 'ip'), {
            timeout: 3000
          });
        case 1:
          r = _context5.v;
          if ((_r$body = r.body) !== null && _r$body !== void 0 && _r$body.ip) {
            userIp = r.body.ip;
          }
          _context5.n = 3;
          break;
        case 2:
          _context5.p = 2;
          _t2 = _context5.v;
        case 3:
          return _context5.a(2);
      }
    }, _callee5, null, [[0, 2]]);
  }));
  return _fetchIp.apply(this, arguments);
}
function getWyChkszUrl(_x2, _x3) {
  return _getWyChkszUrl.apply(this, arguments);
}
function _getWyChkszUrl() {
  _getWyChkszUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(id, quality) {
    var _resp$body$data;
    var level, url, resp, _resp$body;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          level = CHKSZ_NETEASE_LEVEL_MAP[quality];
          if (level) {
            _context6.n = 1;
            break;
          }
          throw new Error('chksz不支持该品质');
        case 1:
          url = `https://${URL_CONFIG.domains.chkszNew}${URL_CONFIG.paths.chkszNetease}?id=${id}&level=${level}&apikey=${encodeURIComponent(CHKSZ_CONFIG.apikey)}`;
          _context6.n = 2;
          return _httpFetch(url, {
            headers: {
              'User-Agent': 'LX-Music-Mobile'
            },
            timeout: 8000
          });
        case 2:
          resp = _context6.v;
          if (!(resp.statusCode !== 200 || resp.body.code !== 200 || !((_resp$body$data = resp.body.data) !== null && _resp$body$data !== void 0 && _resp$body$data.url))) {
            _context6.n = 3;
            break;
          }
          throw new Error(`chksz网易失败(${resp.statusCode}): ${((_resp$body = resp.body) === null || _resp$body === void 0 ? void 0 : _resp$body.msg) || '未返回url'}`);
        case 3:
          return _context6.a(2, {
            url: resp.body.data.url,
            lyric: null,
            cover: resp.body.data.picUrl || null
          });
      }
    }, _callee6);
  }));
  return _getWyChkszUrl.apply(this, arguments);
}
function getTxChkszUrl(_x4, _x5) {
  return _getTxChkszUrl.apply(this, arguments);
}
function _getTxChkszUrl() {
  _getTxChkszUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(musicInfo, quality) {
    var size, mid, url, resp, _resp$body2;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          size = CHKSZ_QQ_SIZE_MAP[quality];
          if (size) {
            _context7.n = 1;
            break;
          }
          throw new Error('chksz不支持该品质');
        case 1:
          mid = musicInfo.songmid || musicInfo.id;
          if (mid) {
            _context7.n = 2;
            break;
          }
          throw new Error('缺少QQ mid');
        case 2:
          url = `https://${URL_CONFIG.domains.chkszNew}${URL_CONFIG.paths.chkszQQ}?mid=${mid}&size=${size}&type=json&apikey=${encodeURIComponent(CHKSZ_CONFIG.apikey)}`;
          _context7.n = 3;
          return _httpFetch(url, {
            headers: {
              'User-Agent': 'LX-Music-Mobile'
            },
            timeout: 8000
          });
        case 3:
          resp = _context7.v;
          if (!(resp.statusCode !== 200 || resp.body.code !== 200 || !resp.body.url)) {
            _context7.n = 4;
            break;
          }
          throw new Error(`chksz QQ失败(${resp.statusCode}): ${((_resp$body2 = resp.body) === null || _resp$body2 === void 0 ? void 0 : _resp$body2.msg) || '未返回url'}`);
        case 4:
          return _context7.a(2, {
            url: resp.body.url,
            lyric: resp.body.lrc || null,
            cover: resp.body.cover || null
          });
      }
    }, _callee7);
  }));
  return _getTxChkszUrl.apply(this, arguments);
}
function getWyGDUrl(_x6, _x7) {
  return _getWyGDUrl.apply(this, arguments);
}
function _getWyGDUrl() {
  _getWyGDUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(id, q) {
    var br, url, resp, fallbackUrl;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          br = GD_BR_MAP[q] || '320';
          url = buildUrl('gdStudio', 'gdApi', `&${URL_CONFIG.gdParams}&types=url&source=netease&id=${id}&br=${br}`);
          _context8.n = 1;
          return _httpFetch(url, {
            headers: {
              'User-Agent': 'LX-Music-Mobile'
            },
            timeout: 8000
          });
        case 1:
          resp = _context8.v;
          if (!(q === 'hires' && (resp.statusCode !== 200 || !resp.body.url))) {
            _context8.n = 3;
            break;
          }
          fallbackUrl = buildUrl('gdStudio', 'gdApi', `&${URL_CONFIG.gdParams}&types=url&source=netease&id=${id}&br=740`);
          _context8.n = 2;
          return _httpFetch(fallbackUrl, {
            headers: {
              'User-Agent': 'LX-Music-Mobile'
            },
            timeout: 8000
          });
        case 2:
          resp = _context8.v;
        case 3:
          if (!(resp.statusCode !== 200 || !resp.body.url)) {
            _context8.n = 4;
            break;
          }
          throw new Error(`GD接口状态${resp.statusCode}，未返回音频`);
        case 4:
          return _context8.a(2, {
            url: resp.body.url,
            lyric: null,
            cover: null
          });
      }
    }, _callee8);
  }));
  return _getWyGDUrl.apply(this, arguments);
} // 自建后端接口（通用）
function getUrlFromBackend(_x8, _x9, _x0) {
  return _getUrlFromBackend.apply(this, arguments);
}
function _getUrlFromBackend() {
  _getUrlFromBackend = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(source, musicInfo, quality) {
    var backendSource, baseUrl, params, _types$quality, types, query, url, resp, data, d, streamUrl, finalUrl;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          backendSource = SOURCE_MAP[source] || source;
          baseUrl = buildUrl('primary', 'backend');
          params = {};
          if (backendSource === 'kg') {
            types = musicInfo._types || {};
            params.source = 'kg';
            params.quality = quality || '';
            params.songmid = musicInfo.songmid || musicInfo.id || '';
            params.albumId = musicInfo.albumId || '';
            params.mainHash = musicInfo.hash || '';
            if ((_types$quality = types[quality]) !== null && _types$quality !== void 0 && _types$quality.hash) params.hash = types[quality].hash;
          } else {
            params.source = backendSource;
            params.name = musicInfo.name || '';
            params.singer = musicInfo.singer || '';
            params.songmid = musicInfo.songmid || musicInfo.id || '';
            params.interval = musicInfo.interval || '';
            params.albumName = musicInfo.albumName || musicInfo.album || '';
            params.quality = quality || '';
          }
          query = Object.keys(params).map(function (k) {
            return `${encodeURIComponent(k)}=${encodeURIComponent(params[k])}`;
          }).join('&');
          url = `${baseUrl}?${query}`;
          _context9.n = 1;
          return _httpFetch(url, {
            method: 'GET',
            timeout: 8000
          });
        case 1:
          resp = _context9.v;
          if (!(resp.statusCode !== 200)) {
            _context9.n = 2;
            break;
          }
          throw new Error(`后端接口状态${resp.statusCode}`);
        case 2:
          data = resp.body;
          if (!(data.code !== 200)) {
            _context9.n = 3;
            break;
          }
          throw new Error(data.msg || '后端无可用链接');
        case 3:
          if (!(backendSource === 'qs')) {
            _context9.n = 5;
            break;
          }
          d = data.data || {};
          streamUrl = d.url || '';
          if (streamUrl && d.key && !/[?&]key=/.test(streamUrl)) {
            streamUrl += (streamUrl.includes('?') ? '&' : '?') + 'key=' + encodeURIComponent(d.key);
          }
          if (!streamUrl) streamUrl = d.source_url || '';
          if (streamUrl) {
            _context9.n = 4;
            break;
          }
          throw new Error('汽水后端未返回流媒体链接');
        case 4:
          return _context9.a(2, {
            url: streamUrl,
            lyric: d.lyric || d.lrc || null,
            cover: d.cover || d.picture || d.album_pic || null
          });
        case 5:
          if (data.url) {
            _context9.n = 6;
            break;
          }
          throw new Error(data.msg || '后端无可用链接');
        case 6:
          finalUrl = processKwEncryptedUrl(data, backendSource);
          return _context9.a(2, {
            url: finalUrl,
            lyric: data.lrc || null,
            cover: data.picture || null
          });
      }
    }, _callee9);
  }));
  return _getUrlFromBackend.apply(this, arguments);
} // -------------------- 核心：获取音乐URL --------------------
function fetchMusicUrl(_x1, _x10, _x11) {
  return _fetchMusicUrl.apply(this, arguments);
}
function _fetchMusicUrl() {
  _fetchMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(source, musicInfo, quality) {
    var _ref5, _musicInfo$hash;
    var id, actualQuality, result, lastError, chkszEnabled, trimmedUrl, _t3, _t4, _t5, _t6, _t7, _t8, _t9, _t0;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          id = (_ref5 = (_musicInfo$hash = musicInfo.hash) !== null && _musicInfo$hash !== void 0 ? _musicInfo$hash : musicInfo.songmid) !== null && _ref5 !== void 0 ? _ref5 : musicInfo.id;
          if (id) {
            _context0.n = 1;
            break;
          }
          throw new Error('缺少 songId');
        case 1:
          actualQuality = mapQuality(quality, MUSIC_QUALITIES[source] || ['128k', '320k', 'flac']);
          if (source === 'kw' && !KW_DECRYPT_PROXY.allowEncryptedLossless) {
            actualQuality = mapQuality(quality, ['128k', '320k', 'flac']);
          }
          result = {
            url: '',
            lyric: null,
            cover: null
          };
          lastError = '';
          chkszEnabled = !!(CHKSZ_CONFIG.apikey && CHKSZ_CONFIG.apikey.trim()); // --- 酷我音乐 ---
          if (!(source === 'kw')) {
            _context0.n = 6;
            break;
          }
          _context0.p = 2;
          _context0.n = 3;
          return getUrlFromBackend('kw', musicInfo, actualQuality);
        case 3:
          result = _context0.v;
          _context0.n = 5;
          break;
        case 4:
          _context0.p = 4;
          _t3 = _context0.v;
          lastError = `酷我取链失败: ${_t3.message}`;
        case 5:
          _context0.n = 36;
          break;
        case 6:
          if (!(source === 'wy')) {
            _context0.n = 19;
            break;
          }
          if (!(chkszEnabled && CHKSZ_CONFIG.enableNetease)) {
            _context0.n = 10;
            break;
          }
          _context0.p = 7;
          _context0.n = 8;
          return getWyChkszUrl(id, actualQuality);
        case 8:
          result = _context0.v;
          _context0.n = 10;
          break;
        case 9:
          _context0.p = 9;
          _t4 = _context0.v;
          lastError = `chksz网易失败: ${_t4.message}`;
        case 10:
          if (result.url) {
            _context0.n = 14;
            break;
          }
          _context0.p = 11;
          _context0.n = 12;
          return getUrlFromBackend('wy', musicInfo, actualQuality);
        case 12:
          result = _context0.v;
          _context0.n = 14;
          break;
        case 13:
          _context0.p = 13;
          _t5 = _context0.v;
          lastError = `后端聚合失败: ${_t5.message}`;
        case 14:
          if (!(!result.url && GD_SUPPORTED_QUALITIES.has(actualQuality))) {
            _context0.n = 18;
            break;
          }
          _context0.p = 15;
          _context0.n = 16;
          return getWyGDUrl(id, actualQuality);
        case 16:
          result = _context0.v;
          _context0.n = 18;
          break;
        case 17:
          _context0.p = 17;
          _t6 = _context0.v;
          lastError = `GD接口失败: ${_t6.message}`;
        case 18:
          _context0.n = 36;
          break;
        case 19:
          if (!(source === 'tx')) {
            _context0.n = 28;
            break;
          }
          if (!(chkszEnabled && CHKSZ_CONFIG.enableQQ)) {
            _context0.n = 23;
            break;
          }
          _context0.p = 20;
          _context0.n = 21;
          return getTxChkszUrl(musicInfo, actualQuality);
        case 21:
          result = _context0.v;
          _context0.n = 23;
          break;
        case 22:
          _context0.p = 22;
          _t7 = _context0.v;
          lastError = `chksz QQ失败: ${_t7.message}`;
        case 23:
          if (result.url) {
            _context0.n = 27;
            break;
          }
          _context0.p = 24;
          _context0.n = 25;
          return getUrlFromBackend(source, musicInfo, actualQuality);
        case 25:
          result = _context0.v;
          _context0.n = 27;
          break;
        case 26:
          _context0.p = 26;
          _t8 = _context0.v;
          lastError = `后端失败: ${_t8.message}`;
        case 27:
          if (!result.url) {
            lastError = 'QQ 音乐音源部分时段不可用（上游接口收紧），会尽量维持；' + '建议优先使用网易云 / 酷狗 / 酷我 / 咪咕' + (lastError ? `｜${lastError}` : '');
          }
          _context0.n = 36;
          break;
        case 28:
          if (!(source === 'qs')) {
            _context0.n = 33;
            break;
          }
          _context0.p = 29;
          _context0.n = 30;
          return getUrlFromBackend('qs', musicInfo, actualQuality);
        case 30:
          result = _context0.v;
          _context0.n = 32;
          break;
        case 31:
          _context0.p = 31;
          _t9 = _context0.v;
          lastError = `汽水后端失败: ${_t9.message}`;
        case 32:
          _context0.n = 36;
          break;
        case 33:
          _context0.p = 33;
          _context0.n = 34;
          return getUrlFromBackend(source, musicInfo, actualQuality);
        case 34:
          result = _context0.v;
          _context0.n = 36;
          break;
        case 35:
          _context0.p = 35;
          _t0 = _context0.v;
          lastError = `后端失败: ${_t0.message}`;
        case 36:
          extraCache.set(id, {
            lyric: result.lyric,
            cover: result.cover
          });
          trimmedUrl = typeof result.url === 'string' ? result.url.trim() : '';
          if (!(typeof result.url !== 'string' || trimmedUrl.length < 1 || !trimmedUrl.match(/^https?:\/\//i))) {
            _context0.n = 37;
            break;
          }
          throw new Error(lastError || '获取播放链接失败');
        case 37:
          return _context0.a(2, trimmedUrl);
      }
    }, _callee0, null, [[33, 35], [29, 31], [24, 26], [20, 22], [15, 17], [11, 13], [7, 9], [2, 4]]);
  }));
  return _fetchMusicUrl.apply(this, arguments);
} // -------------------- 更新检查 --------------------
function checkUpdate() {
  return _checkUpdate.apply(this, arguments);
}
function _checkUpdate() {
  _checkUpdate = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
    var manualUpdateUrl, alertManual, resp, _t1;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          // 连不上更新服务时给用户一个明确提示，避免静默失败让人误以为已是最新。
          manualUpdateUrl = 'https://' + URL_CONFIG.domains.primary + URL_CONFIG.paths.update;
          alertManual = function alertManual() {
            try {
              send(EVENT_NAMES.updateAlert, {
                log: '无法连接到服务器，请手动查看更新',
                updateUrl: manualUpdateUrl
              });
            } catch (_) {}
          };
          _context1.p = 1;
          _context1.n = 2;
          return _httpFetch(buildUrl('primary', 'version') + '?ver=' + encodeURIComponent(SCRIPT_VERSION), {
            timeout: 5000
          });
        case 2:
          resp = _context1.v;
          if (resp.statusCode === 200 && resp.body && resp.body.update_url) {
            send(EVENT_NAMES.updateAlert, {
              log: resp.body.changelog || resp.body.message || `发现新版本 ${resp.body.version || ''}`,
              updateUrl: resp.body.update_url
            });
          } else if (resp.statusCode !== 200) {
            // 服务返回异常状态（5xx 等），同样视为更新服务不可用
            alertManual();
          }
          _context1.n = 4;
          break;
        case 3:
          _context1.p = 3;
          _t1 = _context1.v;
          // 网络层连不上（DNS / 超时 / 拿不到令牌）时提示手动查看更新
          alertManual();
        case 4:
          return _context1.a(2);
      }
    }, _callee1, null, [[1, 3]]);
  }));
  return _checkUpdate.apply(this, arguments);
} // -------------------- 启动连通性自检 --------------------
// 启动时并行探测配置里的所有域名，把状态/耗时直接打到日志，方便排查 DNS 与网络问题。
// 用裸 request（不带令牌），只测连通性；成功失败都不影响插件初始化。
function probeDomains() {
  return _probeDomains.apply(this, arguments);
}
function _probeDomains() {
  _probeDomains = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
    var entries, tasks, _t10;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.p = _context10.n) {
        case 0:
          entries = Object.keys(URL_CONFIG.domains).map(function (key) {
            return [key, URL_CONFIG.domains[key]];
          });
          tasks = entries.map(function (_ref6) {
            var _ref7 = _slicedToArray(_ref6, 2),
              key = _ref7[0],
              host = _ref7[1];
            return new Promise(function (resolve) {
              var url = `https://${host}/`;
              var t0 = Date.now();
              var done = false;
              var timer = null;
              var finish = function finish(line) {
                if (done) return;
                done = true;
                if (timer) {
                  try {
                    clearTimeout(timer);
                  } catch (e) {}
                }
                try {
                  console.log(line);
                } catch (e) {}
                resolve(line);
              };
              try {
                timer = setTimeout(function () {
                  return finish(`[星海连通性] ${key}(${host}): 超时(>3.5s)`);
                }, 3500);
              } catch (e) {}
              request(url, {
                method: 'GET',
                timeout: 3000,
                headers: {
                  'User-Agent': 'lx-music'
                }
              }, function (err, resp) {
                var ms = Date.now() - t0;
                if (err) return finish(`[星海连通性] ${key}(${host}): 失败 - ${err.message || err} (${ms}ms)`);
                finish(`[星海连通性] ${key}(${host}): HTTP ${resp && resp.statusCode} (${ms}ms)`);
              });
            });
          });
          _context10.p = 1;
          _context10.n = 2;
          return Promise.all(tasks);
        case 2:
          _context10.n = 4;
          break;
        case 3:
          _context10.p = 3;
          _t10 = _context10.v;
        case 4:
          return _context10.a(2);
      }
    }, _callee10, null, [[1, 3]]);
  }));
  return _probeDomains.apply(this, arguments);
} // -------------------- 事件处理 --------------------
on(EVENT_NAMES.request, /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(_ref) {
    var _ref3, _info$musicInfo$hash, _info$musicInfo, _info$musicInfo2, _info$musicInfo3;
    var action, source, info, id, cached;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          action = _ref.action, source = _ref.source, info = _ref.info;
          if (!(!source || !MUSIC_QUALITIES[source])) {
            _context2.n = 1;
            break;
          }
          throw new Error(`不支持的音乐源: ${source}`);
        case 1:
          if (!(action === 'musicUrl')) {
            _context2.n = 3;
            break;
          }
          if (!(!(info !== null && info !== void 0 && info.musicInfo) || !info.type)) {
            _context2.n = 2;
            break;
          }
          throw new Error('参数不完整');
        case 2:
          return _context2.a(2, fetchMusicUrl(source, info.musicInfo, info.type));
        case 3:
          id = (_ref3 = (_info$musicInfo$hash = info === null || info === void 0 || (_info$musicInfo = info.musicInfo) === null || _info$musicInfo === void 0 ? void 0 : _info$musicInfo.hash) !== null && _info$musicInfo$hash !== void 0 ? _info$musicInfo$hash : info === null || info === void 0 || (_info$musicInfo2 = info.musicInfo) === null || _info$musicInfo2 === void 0 ? void 0 : _info$musicInfo2.songmid) !== null && _ref3 !== void 0 ? _ref3 : info === null || info === void 0 || (_info$musicInfo3 = info.musicInfo) === null || _info$musicInfo3 === void 0 ? void 0 : _info$musicInfo3.id;
          cached = extraCache.get(id);
          if (!(action === 'lyric')) {
            _context2.n = 4;
            break;
          }
          return _context2.a(2, cached !== null && cached !== void 0 && cached.lyric ? {
            lyric: cached.lyric,
            tlyric: ''
          } : null);
        case 4:
          if (!(action === 'pic')) {
            _context2.n = 5;
            break;
          }
          return _context2.a(2, (cached === null || cached === void 0 ? void 0 : cached.cover) || null);
        case 5:
          throw new Error(`不支持的操作: ${action}`);
        case 6:
          return _context2.a(2);
      }
    }, _callee2);
  }));
  return function (_x12) {
    return _ref2.apply(this, arguments);
  };
}());

// -------------------- 启动 --------------------
_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
  var sources;
  return _regenerator().w(function (_context3) {
    while (1) switch (_context3.n) {
      case 0:
        deviceId = generateDeviceId();
        clientHeader = buildClientHeader();
        ensureTokenFresh();
        availablePlatforms = ['wy', 'tx', 'kg', 'kw', 'mg', 'qs'];
        sources = {};
        availablePlatforms.forEach(function (p) {
          sources[p] = {
            name: PLATFORM_NAMES[p],
            type: 'music',
            actions: ['musicUrl', 'lyric', 'pic'],
            qualitys: MUSIC_QUALITIES[p]
          };
        });
        send(EVENT_NAMES.inited, {
          openDevMode: false,
          status: true,
          sources
        });
        probeDomains();
        fetchIp();
        checkUpdate();
      case 1:
        return _context3.a(2);
    }
  }, _callee3);
}))();