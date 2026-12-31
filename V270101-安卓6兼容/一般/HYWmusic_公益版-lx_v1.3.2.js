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

/**
 * @name HYWmusic_公益版
 * @version v1.3.2
 * @author Ryn
 * @description qq群：1094095648；965503129
 * 版本类型: 公益版脚本（免费使用）
 * @homepage https://github.com/Macrohard0001/HYWmusic_source
 * @license MIT
 * @updateUrl https://23.254.145.153/api/releases?script=HYWmusic_%E5%85%AC%E7%9B%8A%E7%89%88&scriptType=gongyi&releaseType=lx&version=v1.3.2
 *
 * 支持平台: kw、tx、kg、wy、mg、xm、ytb、bili、qs
 * 支持音质: 128k、320k、flac、flac24bit
 * 生成时间: 2026-12-10T12:16:51.769Z
 *
 * 协议参考：ikun-music-source.js + lxmusic.toside.cn/desktop/custom-source
 *   - MUSIC_QUALITY 每平台独立音质（收敛到规范标准集，高音质可直接请求由服务端解析）
 *   - actions 固定 ['musicUrl']（官方桌面/移动规范：非 local 源仅支持 musicUrl）
 *   - on handler 纯 Promise 风格：({action, source, info}) => Promise
 *   - inited 发送 status:true + sources
 *   - API_BASE 必须注入，禁止回退 localhost
 */

'use strict';

function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var DEV_ENABLE = false;
var UPDATE_ENABLE = true;
var _globalThis$lx = globalThis.lx,
  EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
  request = _globalThis$lx.request,
  on = _globalThis$lx.on,
  send = _globalThis$lx.send,
  env = _globalThis$lx.env,
  LX_VERSION = _globalThis$lx.version;

// ====== 每平台独立音质（参考 ikun） ======
var MUSIC_QUALITY = JSON.parse('{"kw":["128k","320k","flac","flac24bit"],"tx":["128k","320k","flac","flac24bit"],"kg":["128k","320k","flac","flac24bit"],"wy":["128k","320k","flac","flac24bit"],"mg":["128k","320k","flac","flac24bit"],"xm":["128k","320k"],"ytb":["128k","320k"],"bili":["128k","320k"],"qs":["128k","320k","flac"]}');
var MUSIC_SOURCE = Object.keys(MUSIC_QUALITY);

// ====== 运行参数 ======
var API_BASE = 'https://23.254.145.153';
// v1.8.0: 调度服务器白名单 —— API_SERVERS[0]=主调度(API_BASE)，其余为备用；主调度网络级失败自动切换
var API_SERVERS = JSON.parse('["https://23.254.145.153","http://23.254.145.153"]');
var CARD_KEY = '6C1F-53W0-GRKI-EVFG';

// ====== 日志 ======
var log = {
  info: function info() {
    try {
      var _console;
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      (_console = console).log.apply(_console, ['[HYWmusic]'].concat(args));
    } catch (e) {}
  },
  error: function error() {
    try {
      var _console2;
      for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        args[_key2] = arguments[_key2];
      }
      (_console2 = console).error.apply(_console2, ['[HYWmusic ERROR]'].concat(args));
    } catch (e) {}
  },
  warn: function warn() {
    try {
      var _console3;
      for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        args[_key3] = arguments[_key3];
      }
      (_console3 = console).warn.apply(_console3, ['[HYWmusic WARN]'].concat(args));
    } catch (e) {}
  }
};

// ====== API_BASE 检查：禁止回退 localhost ======
if (!API_BASE || !/^https?:\/\//.test(API_BASE)) {
  log.error('API_BASE 未配置或格式非法: "' + API_BASE + '"，所有请求都将失败');
  log.error('请联系发行版管理员在创建发行版时设置 metadata.apiUrl');
}

