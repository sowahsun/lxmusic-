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
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/*!
 * @name 星澜聚合音源 (StellarWave)
 * @description 星澜 v4.0.2 与墨澜 v2.3.6 融合版：落月 QQ 主线路 + 云记（海堂）/HYWmusic/星海/念心等备用后端，支持母带/全景声/汽水音乐
 * @version v4.0.2
 * @author 星澜团队
 * @homepage https://github.com/your-repo/StellarWave
 * @license MIT
 * @update 2026-11-06
 * @changelog
 *   - v4.0.2 (2026-11-06)
 *     · QQ 音乐主线路改为「落月」API（api.vkeys.cn），v2 geturl 失败自动降级到 v3 song/link
 *     · 落月音质映射：6=128k 8=320k 10=flac 11=hires 13=atmos 16=atmos_plus 14=master
 *     · 修复 HYWmusic 后端：卡密 6C1F-53W0-GRKI-EVFG，完整 musicInfo 参数（对齐 HYWmusic v1.2.0）
 *     · QQ / 酷狗后端池 HYWmusic 提升到可用位置
 *     · QQ 官方后端从 Cookie 提取真实 uin，检测试听片段（freeTrialInfo / RS0），避免只播放几秒
 *     · 各平台 HYWmusic 后端统一 getHYWMusicUrl 实现，按平台做音质降级映射
 *     · 白姬KG 卡密同步更新为 6C1F-53W0-GRKI-EVFG
 *   - v4.0.1 (2026-11-05) 修复与合并版本
 *     · 融合墨澜 v2.3.5：QQ / 咪咕 / 酷狗采用云记（海堂）resolve-url 为主线路
 *     · 新增汽水音乐 (qs) 音源（星海汽水双线路）
 *     · 咪咕：云记主线路 + 音质路径改写与降级探测
 *     · 网易云官方 enhance/player/url/v1：ids 改为 "[id]" 字符串，immerseType 仅 sky 携带
 *     · QQ 官方文件前缀：臻品母带 AI00、臻品音质 Q000、全景声 Q001/Q003
 *     · 移除 QQ 越权后端；URL 缓存 20 分钟；并发合并；滑动窗口限流
 *     · 请求 body 统一序列化为 JSON，全部请求增加超时兜底
 *     · 酷我：高音质走流媒体直链，普通音质跳过流媒体直链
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

// ==================== URL 解码函数 ====================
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

// ==================== 音质列表（每平台独立） ====================
var MUSIC_QUALITY = {
  tx: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'],
  wy: HAS_WY_COOKIE ? ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master'] : ['128k', '320k', 'flac'],
  kw: ['128k', '192k', '320k', 'flac', 'flac24bit'],
  kg: ['128k', '320k', 'flac', 'hires', 'atmos', 'master'],
  mg: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master'],
  qs: ['128k', '320k', 'flac', 'spatial', 'hires']
};
var MUSIC_SOURCE = Object.keys(MUSIC_QUALITY);

// ==================== 工具函数 ====================
var isBufferLike = function isBufferLike(obj) {
  return obj && _typeof(obj) === 'object' && (typeof Buffer !== 'undefined' && typeof Buffer.isBuffer === 'function' && Buffer.isBuffer(obj) || typeof obj.constructor === 'function' && obj.constructor.name === 'Buffer');
};
var parseBody = function parseBody(body) {
  if (body == null) return body;
  var tryJson = function tryJson(str) {
    if (typeof str !== 'string') return str;
    var trimmed = str.trim();
    if (trimmed.startsWith('{') || trimmed.startsWith('[') || trimmed.startsWith('"')) {
      try {
        return JSON.parse(trimmed);
      } catch (e) {}
    }
    return str;
  };
  if (typeof body === 'string') return tryJson(body);
  if (isBufferLike(body)) {
    try {
      var _globalThis$lx2;
      var text = (_globalThis$lx2 = globalThis.lx) !== null && _globalThis$lx2 !== void 0 && (_globalThis$lx2 = _globalThis$lx2.utils) !== null && _globalThis$lx2 !== void 0 && (_globalThis$lx2 = _globalThis$lx2.buffer) !== null && _globalThis$lx2 !== void 0 && _globalThis$lx2.bufToString ? globalThis.lx.utils.buffer.bufToString(body, 'utf-8') : typeof Buffer !== 'undefined' ? Buffer.from(body).toString('utf-8') : String(body);
      return tryJson(text);
    } catch (e) {
      return body;
    }
  }
  return body;
};
var normalizeOptions = function normalizeOptions(options) {
  var opts = _objectSpread({}, options);
  if (opts.body != null && _typeof(opts.body) === 'object' && !isBufferLike(opts.body)) {
    opts.body = JSON.stringify(opts.body);
    opts.headers = _objectSpread({
      'Content-Type': 'application/json'
    }, opts.headers || {});
  }
  return opts;
};
var httpFetch = function httpFetch(url) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {
    method: 'GET'
  };
  return new Promise(function (resolve, reject) {
    var timeout = options.timeout || 15000;
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      reject(new Error('请求超时 ' + timeout + 'ms'));
    }, timeout);
    request(url, _objectSpread(_objectSpread({}, normalizeOptions(options)), {}, {
      timeout
    }), function (err, resp) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) return reject(err);
      resolve({
        body: parseBody(resp.body),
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
  var candidates = [];
  var _iterator = _createForOfIteratorHelper(paths),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var path = _step.value;
      var _val = obj;
      var _iterator2 = _createForOfIteratorHelper(path),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var key = _step2.value;
          if (_val == null) {
            _val = undefined;
            break;
          }
          _val = _val[key];
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      if (Array.isArray(_val)) candidates.push.apply(candidates, _toConsumableArray(_val));else if (_val != null) candidates.push(_val);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  for (var _i2 = 0, _candidates = candidates; _i2 < _candidates.length; _i2++) {
    var val = _candidates[_i2];
    if (typeof val !== 'string') continue;
    if (val.startsWith('http://') || val.startsWith('https://')) return val;
    if (val.startsWith('//')) return 'https:' + val;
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

// ==================== SHA256 工具 ====================
var sha256 = function () {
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
      h = this.h7;
    var blocks = this.blocks;
    for (var j = 0; j < 64; j++) {
      if (j >= 16) {
        var w0 = blocks[j - 15],
          w1 = blocks[j - 2];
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
    return [h0, h1, h2, h3, h4, h5, h6, h7].map(function (x) {
      return HEX_CHARS[x >> 28 & 0x0F] + HEX_CHARS[x >> 24 & 0x0F] + HEX_CHARS[x >> 20 & 0x0F] + HEX_CHARS[x >> 16 & 0x0F] + HEX_CHARS[x >> 12 & 0x0F] + HEX_CHARS[x >> 8 & 0x0F] + HEX_CHARS[x >> 4 & 0x0F] + HEX_CHARS[x & 0x0F];
    }).join('');
  };
  return function (message) {
    return new Sha256().update(message).hex();
  };
}();
var HELLO_WORLD_SECRET_KEY = 'JaJ?a7Nwk_Fgj?2o:znAkst';
var HELLO_WORLD_SCRIPT_MD5 = '1888f9865338afe6d5534b35171c61a4';
var HYW_API_BASE = 'https://103.79.184.97';
var HYW_CARD_KEY = '6C1F-53W0-GRKI-EVFG';

// ==================== HYWmusic 通用参数收集 & 请求（对齐 HYWmusic v1.2.0） ====================

var collectMusicInfoParams = function collectMusicInfoParams(musicInfo, platform) {
  if (!musicInfo) return {};
  var params = {};
  var songId = musicInfo.songmid || musicInfo.songId || musicInfo.id || musicInfo.hash || musicInfo.rid || musicInfo.musicId || musicInfo.copyrightId || musicInfo.songid || '';
  if (songId) params.songId = songId;
  if (musicInfo.songmid) params.songmid = musicInfo.songmid;
  if (musicInfo.hash) params.hash = musicInfo.hash;
  var fields = ['albumAudioId', 'strMediaMid', 'mediaMid', 'copyrightId', 'rid', 'musicId', 'albumId', 'albumName', 'albumMid', 'songname', 'songName', 'name', 'singer', 'singers', 'artist'];
  for (var _i3 = 0, _fields = fields; _i3 < _fields.length; _i3++) {
    var f = _fields[_i3];
    if (musicInfo[f] !== undefined && musicInfo[f] !== null && musicInfo[f] !== '') params[f] = musicInfo[f];
    if (musicInfo.meta && musicInfo.meta[f] !== undefined && musicInfo.meta[f] !== null && musicInfo.meta[f] !== '') params[f] = musicInfo.meta[f];
  }
  params.platform = platform;
  params.source = platform;
  return params;
};
var HYW_QUALITY_MAP = {
  tx: {
    '128k': '128k',
    '320k': '320k',
    flac: 'flac',
    flac24bit: 'flac24bit',
    hires: 'flac24bit',
    atmos: 'flac24bit',
    atmos_plus: 'flac24bit',
    master: 'flac24bit'
  },
  kg: {
    '128k': '128k',
    '320k': '320k',
    flac: 'flac',
    flac24bit: 'flac24bit',
    hires: 'flac24bit',
    atmos: 'flac24bit',
    atmos_plus: 'flac24bit',
    master: 'flac24bit'
  },
  wy: {
    '128k': '128k',
    '320k': '320k',
    flac: 'flac',
    flac24bit: 'flac24bit',
    hires: 'flac24bit',
    atmos: 'flac24bit',
    master: 'flac24bit'
  },
  kw: {
    '128k': '128k',
    '320k': '320k',
    flac: 'flac',
    flac24bit: 'flac24bit'
  },
  mg: {
    '128k': '128k',
    '320k': '320k'
  }
};
var getHYWMusicUrl = /*#__PURE__*/function () {
  var _getHYWMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(source, songmid, quality, musicInfo) {
    var params, map, query, url, res, d;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          params = collectMusicInfoParams(musicInfo, source);
          if (!params.songId && songmid) params.songId = songmid;
          if (quality) {
            map = HYW_QUALITY_MAP[source];
            params.quality = map && map[quality] ? map[quality] : quality;
          }
          if (HYW_CARD_KEY) params.key = HYW_CARD_KEY;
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
          url = HYW_API_BASE + '/api/music/url' + (query ? '?' + query : '');
          _context.n = 1;
          return httpFetch(url, {
            method: 'GET',
            timeout: 10000,
            headers: {
              'User-Agent': 'Mozilla/5.0',
              Accept: 'application/json'
            }
          });
        case 1:
          res = _context.v;
          d = res.body;
          if (!(!d || _typeof(d) !== 'object')) {
            _context.n = 2;
            break;
          }
          throw new Error('HYWmusic: 空响应');
        case 2:
          if (!(d.code === 200)) {
            _context.n = 5;
            break;
          }
          if (!d.url) {
            _context.n = 3;
            break;
          }
          return _context.a(2, d.url);
        case 3:
          if (!(d.data && d.data.url)) {
            _context.n = 4;
            break;
          }
          return _context.a(2, d.data.url);
        case 4:
          if (!(typeof d.data === 'string' && d.data.startsWith('http'))) {
            _context.n = 5;
            break;
          }
          return _context.a(2, d.data);
        case 5:
          if (!(d.code === 401 || d.code === 403)) {
            _context.n = 6;
            break;
          }
          throw new Error('HYWmusic: 鉴权失败');
        case 6:
          if (!(d.code === 429)) {
            _context.n = 7;
            break;
          }
          throw new Error('HYWmusic: 请求过速');
        case 7:
          throw new Error('HYWmusic: ' + (d.message || d.msg || 'code=' + d.code));
        case 8:
          return _context.a(2);
      }
    }, _callee);
  }));
  function getHYWMusicUrl(_x, _x2, _x3, _x4) {
    return _getHYWMusicUrl.apply(this, arguments);
  }
  return getHYWMusicUrl;
}();
var extractUinFromCookie = function extractUinFromCookie(cookie) {
  if (!cookie) return '0';
  var match = /(?:^|;\s*)uin=o?(\d+)/.exec(cookie);
  return match ? match[1] : '0';
};

// ==================== 音质映射表 ====================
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
    s: 'Q000',
    e: '.flac'
  },
  hires: {
    s: 'Q000',
    e: '.flac'
  },
  atmos: {
    s: 'Q001',
    e: '.flac'
  },
  atmos_plus: {
    s: 'Q003',
    e: '.flac'
  },
  master: {
    s: 'AI00',
    e: '.flac'
  }
};
var WY_LEVEL_MAP = {
  '128k': 'standard',
  '320k': 'exhigh',
  flac: 'lossless',
  flac24bit: 'hires',
  hires: 'hires',
  atmos: 'sky',
  master: 'jymaster'
};
var KW_LEVEL_MAP = {
  '128k': '128k',
  '192k': '128k',
  '320k': '320k',
  flac: 'lossless',
  flac24bit: 'lossless'
};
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

// 落月 QQ 音质 → 落月 quality 参数
var LUOYUE_TX_QUALITY = {
  '128k': 6,
  '320k': 8,
  flac: 10,
  flac24bit: 10,
  hires: 11,
  atmos: 13,
  atmos_plus: 16,
  master: 14
};

// ==================== 运行参数（缓存 / 限流） ====================

