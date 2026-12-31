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

function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/*!
 * @name         👖裤佬SVIP音源(二改整合版)
 * @description  基于安妮独家音源v4 + 星海音乐源v3.2.12 重构，v3.1.0 起按墨澜聚合音源 + 星海音乐源架构重写代码组织
 * @description  官网 https://Jsnzkpg.github.io
 * @version      v3.1.0
 * @author       裤佬 | 安妮 | 星海 | 墨澜
 * @homepage     https://Jsnzkpg.github.io
 * @license      仅供学习交流，请支持正版
 * @update       2026-12-01
 * @changelog
 *    1. 按墨澜 + 星海架构重写：用户配置区 / URL_CONFIG / 集中消息表 / 工具层 / 缓存层 / 网络层 / 核心层 / 事件层 / 启动层
 *    2. 引入 buildUrl、requestWithFallback、safeParseBody、processKwEncryptedUrl、extraCache 等公共能力
 *    3. 事件分发改为 switch(action)，启动改为 IIFE 并输出诊断日志
 *    4. 完整保留五平台覆盖、全部取流回退链、QSVIP 搜索与 SVIP 高音质能力
 */

var _globalThis$lx = globalThis.lx,
  EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
  request = _globalThis$lx.request,
  on = _globalThis$lx.on,
  send = _globalThis$lx.send,
  env = _globalThis$lx.env,
  version = _globalThis$lx.version;

// ==================== 用户配置区域 ====================
// 若需使用 ChKSz 接口（网易 SVIP / QQ 高音质），填入 apikey；留空则自动跳过该通道
var CHKSZ_CONFIG = {
  apikey: '',
  enableNetease: true,
  enableQQ: true
};

// 酷我加密无损链接代理解密配置
var KW_DECRYPT_PROXY = {
  url: '',
  allowEncryptedLossless: false,
  urlParamName: 'url',
  ekeyParamName: 'ekey'
};

// ==================== URL 配置（星海式域名 / 路径分离） ====================
var URL_CONFIG = {
  domains: {
    kgAnnie: 'https://api.music.lerd.dpdns.org',
    txVkeys: 'https://api.vkeys.cn',
    kwMobi: 'http://nmobi.kuwo.cn',
    wyWeb: 'https://c.wwwweb.top',
    xhPrimary: 'https://yy.zddyr.top',
    xhFallback: 'https://zrcdy.dpdns.org',
    gdStudio: 'https://music-api.gdstudio.xyz',
    chksz: 'https://api.chksz.com',
    qsVip: 'https://api.qs.vip',
    qsVipFallback: 'https://api.qs.la'
  },
  paths: {
    kgAnnie: '/kg',
    txVkeys: '/v2/music/tencent/geturl',
    kwMobi: '/mobi.s',
    wyWeb: '/music/url',
    backend: '/lx/api/',
    gdApi: '/api.php',
    chkszWy: '/api/163_music',
    chkszTx: '/api/qq_music',
    qsVip: '/music/'
  },
  gdParams: 'use_xbridge3=true&loader_name=forest&need_sec_link=1&sec_link_scene=im&theme=light'
};
var buildUrl = function buildUrl(domainKey, pathKey) {
  var extraQuery = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
  var domain = URL_CONFIG.domains[domainKey];
  var path = URL_CONFIG.paths[pathKey] || '';
  if (!domain) throw new Error(`URL配置错误: ${domainKey}`);
  var url = domain + path;
  if (extraQuery) url += (url.includes('?') ? '&' : '?') + extraQuery.replace(/^[?&]/, '');
  return url;
};

// 主域名被 DNS 污染 / 5xx 时按序回退（仅用于搜索接口，取流链仍显式列出各后端）
var fallbackChain = function fallbackChain(urls) {
  return _toConsumableArray(new Set(urls.filter(Boolean)));
};
var requestWithFallback = function requestWithFallback(urls, options, callback) {
  var chain = fallbackChain(urls);
  if (chain.length <= 1) return request(chain[0] || '', options, callback);
  var _tryAt = function tryAt(i) {
    request(chain[i], options, function (err, resp) {
      var failed = !!err || !resp || typeof resp.statusCode === 'number' && resp.statusCode >= 500;
      if (!failed || i + 1 >= chain.length) return callback(err, resp);
      _tryAt(i + 1);
    });
  };
  _tryAt(0);
};