// ====== HTTP 请求（严格对齐 ikun：仅 callback 风格 request） ======
var httpFetchOnce = function httpFetchOnce(url) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {
    method: 'GET'
  };
  return new Promise(function (resolve, reject) {
    if (!API_BASE || !/^https?:\/\//.test(API_BASE)) {
      return reject(new Error('API_BASE 未配置或格式非法'));
    }
    var headers = _objectSpread(_objectSpread({}, options.headers || {}), {}, {
      'User-Agent': env ? `lx-music-${env}/${LX_VERSION}` : `lx-music-request/${LX_VERSION || '1.0.0'}`
    });
    // Node http 拒绝非 Latin1 header 值：中文卡密直传会 ERR_INVALID_CHAR（请求未发出即失败）。
    // v1.8.13: 非 ASCII 卡密以「utf8: 前缀 + encodeURIComponent」编码进头（服务端 decodeCardKeyHeader
    // 解码），纯 ASCII 卡密原样附带；query 始终携带原始卡密（URL 解码天然支持任意字符）。
    if (CARD_KEY) headers['X-Card-Key'] = /^[\x20-\x7E]*$/.test(CARD_KEY) ? CARD_KEY : 'utf8:' + encodeURIComponent(CARD_KEY);
    var reqOptions = _objectSpread(_objectSpread({}, options), {}, {
      headers
    });
    if (!reqOptions.method) reqOptions.method = 'GET';
    // 兼容 LX 沙箱 request 的两种 callback 签名：
    //   2 参数: (err, resp)       — resp.body 包含响应体
    //   3 参数: (err, resp, body) — body 是独立解析的响应体（needle 风格）
    // 部分版本 resp.body 为 undefined，body 在第三个参数；两者都取以兜底
    request(url, reqOptions, function (err, resp, body) {
      if (err) return reject(err);
      var respBody = resp && resp.body !== undefined && resp.body !== null ? resp.body : body;
      resolve({
        statusCode: resp ? resp.statusCode : undefined,
        headers: resp ? resp.headers : undefined,
        body: respBody
      });
    });
  });
};

// ====== v1.8.0: 调度服务器故障切换 —— 仅网络级失败（请求未达/连接错误）切备用，业务错误不重试 ======
var _srvIdx = 0;
var srvUrl = function srvUrl(u) {
  var cur = API_SERVERS[_srvIdx % API_SERVERS.length];
  if (_srvIdx === 0 || !API_BASE || u.indexOf(API_BASE) !== 0) return u;
  return cur + u.slice(API_BASE.length);
};
var httpFetch = function httpFetch(url, options) {
  if (!Array.isArray(API_SERVERS) || API_SERVERS.length <= 1) return httpFetchOnce(srvUrl(url), options);
  return new Promise(function (resolve, reject) {
    var tried = 0;
    var _attempt = function attempt() {
      httpFetchOnce(srvUrl(url), options).then(function (resp) {
        // v1.8.52: 业务级故障转移 —— 上游 5xx（节点本地资源缺失，如热票池无该歌曲）
        // 时切换备用调度重试；4xx（鉴权/参数）不切，属客户端侧问题
        var st = resp && resp.statusCode;
        if (st >= 500 && tried < API_SERVERS.length - 1) {
          tried++;
          _srvIdx = (_srvIdx + 1) % API_SERVERS.length;
          log.warn('调度服务器返回 ' + st + '，切换到备用: ' + API_SERVERS[_srvIdx]);
          _attempt();
          return;
        }
        resolve(resp);
      }).catch(function (e) {
        tried++;
        if (tried >= API_SERVERS.length) {
          reject(e);
          return;
        }
        _srvIdx = (_srvIdx + 1) % API_SERVERS.length;
        log.warn('调度服务器网络失败，切换到备用: ' + API_SERVERS[_srvIdx]);
        _attempt();
      });
    };
    _attempt();
  });
};

// ====== 超时保护（保留但默认不使用，脚本内部调用） ======
// const withTimeout = (promise, ms) => Promise.race([
//   promise,
//   new Promise((_, reject) => setTimeout(() => reject(new Error('请求超时(' + ms + 'ms)')), ms))
// ])