var CACHE_TTL = 1200000;
var CACHE_MAX_ENTRIES = 500;
var RATE_LIMIT_MAX = 3;
var RATE_LIMIT_WINDOW = 1000;
var RATE_LIMIT_MAX_WAIT = 1500;
var LOG_DEBUG = false;
var DEBUGLog = function DEBUGLog() {
  var _console;
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }
  if (LOG_DEBUG) (_console = console).log.apply(_console, ['[星澜-DEBUG]'].concat(args));
};

// ==================== baimusic QQ 加密工具（备用后端） ====================

var _u8 = function _u8(arr) {
  var bytes = new Uint8Array(arr.length);
  for (var i = 0; i < arr.length; i++) bytes[i] = arr[i];
  return bytes;
};
var _utf8Encode = function _utf8Encode(str) {
  var bytes = [];
  for (var i = 0; i < str.length; i++) {
    var code = str.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff && i + 1 < str.length) {
      var next = str.charCodeAt(i + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        code = 0x10000 + (code - 0xd800 << 10) + (next - 0xdc00);
        i++;
      }
    }
    if (code < 0x80) bytes.push(code);else if (code < 0x800) bytes.push(0xc0 | code >> 6, 0x80 | code & 63);else if (code < 0x10000) bytes.push(0xe0 | code >> 12, 0x80 | code >> 6 & 63, 0x80 | code & 63);else bytes.push(0xf0 | code >> 18, 0x80 | code >> 12 & 63, 0x80 | code >> 6 & 63, 0x80 | code & 63);
  }
  return _u8(bytes);
};
var _base64Encode = function _base64Encode(bytes) {
  var b64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  var out = '';
  for (var i = 0; i < bytes.length; i += 3) {
    var b0 = bytes[i];
    var b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    var b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    out += b64[b0 >> 2];
    out += b64[(b0 & 3) << 4 | b1 >> 4];
    out += i + 1 < bytes.length ? b64[(b1 & 15) << 2 | b2 >> 6] : '=';
    out += i + 2 < bytes.length ? b64[b2 & 63] : '=';
  }
  return out;
};
var _base64Decode = function _base64Decode(str) {
  var b64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  var map = {};
  for (var i = 0; i < b64.length; i++) map[b64[i]] = i;
  str = str.replace(/=+$/, '');
  var out = [];
  var buffer = 0,
    bits = 0;
  for (var _i4 = 0; _i4 < str.length; _i4++) {
    buffer = buffer << 6 | map[str[_i4]];
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out.push(buffer >> bits & 0xff);
    }
  }
  return _u8(out);
};
var _hexDecode = function _hexDecode(hex) {
  var out = new Uint8Array(hex.length / 2);
  for (var i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
  return out;
};
var _sha256 = function _sha256(bytes) {
  var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  var l = bytes.length;
  var bitLen = l * 8;
  var padded = new Uint8Array((l + 8 >> 6 << 6) + 64);
  padded.set(bytes);
  padded[l] = 0x80;
  var dv = new DataView(padded.buffer);
  dv.setUint32(padded.length - 4, bitLen >>> 0, false);
  dv.setUint32(padded.length - 8, Math.floor(bitLen / 0x100000000), false);
  var h0 = 0x6a09e667,
    h1 = 0xbb67ae85,
    h2 = 0x3c6ef372,
    h3 = 0xa54ff53a;
  var h4 = 0x510e527f,
    h5 = 0x9b05688c,
    h6 = 0x1f83d9ab,
    h7 = 0x5be0cd19;
  var w = new Array(64);
  var rotr = function rotr(x, n) {
    return x >>> n | x << 32 - n;
  };
  for (var i = 0; i < padded.length; i += 64) {
    for (var t = 0; t < 16; t++) w[t] = dv.getUint32(i + t * 4, false);
    for (var _t = 16; _t < 64; _t++) {
      var s0 = rotr(w[_t - 15], 7) ^ rotr(w[_t - 15], 18) ^ w[_t - 15] >>> 3;
      var s1 = rotr(w[_t - 2], 17) ^ rotr(w[_t - 2], 19) ^ w[_t - 2] >>> 10;
      w[_t] = w[_t - 16] + s0 + w[_t - 7] + s1 | 0;
    }
    var a = h0,
      b = h1,
      c = h2,
      d = h3,
      e = h4,
      f = h5,
      g = h6,
      h = h7;
    for (var _t2 = 0; _t2 < 64; _t2++) {
      var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      var ch = e & f ^ ~e & g;
      var temp1 = h + S1 + ch + K[_t2] + w[_t2] | 0;
      var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      var maj = a & b ^ a & c ^ b & c;
      var temp2 = S0 + maj | 0;
      h = g;
      g = f;
      f = e;
      e = d + temp1 | 0;
      d = c;
      c = b;
      b = a;
      a = temp1 + temp2 | 0;
    }
    h0 = h0 + a | 0;
    h1 = h1 + b | 0;
    h2 = h2 + c | 0;
    h3 = h3 + d | 0;
    h4 = h4 + e | 0;
    h5 = h5 + f | 0;
    h6 = h6 + g | 0;
    h7 = h7 + h | 0;
  }
  var toHex = function toHex(x) {
    return ('00000000' + (x >>> 0).toString(16)).slice(-8);
  };
  return toHex(h0) + toHex(h1) + toHex(h2) + toHex(h3) + toHex(h4) + toHex(h5) + toHex(h6) + toHex(h7);
};
var _hmacSha256Hex = function _hmacSha256Hex(key, msg) {
  var k = key.length > 64 ? _hexDecode(_sha256(key)) : key;
  var ipad = new Uint8Array(64);
  var opad = new Uint8Array(64);
  for (var i = 0; i < 64; i++) ipad[i] = 0x36;
  for (var _i5 = 0; _i5 < 64; _i5++) opad[_i5] = 0x5c;
  for (var _i6 = 0; _i6 < k.length; _i6++) {
    ipad[_i6] ^= k[_i6];
    opad[_i6] ^= k[_i6];
  }
  var inner = new Uint8Array(ipad.length + msg.length);
  inner.set(ipad);
  inner.set(msg, ipad.length);
  var outer = new Uint8Array(opad.length + 32);
  outer.set(opad);
  outer.set(_hexDecode(_sha256(inner)), opad.length);
  return _sha256(outer);
};
var _SBOX = [0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76, 0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0, 0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15, 0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75, 0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84, 0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf, 0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8, 0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2, 0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73, 0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb, 0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79, 0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08, 0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a, 0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e, 0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf, 0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16];
var _buildMagicSbox = function _buildMagicSbox() {
  var s = _SBOX.slice();
  var swaps = [[0, 99], [82, 120], [160, 224], [27, 212]];
  for (var _i7 = 0, _swaps = swaps; _i7 < _swaps.length; _i7++) {
    var _swaps$_i = _slicedToArray(_swaps[_i7], 2),
      a = _swaps$_i[0],
      b = _swaps$_i[1];
    var t = s[a];
    s[a] = s[b];
    s[b] = t;
  }
  return s;
};
var _REQ_KEY = _u8([0x4b, 0x72, 0x9a, 0xf3, 0x1d, 0x88, 0xc5, 0x07, 0xbe, 0x34, 0x61, 0xaa, 0x09, 0x55, 0xe2, 0x7c]);
var _REQ_IV = _u8([0x3f, 0x91, 0x6d, 0x04, 0xba, 0x27, 0xcc, 0x58, 0x14, 0xf9, 0x8b, 0xe0, 0x72, 0x4a, 0xd6, 0x01]);
var _RESP_KEY = _u8([0x9c, 0x4e, 0x71, 0xb2, 0xda, 0x38, 0x06, 0xf5, 0x83, 0xcc, 0x1a, 0x47, 0x29, 0xe8, 0x5d, 0xbf]);
var _HMAC_KEY = _u8([0x5a, 0x1f, 0x8e, 0x3c, 0xb7, 0x92, 0x64, 0x0d, 0xfa, 0x48, 0x15, 0x7b, 0xe3, 0xc9, 0x2a, 0x86]);
var _magicAesEncrypt = function _magicAesEncrypt(plaintext) {
  var bytes = _utf8Encode(plaintext);
  var padLen = 16 - bytes.length % 16;
  var padByte = padLen ^ 90;
  var padded = new Uint8Array(bytes.length + padLen);
  padded.set(bytes);
  for (var i = bytes.length; i < padded.length; i++) padded[i] = padByte;
  var sbox = _buildMagicSbox();
  var key = _REQ_KEY;
  var iv = _REQ_IV.slice();
  var out = new Uint8Array(padded.length);
  for (var _i8 = 0; _i8 < padded.length; _i8 += 16) {
    var block = new Array(16);
    for (var j = 0; j < 16; j++) block[j] = padded[_i8 + j] & 0xff ^ iv[j];
    for (var _j = 0; _j < 16; _j++) block[_j] = sbox[block[_j]];
    for (var _j2 = 0; _j2 < 16; _j2++) block[_j2] = block[_j2] ^ key[_j2];
    var shifted = new Array(16);
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) shifted[r * 4 + c] = block[r * 4 + (c + r) % 4];
    for (var _j3 = 0; _j3 < 16; _j3++) {
      out[_i8 + _j3] = shifted[_j3];
      iv[_j3] = shifted[_j3];
    }
  }
  return _base64Encode(out);
};
var _rc4Decrypt = function _rc4Decrypt(b64) {
  var data = _base64Decode(b64);
  var key = _RESP_KEY;
  var s = new Array(256);
  for (var _i9 = 0; _i9 < 256; _i9++) s[_i9] = _i9;
  var j = 0;
  for (var _i0 = 0; _i0 < 256; _i0++) {
    j = j + s[_i0] + key[_i0 % key.length] & 0xff;
    var t = s[_i0];
    s[_i0] = s[j];
    s[j] = t;
  }
  var out = new Uint8Array(data.length);
  var i = 0;
  j = 0;
  for (var k = 0; k < data.length; k++) {
    i = i + 1 & 0xff;
    j = j + s[i] & 0xff;
    var _t3 = s[i];
    s[i] = s[j];
    s[j] = _t3;
    out[k] = data[k] ^ s[s[i] + s[j] & 0xff];
  }
  var result = '';
  for (var ci = 0; ci < out.length;) {
    var b = out[ci];
    if (b < 0x80) {
      result += String.fromCharCode(b);
      ci++;
    } else if (b >= 0xc0 && b < 0xe0) {
      result += String.fromCharCode((b & 31) << 6 | out[ci + 1] & 63);
      ci += 2;
    } else if (b >= 0xe0 && b < 0xf0) {
      result += String.fromCharCode((b & 15) << 12 | (out[ci + 1] & 63) << 6 | out[ci + 2] & 63);
      ci += 3;
    } else {
      var cp = (b & 7) << 18 | (out[ci + 1] & 63) << 12 | (out[ci + 2] & 63) << 6 | out[ci + 3] & 63;
      result += String.fromCharCode(0xd800 + (cp - 0x10000 >> 10), 0xdc00 + (cp - 0x10000 & 1023));
      ci += 4;
    }
  }
  return result;
};

// ==================== 云记（海堂）通用接口 ====================

var HTS_API_HOSTS = ['https://musicserver.haitangw.cc/v1/', 'https://qt.haitangw.net/v1/'];
var HTS_UA = 'Mozilla/5.0 (Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36';
var genRequestId = function genRequestId() {
  var chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  var suffix = '';
  for (var i = 0; i < 10; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
  return 'qm-muwat0on-' + suffix;
};
var HTS_TX_LEVEL = {
  '128k': 'standard',
  '320k': 'exhigh',
  flac: 'lossless',
  flac24bit: 'hires',
  hires: 'hires',
  atmos: 'hires',
  atmos_plus: 'sur',
  master: 'jymaster'
};
var htsResolveUrl = /*#__PURE__*/function () {
  var _htsResolveUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(source, rid, level) {
    var errors, _i1, _HTS_API_HOSTS, host, res, d, _t4;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          errors = [];
          _i1 = 0, _HTS_API_HOSTS = HTS_API_HOSTS;
        case 1:
          if (!(_i1 < _HTS_API_HOSTS.length)) {
            _context2.n = 7;
            break;
          }
          host = _HTS_API_HOSTS[_i1];
          _context2.p = 2;
          _context2.n = 3;
          return httpFetch(host + 'music/resolve-url', {
            method: 'POST',
            timeout: 10000,
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': HTS_UA,
              'x-request-id': genRequestId()
            },
            body: {
              source: source,
              rid: String(rid),
              level: level
            }
          });
        case 3:
          res = _context2.v;
          d = res.body;
          if (!(d && d.data && d.data.url)) {
            _context2.n = 4;
            break;
          }
          return _context2.a(2, d.data.url);
        case 4:
          errors.push(host + ' -> ' + (d && (d.message || d.msg) || 'HTTP ' + res.statusCode));
          _context2.n = 6;
          break;
        case 5:
          _context2.p = 5;
          _t4 = _context2.v;
          errors.push(host + ' -> ' + _t4.message);
        case 6:
          _i1++;
          _context2.n = 1;
          break;
        case 7:
          throw new Error(errors.join(' | ') || '无可用播放链接');
        case 8:
          return _context2.a(2);
      }
    }, _callee2, null, [[2, 5]]);
  }));
  function htsResolveUrl(_x5, _x6, _x7) {
    return _htsResolveUrl.apply(this, arguments);
  }
  return htsResolveUrl;
}();