// ==================== 常量定义 ====================
var SCRIPT_VERSION = 'v3.1.0';
var SCRIPT_NAME = 'KuLaoSVIPSource';
var PLATFORMS = ['wy', 'tx', 'kw', 'kg', 'mg'];
var PLATFORM_NAMES = {
  wy: '网易云音乐',
  tx: 'QQ音乐',
  kw: '酷我音乐',
  kg: '酷狗音乐',
  mg: '咪咕音乐'
};
var SOURCE_MAP = {
  wy: 'netease',
  tx: 'qq',
  kw: 'kw',
  kg: 'kg',
  mg: 'migu'
};
var MUSIC_QUALITIES = {
  wy: ['128k', '192k', '320k', 'flac', 'flac24bit', 'hires', 'jyeffect', 'sky', 'jymaster'],
  tx: ['128k', '192k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master'],
  kw: ['128k', '320k', 'flac', 'flac24bit', 'hires'],
  kg: ['128k', '320k', 'flac', 'flac24bit', 'hires'],
  mg: ['128k', '320k', 'flac', 'flac24bit']
};
var QUALITY_ORDER = ['jymaster', 'sky', 'jyeffect', 'master', 'hires', 'flac24bit', 'atmos', 'flac', '320k', '192k', '128k'];
var QUALITY_MAP = {
  kg: {
    '128k': '128k',
    '320k': '320k',
    'flac': 'flac',
    'flac24bit': 'flac24bit',
    'hires': 'flac24bit'
  },
  tx: {
    '128k': '6',
    '192k': '7',
    '320k': '8',
    'flac': '10',
    'flac24bit': '11',
    'hires': '11',
    'atmos': '13',
    'master': '14'
  },
  kw: {
    '128k': '128kmp3',
    '320k': '320kmp3',
    'flac': '2000kflac',
    'flac24bit': '4000kflac',
    'hires': '4000kflac'
  },
  wy: {
    '128k': '128k',
    '192k': '128k',
    '320k': '320k',
    'flac': 'flac',
    'flac24bit': 'flac24bit',
    'hires': 'hires',
    'jyeffect': 'hires',
    'sky': 'atmos',
    'jymaster': 'master'
  },
  mg: {
    '128k': '128k',
    '320k': '320k',
    'flac': 'flac',
    'flac24bit': 'flac24bit'
  }
};
var GD_BR_MAP = {
  '128k': '128',
  '192k': '192',
  '320k': '320',
  'flac': '740',
  'flac24bit': '999',
  'hires': '999'
};
var CHKSZ_WY_LEVEL = {
  '128k': 'standard',
  '192k': 'exhigh',
  '320k': 'exhigh',
  'flac': 'lossless',
  'flac24bit': 'hires',
  'hires': 'hires',
  'jyeffect': 'jyeffect',
  'sky': 'sky',
  'jymaster': 'jymaster'
};
var CHKSZ_TX_SIZE = {
  '128k': '128k',
  '192k': '320k',
  '320k': '320k',
  'flac': 'flac',
  'flac24bit': 'hires',
  'hires': 'hires',
  'atmos': 'master',
  'master': 'master'
};

// ==================== 集中消息表（墨澜式字符串集中管理） ====================
var MSG = {
  unsupportedSource: function unsupportedSource(s) {
    return `不支持的音乐源: ${s}`;
  },
  unsupportedPlatform: function unsupportedPlatform(p) {
    return `不支持的平台: ${p}`;
  },
  unsupportedAction: function unsupportedAction(a) {
    return `不支持的操作: ${a}`;
  },
  incompleteParams: '参数不完整',
  missingKgHash: '缺少酷狗歌曲hash',
  missingTxMid: '缺少QQ songmid',
  missingKwId: '缺少酷我歌曲ID',
  missingWyId: '缺少网易歌曲ID',
  missingSongId: '缺少歌曲标识符',
  missingQqMid: '缺少QQ mid',
  noKwQuality: '不支持的酷我音质',
  chkszNoKey: 'ChKSz未配置apikey',
  chkszWyNoQuality: function chkszWyNoQuality(q) {
    return `ChKSz不支持网易音质:${q}`;
  },
  chkszTxNoQuality: function chkszTxNoQuality(q) {
    return `ChKSz不支持QQ音质:${q}`;
  },
  allFailed: function allFailed(e) {
    return `所有接口均失败: ${e}`;
  },
  searchFailed: 'QSVIP搜索全部失败',
  searchError: 'QSVIP搜索异常',
  invalidUrl: '返回无效URL',
  inited: '音源初始化完成'
};