// ====== v1.7.38 内置直连接口（脚本内直连取链，成功后向服务端回报统计） ======
// 与服务端内置接口同构：{name, platform, url(含{id}/{quality}占位), mode, field, weight, enabled}
// 权重加权随机排序；全部直连失败自动回退服务端聚合链路（原流程语义不变）
var EMBED_APIS = JSON.parse('[]');
var SCRIPT_TAG = 'HYWmusic_公益版@v1.3.2';
var pickEmbedApis = function pickEmbedApis(source) {
  if (!Array.isArray(EMBED_APIS) || EMBED_APIS.length === 0) return [];
  var pool = EMBED_APIS.filter(function (a) {
    return a && a.enabled !== false && a.platform === source && typeof a.url === 'string' && a.url.indexOf('http') === 0;
  });
  var wOf = function wOf(a) {
    var n = Math.round(Number(a.weight));
    return Number.isFinite(n) ? Math.min(999, Math.max(0, n)) : 100;
  };
  var pos = pool.filter(function (a) {
    return wOf(a) > 0;
  }).map(function (a) {
    return {
      a,
      w: wOf(a)
    };
  });
  var zero = pool.filter(function (a) {
    return wOf(a) <= 0;
  });
  var out = [];
  while (pos.length > 0) {
    var total = pos.reduce(function (s, x) {
      return s + x.w;
    }, 0);
    var r = Math.random() * total;
    var idx = pos.length - 1;
    for (var i = 0; i < pos.length; i++) {
      r -= pos[i].w;
      if (r <= 0) {
        idx = i;
        break;
      }
    }
    out.push(pos[idx].a);
    pos.splice(idx, 1);
  }
  return out.concat(zero);
};
var getEmbedField = function getEmbedField(obj, path) {
  try {
    return String(path || 'data.url').split('.').reduce(function (o, k) {
      return o == null ? o : o[k];
    }, obj);
  } catch (e) {
    return null;
  }
};
var tryEmbedApi = /*#__PURE__*/function () {
  var _tryEmbedApi = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(api, songId, quality, songName, singer) {
    var fnsC, ctxC, reqC, respC, jsonC, outC, finalC, stackC, curC, k, qToken, url, resp, st, finalUrl, body, out, _t, _t2, _t3;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          if (!(api.mode === 'code' && api.code)) {
            _context.n = 15;
            break;
          }
          fnsC = null;
          _context.p = 1;
          fnsC = new Function(api.code + '\n;return { buildRequest: (typeof buildRequest === "function") ? buildRequest : null, parseResponse: (typeof parseResponse === "function") ? parseResponse : null }')();
          _context.n = 3;
          break;
        case 2:
          _context.p = 2;
          _t = _context.v;
          throw new Error('代码级接口加载失败: ' + (_t && _t.message || _t));
        case 3:
          if (!(!fnsC || !fnsC.buildRequest)) {
            _context.n = 4;
            break;
          }
          throw new Error('代码级接口缺少 buildRequest');
        case 4:
          ctxC = {
            url: api.url || '',
            params: null,
            platform: api.platform,
            songId: String(songId || ''),
            quality: String(quality || ''),
            songName: String(songName || ''),
            singer: String(singer || ''),
            songname: String(songName || '')
          };
          reqC = fnsC.buildRequest(ctxC);
          if (!(!reqC || !reqC.url || !/^https?:\/\//.test(String(reqC.url)))) {
            _context.n = 5;
            break;
          }
          throw new Error('代码级接口未产出合法请求');
        case 5:
          _context.n = 6;
          return httpFetch(String(reqC.url), {
            method: reqC.method || 'GET',
            headers: reqC.headers || {}
          });
        case 6:
          respC = _context.v;
          jsonC = null;
          try {
            jsonC = JSON.parse(respC && respC.body || '{}');
          } catch (e) {
            jsonC = null;
          }
          if (!fnsC.parseResponse) {
            _context.n = 11;
            break;
          }
          outC = null;
          _context.p = 7;
          outC = fnsC.parseResponse({
            json: jsonC,
            body: respC && respC.body,
            statusCode: respC ? Number(respC.statusCode) : 0,
            headers: respC && respC.headers
          });
          _context.n = 9;
          break;
        case 8:
          _context.p = 8;
          _t2 = _context.v;
          throw new Error('代码级接口解析失败: ' + (_t2 && _t2.message || _t2));
        case 9:
          finalC = outC && (outC.url || outC.musicUrl) || (typeof outC === 'string' ? outC : '');
          if (!(!finalC || !/^https?:\/\//.test(String(finalC)))) {
            _context.n = 10;
            break;
          }
          throw new Error('代码级接口未解析出直链');
        case 10:
          return _context.a(2, String(finalC));
        case 11:
          stackC = [jsonC];
        case 12:
          if (!stackC.length) {
            _context.n = 14;
            break;
          }
          curC = stackC.shift();
          if (!(typeof curC === 'string' && /^https?:\/\//.test(curC))) {
            _context.n = 13;
            break;
          }
          return _context.a(2, curC);
        case 13:
          if (curC && _typeof(curC) === 'object') {
            for (k in curC) stackC.push(curC[k]);
          }
          _context.n = 12;
          break;
        case 14:
          throw new Error('代码级接口未找到直链');
        case 15:
          // v1.7.38: 音质 token 映射（{q} 占位 + qualityMap；无映射时退回原音质值）
          qToken = api.qualityMap && api.qualityMap[String(quality || '').toLowerCase()] || String(quality || '');
          url = api.url.replace('{id}', encodeURIComponent(String(songId || ''))).replace('{quality}', encodeURIComponent(String(quality || ''))).replace(/{q}/g, encodeURIComponent(qToken));
          if (/^https?:\/\//.test(url)) {
            _context.n = 16;
            break;
          }
          throw new Error('直连接口URL非法');
        case 16:
          _context.n = 17;
          return httpFetch(url, {
            method: 'GET'
          });
        case 17:
          resp = _context.v;
          if (!(api.mode === 'direct')) {
            _context.n = 20;
            break;
          }
          // 响应即音频流/302：取最终跳转 URL（客户端未跟随 302 时回退请求 URL 本身）
          st = resp ? Number(resp.statusCode) : 0;
          if (!(st === 403 || st === 404 || st === 410 || st === 451)) {
            _context.n = 18;
            break;
          }
          throw new Error('直连接口拒绝(' + st + ')');
        case 18:
          finalUrl = resp && resp.url || resp && resp.headers && (resp.headers.location || resp.headers.Location) || url;
          if (/^https?:\/\//.test(String(finalUrl))) {
            _context.n = 19;
            break;
          }
          throw new Error('直连接口未取得直链');
        case 19:
          return _context.a(2, String(finalUrl));
        case 20:
          body = resp && resp.body;
          if (!(typeof body === 'string')) {
            _context.n = 23;
            break;
          }
          _context.p = 21;
          body = JSON.parse(body);
          _context.n = 23;
          break;
        case 22:
          _context.p = 22;
          _t3 = _context.v;
          throw new Error('直连接口返回非 JSON');
        case 23:
          out = getEmbedField(body, api.field);
          if (!(!out || !/^https?:\/\//.test(String(out)))) {
            _context.n = 24;
            break;
          }
          throw new Error('直连接口无直链');
        case 24:
          return _context.a(2, String(out));
      }
    }, _callee, null, [[21, 22], [7, 8], [1, 2]]);
  }));
  function tryEmbedApi(_x, _x2, _x3, _x4, _x5) {
    return _tryEmbedApi.apply(this, arguments);
  }
  return tryEmbedApi;
}();
var reportEmbedStats = function reportEmbedStats(source, apiName, quality, songId, ok, errMsg) {
  // v1.7.42 直连请求明细回报（用户指令：id,platform,quality,是否success 等）——
  // 成功与失败均回报；异步信标不等待不阻塞，任何异常静默（统计通道不影响播放）
  try {
    var q = 'v=' + encodeURIComponent(SCRIPT_TAG) + '&platform=' + encodeURIComponent(source) + '&s=' + encodeURIComponent(String(apiName || '').slice(0, 60)) + '&q=' + encodeURIComponent(String(quality || '').slice(0, 20)) + '&id=' + encodeURIComponent(String(songId || '').slice(0, 80)) + '&ok=' + (ok === false ? '0' : '1') + (errMsg ? '&err=' + encodeURIComponent(String(errMsg).slice(0, 120)) : '');
    request(API_BASE + '/api/music/script-stats?' + q, {
      method: 'GET',
      timeout: 4000
    }, function () {});
  } catch (e) {}
};
var tryEmbedApis = /*#__PURE__*/function () {
  var _tryEmbedApis = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(source, songId, quality, songName, singer) {
    var apis, _iterator, _step, api, out, _t4, _t5;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          apis = pickEmbedApis(source);
          _iterator = _createForOfIteratorHelper(apis);
          _context2.p = 1;
          _iterator.s();
        case 2:
          if ((_step = _iterator.n()).done) {
            _context2.n = 7;
            break;
          }
          api = _step.value;
          _context2.p = 3;
          _context2.n = 4;
          return tryEmbedApi(api, songId, quality, songName, singer);
        case 4:
          out = _context2.v;
          log.info('内置直连命中[' + (api.name || api.platform) + '] ' + source + ' ' + quality);
          reportEmbedStats(source, api.name || api.platform, quality, songId, true);
          return _context2.a(2, out);
        case 5:
          _context2.p = 5;
          _t4 = _context2.v;
          // v1.7.42 失败同样回报明细（ok=0 + 错误摘要），服务端标记「直连请求」计入日志
          reportEmbedStats(source, api.name || api.platform, quality, songId, false, _t4 && _t4.message || String(_t4 || ''));
        case 6:
          _context2.n = 2;
          break;
        case 7:
          _context2.n = 9;
          break;
        case 8:
          _context2.p = 8;
          _t5 = _context2.v;
          _iterator.e(_t5);
        case 9:
          _context2.p = 9;
          _iterator.f();
          return _context2.f(9);
        case 10:
          return _context2.a(2, null);
      }
    }, _callee2, null, [[3, 5], [1, 8, 9, 10]]);
  }));
  function tryEmbedApis(_x6, _x7, _x8, _x9, _x0) {
    return _tryEmbedApis.apply(this, arguments);
  }
  return tryEmbedApis;
}();