// ==================== 咪咕音质路径重写（取自云记） ====================
var MG_PATH_DEFAULT = '标清高清/MP3_128_16_Stero';
var MG_QUALITY_PATH = {
  '128k': {
    dir: MG_PATH_DEFAULT,
    ext: '.mp3'
  },
  '320k': {
    dir: '标清高清/MP3_320_16_Stero',
    ext: '.mp3'
  },
  flac: {
    dir: '歌曲下载/flac',
    ext: '.flac'
  },
  flac24bit: {
    dir: '歌曲下载/flac_24bit',
    ext: '.flac'
  },
  hires: {
    dir: '歌曲下载/flac_24bit',
    ext: '.flac'
  },
  atmos: {
    dir: '歌曲下载/wav_3d',
    ext: '.wav'
  },
  master: {
    dir: '歌曲下载/wav_32bit',
    ext: '.wav'
  }
};
var rewriteMiguUrl = function rewriteMiguUrl(rawUrl, quality) {
  if (typeof rawUrl !== 'string' || !rawUrl) return rawUrl;
  var target = MG_QUALITY_PATH[quality];
  if (!target) return rawUrl;
  try {
    var u = decodeURIComponent(rawUrl).split('?')[0];
    var before = u;
    u = u.replace(MG_PATH_DEFAULT, target.dir);
    u = u.replace(/\.mp3$/, target.ext);
    if (u === before && quality !== '128k') {
      console.log('[mg] 云记咪咕: 链接未命中音质路径，返回原始链接（可能仍为 128k）');
    }
    return encodeURI(u);
  } catch (e) {
    DEBUGLog('[mg] URL 重写失败，返回原始链接', e.message);
    return rawUrl;
  }
};
var MG_QUALITY_CHAIN = {
  master: ['master', 'flac', '320k', '128k'],
  atmos: ['atmos', 'flac', '320k', '128k'],
  hires: ['hires', 'flac', '320k', '128k'],
  flac24bit: ['flac24bit', 'flac', '320k', '128k'],
  flac: ['flac', '320k', '128k'],
  '320k': ['320k', '128k'],
  '128k': ['128k']
};
var probePlayable = /*#__PURE__*/function () {
  var _probePlayable = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(url) {
    var res, _t5;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          _context3.p = 0;
          _context3.n = 1;
          return httpFetch(url, {
            method: 'HEAD',
            timeout: 5000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36'
            }
          });
        case 1:
          res = _context3.v;
          return _context3.a(2, res.statusCode >= 200 && res.statusCode < 400);
        case 2:
          _context3.p = 2;
          _t5 = _context3.v;
          return _context3.a(2, true);
      }
    }, _callee3, null, [[0, 2]]);
  }));
  function probePlayable(_x8) {
    return _probePlayable.apply(this, arguments);
  }
  return probePlayable;
}();
var resolveMiguUrl = /*#__PURE__*/function () {
  var _resolveMiguUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(rawUrl, quality) {
    var chain, lastUrl, i, url;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          if (!(typeof rawUrl !== 'string' || !rawUrl)) {
            _context4.n = 1;
            break;
          }
          return _context4.a(2, rawUrl);
        case 1:
          chain = MG_QUALITY_CHAIN[quality] || [quality];
          lastUrl = rawUrl;
          i = 0;
        case 2:
          if (!(i < chain.length)) {
            _context4.n = 10;
            break;
          }
          url = rewriteMiguUrl(rawUrl, chain[i]);
          if (url) {
            _context4.n = 3;
            break;
          }
          return _context4.a(3, 9);
        case 3:
          if (!(url === lastUrl && i > 0)) {
            _context4.n = 4;
            break;
          }
          return _context4.a(3, 9);
        case 4:
          lastUrl = url;
          if (!(url === rawUrl)) {
            _context4.n = 5;
            break;
          }
          return _context4.a(2, url);
        case 5:
          if (!(i === chain.length - 1)) {
            _context4.n = 6;
            break;
          }
          return _context4.a(2, url);
        case 6:
          _context4.n = 7;
          return probePlayable(url);
        case 7:
          if (!_context4.v) {
            _context4.n = 8;
            break;
          }
          return _context4.a(2, url);
        case 8:
          DEBUGLog('[mg] 档位不可用，降级重试:', chain[i], '->', chain[i + 1]);
        case 9:
          i++;
          _context4.n = 2;
          break;
        case 10:
          return _context4.a(2, lastUrl);
      }
    }, _callee4);
  }));
  function resolveMiguUrl(_x9, _x0) {
    return _resolveMiguUrl.apply(this, arguments);
  }
  return resolveMiguUrl;
}();

// ==================== Fish API ====================
var FISH_DOMAIN = 'music.gdstudio.xyz';
var FISH_VERSION = '20260510';
var fishSign = /*#__PURE__*/function () {
  var _fishSign = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(secret) {
    var timeRes, timeStr, signInput;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return httpFetch(_u('cookn5**') + FISH_DOMAIN + '/time', {
            method: 'GET',
            timeout: 10000
          });
        case 1:
          timeRes = _context5.v;
          timeStr = String(Number(timeRes.body) || Date.now()).slice(0, 9);
          signInput = FISH_DOMAIN + '|' + FISH_VERSION + '|' + timeStr + '|' + secret;
          return _context5.a(2, md5(signInput).slice(-8).toUpperCase());
      }
    }, _callee5);
  }));
  function fishSign(_x1) {
    return _fishSign.apply(this, arguments);
  }
  return fishSign;
}();
var fishPost = /*#__PURE__*/function () {
  var _fishPost = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(params, secret) {
    var sign, body, res;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          _context6.n = 1;
          return fishSign(secret);
        case 1:
          sign = _context6.v;
          params.s = sign;
          body = objToForm(params);
          _context6.n = 2;
          return httpFetch(_u('cookn5**') + FISH_DOMAIN + '/api.php', {
            method: 'POST',
            timeout: 15000,
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
              Origin: _u('cookn5**') + FISH_DOMAIN,
              Referer: _u('cookn5**') + FISH_DOMAIN + '/',
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
              'X-Requested-With': 'XMLHttpRequest'
            },
            body
          });
        case 2:
          res = _context6.v;
          return _context6.a(2, res.body);
      }
    }, _callee6);
  }));
  function fishPost(_x10, _x11) {
    return _fishPost.apply(this, arguments);
  }
  return fishPost;
}();

// -------- ygking QQ --------
var getYgkingTx = /*#__PURE__*/function () {
  var _getYgkingTx = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(songId, quality, musicInfo) {
    var _d$data;
    var mid, qMap, q, url, resp, d;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          mid = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.strMediaMid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.mediaMid) || songId;
          if (mid) {
            _context7.n = 1;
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
          _context7.n = 2;
          return httpFetch(url, {
            method: 'GET',
            timeout: 8000
          });
        case 2:
          resp = _context7.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 0 && d !== null && d !== void 0 && (_d$data = d.data) !== null && _d$data !== void 0 && _d$data[mid])) {
            _context7.n = 3;
            break;
          }
          return _context7.a(2, d.data[mid]);
        case 3:
          throw new Error('ygking 失败');
        case 4:
          return _context7.a(2);
      }
    }, _callee7);
  }));
  function getYgkingTx(_x12, _x13, _x14) {
    return _getYgkingTx.apply(this, arguments);
  }
  return getYgkingTx;
}();

// -------- 残像 WY --------
var getCanxiang = /*#__PURE__*/function () {
  var _getCanxiang = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(songId, quality, musicInfo) {
    var _d$data2;
    var id, name, singer, qMap, type, token, params, query, url, resp, d;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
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
            _context8.n = 1;
            break;
          }
          params.id = String(id);
          _context8.n = 3;
          break;
        case 1:
          if (!name) {
            _context8.n = 2;
            break;
          }
          params.msg = name + (singer ? ' ' + singer : '');
          params.n = 1;
          _context8.n = 3;
          break;
        case 2:
          throw new Error('残像: 缺少 id 或歌名');
        case 3:
          query = Object.keys(params).map(function (k) {
            return k + '=' + encodeURIComponent(params[k]);
          }).join('&');
          url = _u('cookn5**\\kd)^\\isd\\ib)^i*\\kd*rtthpnd^:') + query;
          _context8.n = 4;
          return httpFetch(url, {
            method: 'GET',
            timeout: 8000
          });
        case 4:
          resp = _context8.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && (_d$data2 = d.data) !== null && _d$data2 !== void 0 && _d$data2.url)) {
            _context8.n = 5;
            break;
          }
          return _context8.a(2, d.data.url);
        case 5:
          throw new Error('残像 失败');
        case 6:
          return _context8.a(2);
      }
    }, _callee8);
  }));
  function getCanxiang(_x15, _x16, _x17) {
    return _getCanxiang.apply(this, arguments);
  }
  return getCanxiang;
}();

// -------- 星海聚合（通用） --------
var getXinghai = /*#__PURE__*/function () {
  var _getXinghai = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(platform, songId, quality, musicInfo) {
    var sourceMap, source, id, name, singer, qMap, qualityParam, url, resp, d;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          sourceMap = {
            kw: 'kw',
            kg: 'kg',
            mg: 'migu'
          };
          source = sourceMap[platform];
          if (source) {
            _context9.n = 1;
            break;
          }
          throw new Error('星海聚合: 不支持平台 ' + platform);
        case 1:
          id = platform === 'kg' ? (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || songId : (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || songId;
          if (id) {
            _context9.n = 2;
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
          _context9.n = 3;
          return httpFetch(url, {
            method: 'GET',
            timeout: 8000
          });
        case 3:
          resp = _context9.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && d.url)) {
            _context9.n = 4;
            break;
          }
          return _context9.a(2, d.url);
        case 4:
          throw new Error('星海聚合 失败');
        case 5:
          return _context9.a(2);
      }
    }, _callee9);
  }));
  function getXinghai(_x18, _x19, _x20, _x21) {
    return _getXinghai.apply(this, arguments);
  }
  return getXinghai;
}();
var getXinghaiKw = function getXinghaiKw(s, q, m) {
  return getXinghai('kw', s, q, m);
};
var getXinghaiKg = function getXinghaiKg(s, q, m) {
  return getXinghai('kg', s, q, m);
};
var getXinghaiMg = function getXinghaiMg(s, q, m) {
  return getXinghai('mg', s, q, m);
};

// -------- yunmge 酷我 --------
var getYunmgeKw = /*#__PURE__*/function () {
  var _getYunmgeKw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(songId, quality, musicInfo) {
    var _d$data3;
    var id, brMap, wantBr, url, resp, d, list, _loop, _ret, _i10, _arr, fallback;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          id = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songId;
          if (id) {
            _context1.n = 1;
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
          _context1.n = 2;
          return httpFetch(url, {
            method: 'GET',
            timeout: 8000
          });
        case 2:
          resp = _context1.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && (_d$data3 = d.data) !== null && _d$data3 !== void 0 && _d$data3.all_bitrates)) {
            _context1.n = 8;
            break;
          }
          list = d.data.all_bitrates;
          _loop = /*#__PURE__*/_regenerator().m(function _loop() {
            var br, item;
            return _regenerator().w(function (_context0) {
              while (1) switch (_context0.n) {
                case 0:
                  br = _arr[_i10];
                  if (!(br < wantBr)) {
                    _context0.n = 1;
                    break;
                  }
                  return _context0.a(2, 0);
                case 1:
                  item = list.find(function (b) {
                    return b.bitrate === br || String(b.bitrate) === String(br);
                  });
                  if (!(item && item.play_url)) {
                    _context0.n = 2;
                    break;
                  }
                  return _context0.a(2, {
                    v: item.play_url
                  });
                case 2:
                  return _context0.a(2);
              }
            }, _loop);
          });
          _i10 = 0, _arr = [4000, 2000, 320, 192, 128];
        case 3:
          if (!(_i10 < _arr.length)) {
            _context1.n = 7;
            break;
          }
          return _context1.d(_regeneratorValues(_loop()), 4);
        case 4:
          _ret = _context1.v;
          if (!(_ret === 0)) {
            _context1.n = 5;
            break;
          }
          return _context1.a(3, 6);
        case 5:
          if (!_ret) {
            _context1.n = 6;
            break;
          }
          return _context1.a(2, _ret.v);
        case 6:
          _i10++;
          _context1.n = 3;
          break;
        case 7:
          fallback = list.find(function (b) {
            return b.play_url;
          });
          if (!fallback) {
            _context1.n = 8;
            break;
          }
          return _context1.a(2, fallback.play_url);
        case 8:
          throw new Error('yunmge 失败');
        case 9:
          return _context1.a(2);
      }
    }, _callee0);
  }));
  function getYunmgeKw(_x22, _x23, _x24) {
    return _getYunmgeKw.apply(this, arguments);
  }
  return getYunmgeKw;
}();