// ==================== 工具函数层 ====================
function isBuffer(obj) {
  return obj && _typeof(obj) === 'object' && (typeof Buffer !== 'undefined' && Buffer.isBuffer(obj) || typeof obj.constructor === 'function' && obj.constructor.name === 'Buffer');
}
function safeParseBody(body) {
  if (typeof body === 'string') {
    var t = body.trim();
    if (/^[{["]/.test(t)) {
      try {
        return JSON.parse(t);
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
    var _t = body.trim();
    if (/^[{["]/.test(_t)) {
      try {
        return JSON.parse(_t);
      } catch (e) {}
    }
  }
  return body;
}
var httpFetch = function httpFetch(url) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return new Promise(function (resolve, reject) {
    request(url, _objectSpread({
      timeout: 5000
    }, options), function (err, resp) {
      if (err) return reject(err);
      resolve({
        statusCode: resp.statusCode,
        headers: resp.headers || {},
        body: safeParseBody(resp.body)
      });
    });
  });
};
function buildQuery(params) {
  return Object.keys(params).map(function (k) {
    return `${encodeURIComponent(k)}=${encodeURIComponent(params[k])}`;
  }).join('&');
}
function mapQuality(quality, avail) {
  if (avail.includes(quality)) return quality;
  for (var _i = 0, _QUALITY_ORDER = QUALITY_ORDER; _i < _QUALITY_ORDER.length; _i++) {
    var q = _QUALITY_ORDER[_i];
    if (avail.includes(q)) return q;
  }
  return avail[0] || '128k';
}
function getSongId(info) {
  return (info === null || info === void 0 ? void 0 : info.hash) || (info === null || info === void 0 ? void 0 : info.songmid) || (info === null || info === void 0 ? void 0 : info.id) || (info === null || info === void 0 ? void 0 : info.rid) || '';
}
function simpleGetQueryParam(url, key) {
  if (typeof url !== 'string' || !url) return null;
  var qIdx = url.indexOf('?');
  if (qIdx < 0) return null;
  var query = url.substring(qIdx + 1);
  var hashIdx = query.indexOf('#');
  if (hashIdx >= 0) query = query.substring(0, hashIdx);
  var _iterator = _createForOfIteratorHelper(query.split('&')),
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

// 酷我加密无损链接处理（星海式独立工具）
function processKwEncryptedUrl(data, source) {
  if (source !== 'kw' || !KW_DECRYPT_PROXY.allowEncryptedLossless) return (data === null || data === void 0 ? void 0 : data.url) || '';
  var ekey = null;
  if (data !== null && data !== void 0 && data.ekey) ekey = (typeof data.ekey === 'string' ? data.ekey : String(data.ekey)).trim();
  if (!ekey && typeof (data === null || data === void 0 ? void 0 : data.url) === 'string') ekey = simpleGetQueryParam(data.url, 'ekey');
  if (!ekey || !KW_DECRYPT_PROXY.url) return (data === null || data === void 0 ? void 0 : data.url) || '';
  var rawUrl = typeof data.url === 'string' ? data.url : String(data.url);
  try {
    return `${KW_DECRYPT_PROXY.url}?${KW_DECRYPT_PROXY.urlParamName}=${encodeURIComponent(rawUrl)}&${KW_DECRYPT_PROXY.ekeyParamName}=${encodeURIComponent(ekey)}`;
  } catch (e) {
    return rawUrl;
  }
}

// ==================== 缓存层 ====================
var cache = new Map();
var extraCache = new Map();
var CACHE_TTL = 6 * 60 * 60 * 1000;
var MAX_CACHE_SIZE = 500;
function getCache(key) {
  var entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.time > CACHE_TTL) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}
function setCache(key, data) {
  cache.set(key, {
    data,
    time: Date.now()
  });
  if (cache.size > MAX_CACHE_SIZE) {
    var first = cache.keys().next().value;
    if (first) cache.delete(first);
  }
}

// ==================== 网络接口层：各平台 URL 解析器 ====================

/* ---- 酷狗（安妮代理） ---- */
function resolveKgAnnie(_x, _x2) {
  return _resolveKgAnnie.apply(this, arguments);
}
function _resolveKgAnnie() {
  _resolveKgAnnie = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(info, quality) {
    var _resp$body, _resp$body2, _resp$body3, _resp$body4;
    var hash, type, resp;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          hash = info.SQFileHash || info.HQFileHash || info.FileHash || info.hash || info.songmid;
          if (hash) {
            _context3.n = 1;
            break;
          }
          throw new Error(MSG.missingKgHash);
        case 1:
          type = QUALITY_MAP.kg[quality] || '128k';
          _context3.n = 2;
          return httpFetch(buildUrl('kgAnnie', 'kgAnnie'), {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              type,
              musicInfo: {
                source: 'kg',
                hash
              }
            })
          });
        case 2:
          resp = _context3.v;
          if (!(((_resp$body = resp.body) === null || _resp$body === void 0 ? void 0 : _resp$body.code) === 200 && (_resp$body2 = resp.body) !== null && _resp$body2 !== void 0 && (_resp$body2 = _resp$body2.data) !== null && _resp$body2 !== void 0 && _resp$body2.url)) {
            _context3.n = 3;
            break;
          }
          return _context3.a(2, resp.body.data.url);
        case 3:
          throw new Error(((_resp$body3 = resp.body) === null || _resp$body3 === void 0 ? void 0 : _resp$body3.message) || `酷狗安妮获取失败(code:${(_resp$body4 = resp.body) === null || _resp$body4 === void 0 ? void 0 : _resp$body4.code})`);
        case 4:
          return _context3.a(2);
      }
    }, _callee3);
  }));
  return _resolveKgAnnie.apply(this, arguments);
}
/* ---- QQ（安妮 vkeys） ---- */
function resolveTxVkeys(_x3, _x4) {
  return _resolveTxVkeys.apply(this, arguments);
}
function _resolveTxVkeys() {
  _resolveTxVkeys = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(info, quality) {
    var _resp$body5, _resp$body6, _resp$body7, _resp$body8;
    var mid, qc, resp;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          mid = info.songmid;
          if (mid) {
            _context4.n = 1;
            break;
          }
          throw new Error(MSG.missingTxMid);
        case 1:
          qc = QUALITY_MAP.tx[quality] || '6';
          _context4.n = 2;
          return httpFetch(`${buildUrl('txVkeys', 'txVkeys')}?mid=${mid}&quality=${qc}`);
        case 2:
          resp = _context4.v;
          if (!(((_resp$body5 = resp.body) === null || _resp$body5 === void 0 ? void 0 : _resp$body5.code) === 200 && (_resp$body6 = resp.body) !== null && _resp$body6 !== void 0 && (_resp$body6 = _resp$body6.data) !== null && _resp$body6 !== void 0 && _resp$body6.url)) {
            _context4.n = 3;
            break;
          }
          return _context4.a(2, resp.body.data.url);
        case 3:
          throw new Error(((_resp$body7 = resp.body) === null || _resp$body7 === void 0 ? void 0 : _resp$body7.message) || `QQ vkeys获取失败(code:${(_resp$body8 = resp.body) === null || _resp$body8 === void 0 ? void 0 : _resp$body8.code})`);
        case 4:
          return _context4.a(2);
      }
    }, _callee4);
  }));
  return _resolveTxVkeys.apply(this, arguments);
}
/* ---- 酷我（安妮 mobi） ---- */
function resolveKwMobi(_x5, _x6) {
  return _resolveKwMobi.apply(this, arguments);
}
function _resolveKwMobi() {
  _resolveKwMobi = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(info, quality) {
    var _resp$body9, _resp$body0, _resp$body1, _resp$body10;
    var rid, br, params, resp;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          rid = info.rid || info.hash || info.songmid || info.id;
          if (rid) {
            _context5.n = 1;
            break;
          }
          throw new Error(MSG.missingKwId);
        case 1:
          br = QUALITY_MAP.kw[quality];
          if (br) {
            _context5.n = 2;
            break;
          }
          throw new Error(MSG.noKwQuality);
        case 2:
          params = {
            f: 'web',
            user: '0',
            source: 'kwplayerhd_ar_4.3.0.8_tianbao_T1A_qirui.apk',
            type: 'convert_url_with_sign',
            rid,
            br
          };
          _context5.n = 3;
          return httpFetch(`${buildUrl('kwMobi', 'kwMobi')}?${buildQuery(params)}`);
        case 3:
          resp = _context5.v;
          if (!(((_resp$body9 = resp.body) === null || _resp$body9 === void 0 ? void 0 : _resp$body9.code) === 200 && (_resp$body0 = resp.body) !== null && _resp$body0 !== void 0 && (_resp$body0 = _resp$body0.data) !== null && _resp$body0 !== void 0 && _resp$body0.url)) {
            _context5.n = 4;
            break;
          }
          return _context5.a(2, resp.body.data.url);
        case 4:
          throw new Error(((_resp$body1 = resp.body) === null || _resp$body1 === void 0 ? void 0 : _resp$body1.msg) || `酷我mobi获取失败(code:${(_resp$body10 = resp.body) === null || _resp$body10 === void 0 ? void 0 : _resp$body10.code})`);
        case 5:
          return _context5.a(2);
      }
    }, _callee5);
  }));
  return _resolveKwMobi.apply(this, arguments);
}
/* ---- 网易（安妮 c.wwwweb.top） ---- */
function resolveWyWeb(_x7, _x8) {
  return _resolveWyWeb.apply(this, arguments);
}
function _resolveWyWeb() {
  _resolveWyWeb = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(info, quality) {
    var id, level, resp, b;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          id = info.songmid || info.id || info.hash;
          if (id) {
            _context6.n = 1;
            break;
          }
          throw new Error(MSG.missingWyId);
        case 1:
          level = QUALITY_MAP.wy[quality] || 'flac';
          _context6.n = 2;
          return httpFetch(buildUrl('wyWeb', 'wyWeb'), {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: {
              source: 'wy',
              musicId: id,
              quality: level
            }
          });
        case 2:
          resp = _context6.v;
          b = resp.body;
          if (!((b === null || b === void 0 ? void 0 : b.code) === 200 && b !== null && b !== void 0 && b.url)) {
            _context6.n = 3;
            break;
          }
          return _context6.a(2, b.url);
        case 3:
          throw new Error((b === null || b === void 0 ? void 0 : b.message) || `网易web获取失败(code:${b === null || b === void 0 ? void 0 : b.code})`);
        case 4:
          return _context6.a(2);
      }
    }, _callee6);
  }));
  return _resolveWyWeb.apply(this, arguments);
}
/* ---- 星海后端接口（多平台通用） ---- */
function resolveXhBackend(_x9, _x0, _x1, _x10) {
  return _resolveXhBackend.apply(this, arguments);
}
function _resolveXhBackend() {
  _resolveXhBackend = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(platform, info, quality, baseUrl) {
    var source, params, _types$quality, types, resp, data;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          source = SOURCE_MAP[platform] || platform;
          params = {
            source,
            quality: quality || ''
          };
          params.songmid = info.songmid || info.id || '';
          params.name = info.name || '';
          params.singer = info.singer || '';
          params.albumName = info.albumName || info.album || '';
          params.interval = info.interval || '';
          if (platform === 'kg') {
            types = info._types || {};
            params.mainHash = info.hash || '';
            if ((_types$quality = types[quality]) !== null && _types$quality !== void 0 && _types$quality.hash) params.hash = types[quality].hash;
            params.albumId = info.albumId || '';
          }
          _context7.n = 1;
          return httpFetch(`${baseUrl}?${buildQuery(params)}`);
        case 1:
          resp = _context7.v;
          data = resp.body;
          if (!((data === null || data === void 0 ? void 0 : data.code) === 200 && data !== null && data !== void 0 && data.url)) {
            _context7.n = 3;
            break;
          }
          if (!(platform === 'kw')) {
            _context7.n = 2;
            break;
          }
          return _context7.a(2, processKwEncryptedUrl(data, 'kw'));
        case 2:
          return _context7.a(2, data.url);
        case 3:
          throw new Error((data === null || data === void 0 ? void 0 : data.msg) || `星海后端获取失败(code:${data === null || data === void 0 ? void 0 : data.code})`);
        case 4:
          return _context7.a(2);
      }
    }, _callee7);
  }));
  return _resolveXhBackend.apply(this, arguments);
}
/* ---- 星海 GD Studio（网易高音质） ---- */
function resolveWyGdStudio(_x11, _x12) {
  return _resolveWyGdStudio.apply(this, arguments);
}
function _resolveWyGdStudio() {
  _resolveWyGdStudio = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(info, quality) {
    var _resp$body11, _resp$body12;
    var id, br, base, url, resp, _resp2$body, fallbackUrl, resp2;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          id = info.songmid || info.id || info.hash;
          if (id) {
            _context8.n = 1;
            break;
          }
          throw new Error(MSG.missingWyId);
        case 1:
          br = GD_BR_MAP[quality] || '320';
          base = buildUrl('gdStudio', 'gdApi');
          url = `${base}?${URL_CONFIG.gdParams}&types=url&source=netease&id=${id}&br=${br}`;
          _context8.n = 2;
          return httpFetch(url);
        case 2:
          resp = _context8.v;
          if (!((_resp$body11 = resp.body) !== null && _resp$body11 !== void 0 && _resp$body11.url)) {
            _context8.n = 3;
            break;
          }
          return _context8.a(2, resp.body.url);
        case 3:
          if (!(quality === 'hires' || quality === 'flac24bit')) {
            _context8.n = 5;
            break;
          }
          fallbackUrl = `${base}?${URL_CONFIG.gdParams}&types=url&source=netease&id=${id}&br=740`;
          _context8.n = 4;
          return httpFetch(fallbackUrl);
        case 4:
          resp2 = _context8.v;
          if (!((_resp2$body = resp2.body) !== null && _resp2$body !== void 0 && _resp2$body.url)) {
            _context8.n = 5;
            break;
          }
          return _context8.a(2, resp2.body.url);
        case 5:
          throw new Error(((_resp$body12 = resp.body) === null || _resp$body12 === void 0 ? void 0 : _resp$body12.msg) || 'GD Studio获取失败');
        case 6:
          return _context8.a(2);
      }
    }, _callee8);
  }));
  return _resolveWyGdStudio.apply(this, arguments);
}
/* ---- 星海 ChKSz（网易 SVIP / QQ 高音质） ---- */
function resolveWyChksz(_x13, _x14) {
  return _resolveWyChksz.apply(this, arguments);
}
function _resolveWyChksz() {
  _resolveWyChksz = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(info, quality) {
    var _resp$body13, _resp$body14, _resp$body15;
    var apikey, id, level, resp;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          apikey = CHKSZ_CONFIG.apikey;
          if (apikey) {
            _context9.n = 1;
            break;
          }
          throw new Error(MSG.chkszNoKey);
        case 1:
          id = info.songmid || info.id || info.hash;
          if (id) {
            _context9.n = 2;
            break;
          }
          throw new Error(MSG.missingWyId);
        case 2:
          level = CHKSZ_WY_LEVEL[quality];
          if (level) {
            _context9.n = 3;
            break;
          }
          throw new Error(MSG.chkszWyNoQuality(quality));
        case 3:
          _context9.n = 4;
          return httpFetch(`${buildUrl('chksz', 'chkszWy')}?id=${id}&level=${level}&apikey=${encodeURIComponent(apikey)}`);
        case 4:
          resp = _context9.v;
          if (!(((_resp$body13 = resp.body) === null || _resp$body13 === void 0 ? void 0 : _resp$body13.code) === 200 && (_resp$body14 = resp.body) !== null && _resp$body14 !== void 0 && (_resp$body14 = _resp$body14.data) !== null && _resp$body14 !== void 0 && _resp$body14.url)) {
            _context9.n = 5;
            break;
          }
          return _context9.a(2, resp.body.data.url);
        case 5:
          throw new Error(((_resp$body15 = resp.body) === null || _resp$body15 === void 0 ? void 0 : _resp$body15.msg) || 'ChKSz网易获取失败');
        case 6:
          return _context9.a(2);
      }
    }, _callee9);
  }));
  return _resolveWyChksz.apply(this, arguments);
}
function resolveTxChksz(_x15, _x16) {
  return _resolveTxChksz.apply(this, arguments);
}
function _resolveTxChksz() {
  _resolveTxChksz = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(info, quality) {
    var _resp$body16, _resp$body17, _resp$body18;
    var apikey, mid, size, resp;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.n) {
        case 0:
          apikey = CHKSZ_CONFIG.apikey;
          if (apikey) {
            _context0.n = 1;
            break;
          }
          throw new Error(MSG.chkszNoKey);
        case 1:
          mid = info.songmid || info.id;
          if (mid) {
            _context0.n = 2;
            break;
          }
          throw new Error(MSG.missingQqMid);
        case 2:
          size = CHKSZ_TX_SIZE[quality];
          if (size) {
            _context0.n = 3;
            break;
          }
          throw new Error(MSG.chkszTxNoQuality(quality));
        case 3:
          _context0.n = 4;
          return httpFetch(`${buildUrl('chksz', 'chkszTx')}?mid=${mid}&size=${size}&type=json&apikey=${encodeURIComponent(apikey)}`);
        case 4:
          resp = _context0.v;
          if (!(((_resp$body16 = resp.body) === null || _resp$body16 === void 0 ? void 0 : _resp$body16.code) === 200 && (_resp$body17 = resp.body) !== null && _resp$body17 !== void 0 && _resp$body17.url)) {
            _context0.n = 5;
            break;
          }
          return _context0.a(2, resp.body.url);
        case 5:
          throw new Error(((_resp$body18 = resp.body) === null || _resp$body18 === void 0 ? void 0 : _resp$body18.msg) || 'ChKSz QQ获取失败');
        case 6:
          return _context0.a(2);
      }
    }, _callee0);
  }));
  return _resolveTxChksz.apply(this, arguments);
}
/* ---- 裤佬 QSVIP 搜索（主备域名自动回退） ---- */
function searchQsVip(_x17) {
  return _searchQsVip.apply(this, arguments);
}
function _searchQsVip() {
  _searchQsVip = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(keywords) {
    var page,
      pageSize,
      urls,
      lastErr,
      _i2,
      _urls,
      url,
      _data$data,
      resp,
      data,
      list,
      total,
      _args1 = arguments,
      _t3;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          page = _args1.length > 1 && _args1[1] !== undefined ? _args1[1] : 1;
          pageSize = _args1.length > 2 && _args1[2] !== undefined ? _args1[2] : 30;
          if (keywords) {
            _context1.n = 1;
            break;
          }
          return _context1.a(2, {
            isEnd: true,
            list: []
          });
        case 1:
          urls = [`${buildUrl('qsVip', 'qsVip')}?act=search&keywords=${encodeURIComponent(keywords)}&page=${page}&pagesize=${pageSize}&type=music`, `${buildUrl('qsVipFallback', 'qsVip')}?act=search&keywords=${encodeURIComponent(keywords)}&page=${page}&pagesize=${pageSize}&type=music`];
          lastErr = null;
          _i2 = 0, _urls = urls;
        case 2:
          if (!(_i2 < _urls.length)) {
            _context1.n = 8;
            break;
          }
          url = _urls[_i2];
          _context1.p = 3;
          _context1.n = 4;
          return httpFetch(url);
        case 4:
          resp = _context1.v;
          data = resp.body;
          if (!((data === null || data === void 0 ? void 0 : data.code) === 200 && Array.isArray(data === null || data === void 0 || (_data$data = data.data) === null || _data$data === void 0 ? void 0 : _data$data.list))) {
            _context1.n = 5;
            break;
          }
          list = data.data.list.map(function (item) {
            return {
              id: item.id || '',
              songmid: item.id || '',
              hash: item.id || '',
              name: item.name || '',
              singer: item.singer || item.artist || '',
              albumName: item.albumName || item.album || '',
              duration: item.duration || 0,
              pic: item.pic || item.cover || ''
            };
          });
          total = Number(data.data.total) || list.length;
          return _context1.a(2, {
            isEnd: list.length < pageSize,
            list,
            total
          });
        case 5:
          lastErr = new Error((data === null || data === void 0 ? void 0 : data.msg) || MSG.searchError);
          _context1.n = 7;
          break;
        case 6:
          _context1.p = 6;
          _t3 = _context1.v;
          lastErr = _t3;
        case 7:
          _i2++;
          _context1.n = 2;
          break;
        case 8:
          throw lastErr || new Error(MSG.searchFailed);
        case 9:
          return _context1.a(2);
      }
    }, _callee1, null, [[3, 6]]);
  }));
  return _searchQsVip.apply(this, arguments);
} // ==================== 核心层：获取音乐 URL（按平台回退链） ====================
var BACKEND_PRIMARY = buildUrl('xhPrimary', 'backend');
var BACKEND_FALLBACK = buildUrl('xhFallback', 'backend');
var FALLBACK_CHAINS = {
  wy: [{
    name: 'ChKSz网易',
    fn: function fn(info, q) {
      return resolveWyChksz(info, q);
    }
  }, {
    name: 'GD Studio',
    fn: function fn(info, q) {
      return resolveWyGdStudio(info, q);
    }
  }, {
    name: 'c.wwwweb.top',
    fn: function fn(info, q) {
      return resolveWyWeb(info, q);
    }
  }, {
    name: '星海后端',
    fn: function fn(info, q) {
      return resolveXhBackend('wy', info, q, BACKEND_PRIMARY);
    }
  }, {
    name: '星海后端(备)',
    fn: function fn(info, q) {
      return resolveXhBackend('wy', info, q, BACKEND_FALLBACK);
    }
  }],
  tx: [{
    name: 'ChKSz QQ',
    fn: function fn(info, q) {
      return resolveTxChksz(info, q);
    }
  }, {
    name: 'vkeys QQ',
    fn: function fn(info, q) {
      return resolveTxVkeys(info, q);
    }
  }, {
    name: '星海后端',
    fn: function fn(info, q) {
      return resolveXhBackend('tx', info, q, BACKEND_PRIMARY);
    }
  }, {
    name: '星海后端(备)',
    fn: function fn(info, q) {
      return resolveXhBackend('tx', info, q, BACKEND_FALLBACK);
    }
  }],
  kw: [{
    name: '星海后端',
    fn: function fn(info, q) {
      return resolveXhBackend('kw', info, q, BACKEND_PRIMARY);
    }
  }, {
    name: '酷我mobi',
    fn: function fn(info, q) {
      return resolveKwMobi(info, q);
    }
  }, {
    name: '星海后端(备)',
    fn: function fn(info, q) {
      return resolveXhBackend('kw', info, q, BACKEND_FALLBACK);
    }
  }],
  kg: [{
    name: '酷狗安妮',
    fn: function fn(info, q) {
      return resolveKgAnnie(info, q);
    }
  }, {
    name: '星海后端',
    fn: function fn(info, q) {
      return resolveXhBackend('kg', info, q, BACKEND_PRIMARY);
    }
  }, {
    name: '星海后端(备)',
    fn: function fn(info, q) {
      return resolveXhBackend('kg', info, q, BACKEND_FALLBACK);
    }
  }],
  mg: [{
    name: '星海后端',
    fn: function fn(info, q) {
      return resolveXhBackend('mg', info, q, BACKEND_PRIMARY);
    }
  }, {
    name: '星海后端(备)',
    fn: function fn(info, q) {
      return resolveXhBackend('mg', info, q, BACKEND_FALLBACK);
    }
  }]
};
function fetchMusicUrl(_x18, _x19, _x20) {
  return _fetchMusicUrl.apply(this, arguments);
}
function _fetchMusicUrl() {
  _fetchMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(platform, info, quality) {
    var actualQuality, id, chain, errors, _iterator2, _step2, provider, url, _t4, _t5;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.p = _context10.n) {
        case 0:
          actualQuality = mapQuality(quality, MUSIC_QUALITIES[platform] || ['128k', '320k', 'flac']);
          id = info.hash || info.songmid || info.id;
          if (id) {
            _context10.n = 1;
            break;
          }
          throw new Error(MSG.missingSongId);
        case 1:
          chain = FALLBACK_CHAINS[platform];
          if (chain) {
            _context10.n = 2;
            break;
          }
          throw new Error(MSG.unsupportedPlatform(platform));
        case 2:
          errors = [];
          _iterator2 = _createForOfIteratorHelper(chain);
          _context10.p = 3;
          _iterator2.s();
        case 4:
          if ((_step2 = _iterator2.n()).done) {
            _context10.n = 10;
            break;
          }
          provider = _step2.value;
          _context10.p = 5;
          _context10.n = 6;
          return provider.fn(info, actualQuality);
        case 6:
          url = _context10.v;
          if (!(typeof url === 'string' && /^https?:\/\//i.test(url.trim()))) {
            _context10.n = 7;
            break;
          }
          setCache(id, {
            provider: provider.name
          });
          extraCache.set(id, {
            provider: provider.name
          });
          return _context10.a(2, url.trim());
        case 7:
          errors.push(`${provider.name}: ${MSG.invalidUrl}`);
          _context10.n = 9;
          break;
        case 8:
          _context10.p = 8;
          _t4 = _context10.v;
          errors.push(`${provider.name}: ${_t4.message}`);
        case 9:
          _context10.n = 4;
          break;
        case 10:
          _context10.n = 12;
          break;
        case 11:
          _context10.p = 11;
          _t5 = _context10.v;
          _iterator2.e(_t5);
        case 12:
          _context10.p = 12;
          _iterator2.f();
          return _context10.f(12);
        case 13:
          throw new Error(MSG.allFailed(errors.join('; ')));
        case 14:
          return _context10.a(2);
      }
    }, _callee10, null, [[5, 8], [3, 11, 12, 13]]);
  }));
  return _fetchMusicUrl.apply(this, arguments);
} // ==================== 事件层：请求分发 ====================
on(EVENT_NAMES.request, /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(_ref) {
    var action, source, info, keywords, page, pageSize, _t2;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          action = _ref.action, source = _ref.source, info = _ref.info;
          if (!(!source || !PLATFORMS.includes(source))) {
            _context.n = 1;
            break;
          }
          throw new Error(MSG.unsupportedSource(source));
        case 1:
          _t2 = action;
          _context.n = _t2 === 'search' ? 2 : _t2 === 'musicUrl' ? 3 : _t2 === 'lyric' ? 5 : _t2 === 'pic' ? 6 : 7;
          break;
        case 2:
          keywords = (info === null || info === void 0 ? void 0 : info.text) || '';
          page = (info === null || info === void 0 ? void 0 : info.page) || 1;
          pageSize = (info === null || info === void 0 ? void 0 : info.limit) || 30;
          return _context.a(2, searchQsVip(keywords, page, pageSize));
        case 3:
          if (!(!(info !== null && info !== void 0 && info.musicInfo) || !(info !== null && info !== void 0 && info.type))) {
            _context.n = 4;
            break;
          }
          throw new Error(MSG.incompleteParams);
        case 4:
          return _context.a(2, fetchMusicUrl(source, info.musicInfo, info.type));
        case 5:
          return _context.a(2, {
            lyric: '',
            tlyric: ''
          });
        case 6:
          return _context.a(2, null);
        case 7:
          throw new Error(MSG.unsupportedAction(action));
        case 8:
          return _context.a(2);
      }
    }, _callee);
  }));
  return function (_x21) {
    return _ref2.apply(this, arguments);
  };
}());