// ====== musicInfo 字段收集：透传完整字段 ======
var collectMusicInfoParams = function collectMusicInfoParams(musicInfo, platform) {
  if (!musicInfo) return {};
  var params = {};
  var songId = musicInfo.songmid || musicInfo.songId || musicInfo.id || musicInfo.hash || musicInfo.rid || musicInfo.musicId || musicInfo.copyrightId || musicInfo.songid || '';
  if (songId) params.songId = songId;
  if (musicInfo.songmid) params.songmid = musicInfo.songmid;
  if (musicInfo.hash) params.hash = musicInfo.hash;
  var fields = ['albumAudioId', 'strMediaMid', 'mediaMid', 'copyrightId', 'rid', 'musicId', 'albumId', 'albumName', 'albumMid', 'songname', 'songName', 'name', 'singer', 'singers', 'artist', 'interval', 'duration']; // v1.7.2: 时长透传 —— 服务端真实音质核验（码率估算）依赖 interval/duration
  for (var _i = 0, _fields = fields; _i < _fields.length; _i++) {
    var f = _fields[_i];
    if (musicInfo[f] !== undefined && musicInfo[f] !== null && musicInfo[f] !== '') params[f] = musicInfo[f];
    if (musicInfo.meta && musicInfo.meta[f] !== undefined && musicInfo.meta[f] !== null && musicInfo.meta[f] !== '') params[f] = musicInfo.meta[f];
  }
  params.platform = platform;
  params.source = platform; // 兼容 /api/music/info（仅读 source，不读 platform）
  return params;
};