// -------- 念心酷狗 --------
var getNianxinKg = /*#__PURE__*/function () {
  var _getNianxinKg = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(songId, quality, musicInfo) {
    var hash, levelMap, level, url, resp, d;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songId;
          if (hash) {
            _context10.n = 1;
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
          _context10.n = 2;
          return httpFetch(url, {
            method: 'GET',
            timeout: 8000
          });
        case 2:
          resp = _context10.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && d.url)) {
            _context10.n = 3;
            break;
          }
          return _context10.a(2, d.url);
        case 3:
          if (!(typeof d === 'string' && d.startsWith('http'))) {
            _context10.n = 4;
            break;
          }
          return _context10.a(2, d);
        case 4:
          throw new Error('念心 失败');
        case 5:
          return _context10.a(2);
      }
    }, _callee1);
  }));
  function getNianxinKg(_x25, _x26, _x27) {
    return _getNianxinKg.apply(this, arguments);
  }
  return getNianxinKg;
}();

// ==================== FFAPI 通用 ====================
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
  var _getFFAPI = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(songmid, quality, musicInfo) {
    var src, id, page, res, d, _t6;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.p = _context11.n) {
        case 0:
          src = musicInfo && musicInfo.source || '';
          id = songmid || '';
          if (id) {
            _context11.n = 1;
            break;
          }
          return _context11.a(2, '');
        case 1:
          page = '';
          if (!(src === 'tx')) {
            _context11.n = 2;
            break;
          }
          page = 'https://y.qq.com/n/ryqq/songDetail/' + id;
          _context11.n = 7;
          break;
        case 2:
          if (!(src === 'wy')) {
            _context11.n = 3;
            break;
          }
          page = 'https://music.163.com/song?id=' + id;
          _context11.n = 7;
          break;
        case 3:
          if (!(src === 'kw')) {
            _context11.n = 4;
            break;
          }
          page = 'https://www.kuwo.cn/play_detail/' + id;
          _context11.n = 7;
          break;
        case 4:
          if (!(src === 'kg')) {
            _context11.n = 5;
            break;
          }
          page = 'https://www.kugou.com/song/#hash=' + id;
          _context11.n = 7;
          break;
        case 5:
          if (!(src === 'mg')) {
            _context11.n = 6;
            break;
          }
          page = 'https://music.migu.cn/v3/music/song/' + id;
          _context11.n = 7;
          break;
        case 6:
          return _context11.a(2, '');
        case 7:
          _context11.n = 8;
          return httpFetch('https://ffapi.cn/int/v2/songurl?url=' + encodeURIComponent(page), {
            method: 'GET',
            timeout: 10000
          });
        case 8:
          res = _context11.v;
          d = res && res.body;
          if (!(typeof d === 'string')) {
            _context11.n = 11;
            break;
          }
          _context11.p = 9;
          return _context11.a(2, extractFFURL(JSON.parse(d)));
        case 10:
          _context11.p = 10;
          _t6 = _context11.v;
          return _context11.a(2, '');
        case 11:
          return _context11.a(2, extractFFURL(d));
      }
    }, _callee10, null, [[9, 10]]);
  }));
  function getFFAPI(_x28, _x29, _x30) {
    return _getFFAPI.apply(this, arguments);
  }
  return getFFAPI;
}();

// ==================== QQ 音乐后端池（v4.0.2 落月主线路） ====================
var TX_BACKENDS = [
// === 主接口: 落月 QQ（api.vkeys.cn，v4.0.2 重写） ===
{
  name: '落月QQ',
  fetch: function () {
    var _fetch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(songmid, quality, musicInfo) {
      var mid, q, _d$data4, res, d, url, _d$data5, _res, _d, _url, _t7, _t8;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.p = _context12.n) {
          case 0:
            mid = String((musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.strMediaMid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.mediaMid) || songmid || '');
            if (mid) {
              _context12.n = 1;
              break;
            }
            throw new Error('落月QQ: 缺少歌曲 mid');
          case 1:
            q = LUOYUE_TX_QUALITY[quality];
            if (q) {
              _context12.n = 2;
              break;
            }
            throw new Error('落月QQ: 不支持音质 ' + quality);
          case 2:
            _context12.p = 2;
            _context12.n = 3;
            return httpFetch(`https://api.vkeys.cn/v2/music/tencent/geturl?mid=${encodeURIComponent(mid)}&quality=${q}`, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 3:
            res = _context12.v;
            d = res.body;
            url = (d === null || d === void 0 || (_d$data4 = d.data) === null || _d$data4 === void 0 ? void 0 : _d$data4.url) || (typeof (d === null || d === void 0 ? void 0 : d.data) === 'string' && d.data.startsWith('http') ? d.data : '');
            if (!(url && isHttpUrl(url))) {
              _context12.n = 4;
              break;
            }
            return _context12.a(2, url);
          case 4:
            _context12.n = 6;
            break;
          case 5:
            _context12.p = 5;
            _t7 = _context12.v;
            DEBUGLog('[落月QQ] v2 geturl 失败:', _t7.message);
          case 6:
            _context12.p = 6;
            _context12.n = 7;
            return httpFetch(`https://api.vkeys.cn/music/tencent/song/link?mid=${encodeURIComponent(mid)}&quality=${q}`, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 7:
            _res = _context12.v;
            _d = _res.body;
            _url = (_d === null || _d === void 0 || (_d$data5 = _d.data) === null || _d$data5 === void 0 ? void 0 : _d$data5.url) || (typeof (_d === null || _d === void 0 ? void 0 : _d.data) === 'string' && _d.data.startsWith('http') ? _d.data : '');
            if (!(_url && isHttpUrl(_url))) {
              _context12.n = 8;
              break;
            }
            return _context12.a(2, _url);
          case 8:
            _context12.n = 10;
            break;
          case 9:
            _context12.p = 9;
            _t8 = _context12.v;
            DEBUGLog('[落月QQ] v3 song/link 失败:', _t8.message);
          case 10:
            throw new Error('落月QQ: 两线路均未返回有效 URL');
          case 11:
            return _context12.a(2);
        }
      }, _callee11, null, [[6, 9], [2, 5]]);
    }));
    function fetch(_x31, _x32, _x33) {
      return _fetch.apply(this, arguments);
    }
    return fetch;
  }()
},
// === 备用接口: 云记（海堂） ===
{
  name: '云记QQ(海堂)',
  fetch: function () {
    var _fetch2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(songmid, quality, musicInfo) {
      var mid, level;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            mid = String((musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songmid || '');
            if (mid) {
              _context13.n = 1;
              break;
            }
            throw new Error('云记QQ: 缺少歌曲ID');
          case 1:
            level = HTS_TX_LEVEL[quality];
            if (level) {
              _context13.n = 2;
              break;
            }
            throw new Error('云记QQ: 不支持音质 ' + quality);
          case 2:
            _context13.n = 3;
            return htsResolveUrl('tx', mid, level);
          case 3:
            return _context13.a(2, _context13.v);
        }
      }, _callee12);
    }));
    function fetch(_x34, _x35, _x36) {
      return _fetch2.apply(this, arguments);
    }
    return fetch;
  }()
},
// === 备用接口: HYWmusic QQ ===
{
  name: 'HYWmusic QQ',
  fetch: function () {
    var _fetch3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(songmid, quality, musicInfo) {
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            _context14.n = 1;
            return getHYWMusicUrl('tx', songmid, quality, musicInfo);
          case 1:
            return _context14.a(2, _context14.v);
        }
      }, _callee13);
    }));
    function fetch(_x37, _x38, _x39) {
      return _fetch3.apply(this, arguments);
    }
    return fetch;
  }()
},
// === 备用接口: baimusic QQ ===
{
  name: 'baimusic QQ',
  fetch: function () {
    var _fetch4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(songmid, quality, musicInfo) {
      var _musicInfo$songmid;
      var mid, q, plain, enc, sig, res, d, dec;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            mid = String((_musicInfo$songmid = musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) !== null && _musicInfo$songmid !== void 0 ? _musicInfo$songmid : '');
            if (mid) {
              _context15.n = 1;
              break;
            }
            throw new Error('baimusic QQ: 缺少歌曲ID');
          case 1:
            q = quality === 'hires' ? 'flac24bit' : quality;
            plain = JSON.stringify({
              mid: mid,
              quality: q
            });
            enc = _magicAesEncrypt(plain);
            sig = _hmacSha256Hex(_HMAC_KEY, _utf8Encode(enc));
            _context15.n = 2;
            return httpFetch('http://106.55.0.102/baimusic/qqhoturl.php', {
              method: 'POST',
              timeout: 15000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Linux; Android 15; V2453A Build/AP3A.240905.015.A2_V000L1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.7390.5 Mobile Safari/537.36',
                Accept: '*/*',
                'Accept-Language': 'zh-CN,zh;q=0.9',
                'Content-Type': 'application/octet-stream',
                'X-Sig': sig
              },
              body: enc
            });
          case 2:
            res = _context15.v;
            d = res.body;
            if (!(!d || _typeof(d) !== 'object' || !d.d)) {
              _context15.n = 3;
              break;
            }
            throw new Error('baimusic QQ: 响应缺少d字段' + (d !== null && d !== void 0 && d.error ? ': ' + d.error : ''));
          case 3:
            dec = JSON.parse(_rc4Decrypt(d.d));
            if (dec.url) {
              _context15.n = 4;
              break;
            }
            throw new Error('baimusic QQ: ' + (dec.error || '获取URL失败'));
          case 4:
            return _context15.a(2, dec.url);
        }
      }, _callee14);
    }));
    function fetch(_x40, _x41, _x42) {
      return _fetch4.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'QQ官方',
  fetch: function () {
    var _fetch5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(songmid, quality) {
      var _d$req_;
      var fileInfo, guid, file, uin, reqData, headers, res, d, info, sip;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            fileInfo = TX_FILE_CONFIG[quality];
            if (fileInfo) {
              _context16.n = 1;
              break;
            }
            throw new Error('不支持的音质');
          case 1:
            guid = randomGuid();
            file = fileInfo.s + songmid + fileInfo.e;
            uin = HAS_TX_COOKIE ? extractUinFromCookie(TX_COOKIE) : '0';
            reqData = {
              req_0: {
                module: 'vkey.GetVkeyServer',
                method: 'CgiGetVkey',
                param: {
                  filename: [file],
                  guid,
                  songmid: [songmid],
                  songtype: [0],
                  uin,
                  loginflag: HAS_TX_COOKIE ? 1 : 0,
                  platform: '20'
                }
              },
              loginUin: uin,
              comm: {
                uin,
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
            _context16.n = 2;
            return httpFetch(_u('cookn5**p)t)ll)^jh*^bd(]di*hpnd^p)a^b'), {
              method: 'POST',
              headers,
              body: JSON.stringify(reqData)
            });
          case 2:
            res = _context16.v;
            d = res.body;
            info = d === null || d === void 0 || (_d$req_ = d.req_0) === null || _d$req_ === void 0 || (_d$req_ = _d$req_.data) === null || _d$req_ === void 0 || (_d$req_ = _d$req_.midurlinfo) === null || _d$req_ === void 0 ? void 0 : _d$req_[0];
            if (!(info !== null && info !== void 0 && info.purl)) {
              _context16.n = 4;
              break;
            }
            if (!(info.freeTrialInfo || /RS0/i.test(info.purl))) {
              _context16.n = 3;
              break;
            }
            throw new Error('QQ官方: 仅返回试听片段（VIP歌曲需在头部配置 @tx_cookie）');
          case 3:
            sip = d.req_0.data.sip || [_u('cookn5**dnpm`)nom`\\h)llhpnd^)ll)^jh*')];
            return _context16.a(2, sip[Math.floor(Math.random() * sip.length)] + info.purl);
          case 4:
            throw new Error('QQ官方: 无数据');
          case 5:
            return _context16.a(2);
        }
      }, _callee15);
    }));
    function fetch(_x43, _x44) {
      return _fetch5.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
          case 0:
            _context17.n = 1;
            return httpFetch(_u('cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8ll!njibhd_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context17.v;
            d = res.body;
            if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d.url)) {
              _context17.n = 2;
              break;
            }
            return _context17.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context17.a(2);
        }
      }, _callee16);
    }));
    function fetch(_x45, _x46) {
      return _fetch6.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HelloWorld QQ',
  fetch: function () {
    var _fetch7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(songmid, quality, musicInfo) {
      var _d$data6, _d$data6$startsWith, _d$playUrl, _d$playUrl$startsWith, _d$url, _d$url$startsWith, _d$data7, _d$data7$startsWith;
      var keyword, qMap, type, url, res, d;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.n) {
          case 0:
            keyword = encodeURIComponent((musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.name) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songName) || '');
            if (keyword) {
              _context18.n = 1;
              break;
            }
            throw new Error('HelloWorld QQ: 缺少歌曲名');
          case 1:
            qMap = {
              '128k': '0',
              '320k': '1',
              flac: '4',
              master: '5'
            };
            type = qMap[quality] || '1';
            url = _u('cookn5**\\)\\\\)^\\]*ll)hpnd^:hnb8') + keyword + _u('!i8,!otk`8') + type;
            _context18.n = 2;
            return httpFetch(url, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
              }
            });
          case 2:
            res = _context18.v;
            d = res.body;
            if (!(d !== null && d !== void 0 && (_d$data6 = d.data) !== null && _d$data6 !== void 0 && (_d$data6 = _d$data6.music) !== null && _d$data6 !== void 0 && (_d$data6$startsWith = _d$data6.startsWith) !== null && _d$data6$startsWith !== void 0 && _d$data6$startsWith.call(_d$data6, 'http'))) {
              _context18.n = 3;
              break;
            }
            return _context18.a(2, d.data.music);
          case 3:
            if (!(d !== null && d !== void 0 && (_d$playUrl = d.playUrl) !== null && _d$playUrl !== void 0 && (_d$playUrl$startsWith = _d$playUrl.startsWith) !== null && _d$playUrl$startsWith !== void 0 && _d$playUrl$startsWith.call(_d$playUrl, 'http'))) {
              _context18.n = 4;
              break;
            }
            return _context18.a(2, d.playUrl);
          case 4:
            if (!(d !== null && d !== void 0 && (_d$url = d.url) !== null && _d$url !== void 0 && (_d$url$startsWith = _d$url.startsWith) !== null && _d$url$startsWith !== void 0 && _d$url$startsWith.call(_d$url, 'http'))) {
              _context18.n = 5;
              break;
            }
            return _context18.a(2, d.url);
          case 5:
            if (!(d !== null && d !== void 0 && (_d$data7 = d.data) !== null && _d$data7 !== void 0 && (_d$data7 = _d$data7.url) !== null && _d$data7 !== void 0 && (_d$data7$startsWith = _d$data7.startsWith) !== null && _d$data7$startsWith !== void 0 && _d$data7$startsWith.call(_d$data7, 'http'))) {
              _context18.n = 6;
              break;
            }
            return _context18.a(2, d.data.url);
          case 6:
            throw new Error('HelloWorld QQ: 无有效链接');
          case 7:
            return _context18.a(2);
        }
      }, _callee17);
    }));
    function fetch(_x47, _x48, _x49) {
      return _fetch7.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'vkeys',
  fetch: function () {
    var _fetch8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(songmid, quality) {
      var _d$data8;
      var qualityMap, q, res, d;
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
            throw new Error('vkeys 不支持的音质');
          case 1:
            _context19.n = 2;
            return httpFetch(_u('cookn5**\\kd)qf`tn)^i*q-*hpnd^*o`i^`io*b`opmg:hd_8') + songmid + '&quality=' + q, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 2:
            res = _context19.v;
            d = res.body;
            if (!(d !== null && d !== void 0 && (_d$data8 = d.data) !== null && _d$data8 !== void 0 && _d$data8.url)) {
              _context19.n = 3;
              break;
            }
            return _context19.a(2, d.data.url);
          case 3:
            if (!(d !== null && d !== void 0 && d.url)) {
              _context19.n = 4;
              break;
            }
            return _context19.a(2, d.url);
          case 4:
            throw new Error('vkeys: 无数据');
          case 5:
            return _context19.a(2);
        }
      }, _callee18);
    }));
    function fetch(_x50, _x51) {
      return _fetch8.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '317ak',
  fetch: function () {
    var _fetch9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(songmid, quality) {
      var brMap, br, res, url;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.n) {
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
            _context20.n = 1;
            return httpFetch(_u('cookn5**\\kd).,2\\f)^i*\\kd*tditp`*lltditp`:^f`t8UF21LE>DC0KKD>EJJSPC!d8') + songmid + '&br=' + br + '&type=json&lrc=1', {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context20.v;
            url = extractUrl(res.body, [['url'], ['data', 'url']]);
            if (!url) {
              _context20.n = 2;
              break;
            }
            return _context20.a(2, url);
          case 2:
            throw new Error('317ak: 无数据');
          case 3:
            return _context20.a(2);
        }
      }, _callee19);
    }));
    function fetch(_x52, _x53) {
      return _fetch9.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心直链',
  fetch: function () {
    var _fetch0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.n) {
          case 0:
            _context21.n = 1;
            return httpFetch(_u('cookn5**hpnd^)isdisu)^jh*fbll*os)kck:d_8') + songmid + '&level=' + quality + '&type=mp3', {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context21.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith(_u('cook5**')) || d.startsWith(_u('cookn5**'))))) {
              _context21.n = 2;
              break;
            }
            return _context21.a(2, d);
          case 2:
            if (!(d !== null && d !== void 0 && d.url)) {
              _context21.n = 3;
              break;
            }
            return _context21.a(2, d.url);
          case 3:
            throw new Error('念心直链: 无数据');
          case 4:
            return _context21.a(2);
        }
      }, _callee20);
    }));
    function fetch(_x54, _x55) {
      return _fetch0.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'FishAPI',
  fetch: function () {
    var _fetch1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(songmid, quality) {
      var brMap, br, result, url;
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.n) {
          case 0:
            brMap = {
              '128k': 128,
              '320k': 320,
              flac: 740,
              flac24bit: 999
            };
            br = brMap[quality];
            if (br) {
              _context22.n = 1;
              break;
            }
            throw new Error('FishAPI 不支持的音质');
          case 1:
            _context22.n = 2;
            return fishPost({
              types: 'url',
              id: songmid,
              source: 'qq',
              br
            }, encodeURIComponent(songmid));
          case 2:
            result = _context22.v;
            url = result && result.url ? cleanUrl(String(result.url)) : '';
            if (!url.startsWith('http')) {
              _context22.n = 3;
              break;
            }
            return _context22.a(2, url);
          case 3:
            throw new Error('FishAPI: 无数据');
          case 4:
            return _context22.a(2);
        }
      }, _callee21);
    }));
    function fetch(_x56, _x57) {
      return _fetch1.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ygking QQ',
  fetch: getYgkingTx
}, {
  name: 'FFAPI',
  fetch: getFFAPI
}];