// ==================== 启动层（IIFE + 诊断日志） ====================
_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
  var sources;
  return _regenerator().w(function (_context2) {
    while (1) switch (_context2.n) {
      case 0:
        sources = {};
        PLATFORMS.forEach(function (p) {
          sources[p] = {
            name: PLATFORM_NAMES[p],
            type: 'music',
            actions: ['search', 'musicUrl', 'lyric', 'pic'],
            qualitys: MUSIC_QUALITIES[p]
          };
        });
        send(EVENT_NAMES.inited, {
          status: true,
          openDevTools: false,
          sources
        });
        try {
          console.log(`[${SCRIPT_NAME} ${SCRIPT_VERSION}] ${MSG.inited}`);
          console.log(`[${SCRIPT_NAME}] 平台 ${PLATFORMS.length} 个: ${PLATFORMS.join(', ')}`);
          console.log(`[${SCRIPT_NAME}] 动作 4 种: search / musicUrl / lyric / pic`);
          console.log(`[${SCRIPT_NAME}] 回退链 ${Object.keys(FALLBACK_CHAINS).length} 组，接口合计 ${Object.values(FALLBACK_CHAINS).reduce(function (n, c) {
            return n + c.length;
          }, 0)} 条`);
          console.log(`[${SCRIPT_NAME}] ChKSz ${CHKSZ_CONFIG.apikey ? '已配置' : '未配置'}，酷我解密代理 ${KW_DECRYPT_PROXY.allowEncryptedLossless ? '已开启' : '未开启'}`);
        } catch (e) {}
      case 1:
        return _context2.a(2);
    }
  }, _callee2);
}))();