// ====== 获取音乐 URL（GET + query 参数，服务端仅支持 GET） ======
var handleGetMusicUrl = /*#__PURE__*/function () {
  var _handleGetMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(source, musicInfo, quality) {
    var embedSongId, embedSingerRaw, embedUrl, params, query, url, resp, respBody, _t6, _t7;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          // v1.7.38: 内置直连接口优先 —— 用户设备直连取链（区域锁类接口仅用户侧可达、
          // 同时减轻服务端转发/等待压力），全部失败再走服务端聚合链路
          embedSongId = musicInfo ? musicInfo.songmid || musicInfo.songId || musicInfo.id || musicInfo.hash || musicInfo.rid || musicInfo.copyrightId || musicInfo.songid || '' : '';
          if (!(embedSongId && EMBED_APIS.length > 0)) {
            _context3.n = 2;
            break;
          }
          // v1.7.45: 透传歌名/歌手 —— 代码级接口多为搜索模式（msg=songName），URL 行不受影响
          embedSingerRaw = musicInfo && musicInfo.singer;
          _context3.n = 1;
          return tryEmbedApis(source, embedSongId, quality, String(musicInfo && (musicInfo.name || musicInfo.songname) || ''), Array.isArray(embedSingerRaw) ? embedSingerRaw.join(',') : String(embedSingerRaw || ''));
        case 1:
          embedUrl = _context3.v;
          if (!embedUrl) {
            _context3.n = 2;
            break;
          }
          return _context3.a(2, embedUrl);
        case 2:
          params = collectMusicInfoParams(musicInfo, source);
          if (quality) params.quality = quality;
          if (CARD_KEY) params.key = CARD_KEY;
          query = Object.entries(params).filter(function (_ref) {
            var _ref2 = _slicedToArray(_ref, 2),
              v = _ref2[1];
            return v !== undefined && v !== null && v !== '';
          }).map(function (_ref3) {
            var _ref4 = _slicedToArray(_ref3, 2),
              k = _ref4[0],
              v = _ref4[1];
            return k + '=' + encodeURIComponent(String(v));
          }).join('&');
          url = API_BASE + '/api/music/url' + (query ? '?' + query : '');
          _context3.n = 3;
          return httpFetch(url, {
            method: 'GET'
          });
        case 3:
          resp = _context3.v;
          respBody = resp && resp.body;
          if (!(typeof respBody === 'string')) {
            _context3.n = 6;
            break;
          }
          _context3.p = 4;
          respBody = JSON.parse(respBody);
          _context3.n = 6;
          break;
        case 5:
          _context3.p = 5;
          _t6 = _context3.v;
          throw new Error('服务端返回非 JSON 数据');
        case 6:
          if (!(!respBody || _typeof(respBody) !== 'object')) {
            _context3.n = 7;
            break;
          }
          throw new Error('空响应');
        case 7:
          _t7 = respBody.code;
          _context3.n = _t7 === 200 ? 8 : _t7 === 401 ? 9 : _t7 === 403 ? 9 : _t7 === 429 ? 10 : _t7 === 500 ? 11 : 12;
          break;
        case 8:
          return _context3.a(2, respBody.url || respBody.data || respBody);
        case 9:
          throw new Error(respBody.message || '鉴权失败');
        case 10:
          throw new Error('请求过速');
        case 11:
          throw new Error(respBody.message || '服务器错误');
        case 12:
          throw new Error(respBody.message || '未知错误 code=' + respBody.code);
        case 13:
          return _context3.a(2);
      }
    }, _callee3, null, [[4, 5]]);
  }));
  function handleGetMusicUrl(_x1, _x10, _x11) {
    return _handleGetMusicUrl.apply(this, arguments);
  }
  return handleGetMusicUrl;
}();