// ==================== 网易云后端池 ====================
var WY_BACKENDS = [{
  name: '网易云官方',
  fetch: function () {
    var _fetch10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(songmid, quality) {
      var _d$data9, _d$data0;
      var level, targetUrl, eapiUrl, payload, encrypted, cookieValue, res, d;
      return _regenerator().w(function (_context23) {
        while (1) switch (_context23.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            targetUrl = _u('cookn5**dio`ma\\^`.)hpnd^),1.)^jh*`\\kd*njib*`ic\\i^`*kg\\t`m*pmg*q,');
            eapiUrl = '/api/song/enhance/player/url/v1';
            payload = {
              ids: '[' + String(songmid) + ']',
              level,
              encodeType: 'flac'
            };
            if (level === 'sky') payload.immerseType = 'c51';
            encrypted = wyEapi(eapiUrl, payload);
            cookieValue = 'os=pc; appver=2.10.2.200154; osver=; deviceId=pyncm!';
            if (HAS_WY_COOKIE) cookieValue = WY_COOKIE + '; ' + cookieValue;
            _context23.n = 1;
            return httpFetch(targetUrl, {
              method: 'POST',
              timeout: 10000,
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Chrome/91.0.4472.164 NeteaseMusicDesktop/2.10.2.200154',
                Referer: _u('cookn5**hpnd^),1.)^jh*'),
                Cookie: cookieValue
              },
              body: 'params=' + encrypted.params
            });
          case 1:
            res = _context23.v;
            d = res.body;
            if (!(d !== null && d !== void 0 && (_d$data9 = d.data) !== null && _d$data9 !== void 0 && (_d$data9 = _d$data9[0]) !== null && _d$data9 !== void 0 && _d$data9.url && !d.data[0].freeTrialInfo)) {
              _context23.n = 2;
              break;
            }
            return _context23.a(2, d.data[0].url);
          case 2:
            if (!(d !== null && d !== void 0 && (_d$data0 = d.data) !== null && _d$data0 !== void 0 && (_d$data0 = _d$data0[0]) !== null && _d$data0 !== void 0 && _d$data0.freeTrialInfo)) {
              _context23.n = 3;
              break;
            }
            throw new Error('VIP歌曲仅试听（配置Cookie后可用完整版）');
          case 3:
            if (!(d !== null && d !== void 0 && d.code && d.code !== 200)) {
              _context23.n = 4;
              break;
            }
            throw new Error('网易云官方: code ' + d.code + ' ' + (d.message || ''));
          case 4:
            throw new Error('网易云官方: 无数据');
          case 5:
            return _context23.a(2);
        }
      }, _callee22);
    }));
    function fetch(_x58, _x59) {
      return _fetch10.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ikun网易云',
  fetch: function () {
    var _fetch11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(songmid, quality, musicInfo) {
      var _musicInfo$hash;
      var songId, res, d;
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.n) {
          case 0:
            songId = (_musicInfo$hash = musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) !== null && _musicInfo$hash !== void 0 ? _musicInfo$hash : songmid;
            _context24.n = 1;
            return httpFetch(_u('cookn5**^)rrrr`])ojk*hpnd^*pmg'), {
              method: 'POST',
              timeout: 10000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'lx-music-request/2.9.0',
                'X-Api-Key': ''
              },
              body: JSON.stringify({
                source: 'wy',
                musicId: songId,
                quality
              }),
              follow_max: 5
            });
          case 1:
            res = _context24.v;
            d = res.body;
            if (!(!d || isNaN(Number(d.code)))) {
              _context24.n = 2;
              break;
            }
            throw new Error('ikun网易云: 未知错误');
          case 2:
            if (!(d.code === 200 && d.url)) {
              _context24.n = 3;
              break;
            }
            return _context24.a(2, d.url);
          case 3:
            if (!(d.code === 403)) {
              _context24.n = 4;
              break;
            }
            throw new Error('ikun网易云: 鉴权失败');
          case 4:
            if (!(d.code === 429)) {
              _context24.n = 5;
              break;
            }
            throw new Error('ikun网易云: 请求过速');
          case 5:
            throw new Error('ikun网易云: ' + (d.message || '获取URL失败'));
          case 6:
            return _context24.a(2);
        }
      }, _callee23);
    }));
    function fetch(_x60, _x61, _x62) {
      return _fetch11.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '笒鬼鬼',
  fetch: function () {
    var _fetch12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(songmid, quality) {
      var _d$data1;
      var level, res, d;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context25.n = 1;
            return httpFetch(_u('cookn5**\\kd)^`ibpdbpd)^i*\\kd*i`o`\\n`*hpnd^Zq,)kck:d_8') + songmid + '&type=json&level=' + level, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context25.v;
            d = res.body;
            if (!(d !== null && d !== void 0 && (_d$data1 = d.data) !== null && _d$data1 !== void 0 && _d$data1.url)) {
              _context25.n = 2;
              break;
            }
            return _context25.a(2, d.data.url);
          case 2:
            if (!(d !== null && d !== void 0 && d.url)) {
              _context25.n = 3;
              break;
            }
            return _context25.a(2, d.url);
          case 3:
            throw new Error('笒鬼鬼: 无数据');
          case 4:
            return _context25.a(2);
        }
      }, _callee24);
    }));
    function fetch(_x63, _x64) {
      return _fetch12.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context26) {
        while (1) switch (_context26.n) {
          case 0:
            _context26.n = 1;
            return httpFetch(_u('cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8i`o`\\n`!njibhd_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context26.v;
            d = res.body;
            if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d.url)) {
              _context26.n = 2;
              break;
            }
            return _context26.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context26.a(2);
        }
      }, _callee25);
    }));
    function fetch(_x65, _x66) {
      return _fetch13.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心直链',
  fetch: function () {
    var _fetch14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.n) {
          case 0:
            _context27.n = 1;
            return httpFetch(_u('cook5**hpnd^)isdisu)^jh*rt)kck:d_8') + songmid + '&level=' + quality + '&type=mp3', {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context27.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith(_u('cook5**')) || d.startsWith(_u('cookn5**'))))) {
              _context27.n = 2;
              break;
            }
            return _context27.a(2, d);
          case 2:
            if (!(d !== null && d !== void 0 && d.url)) {
              _context27.n = 3;
              break;
            }
            return _context27.a(2, d.url);
          case 3:
            throw new Error('念心直链: 无数据');
          case 4:
            return _context27.a(2);
        }
      }, _callee26);
    }));
    function fetch(_x67, _x68) {
      return _fetch14.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'FishAPI',
  fetch: function () {
    var _fetch15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(songmid, quality) {
      var brMap, br, result, url;
      return _regenerator().w(function (_context28) {
        while (1) switch (_context28.n) {
          case 0:
            brMap = {
              '128k': 128,
              '320k': 320,
              flac: 740,
              flac24bit: 999
            };
            br = brMap[quality];
            if (br) {
              _context28.n = 1;
              break;
            }
            throw new Error('FishAPI 不支持的音质');
          case 1:
            _context28.n = 2;
            return fishPost({
              types: 'url',
              id: songmid,
              source: 'netease',
              br
            }, encodeURIComponent(songmid));
          case 2:
            result = _context28.v;
            url = result && result.url ? cleanUrl(String(result.url)) : '';
            if (!url.startsWith('http')) {
              _context28.n = 3;
              break;
            }
            return _context28.a(2, url);
          case 3:
            throw new Error('FishAPI: 无数据');
          case 4:
            return _context28.a(2);
        }
      }, _callee27);
    }));
    function fetch(_x69, _x70) {
      return _fetch15.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic WY',
  fetch: function () {
    var _fetch16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(songmid, quality, musicInfo) {
      return _regenerator().w(function (_context29) {
        while (1) switch (_context29.n) {
          case 0:
            _context29.n = 1;
            return getHYWMusicUrl('wy', songmid, quality, musicInfo);
          case 1:
            return _context29.a(2, _context29.v);
        }
      }, _callee28);
    }));
    function fetch(_x71, _x72, _x73) {
      return _fetch16.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '残像 WY',
  fetch: function fetch(songmid, quality) {
    return getCanxiang(songmid, quality, {
      songId: songmid,
      songName: '',
      singer: ''
    });
  }
}, {
  name: 'FFAPI',
  fetch: getFFAPI
}];