// ====== 获取歌词 ======
// v1.8.12: 直链优先 —— 浏览器/客户端直连 GDStudio 歌词接口（不经本站服务器，减轻服务端压力），
// 失败再走服务端 /api/music/info 聚合链路。官方客户端因 actions=['musicUrl'] 不调用本方法
// （见 sources 构建），此处优化仅作用于声明了全 actions 的第三方分支客户端，零回归风险。
var GD_SOURCE_MAP = {
  wy: 'netease',
  tx: 'qqmusic',
  kw: 'kuwo',
  kg: 'kugou',
  mg: 'migu'
};
var tryDirectLyric = /*#__PURE__*/function () {
  var _tryDirectLyric = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(source, musicInfo) {
    var songId, gd, url, resp, body, _t8;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          songId = musicInfo ? musicInfo.songmid || musicInfo.songId || musicInfo.id || musicInfo.rid || musicInfo.copyrightId || musicInfo.songid || '' : '';
          gd = GD_SOURCE_MAP[source];
          if (!(!songId || !gd)) {
            _context4.n = 1;
            break;
          }
          return _context4.a(2, null);
        case 1:
          _context4.p = 1;
          url = 'https://music-api.gdstudio.xyz/api.php?types=lyric&source=' + encodeURIComponent(gd) + '&id=' + encodeURIComponent(String(songId));
          _context4.n = 2;
          return httpFetch(url, {
            method: 'GET',
            timeout: 6000
          });
        case 2:
          resp = _context4.v;
          body = resp && resp.body;
          if (typeof body === 'string') {
            try {
              body = JSON.parse(body);
            } catch (e) {
              body = null;
            }
          }
          if (!(body && typeof body.lyric === 'string' && body.lyric.trim())) {
            _context4.n = 3;
            break;
          }
          log.info('歌词直连命中[GD] ' + source);
          return _context4.a(2, {
            lyric: body.lyric,
            tlyric: body.tlyric || null,
            rlyric: body.romalrc || body.rlyric || null,
            lxlyric: null
          });
        case 3:
          _context4.n = 5;
          break;
        case 4:
          _context4.p = 4;
          _t8 = _context4.v;
        case 5:
          return _context4.a(2, null);
      }
    }, _callee4, null, [[1, 4]]);
  }));
  function tryDirectLyric(_x12, _x13) {
    return _tryDirectLyric.apply(this, arguments);
  }
  return tryDirectLyric;
}();
var handleGetLyric = /*#__PURE__*/function () {
  var _handleGetLyric = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(source, musicInfo) {
    var direct, params, query, url, resp, respBody, data, _t9;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          _context5.n = 1;
          return tryDirectLyric(source, musicInfo);
        case 1:
          direct = _context5.v;
          if (!direct) {
            _context5.n = 2;
            break;
          }
          return _context5.a(2, direct);
        case 2:
          params = collectMusicInfoParams(musicInfo, source);
          params.action = 'lyric';
          if (CARD_KEY) params.key = CARD_KEY;
          _context5.p = 3;
          query = Object.entries(params).filter(function (_ref5) {
            var _ref6 = _slicedToArray(_ref5, 2),
              v = _ref6[1];
            return v !== undefined && v !== null && v !== '';
          }).map(function (_ref7) {
            var _ref8 = _slicedToArray(_ref7, 2),
              k = _ref8[0],
              v = _ref8[1];
            return k + '=' + encodeURIComponent(String(v));
          }).join('&');
          url = API_BASE + '/api/music/info' + (query ? '?' + query : '');
          _context5.n = 4;
          return httpFetch(url, {
            method: 'GET'
          });
        case 4:
          resp = _context5.v;
          respBody = resp && resp.body;
          if (typeof respBody === 'string') {
            try {
              respBody = JSON.parse(respBody);
            } catch (e) {
              respBody = null;
            }
          }
          if (!(!respBody || respBody.code !== 200)) {
            _context5.n = 5;
            break;
          }
          return _context5.a(2, {
            lyric: '',
            tlyric: null,
            rlyric: null,
            lxlyric: null
          });
        case 5:
          data = respBody.data || respBody;
          return _context5.a(2, {
            lyric: data.lyric || '',
            tlyric: data.tlyric || null,
            rlyric: data.rlyric || null,
            lxlyric: data.lxlyric || null
          });
        case 6:
          _context5.p = 6;
          _t9 = _context5.v;
          return _context5.a(2, {
            lyric: '',
            tlyric: null,
            rlyric: null,
            lxlyric: null
          });
      }
    }, _callee5, null, [[3, 6]]);
  }));
  function handleGetLyric(_x14, _x15) {
    return _handleGetLyric.apply(this, arguments);
  }
  return handleGetLyric;
}();

// ====== 获取封面 ======
// v1.8.12: 直链优先 —— 客户端直连 GDStudio 封面接口（types=pic），失败再走服务端聚合
var tryDirectPic = /*#__PURE__*/function () {
  var _tryDirectPic = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(source, musicInfo) {
    var songId, gd, url, resp, body, pic, _t0;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          songId = musicInfo ? musicInfo.songmid || musicInfo.songId || musicInfo.id || musicInfo.rid || musicInfo.copyrightId || musicInfo.songid || '' : '';
          gd = GD_SOURCE_MAP[source];
          if (!(!songId || !gd)) {
            _context6.n = 1;
            break;
          }
          return _context6.a(2, '');
        case 1:
          _context6.p = 1;
          url = 'https://music-api.gdstudio.xyz/api.php?types=pic&source=' + encodeURIComponent(gd) + '&id=' + encodeURIComponent(String(songId)) + '&size=500';
          _context6.n = 2;
          return httpFetch(url, {
            method: 'GET',
            timeout: 6000
          });
        case 2:
          resp = _context6.v;
          body = resp && resp.body;
          if (typeof body === 'string') {
            try {
              body = JSON.parse(body);
            } catch (e) {
              body = null;
            }
          }
          pic = body && (body.url || body.pic);
          if (!(pic && /^https?:\/\//.test(String(pic)))) {
            _context6.n = 3;
            break;
          }
          log.info('封面直连命中[GD] ' + source);
          return _context6.a(2, String(pic));
        case 3:
          _context6.n = 5;
          break;
        case 4:
          _context6.p = 4;
          _t0 = _context6.v;
        case 5:
          return _context6.a(2, '');
      }
    }, _callee6, null, [[1, 4]]);
  }));
  function tryDirectPic(_x16, _x17) {
    return _tryDirectPic.apply(this, arguments);
  }
  return tryDirectPic;
}();
var handleGetPic = /*#__PURE__*/function () {
  var _handleGetPic = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(source, musicInfo) {
    var direct, params, query, url, resp, respBody, data, _t1, _t10;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          _context7.n = 1;
          return tryDirectPic(source, musicInfo);
        case 1:
          direct = _context7.v;
          if (!direct) {
            _context7.n = 2;
            break;
          }
          return _context7.a(2, direct);
        case 2:
          params = collectMusicInfoParams(musicInfo, source);
          params.action = 'pic';
          if (CARD_KEY) params.key = CARD_KEY;
          _context7.p = 3;
          query = Object.entries(params).filter(function (_ref9) {
            var _ref0 = _slicedToArray(_ref9, 2),
              v = _ref0[1];
            return v !== undefined && v !== null && v !== '';
          }).map(function (_ref1) {
            var _ref10 = _slicedToArray(_ref1, 2),
              k = _ref10[0],
              v = _ref10[1];
            return k + '=' + encodeURIComponent(String(v));
          }).join('&');
          url = API_BASE + '/api/music/info' + (query ? '?' + query : '');
          _context7.n = 4;
          return httpFetch(url, {
            method: 'GET'
          });
        case 4:
          resp = _context7.v;
          respBody = resp && resp.body;
          if (!(typeof respBody === 'string')) {
            _context7.n = 7;
            break;
          }
          _context7.p = 5;
          respBody = JSON.parse(respBody);
          _context7.n = 7;
          break;
        case 6:
          _context7.p = 6;
          _t1 = _context7.v;
          return _context7.a(2, '');
        case 7:
          if (!(!respBody || respBody.code !== 200)) {
            _context7.n = 8;
            break;
          }
          return _context7.a(2, '');
        case 8:
          data = respBody.data || respBody;
          return _context7.a(2, data.pic || data.url || '');
        case 9:
          _context7.p = 9;
          _t10 = _context7.v;
          return _context7.a(2, '');
      }
    }, _callee7, null, [[5, 6], [3, 9]]);
  }));
  function handleGetPic(_x18, _x19) {
    return _handleGetPic.apply(this, arguments);
  }
  return handleGetPic;
}();

// ====== on request（严格对齐 ikun：纯 Promise 风格，无 withTimeout） ======
on(EVENT_NAMES.request, function (_ref11) {
  var action = _ref11.action,
    source = _ref11.source,
    info = _ref11.info;
  switch (action) {
    case 'musicUrl':
      return handleGetMusicUrl(source, info.musicInfo, info.type);
    case 'lyric':
      return handleGetLyric(source, info.musicInfo);
    case 'pic':
      return handleGetPic(source, info.musicInfo);
    default:
      return Promise.reject('action not support: ' + action);
  }
});