// ==================== 酷我后端池 ====================
var KW_BACKENDS = [{
  name: '酷我流媒体',
  fetch: function () {
    var _fetch17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29(songmid, quality, musicInfo) {
      var level, songIdTmp, songId;
      return _regenerator().w(function (_context30) {
        while (1) switch (_context30.n) {
          case 0:
            level = KW_STREAM_LEVEL_MAP[quality] || 'master';
            songIdTmp = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songId) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.musicId) || songmid;
            if (songIdTmp) {
              _context30.n = 1;
              break;
            }
            throw new Error('酷我流媒体: 找不到歌曲ID');
          case 1:
            songId = String(songIdTmp).trim();
            return _context30.a(2, _u('cook5**,20)-2),11)-.1534-3*frnom`\\h:d_8') + encodeURIComponent(songId) + '&level=' + level + '&stream=1');
        }
      }, _callee29);
    }));
    function fetch(_x74, _x75, _x76) {
      return _fetch17.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch18 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(songmid, quality, musicInfo) {
      var name, singer, interval, albumName, res, d;
      return _regenerator().w(function (_context31) {
        while (1) switch (_context31.n) {
          case 0:
            name = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.name) || '', singer = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.singer) || '', interval = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.interval) || '', albumName = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.albumName) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.album) || '';
            _context31.n = 1;
            return httpFetch(_u('cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8fr!i\\h`8') + encodeURIComponent(name) + '&singer=' + encodeURIComponent(singer) + '&songmid=' + encodeURIComponent(songmid) + '&interval=' + encodeURIComponent(interval) + '&albumName=' + encodeURIComponent(albumName) + '&quality=' + quality, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context31.v;
            d = res.body;
            if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d.url)) {
              _context31.n = 2;
              break;
            }
            return _context31.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context31.a(2);
        }
      }, _callee30);
    }));
    function fetch(_x77, _x78, _x79) {
      return _fetch18.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HelloWorld KW 主API',
  fetch: function () {
    var _fetch19 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31(songmid, quality, musicInfo) {
      var _d$data10;
      var hash, levelMap, level, res, d;
      return _regenerator().w(function (_context32) {
        while (1) switch (_context32.n) {
          case 0:
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songmid;
            if (hash) {
              _context32.n = 1;
              break;
            }
            throw new Error('HelloWorld KW 主API: 找不到歌曲ID');
          case 1:
            levelMap = {
              atmos: 'atmos',
              atmos_plus: 'atmos_plus',
              master: 'master'
            };
            level = levelMap[quality];
            if (level) {
              _context32.n = 2;
              break;
            }
            throw new Error('HelloWorld KW 主API: 不支持音质');
          case 2:
            _context32.n = 3;
            return httpFetch('https://musicserver.haitangw.cc/v1/music/resolve-url', {
              method: 'POST',
              timeout: 10000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0'
              },
              body: {
                source: 'kw',
                rid: hash,
                level: level
              }
            });
          case 3:
            res = _context32.v;
            d = res.body;
            if (!(d !== null && d !== void 0 && (_d$data10 = d.data) !== null && _d$data10 !== void 0 && _d$data10.url)) {
              _context32.n = 4;
              break;
            }
            return _context32.a(2, d.data.url);
          case 4:
            throw new Error('HelloWorld KW 主API: 无数据');
          case 5:
            return _context32.a(2);
        }
      }, _callee31);
    }));
    function fetch(_x80, _x81, _x82) {
      return _fetch19.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HelloWorld KW 备用API',
  fetch: function () {
    var _fetch20 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(songmid, quality, musicInfo) {
      var hash, qMap, q, res, d;
      return _regenerator().w(function (_context33) {
        while (1) switch (_context33.n) {
          case 0:
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songmid;
            if (hash) {
              _context33.n = 1;
              break;
            }
            throw new Error('HelloWorld KW 备用API: 找不到歌曲ID');
          case 1:
            qMap = {
              '128k': '128k',
              '320k': '320k',
              flac: 'flac',
              flac24bit: 'flac24bit',
              hires: 'hires'
            };
            q = qMap[quality];
            if (q) {
              _context33.n = 2;
              break;
            }
            throw new Error('HelloWorld KW 备用API: 不支持音质');
          case 2:
            _context33.n = 3;
            return httpFetch('https://c.wwwweb.top/music/url', {
              method: 'POST',
              timeout: 10000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'lx-music-desktop/2.10.1',
                'X-Api-Key': ''
              },
              body: {
                source: 'kw',
                musicId: hash,
                quality: q
              },
              follow_max: 5
            });
          case 3:
            res = _context33.v;
            d = res.body;
            if (!(!d || isNaN(Number(d.code)))) {
              _context33.n = 4;
              break;
            }
            throw new Error('HelloWorld KW 备用API: 未知错误');
          case 4:
            if (!(d.code === 200 && d.url)) {
              _context33.n = 5;
              break;
            }
            return _context33.a(2, d.url);
          case 5:
            if (!(d.code === 403)) {
              _context33.n = 6;
              break;
            }
            throw new Error('HelloWorld KW 备用API: 鉴权失败');
          case 6:
            if (!(d.code === 429)) {
              _context33.n = 7;
              break;
            }
            throw new Error('HelloWorld KW 备用API: 请求过速');
          case 7:
            throw new Error('HelloWorld KW 备用API: ' + (d.message || '获取URL失败'));
          case 8:
            return _context33.a(2);
        }
      }, _callee32);
    }));
    function fetch(_x83, _x84, _x85) {
      return _fetch20.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷我官方',
  fetch: function () {
    var _fetch21 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(songmid, quality, musicInfo) {
      var _d$data11, _d$data12;
      var brMap, br, rid, res, d;
      return _regenerator().w(function (_context34) {
        while (1) switch (_context34.n) {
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
              _context34.n = 1;
              break;
            }
            throw new Error('酷我官方 不支持的音质');
          case 1:
            rid = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || '';
            if (!rid && musicInfo !== null && musicInfo !== void 0 && musicInfo.musicrid) rid = String(musicInfo.musicrid).replace(/^MUSIC_/, '');
            if (!rid) rid = songmid;
            _context34.n = 2;
            return httpFetch(_u('cookn5**hj]d)fprj)^i*hj]d)n:a8r`]!md_8') + rid + '&br=' + br + '&source=jiakong&type=convert_url_with_sign&surl=1', {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Mobile Safari/537.36'
              }
            });
          case 2:
            res = _context34.v;
            d = res.body;
            if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && (_d$data11 = d.data) !== null && _d$data11 !== void 0 && _d$data11.surl)) {
              _context34.n = 3;
              break;
            }
            return _context34.a(2, d.data.surl);
          case 3:
            if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && (_d$data12 = d.data) !== null && _d$data12 !== void 0 && _d$data12.url)) {
              _context34.n = 4;
              break;
            }
            return _context34.a(2, d.data.url);
          case 4:
            throw new Error('酷我官方: 无数据');
          case 5:
            return _context34.a(2);
        }
      }, _callee33);
    }));
    function fetch(_x86, _x87, _x88) {
      return _fetch21.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷我手机版',
  fetch: function () {
    var _fetch22 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(songmid, quality) {
      var _d$data13, _d$data14;
      var brMap, br, res, d;
      return _regenerator().w(function (_context35) {
        while (1) switch (_context35.n) {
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
              _context35.n = 1;
              break;
            }
            throw new Error('酷我手机版 不支持的音质');
          case 1:
            _context35.n = 2;
            return httpFetch(_u('cookn5**ihj]d)fprj)^i*hj]d)n:a8r`]!pn`m8+!njpm^`8frkg\\t`mc_Z\\mZ/).)+)3Zod\\i]\\jZO,<Zldmpd)\\kf!otk`8^jiq`moZpmgZrdocZndbi!md_8') + songmid + '&br=' + br, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36'
              }
            });
          case 2:
            res = _context35.v;
            d = res.body;
            if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && (_d$data13 = d.data) !== null && _d$data13 !== void 0 && _d$data13.url)) {
              _context35.n = 3;
              break;
            }
            return _context35.a(2, d.data.url);
          case 3:
            if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && (_d$data14 = d.data) !== null && _d$data14 !== void 0 && _d$data14.surl)) {
              _context35.n = 4;
              break;
            }
            return _context35.a(2, d.data.surl);
          case 4:
            throw new Error('酷我手机版: 无数据');
          case 5:
            return _context35.a(2);
        }
      }, _callee34);
    }));
    function fetch(_x89, _x90) {
      return _fetch22.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心直链',
  fetch: function () {
    var _fetch23 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context36) {
        while (1) switch (_context36.n) {
          case 0:
            level = qualityToLevel(quality);
            _context36.n = 1;
            return httpFetch(_u('cookn5**hpnd^)isdisu)^jh*fbll*fr)kck:d_8') + songmid + '&level=' + level + '&type=mp3', {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context36.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith(_u('cook5**')) || d.startsWith(_u('cookn5**'))))) {
              _context36.n = 2;
              break;
            }
            return _context36.a(2, d);
          case 2:
            if (!(d !== null && d !== void 0 && d.url)) {
              _context36.n = 3;
              break;
            }
            return _context36.a(2, d.url);
          case 3:
            throw new Error('念心直链: 无数据');
          case 4:
            return _context36.a(2);
        }
      }, _callee35);
    }));
    function fetch(_x91, _x92) {
      return _fetch23.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic KW',
  fetch: function () {
    var _fetch24 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36(songmid, quality, musicInfo) {
      return _regenerator().w(function (_context37) {
        while (1) switch (_context37.n) {
          case 0:
            _context37.n = 1;
            return getHYWMusicUrl('kw', songmid, quality, musicInfo);
          case 1:
            return _context37.a(2, _context37.v);
        }
      }, _callee36);
    }));
    function fetch(_x93, _x94, _x95) {
      return _fetch24.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'yunmge酷我',
  fetch: getYunmgeKw
}, {
  name: '星海酷我',
  fetch: getXinghaiKw
}, {
  name: 'FFAPI',
  fetch: getFFAPI
}];

// ==================== 酷狗后端池 ====================
var KG_BACKENDS = [{
  name: '海堂KG',
  fetch: function () {
    var _fetch25 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37(songmid, quality, musicInfo) {
      var _d$data15;
      var hash, levelMap, level, res, d;
      return _regenerator().w(function (_context38) {
        while (1) switch (_context38.n) {
          case 0:
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songmid;
            if (hash) {
              _context38.n = 1;
              break;
            }
            throw new Error('海堂KG: 找不到歌曲ID');
          case 1:
            levelMap = {
              '128k': 'standard',
              '320k': 'exhigh',
              flac: 'lossless',
              hires: 'hires',
              atmos: 'atmos',
              master: 'clear'
            };
            level = levelMap[quality];
            if (level) {
              _context38.n = 2;
              break;
            }
            throw new Error('海堂KG: 不支持音质');
          case 2:
            _context38.n = 3;
            return httpFetch('https://musicserver.haitangw.cc/v1/music/resolve-url', {
              method: 'POST',
              timeout: 10000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0'
              },
              body: {
                source: 'kg',
                rid: hash,
                level: level
              }
            });
          case 3:
            res = _context38.v;
            d = res.body;
            if (!(d !== null && d !== void 0 && (_d$data15 = d.data) !== null && _d$data15 !== void 0 && _d$data15.url)) {
              _context38.n = 4;
              break;
            }
            return _context38.a(2, d.data.url);
          case 4:
            throw new Error('海堂KG: 无数据');
          case 5:
            return _context38.a(2);
        }
      }, _callee37);
    }));
    function fetch(_x96, _x97, _x98) {
      return _fetch25.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic KG',
  fetch: function () {
    var _fetch26 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38(songmid, quality, musicInfo) {
      return _regenerator().w(function (_context39) {
        while (1) switch (_context39.n) {
          case 0:
            _context39.n = 1;
            return getHYWMusicUrl('kg', songmid, quality, musicInfo);
          case 1:
            return _context39.a(2, _context39.v);
        }
      }, _callee38);
    }));
    function fetch(_x99, _x100, _x101) {
      return _fetch26.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '白姬KG',
  fetch: function () {
    var _fetch27 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39(songmid, quality, musicInfo) {
      var id, qMap, q, url, res, d;
      return _regenerator().w(function (_context40) {
        while (1) switch (_context40.n) {
          case 0:
            id = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songmid;
            if (id) {
              _context40.n = 1;
              break;
            }
            throw new Error('白姬KG: 找不到歌曲ID');
          case 1:
            qMap = {
              '128k': '128k',
              '320k': '320k',
              flac: 'flac'
            };
            q = qMap[quality];
            if (q) {
              _context40.n = 2;
              break;
            }
            throw new Error('白姬KG: 不支持音质');
          case 2:
            url = 'https://103.79.184.97/api/music/url?source=kg&songId={id}&quality={quality}&key=6C1F-53W0-GRKI-EVFG'.replace('{id}', encodeURIComponent(id)).replace('{quality}', encodeURIComponent(q));
            _context40.n = 3;
            return httpFetch(url, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 3:
            res = _context40.v;
            d = res.body;
            if (!(d && d.url)) {
              _context40.n = 4;
              break;
            }
            return _context40.a(2, d.url);
          case 4:
            if (!(d && d.data && d.data.url)) {
              _context40.n = 5;
              break;
            }
            return _context40.a(2, d.data.url);
          case 5:
            throw new Error('白姬KG: 无数据');
          case 6:
            return _context40.a(2);
        }
      }, _callee39);
    }));
    function fetch(_x102, _x103, _x104) {
      return _fetch27.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海KG',
  fetch: function () {
    var _fetch28 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40(songmid, quality, musicInfo) {
      var id, qMap, q, url, res, d;
      return _regenerator().w(function (_context41) {
        while (1) switch (_context41.n) {
          case 0:
            id = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songmid;
            if (id) {
              _context41.n = 1;
              break;
            }
            throw new Error('星海KG: 找不到歌曲ID');
          case 1:
            qMap = {
              '128k': '128k',
              '320k': '320k',
              flac: 'flac',
              hires: 'hires',
              atmos: 'atmos',
              master: 'master'
            };
            q = qMap[quality];
            if (q) {
              _context41.n = 2;
              break;
            }
            throw new Error('星海KG: 不支持音质');
          case 2:
            url = 'https://yy.zddyr.top/lx/api/?source=kg&quality={quality}&mainHash={id}'.replace('{id}', encodeURIComponent(id)).replace('{quality}', encodeURIComponent(q));
            _context41.n = 3;
            return httpFetch(url, {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 3:
            res = _context41.v;
            d = res.body;
            if (!(d !== null && d !== void 0 && d.url)) {
              _context41.n = 4;
              break;
            }
            return _context41.a(2, d.url);
          case 4:
            throw new Error('星海KG: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 5:
            return _context41.a(2);
        }
      }, _callee40);
    }));
    function fetch(_x105, _x106, _x107) {
      return _fetch28.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch29 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee41(songmid, quality, musicInfo) {
      var _musicInfo$_types;
      var hash, albumId, res, d;
      return _regenerator().w(function (_context42) {
        while (1) switch (_context42.n) {
          case 0:
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 || (_musicInfo$_types = musicInfo._types) === null || _musicInfo$_types === void 0 || (_musicInfo$_types = _musicInfo$_types[quality]) === null || _musicInfo$_types === void 0 ? void 0 : _musicInfo$_types.hash) || songmid;
            albumId = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.albumId) || '';
            _context42.n = 1;
            return httpFetch(_u('cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8fb!lp\\gdot8') + quality + '&songmid=' + ((musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songmid) + '&albumId=' + albumId + '&mainHash=' + hash + '&hash=' + hash, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context42.v;
            d = res.body;
            if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d.url)) {
              _context42.n = 2;
              break;
            }
            return _context42.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context42.a(2);
        }
      }, _callee41);
    }));
    function fetch(_x108, _x109, _x110) {
      return _fetch29.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '长青海棠',
  fetch: function () {
    var _fetch30 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee42(songmid, quality, musicInfo) {
      var _d$data16;
      var level, hash, res, d;
      return _regenerator().w(function (_context43) {
        while (1) switch (_context43.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songmid;
            _context43.n = 1;
            return httpFetch(_u('cookn5**hpnd^n`mq`m)c\\do\\ibr)^^*q,*hpnd^*m`njgq`(pmg'), {
              method: 'POST',
              timeout: 10000,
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
            res = _context43.v;
            d = res.body;
            if (!((d === null || d === void 0 ? void 0 : d.code) === 0 && d !== null && d !== void 0 && (_d$data16 = d.data) !== null && _d$data16 !== void 0 && _d$data16.url)) {
              _context43.n = 2;
              break;
            }
            return _context43.a(2, d.data.url);
          case 2:
            throw new Error('长青海棠: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context43.a(2);
        }
      }, _callee42);
    }));
    function fetch(_x111, _x112, _x113) {
      return _fetch30.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷狗官方',
  fetch: function () {
    var _fetch31 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee43(songmid, quality, musicInfo) {
      var _d$data17, _d$data18;
      var hash, albumId, res, d;
      return _regenerator().w(function (_context44) {
        while (1) switch (_context44.n) {
          case 0:
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || songmid;
            albumId = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.albumId) || '';
            _context44.n = 1;
            return httpFetch(_u('cookn5**rrr\\kd)fpbjp)^jh*tt*di_`s)kck:m8kg\\t*b`o_\\o\\!c\\nc8') + hash + '&platid=4&album_id=' + albumId + '&mid=00000000000000000000000000000000', {
              method: 'GET',
              timeout: 10000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Referer: _u('cookn5**rrr)fpbjp)^jh*')
              }
            });
          case 1:
            res = _context44.v;
            d = res.body;
            if (!((d === null || d === void 0 ? void 0 : d.status) === 1 && d !== null && d !== void 0 && (_d$data17 = d.data) !== null && _d$data17 !== void 0 && _d$data17.play_backup_url)) {
              _context44.n = 2;
              break;
            }
            return _context44.a(2, d.data.play_backup_url);
          case 2:
            if (!((d === null || d === void 0 ? void 0 : d.status) === 1 && d !== null && d !== void 0 && (_d$data18 = d.data) !== null && _d$data18 !== void 0 && _d$data18.play_url)) {
              _context44.n = 3;
              break;
            }
            return _context44.a(2, d.data.play_url);
          case 3:
            throw new Error('酷狗官方: 无数据');
          case 4:
            return _context44.a(2);
        }
      }, _callee43);
    }));
    function fetch(_x114, _x115, _x116) {
      return _fetch31.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心KG',
  fetch: function () {
    var _fetch32 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee44(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context45) {
        while (1) switch (_context45.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            _context45.n = 1;
            return httpFetch(_u('cookn5**hpnd^)isdisu)^jh*fbll*fb)kck:d_8') + songmid + '&level=' + level + '&type=mp3', {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context45.v;
            d = res.body;
            if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d.url)) {
              _context45.n = 2;
              break;
            }
            return _context45.a(2, d.url);
          case 2:
            if (!(typeof d === 'string' && (d.startsWith(_u('cook5**')) || d.startsWith(_u('cookn5**'))))) {
              _context45.n = 3;
              break;
            }
            return _context45.a(2, d);
          case 3:
            throw new Error('念心KG: 无数据');
          case 4:
            return _context45.a(2);
        }
      }, _callee44);
    }));
    function fetch(_x117, _x118) {
      return _fetch32.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海酷狗',
  fetch: getXinghaiKg
}, {
  name: '念心酷狗',
  fetch: getNianxinKg
}, {
  name: 'FFAPI',
  fetch: getFFAPI
}];

// ==================== 咪咕后端池 ====================
var MG_BACKENDS = [{
  name: '云记咪咕(海堂)',
  fetch: function () {
    var _fetch33 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee45(songmid, quality, musicInfo) {
      var rid, rawUrl;
      return _regenerator().w(function (_context46) {
        while (1) switch (_context46.n) {
          case 0:
            rid = String((musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songmid || '');
            if (rid) {
              _context46.n = 1;
              break;
            }
            throw new Error('云记咪咕: 缺少歌曲ID');
          case 1:
            _context46.n = 2;
            return htsResolveUrl('mg', rid, 'standard');
          case 2:
            rawUrl = _context46.v;
            _context46.n = 3;
            return resolveMiguUrl(rawUrl, quality);
          case 3:
            return _context46.a(2, _context46.v);
        }
      }, _callee45);
    }));
    function fetch(_x119, _x120, _x121) {
      return _fetch33.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch34 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee46(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context47) {
        while (1) switch (_context47.n) {
          case 0:
            _context47.n = 1;
            return httpFetch(_u('cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8hdbp!njibhd_8') + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context47.v;
            d = res.body;
            if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d.url)) {
              _context47.n = 2;
              break;
            }
            return _context47.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context47.a(2);
        }
      }, _callee46);
    }));
    function fetch(_x122, _x123) {
      return _fetch34.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Migu直接源',
  fetch: function () {
    var _fetch35 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee47(songmid, quality) {
      var _d$data19;
      var level, res, d;
      return _regenerator().w(function (_context48) {
        while (1) switch (_context48.n) {
          case 0:
            level = qualityToLevel(quality);
            _context48.n = 1;
            return httpFetch(_u('cookn5**hpnd^)hdbp)^i*q.*\\kd*hpnd^*\\p_djKg\\t`m*b`oKg\\tDiaj:^jktmdbcoD_8') + encodeURIComponent(String(songmid)) + '&level=' + level, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                Referer: _u('cookn5**hpnd^)hdbp)^i*')
              }
            });
          case 1:
            res = _context48.v;
            d = res.body;
            if (!(d !== null && d !== void 0 && (_d$data19 = d.data) !== null && _d$data19 !== void 0 && _d$data19.playUrl)) {
              _context48.n = 2;
              break;
            }
            return _context48.a(2, d.data.playUrl);
          case 2:
            if (!(d !== null && d !== void 0 && d.url)) {
              _context48.n = 3;
              break;
            }
            return _context48.a(2, d.url);
          case 3:
            if (!(d !== null && d !== void 0 && d.playUrl)) {
              _context48.n = 4;
              break;
            }
            return _context48.a(2, d.playUrl);
          case 4:
            throw new Error('Migu直接源: 无数据');
          case 5:
            return _context48.a(2);
        }
      }, _callee47);
    }));
    function fetch(_x124, _x125) {
      return _fetch35.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Migu API',
  fetch: function () {
    var _fetch36 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee48(songmid, quality) {
      var _d$data20, _d$data21;
      var levelMap, level, res, d;
      return _regenerator().w(function (_context49) {
        while (1) switch (_context49.n) {
          case 0:
            levelMap = {
              '128k': 'PQ',
              '320k': 'HQ',
              flac: 'SQ',
              flac24bit: 'ZQ'
            };
            level = levelMap[quality] || 'HQ';
            _context49.n = 1;
            return httpFetch(_u('cookn5**\\kk)^)ia)hdbp)^i*HDBPH-)+*nom\\o`bt*gdno`i(pmg*q-)-:^jktmdbcoD_8') + encodeURIComponent(String(songmid)) + '&quality=' + level, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36',
                Referer: _u('cookn5**\\kk)^)ia)hdbp)^i*')
              }
            });
          case 1:
            res = _context49.v;
            d = res.body;
            if (!(d !== null && d !== void 0 && (_d$data20 = d.data) !== null && _d$data20 !== void 0 && _d$data20.url)) {
              _context49.n = 2;
              break;
            }
            return _context49.a(2, d.data.url);
          case 2:
            if (!(d !== null && d !== void 0 && d.url)) {
              _context49.n = 3;
              break;
            }
            return _context49.a(2, d.url);
          case 3:
            if (!(d !== null && d !== void 0 && (_d$data21 = d.data) !== null && _d$data21 !== void 0 && _d$data21.playUrl)) {
              _context49.n = 4;
              break;
            }
            return _context49.a(2, d.data.playUrl);
          case 4:
            throw new Error('Migu API: 无数据');
          case 5:
            return _context49.a(2);
        }
      }, _callee48);
    }));
    function fetch(_x126, _x127) {
      return _fetch36.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic MG',
  fetch: function () {
    var _fetch37 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee49(songmid, quality, musicInfo) {
      return _regenerator().w(function (_context50) {
        while (1) switch (_context50.n) {
          case 0:
            _context50.n = 1;
            return getHYWMusicUrl('mg', songmid, quality, musicInfo);
          case 1:
            return _context50.a(2, _context50.v);
        }
      }, _callee49);
    }));
    function fetch(_x128, _x129, _x130) {
      return _fetch37.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海咪咕',
  fetch: getXinghaiMg
}, {
  name: 'FFAPI',
  fetch: getFFAPI
}];

// ==================== 汽水音乐(qs) 后端接口列表 ====================
var createXinghaiQsBackend = function createXinghaiQsBackend(name, host) {
  return {
    name: name,
    fetch: function () {
      var _fetch38 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee50(songmid, quality, musicInfo) {
        var id, params, query, res, d, data, streamUrl;
        return _regenerator().w(function (_context51) {
          while (1) switch (_context51.n) {
            case 0:
              id = String((musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songmid || '');
              if (id) {
                _context51.n = 1;
                break;
              }
              throw new Error(name + ': 缺少歌曲ID');
            case 1:
              params = {
                source: 'qs',
                name: (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.name) || '',
                singer: (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.singer) || '',
                songmid: id,
                interval: (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.interval) || '',
                albumName: (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.albumName) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.album) || '',
                quality: quality || ''
              };
              query = Object.keys(params).map(function (k) {
                return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
              }).join('&');
              _context51.n = 2;
              return httpFetch('https://' + host + '/lx/api/?' + query, {
                method: 'GET',
                timeout: 10000,
                headers: {
                  'User-Agent': 'Mozilla/5.0',
                  'X-Client': 'XingHaiMusicSource'
                }
              });
            case 2:
              res = _context51.v;
              d = res.body;
              if (!(!d || Number(d.code) !== 200)) {
                _context51.n = 3;
                break;
              }
              throw new Error(name + ': ' + (d && d.msg || '接口无数据'));
            case 3:
              data = d.data || {};
              streamUrl = data.url || '';
              if (streamUrl && data.key && !/[?&]key=/.test(streamUrl)) {
                streamUrl += (streamUrl.includes('?') ? '&' : '?') + 'key=' + encodeURIComponent(data.key);
              }
              if (!streamUrl) streamUrl = data.source_url || '';
              if (streamUrl) {
                _context51.n = 4;
                break;
              }
              throw new Error(name + ': 未返回流媒体链接');
            case 4:
              return _context51.a(2, streamUrl);
          }
        }, _callee50);
      }));
      function fetch(_x131, _x132, _x133) {
        return _fetch38.apply(this, arguments);
      }
      return fetch;
    }()
  };
};
var QS_BACKENDS = [createXinghaiQsBackend('星海汽水主线路', 'yy.zddyr.top'), createXinghaiQsBackend('星海汽水备用线路', 'zrcdy.dpdns.org')];