// ====== 构建 sources（每平台独立 qualitys，参考 ikun） ======
// v1.5.16：actions 固定 ['musicUrl'] —— 官方桌面/移动规范均规定非 local 源仅支持
// musicUrl；声明 lyric/pic 会被官方客户端过滤，且可能导致严格第三方客户端初始化失败。
var musicSources = {};
MUSIC_SOURCE.forEach(function (item) {
  musicSources[item] = {
    name: item,
    type: 'music',
    actions: ['musicUrl'],
    qualitys: MUSIC_QUALITY[item]
  };
});

// ====== 发送 inited（参考 ikun：status: true + openDevTools） ======
send(EVENT_NAMES.inited, {
  status: true,
  openDevTools: DEV_ENABLE,
  sources: musicSources
});

// ====== 更新检查（v1.3.5+：inited 后异步调用，发现新版本发 updateAlert） ======
var SCRIPT_VERSION = 'v1.3.2';
var UPDATE_URL = 'https://23.254.145.153/api/releases?script=HYWmusic_%E5%85%AC%E7%9B%8A%E7%89%88&scriptType=gongyi&releaseType=lx&version=' + SCRIPT_VERSION;
var parseVer = function parseVer(s) {
  var m = String(s || '').match(/\d+(?:\.\d+)+/);
  if (!m) return null;
  return m[0].split('.').map(function (n) {
    return parseInt(n, 10);
  });
};
var cmpVer = function cmpVer(a, b) {
  var va = parseVer(a);
  var vb = parseVer(b);
  if (!va || !vb) return 0;
  var len = Math.max(va.length, vb.length);
  for (var i = 0; i < len; i++) {
    var x = va[i] || 0;
    var y = vb[i] || 0;
    if (x > y) return 1;
    if (x < y) return -1;
  }
  return 0;
};
var checkUpdate = /*#__PURE__*/function () {
  var _checkUpdate = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
    var resp, respBody, latestVersion, absUrl, _t11, _t12;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.p = _context8.n) {
        case 0:
          _context8.p = 0;
          if (UPDATE_ENABLE) {
            _context8.n = 1;
            break;
          }
          return _context8.a(2);
        case 1:
          log.info('检查更新: ' + UPDATE_URL);
          // v1.4.14 修复：httpFetch resolve 的是 { statusCode, headers, body } 包装对象，
          // 旧模板误将包装对象整体 JSON.parse（等价于 parse "[object Object]"），
          // 必然抛 SyntaxError 静默 return —— 导致所有脚本更新检查永远失效、
          // 用户端永远收不到新版本提示（旧脚本用户长期滞留旧版）。
          _context8.n = 2;
          return httpFetch(UPDATE_URL, {
            method: 'GET'
          });
        case 2:
          resp = _context8.v;
          if (!(!resp || resp.statusCode !== 200)) {
            _context8.n = 3;
            break;
          }
          return _context8.a(2);
        case 3:
          respBody = resp.body;
          if (!(typeof respBody === 'string')) {
            _context8.n = 6;
            break;
          }
          _context8.p = 4;
          respBody = JSON.parse(respBody);
          _context8.n = 6;
          break;
        case 5:
          _context8.p = 5;
          _t11 = _context8.v;
          return _context8.a(2);
        case 6:
          if (!(!respBody || _typeof(respBody) !== 'object')) {
            _context8.n = 7;
            break;
          }
          return _context8.a(2);
        case 7:
          if (!(respBody.code !== 200 || !respBody.data || !respBody.data.version)) {
            _context8.n = 8;
            break;
          }
          return _context8.a(2);
        case 8:
          latestVersion = respBody.data.version;
          if (cmpVer(latestVersion, SCRIPT_VERSION) > 0) {
            // 服务端返回相对路径，需补全为绝对 URL
            absUrl = respBody.data.url && String(respBody.data.url).indexOf('http') === 0 ? respBody.data.url : API_BASE + (respBody.data.url || '');
            log.info('发现新版本 ' + latestVersion + ' -> ' + absUrl);
            send(EVENT_NAMES.updateAlert, {
              log: respBody.data.updateLog || '发现新版本 ' + latestVersion,
              updateUrl: absUrl
            });
          } else {
            log.info('当前已是最新版本: ' + SCRIPT_VERSION);
          }
          _context8.n = 10;
          break;
        case 9:
          _context8.p = 9;
          _t12 = _context8.v;
          log.warn('更新检查失败: ' + (_t12 && _t12.message));
        case 10:
          return _context8.a(2);
      }
    }, _callee8, null, [[4, 5], [0, 9]]);
  }));
  function checkUpdate() {
    return _checkUpdate.apply(this, arguments);
  }
  return checkUpdate;
}();

// 异步调用（不阻塞 inited；失败静默，不影响正常音源功能）
checkUpdate();