// ==================== URL 缓存 + 限流 ====================

var URL_CACHE = new Map();
var INFLIGHT = new Map();
var requestTimeList = [];
var sleep = function sleep(ms) {
  return new Promise(function (resolve) {
    return setTimeout(resolve, ms);
  });
};
var acquireRateSlot = /*#__PURE__*/function () {
  var _acquireRateSlot = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee51() {
    var deadline, now, wait;
    return _regenerator().w(function (_context52) {
      while (1) switch (_context52.n) {
        case 0:
          deadline = Date.now() + RATE_LIMIT_MAX_WAIT;
        case 1:
          now = Date.now();
          while (requestTimeList.length > 0 && now - requestTimeList[0] >= RATE_LIMIT_WINDOW) {
            requestTimeList.shift();
          }
          if (!(requestTimeList.length < RATE_LIMIT_MAX)) {
            _context52.n = 2;
            break;
          }
          requestTimeList.push(now);
          return _context52.a(2);
        case 2:
          wait = RATE_LIMIT_WINDOW - (now - requestTimeList[0]) + 10;
          if (!(Date.now() + wait > deadline)) {
            _context52.n = 3;
            break;
          }
          throw new Error('请求过于频繁，限制' + RATE_LIMIT_MAX + '次/' + RATE_LIMIT_WINDOW / 1000 + '秒，请稍后重试');
        case 3:
          DEBUGLog('[限流] 窗口已满，等待', wait, 'ms');
          _context52.n = 4;
          return sleep(wait);
        case 4:
          _context52.n = 1;
          break;
        case 5:
          return _context52.a(2);
      }
    }, _callee51);
  }));
  function acquireRateSlot() {
    return _acquireRateSlot.apply(this, arguments);
  }
  return acquireRateSlot;
}();
var pruneCache = function pruneCache() {
  var now = Date.now();
  var _iterator3 = _createForOfIteratorHelper(URL_CACHE),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var _step3$value = _slicedToArray(_step3.value, 2),
        key = _step3$value[0],
        val = _step3$value[1];
      if (val.expire <= now) URL_CACHE.delete(key);
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  while (URL_CACHE.size > CACHE_MAX_ENTRIES) {
    var oldest = URL_CACHE.keys().next();
    if (oldest.done) break;
    URL_CACHE.delete(oldest.value);
  }
};
var withUrlCache = /*#__PURE__*/function () {
  var _withUrlCache = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee53(cacheKey, loader) {
    var now, cached, pending, task;
    return _regenerator().w(function (_context54) {
      while (1) switch (_context54.p = _context54.n) {
        case 0:
          now = Date.now();
          cached = URL_CACHE.get(cacheKey);
          if (!cached) {
            _context54.n = 2;
            break;
          }
          if (!(cached.expire > now)) {
            _context54.n = 1;
            break;
          }
          return _context54.a(2, cached.url);
        case 1:
          URL_CACHE.delete(cacheKey);
        case 2:
          pending = INFLIGHT.get(cacheKey);
          if (!pending) {
            _context54.n = 3;
            break;
          }
          return _context54.a(2, pending);
        case 3:
          task = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee52() {
            var url;
            return _regenerator().w(function (_context53) {
              while (1) switch (_context53.n) {
                case 0:
                  _context53.n = 1;
                  return acquireRateSlot();
                case 1:
                  _context53.n = 2;
                  return loader();
                case 2:
                  url = _context53.v;
                  URL_CACHE.set(cacheKey, {
                    url: url,
                    expire: Date.now() + CACHE_TTL
                  });
                  if (URL_CACHE.size > CACHE_MAX_ENTRIES) pruneCache();
                  return _context53.a(2, url);
              }
            }, _callee52);
          }))();
          INFLIGHT.set(cacheKey, task);
          _context54.p = 4;
          _context54.n = 5;
          return task;
        case 5:
          return _context54.a(2, _context54.v);
        case 6:
          _context54.p = 6;
          INFLIGHT.delete(cacheKey);
          return _context54.f(6);
        case 7:
          return _context54.a(2);
      }
    }, _callee53, null, [[4,, 6, 7]]);
  }));
  function withUrlCache(_x134, _x135) {
    return _withUrlCache.apply(this, arguments);
  }
  return withUrlCache;
}();

// ==================== 后端池与选择 ====================

var BACKEND_POOLS = {
  tx: TX_BACKENDS,
  wy: WY_BACKENDS,
  kw: KW_BACKENDS,
  kg: KG_BACKENDS,
  mg: MG_BACKENDS,
  qs: QS_BACKENDS
};
var KW_HIGH_QUALITY = ['atmos', 'atmos_plus', 'master'];
var KW_STREAM_BACKEND = '酷我流媒体';
var isHttpUrl = function isHttpUrl(u) {
  return typeof u === 'string' && (u.startsWith('http://') || u.startsWith('https://'));
};
var pickBackends = function pickBackends(source, quality, backends) {
  if (source !== 'kw') return backends;
  if (KW_HIGH_QUALITY.includes(quality)) return backends.filter(function (b) {
    return b.name === KW_STREAM_BACKEND;
  });
  return backends.filter(function (b) {
    return b.name !== KW_STREAM_BACKEND;
  });
};
var resolveFromBackends = /*#__PURE__*/function () {
  var _resolveFromBackends = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee55(backends, songId, quality, musicInfo) {
    var errors, head, tail, _iterator4, _step4, backend, url, _t0, _t1, _t10;
    return _regenerator().w(function (_context56) {
      while (1) switch (_context56.p = _context56.n) {
        case 0:
          if (backends.length) {
            _context56.n = 1;
            break;
          }
          throw new Error('无可用后端');
        case 1:
          errors = [];
          head = backends.slice(0, 3);
          tail = backends.slice(3);
          if (!head.length) {
            _context56.n = 5;
            break;
          }
          _context56.p = 2;
          _context56.n = 3;
          return Promise.any(head.map(/*#__PURE__*/function () {
            var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee54(backend) {
              var url, _t9;
              return _regenerator().w(function (_context55) {
                while (1) switch (_context55.p = _context55.n) {
                  case 0:
                    _context55.p = 0;
                    _context55.n = 1;
                    return backend.fetch(songId, quality, musicInfo);
                  case 1:
                    url = _context55.v;
                    if (!isHttpUrl(url)) {
                      _context55.n = 2;
                      break;
                    }
                    return _context55.a(2, url);
                  case 2:
                    throw new Error('返回无效URL');
                  case 3:
                    _context55.p = 3;
                    _t9 = _context55.v;
                    throw new Error(backend.name + ': ' + _t9.message);
                  case 4:
                    return _context55.a(2);
                }
              }, _callee54, null, [[0, 3]]);
            }));
            return function (_x140) {
              return _ref6.apply(this, arguments);
            };
          }()));
        case 3:
          return _context56.a(2, _context56.v);
        case 4:
          _context56.p = 4;
          _t0 = _context56.v;
          if (_t0 && _t0.errors) _t0.errors.forEach(function (e) {
            return errors.push(e.message);
          });else errors.push(_t0.message);
        case 5:
          _iterator4 = _createForOfIteratorHelper(tail);
          _context56.p = 6;
          _iterator4.s();
        case 7:
          if ((_step4 = _iterator4.n()).done) {
            _context56.n = 13;
            break;
          }
          backend = _step4.value;
          _context56.p = 8;
          _context56.n = 9;
          return backend.fetch(songId, quality, musicInfo);
        case 9:
          url = _context56.v;
          if (!isHttpUrl(url)) {
            _context56.n = 10;
            break;
          }
          return _context56.a(2, url);
        case 10:
          errors.push(backend.name + ': 返回无效URL');
          _context56.n = 12;
          break;
        case 11:
          _context56.p = 11;
          _t1 = _context56.v;
          errors.push(backend.name + ': ' + _t1.message);
        case 12:
          _context56.n = 7;
          break;
        case 13:
          _context56.n = 15;
          break;
        case 14:
          _context56.p = 14;
          _t10 = _context56.v;
          _iterator4.e(_t10);
        case 15:
          _context56.p = 15;
          _iterator4.f();
          return _context56.f(15);
        case 16:
          throw new Error('所有后端均失败（共 ' + backends.length + ' 个）\n' + errors.join('\n'));
        case 17:
          return _context56.a(2);
      }
    }, _callee55, null, [[8, 11], [6, 14, 15, 16], [2, 4]]);
  }));
  function resolveFromBackends(_x136, _x137, _x138, _x139) {
    return _resolveFromBackends.apply(this, arguments);
  }
  return resolveFromBackends;
}();

// ==================== 获取音乐URL ====================

var handleGetMusicUrl = /*#__PURE__*/function () {
  var _handleGetMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee56(source, musicInfo, quality) {
    var _ref7, _musicInfo$hash2;
    var songId, pool, supported, targetQuality, cacheKey;
    return _regenerator().w(function (_context57) {
      while (1) switch (_context57.n) {
        case 0:
          songId = (_ref7 = (_musicInfo$hash2 = musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) !== null && _musicInfo$hash2 !== void 0 ? _musicInfo$hash2 : musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) !== null && _ref7 !== void 0 ? _ref7 : musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id;
          if (songId) {
            _context57.n = 1;
            break;
          }
          throw new Error('无法获取歌曲ID');
        case 1:
          pool = BACKEND_POOLS[source];
          if (pool) {
            _context57.n = 2;
            break;
          }
          throw new Error('未知音源: ' + source);
        case 2:
          supported = MUSIC_QUALITY[source] || ['128k'];
          targetQuality = supported.includes(quality) ? quality : supported[supported.length - 1] || '128k';
          cacheKey = source + '-' + songId + '-' + targetQuality;
          return _context57.a(2, withUrlCache(cacheKey, function () {
            return resolveFromBackends(pickBackends(source, targetQuality, pool), String(songId), targetQuality, musicInfo);
          }));
      }
    }, _callee56);
  }));
  function handleGetMusicUrl(_x141, _x142, _x143) {
    return _handleGetMusicUrl.apply(this, arguments);
  }
  return handleGetMusicUrl;
}();

// ==================== 注册请求事件 ====================

on(EVENT_NAMES.request, function (_ref8) {
  var action = _ref8.action,
    source = _ref8.source,
    info = _ref8.info;
  switch (action) {
    case 'musicUrl':
      return handleGetMusicUrl(source, info.musicInfo, info.type);
    default:
      return Promise.reject('action not support: ' + action);
  }
});

// ==================== 初始化音源 ====================

var SOURCE_NAMES = {
  tx: 'QQ音乐',
  wy: '网易云音乐',
  kw: '酷我音乐',
  kg: '酷狗音乐',
  mg: '咪咕音乐',
  qs: '汽水音乐'
};
var musicSources = {};
MUSIC_SOURCE.forEach(function (item) {
  musicSources[item] = {
    name: SOURCE_NAMES[item] || item,
    type: 'music',
    actions: ['musicUrl'],
    qualitys: MUSIC_QUALITY[item]
  };
});
send(EVENT_NAMES.inited, {
  status: true,
  openDevTools: false,
  sources: musicSources
});
console.log('[星澜] v4.0.2 聚合音源已加载完成');
console.log('[星澜] 平台: ' + MUSIC_SOURCE.join(', '));
console.log('[星澜] QQ 主线路: 落月（api.vkeys.cn）；备用: 云记 / HYWmusic / baimusic / 官方 / 星海 / vkeys 等');
console.log('[星澜] 后端数 QQ:' + TX_BACKENDS.length + ' 网易:' + WY_BACKENDS.length + ' 酷我:' + KW_BACKENDS.length + ' 酷狗:' + KG_BACKENDS.length + ' 咪咕:' + MG_BACKENDS.length + ' 汽水:' + QS_BACKENDS.length);
console.log('[星澜] QQ Cookie: ' + (HAS_TX_COOKIE ? '已配置' : '未配置') + ' | 网易 Cookie: ' + (HAS_WY_COOKIE ? '已配置' : '未配置'));
console.log('[星澜] 缓存 ' + CACHE_TTL / 60000 + ' 分钟 | 限流 ' + RATE_LIMIT_MAX + ' 次/' + RATE_LIMIT_WINDOW / 1000 + ' 秒');