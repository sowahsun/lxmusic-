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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/**
 * @name 安妮独家音源 v7 洛雪版（QQ 修复）
 * @description 安妮独家音源 V7 移植到洛雪的音乐源
 * @version 7.0.1
 * @author 电狗（原音源）/ 移植：风宝 / QQ 修复：-
 *
 * 7.0.1 变更：
 *   - 修复 QQ 音乐取链必定失败：tx 的 rid 改为 songmid 优先（原来错传 strMediaMid）
 *   - 业务性失败不再反复重试，报错从 ~13.6s 缩短到 ~1s
 */

// ============================================================
// 说明：本文件由「安妮独家音源 v7.js」转换而来。
//
// V7 原版把业务逻辑封在安妮专属的宿主握手锁后面：
//   必须存在 lx.__annieHs（端口 + key），并向 /heartbeat 心跳成功才肯注册。
// 剥掉那层握手后，V7 的真实业务其实就是一个标准洛雪(lx)自定义源：
//   - kg / tx / wy 走海棠网关 https://musicserver.haitangw.cc/v1
//   - kw 直连酷我 nmobi 接口
// 本移植版保留上述全部上游与签名算法，只补齐洛雪官方自定义源的接口契约。
// ============================================================

var _globalThis$lx = globalThis.lx,
  EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
  request = _globalThis$lx.request,
  on = _globalThis$lx.on,
  send = _globalThis$lx.send,
  env = _globalThis$lx.env,
  version = _globalThis$lx.version;
var cryptoApi = globalThis.lx.utils && globalThis.lx.utils.crypto;

// 洛雪只提供 4 档音质，原版多余档位（atmos/master/hires 等）统一折叠
var QUALS = ['128k', '320k', 'flac', 'flac24bit'];

// 海棠网关：kg/tx/wy 的取链上游
var GW = {
  appId: 'qingmusic-android',
  appVersion: '1.4.0',
  key: 'qm-gw-7c1f4e9a2b8d5360e1a7c4f9b2d8036c',
  base: 'https://musicserver.haitangw.cc/v1',
  ticketPath: '/gateway/ticket',
  resolvePath: '/music/resolve-url'
};

// 海棠网关 level 档位映射（与 V7 原版 q70nx 一致）
var GW_LEVEL = {
  kg: {
    '128k': 'standard',
    '320k': 'exhigh',
    flac: 'lossless',
    flac24bit: 'hires'
  },
  tx: {
    '128k': 'standard',
    '320k': 'exhigh',
    flac: 'lossless',
    flac24bit: 'lossless'
  },
  wy: {
    '128k': 'standard',
    '320k': 'exhigh',
    flac: 'lossless',
    flac24bit: 'lossless'
  }
};

// 酷我直连档位映射（与 V7 原版 q70nV 一致）
var KW_BR = {
  '128k': '128kmp3',
  '320k': '320kmp3',
  flac: '2000kflac',
  flac24bit: '4000kflac'
};

// ---------------- 基础工具 ----------------

// 生成十六进制随机串；宿主 randomBytes 返回 Buffer，需要转 hex
var randomHex = function randomHex(len) {
  if (cryptoApi && typeof cryptoApi.randomBytes === 'function') {
    try {
      var raw = cryptoApi.randomBytes(Math.ceil(len / 2));
      if (typeof raw === 'string') {
        // 少数实现直接返回字符串，过滤非 hex 字符
        var s = raw.replace(/[^0-9a-f]/gi, '').toLowerCase();
        if (s.length >= len) return s.slice(0, len);
      } else if (raw && typeof raw.length === 'number') {
        var _out = '';
        for (var i = 0; i < raw.length && _out.length < len; i++) {
          _out += (raw[i] & 0xff).toString(16).padStart(2, '0');
        }
        if (_out.length >= len) return _out.slice(0, len);
      }
    } catch (e) {}
  }
  var out = '';
  var chars = '0123456789abcdef';
  for (var _i = 0; _i < len; _i++) out += chars.charAt(Math.floor(Math.random() * 16));
  return out;
};

// 32 位右旋（SHA-256 标准使用的 ROTR）
var rotr = function rotr(x, n) {
  return (x >>> n | x << 32 - n) >>> 0;
};

// 字符串转 UTF-8 字节
var utf8Bytes = function utf8Bytes(str) {
  var bytes = [];
  for (var i = 0; i < str.length; i++) {
    var c = str.charCodeAt(i);
    if (c < 0x80) bytes.push(c);else if (c < 0x800) bytes.push(0xc0 | c >> 6, 0x80 | c & 63);else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
      var d = str.charCodeAt(++i);
      if (d >= 0xdc00 && d <= 0xdfff) {
        var cp = 0x10000 + (c - 0xd800 << 10) + (d - 0xdc00);
        bytes.push(0xf0 | cp >> 18, 0x80 | cp >> 12 & 63, 0x80 | cp >> 6 & 63, 0x80 | cp & 63);
      } else {
        bytes.push(0xe0 | c >> 12, 0x80 | c >> 6 & 63, 0x80 | c & 63);
        i--;
      }
    } else bytes.push(0xe0 | c >> 12, 0x80 | c >> 6 & 63, 0x80 | c & 63);
  }
  return bytes;
};

// SHA-256（字节输入，纯 JS 实现，避免依赖宿主 crypto）
var sha256Bytes = function sha256Bytes(inputBytes) {
  var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  // 入参已是 UTF-8 字节数组
  var bytes = inputBytes.slice();
  var bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  // 64 位长度（高 32 位在本场景为 0）
  bytes.push(0, 0, 0, 0, bitLen >>> 24 & 255, bitLen >>> 16 & 255, bitLen >>> 8 & 255, bitLen & 255);
  var h0 = 0x6a09e667,
    h1 = 0xbb67ae85,
    h2 = 0x3c6ef372,
    h3 = 0xa54ff53a;
  var h4 = 0x510e527f,
    h5 = 0x9b05688c,
    h6 = 0x1f83d9ab,
    h7 = 0x5be0cd19;
  var w = new Array(64);
  for (var off = 0; off < bytes.length; off += 64) {
    for (var t = 0; t < 16; t++) {
      var i = off + t * 4;
      w[t] = (bytes[i] << 24 | bytes[i + 1] << 16 | bytes[i + 2] << 8 | bytes[i + 3]) >>> 0;
    }
    for (var _t = 16; _t < 64; _t++) {
      var s0 = rotr(w[_t - 15], 7) ^ rotr(w[_t - 15], 18) ^ w[_t - 15] >>> 3;
      var s1 = rotr(w[_t - 2], 17) ^ rotr(w[_t - 2], 19) ^ w[_t - 2] >>> 10;
      w[_t] = w[_t - 16] + s0 + w[_t - 7] + s1 >>> 0;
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
      var t1 = h + S1 + ch + K[_t2] + w[_t2] >>> 0;
      var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      var maj = a & b ^ a & c ^ b & c;
      var t2 = S0 + maj >>> 0;
      h = g;
      g = f;
      f = e;
      e = d + t1 >>> 0;
      d = c;
      c = b;
      b = a;
      a = t1 + t2 >>> 0;
    }
    h0 = h0 + a >>> 0;
    h1 = h1 + b >>> 0;
    h2 = h2 + c >>> 0;
    h3 = h3 + d >>> 0;
    h4 = h4 + e >>> 0;
    h5 = h5 + f >>> 0;
    h6 = h6 + g >>> 0;
    h7 = h7 + h >>> 0;
  }
  return [h0, h1, h2, h3, h4, h5, h6, h7].map(function (x) {
    return x.toString(16).padStart(8, '0');
  }).join('');
};

// sha256Bytes 返回 64 位 hex 字符串
var sha256Hex = function sha256Hex(str) {
  return sha256Bytes(utf8Bytes(str));
};

// HMAC-SHA256，按 RFC 2104 用字节级实现，返回 hex
var hmac = function hmac(key, data) {
  var keyBytes = utf8Bytes(key);
  if (keyBytes.length > 64) {
    var kh = sha256Bytes(keyBytes);
    keyBytes = [];
    for (var i = 0; i < kh.length; i += 2) keyBytes.push(parseInt(kh.substr(i, 2), 16));
  }
  var k = new Array(64).fill(0);
  for (var _i2 = 0; _i2 < keyBytes.length; _i2++) k[_i2] = keyBytes[_i2];
  var inner = [];
  var outer = [];
  for (var _i3 = 0; _i3 < 64; _i3++) {
    inner.push(k[_i3] ^ 0x36);
    outer.push(k[_i3] ^ 0x5c);
  }
  var innerHex = sha256Bytes(inner.concat(utf8Bytes(data)));
  var innerBytes = [];
  for (var _i4 = 0; _i4 < innerHex.length; _i4 += 2) innerBytes.push(parseInt(innerHex.substr(_i4, 2), 16));
  return sha256Bytes(outer.concat(innerBytes));
};

// 提取 URL 路径（与原版 q70l0 行为一致）
var urlPath = function urlPath(u) {
  var n = String(u);
  var i = n.indexOf('://');
  if (i !== -1) n = n.slice(i + 3);
  var s = n.indexOf('/');
  if (s === -1) return '/';
  var p = n.slice(s);
  var h = p.indexOf('#');
  if (h !== -1) p = p.slice(0, h);
  var q = p.indexOf('?');
  if (q !== -1) p = p.slice(0, q);
  return p || '/';
};

// ---------------- HTTP 封装 ----------------
//
// 各宿主对 response 的解析方式不一致：
//   洛雪桌面端会尝试 JSON.parse 后把对象交给回调；安妮播放器（AnhePlayer）
//   的 Rust 端固定返回 resp.text()，即原始字符串。
// 因此这里统一收成「文本」，由调用方自己解析，避免对象被 JSON.parse 抛错。

var toText = function toText(value) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (_typeof(value) === 'object') {
    try {
      return JSON.stringify(value);
    } catch (e) {
      return '';
    }
  }
  return String(value);
};

// 统一解析：字符串走 JSON.parse，对象原样返回；失败给出可读原因
var parseJson = function parseJson(raw, label) {
  if (raw && _typeof(raw) === 'object') return raw;
  var text = toText(raw);
  try {
    return JSON.parse(text);
  } catch (e) {
    throw new Error(label + '响应不是合法 JSON: ' + text.slice(0, 120));
  }
};
var httpRequest = function httpRequest(url, options) {
  return new Promise(function (resolve, reject) {
    // HTTP 方法必须大写：AnhePlayer 的 Rust 端会把小写方法当作扩展方法原样发送，
    // 酷我服务器对「get」直接返回 400（实测小写 400 / 大写 200）。
    var opts = Object.assign({}, options);
    if (opts.method) opts.method = String(opts.method).toUpperCase();
    request(url, opts, function (err, resp, body) {
      if (err) {
        reject(err);
        return;
      }
      var payload = body !== undefined && body !== null ? body : resp && resp.body;
      var status = resp && (resp.statusCode || resp.status);
      // 空响应视为失败，避免下游拿到 '' 后 JSON.parse 报错
      if (payload == null || payload === '') {
        reject(new Error('empty response' + (status ? ' (HTTP ' + status + ')' : '')));
        return;
      }
      resolve(toText(payload));
    });
  });
};

// ---------------- 海棠网关 ----------------

var deviceId = function () {
  try {
    return 'qingmusic-android-' + randomHex(32);
  } catch (e) {
    return 'qingmusic-android-' + Date.now().toString(16);
  }
}();
var ticketCache = {
  ticket: '',
  expiresAt: 0
};
var gwHeaders = function gwHeaders(method, url, bodyStr) {
  var ts = String(Date.now());
  var nonce = randomHex(32);
  var canonical = [GW.appId, ts, nonce, String(method || 'GET').toUpperCase(), urlPath(url), sha256Hex(bodyStr == null ? '' : bodyStr)].join('\n');
  return {
    'X-Request-Id': 'qm-' + Date.now().toString(36) + '-' + randomHex(10),
    'X-Qing-App-Id': GW.appId,
    'X-Qing-App-Version': GW.appVersion,
    'X-Qing-Device-Id': deviceId,
    'X-Qing-Ts': ts,
    'X-Qing-Nonce': nonce,
    'X-Qing-Sign': hmac(GW.key, canonical),
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'lx-music-' + (env || 'desktop') + '/' + (version || '2.0.0')
  };
};

// 票据请求合并：并发调用时只领一次，避免重复打网关
var ticketPending = null;
var getTicket = /*#__PURE__*/function () {
  var _getTicket = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var now;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          now = Date.now();
          if (!(ticketCache.ticket && now < ticketCache.expiresAt)) {
            _context2.n = 1;
            break;
          }
          return _context2.a(2, ticketCache.ticket);
        case 1:
          if (!ticketPending) {
            _context2.n = 2;
            break;
          }
          return _context2.a(2, ticketPending);
        case 2:
          ticketPending = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
            var body, data, url, headers, respBody, dataObj, ttl;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  body = {
                    deviceId,
                    appVersion: GW.appVersion,
                    platform: 'android'
                  };
                  data = JSON.stringify(body);
                  url = GW.base + GW.ticketPath;
                  headers = gwHeaders('POST', url, data); // 5s 足够，且给后续取链留出预算（宿主检测总预算 30s）
                  _context.n = 1;
                  return httpRequest(url, {
                    method: 'POST',
                    headers,
                    body: data,
                    timeout: 5000
                  });
                case 1:
                  respBody = _context.v;
                  dataObj = parseJson(respBody, '网关票据');
                  if (!(!dataObj || !dataObj.ticket)) {
                    _context.n = 2;
                    break;
                  }
                  throw new Error('领取网关票据失败: ' + (dataObj && (dataObj.message || dataObj.code) || 'empty'));
                case 2:
                  ttl = Number(dataObj.expiresAt);
                  ticketCache = {
                    ticket: dataObj.ticket,
                    expiresAt: Number.isFinite(ttl) && ttl > 0 ? Math.max(ttl - 1800000, now + 1800000) : now + 1800000
                  };
                  return _context.a(2, ticketCache.ticket);
              }
            }, _callee);
          }))();
          _context2.p = 3;
          _context2.n = 4;
          return ticketPending;
        case 4:
          return _context2.a(2, _context2.v);
        case 5:
          _context2.p = 5;
          ticketPending = null;
          return _context2.f(5);
        case 6:
          return _context2.a(2);
      }
    }, _callee2, null, [[3,, 5, 6]]);
  }));
  function getTicket() {
    return _getTicket.apply(this, arguments);
  }
  return getTicket;
}();
var sleep = function sleep(ms) {
  return new Promise(function (resolve) {
    return setTimeout(resolve, ms);
  });
};

// 网关偶发限流/上游抖动时退避重试。
// AnhePlayer「检测音源可用性」单次总预算 30s（含搜索与拉流校验），
// 因此这里控制在 3 次尝试、最坏约 8+4+4+0.3+0.6 ≈ 17s。
//
// 注意重试只对「网络异常 / 上游抖动 / 限流」有意义：
// 像「播放地址解析失败」（歌曲 id 不对或无版权）这类业务错误，重试多少次
// 结果都一样，只会把 13 秒的等待白白耗在用户身上，所以直接抛出。
var gwResolve = /*#__PURE__*/function () {
  var _gwResolve = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(source, rid, level, options) {
    var url, fast, run, usable, isTicketError, isTransient, attempt, unwrap, lastResult, lastError, fire, fail, r, result;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          url = GW.base + GW.resolvePath;
          fast = !!(options && options.fast); // 兜底 id 用：只打一枪，不重试
          run = /*#__PURE__*/function () {
            var _run = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(lv, timeoutMs) {
              var body, data, headers, respBody, _t3, _t4;
              return _regenerator().w(function (_context3) {
                while (1) switch (_context3.n) {
                  case 0:
                    body = {
                      source,
                      rid: String(rid),
                      level: lv || level
                    };
                    data = JSON.stringify(body);
                    headers = gwHeaders('POST', url, data);
                    _t3 = headers;
                    _context3.n = 1;
                    return getTicket();
                  case 1:
                    _t4 = _context3.v;
                    _t3.Authorization = 'Bearer ' + _t4;
                    _context3.n = 2;
                    return httpRequest(url, {
                      method: 'POST',
                      headers,
                      body: data,
                      timeout: timeoutMs
                    });
                  case 2:
                    respBody = _context3.v;
                    return _context3.a(2, parseJson(respBody, '网关取链'));
                }
              }, _callee3);
            }));
            function run(_x5, _x6) {
              return _run.apply(this, arguments);
            }
            return run;
          }();
          usable = function usable(r) {
            return r && r.code === 0 && r.data && r.data.url && !r.data.need_decrypt;
          };
          isTicketError = function isTicketError(r) {
            return /ticket/i.test(String(r && (r.reason || r.message) || ''));
          }; // 仅这些情况值得重试：网络层异常、限流、上游 5xx
          isTransient = function isTransient(r) {
            var msg = String(r && (r.message || r.reason) || '');
            return /(timeout|timed out|busy|限流|频繁|too many|rate.?limit|系统繁忙|server error|bad gateway|unavailable|50[234])/i.test(msg);
          };
          attempt = /*#__PURE__*/function () {
            var _attempt = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(lv, timeoutMs) {
              var _t5, _t6;
              return _regenerator().w(function (_context4) {
                while (1) switch (_context4.n) {
                  case 0:
                    _context4.n = 1;
                    return run(lv, timeoutMs).catch(function (e) {
                      return {
                        __error: e
                      };
                    });
                  case 1:
                    _t5 = _context4.v;
                    _t6 = lv;
                    return _context4.a(2, {
                      r: _t5,
                      lv: _t6
                    });
                }
              }, _callee4);
            }));
            function attempt(_x7, _x8) {
              return _attempt.apply(this, arguments);
            }
            return attempt;
          }();
          unwrap = function unwrap(x) {
            return x.r && x.r.__error ? {
              r: null,
              e: x.r.__error
            } : {
              r: x.r,
              e: null
            };
          };
          lastResult = null;
          lastError = null;
          fire = /*#__PURE__*/function () {
            var _fire = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(lv, timeoutMs) {
              var _unwrap, r, e, _t7;
              return _regenerator().w(function (_context5) {
                while (1) switch (_context5.n) {
                  case 0:
                    _t7 = unwrap;
                    _context5.n = 1;
                    return attempt(lv, timeoutMs);
                  case 1:
                    _unwrap = _t7(_context5.v);
                    r = _unwrap.r;
                    e = _unwrap.e;
                    if (r) lastResult = r;else lastError = e;
                    return _context5.a(2, r);
                }
              }, _callee5);
            }));
            function fire(_x9, _x0) {
              return _fire.apply(this, arguments);
            }
            return fire;
          }();
          fail = function fail() {
            var detail = lastResult && (lastResult.message || lastResult.reason || lastResult.code) || lastError && lastError.message || '获取音乐链接失败';
            return new Error(String(detail));
          }; // fast 模式：单次尝试（用于换了 id 形态再碰一次运气的场景）
          if (!fast) {
            _context6.n = 3;
            break;
          }
          _context6.n = 1;
          return fire(level, 4000);
        case 1:
          r = _context6.v;
          if (!usable(r)) {
            _context6.n = 2;
            break;
          }
          return _context6.a(2, r.data.url);
        case 2:
          throw fail();
        case 3:
          _context6.n = 4;
          return fire(level, 8000);
        case 4:
          result = _context6.v;
          if (!(result && result.code !== 0 && isTicketError(result))) {
            _context6.n = 6;
            break;
          }
          ticketCache = {
            ticket: '',
            expiresAt: 0
          };
          _context6.n = 5;
          return fire(level, 8000);
        case 5:
          result = _context6.v;
        case 6:
          if (!usable(result)) {
            _context6.n = 7;
            break;
          }
          return _context6.a(2, result.data.url);
        case 7:
          if (!(result && result.data && result.data.need_decrypt)) {
            _context6.n = 10;
            break;
          }
          _context6.n = 8;
          return sleep(600);
        case 8:
          _context6.n = 9;
          return fire('lossless', 4000);
        case 9:
          result = _context6.v;
          if (!usable(result)) {
            _context6.n = 10;
            break;
          }
          return _context6.a(2, result.data.url);
        case 10:
          if (!(!result || isTransient(result))) {
            _context6.n = 13;
            break;
          }
          _context6.n = 11;
          return sleep(300);
        case 11:
          _context6.n = 12;
          return fire(level, 4000);
        case 12:
          result = _context6.v;
          if (!usable(result)) {
            _context6.n = 13;
            break;
          }
          return _context6.a(2, result.data.url);
        case 13:
          throw fail();
        case 14:
          return _context6.a(2);
      }
    }, _callee6);
  }));
  function gwResolve(_x, _x2, _x3, _x4) {
    return _gwResolve.apply(this, arguments);
  }
  return gwResolve;
}();

// ---------------- 酷我直连 ----------------

var kwUrl = /*#__PURE__*/function () {
  var _kwUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(rid, type) {
    var br, source, url, fetchOnce, dataObj;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          br = KW_BR[type];
          if (br) {
            _context8.n = 1;
            break;
          }
          throw new Error('不支持的音质: ' + type);
        case 1:
          source = 'kwplayerhd_ar_4.3.0.8_tianbao_T1A_qirui.apk';
          url = 'http://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=' + encodeURIComponent(source) + '&type=convert_url_with_sign&rid=' + encodeURIComponent(rid) + '&br=' + br;
          fetchOnce = /*#__PURE__*/function () {
            var _fetchOnce = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(timeoutMs) {
              var data;
              return _regenerator().w(function (_context7) {
                while (1) switch (_context7.n) {
                  case 0:
                    _context7.n = 1;
                    return httpRequest(url, {
                      method: 'GET',
                      timeout: timeoutMs,
                      headers: {
                        'User-Agent': 'Mozilla/5.0 (Linux; Android) AppleWebKit/537.36'
                      }
                    });
                  case 1:
                    data = _context7.v;
                    return _context7.a(2, parseJson(data, '酷我取链'));
                }
              }, _callee7);
            }));
            function fetchOnce(_x11) {
              return _fetchOnce.apply(this, arguments);
            }
            return fetchOnce;
          }(); // 酷我偶发超时/连接抖动，做一次短退避重试（总额控制在宿主预算内）
          _context8.n = 2;
          return fetchOnce(8000).catch(function (e) {
            return {
              __error: e
            };
          });
        case 2:
          dataObj = _context8.v;
          if (!(dataObj && dataObj.__error)) {
            _context8.n = 5;
            break;
          }
          _context8.n = 3;
          return new Promise(function (r) {
            return setTimeout(r, 300);
          });
        case 3:
          _context8.n = 4;
          return fetchOnce(6000).catch(function (e) {
            return {
              __error: e
            };
          });
        case 4:
          dataObj = _context8.v;
          if (!(dataObj && dataObj.__error)) {
            _context8.n = 5;
            break;
          }
          throw dataObj.__error;
        case 5:
          if (!(!dataObj || dataObj.code !== 200 || !dataObj.data || !dataObj.data.url)) {
            _context8.n = 6;
            break;
          }
          throw new Error(dataObj && dataObj.msg || '获取失败 (code: ' + (dataObj && dataObj.code) + ')');
        case 6:
          return _context8.a(2, dataObj.data.url);
      }
    }, _callee8);
  }));
  function kwUrl(_x1, _x10) {
    return _kwUrl.apply(this, arguments);
  }
  return kwUrl;
}();

// ---------------- 业务分派 ----------------
//
// 歌曲 ID 的来源在不同宿主下不一样：
//   - 洛雪桌面端：ID 在 musicInfo.meta 下，且带 strMediaMid
//   - AnhePlayer：字段平铺在 musicInfo 顶层（含 raw 展开），并把 id 兜底填入
//     hash / songmid；QQ 源只保证 songmid，没有 strMediaMid
// 因此这里按「顶层字段 → meta → id 兜底」的顺序取，兼容两边。

var metaOf = function metaOf(info) {
  return info && info.meta || {};
};

// 依次尝试多个字段，返回第一个非空值
var pick = function pick() {
  for (var i = 0; i < arguments.length; i++) {
    var v = i < 0 || arguments.length <= i ? undefined : arguments[i];
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return '';
};
var getMusicUrl = /*#__PURE__*/function () {
  var _getMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(source, musicInfo, type) {
    var meta, baseId, rid, hash, songMid, mediaMid, isMidLike, candidates, level, _lastError, i, id, _t8;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.p = _context9.n) {
        case 0:
          if (musicInfo) {
            _context9.n = 1;
            break;
          }
          throw new Error('缺少歌曲信息');
        case 1:
          meta = metaOf(musicInfo);
          baseId = pick(musicInfo.id);
          if (!(source === 'kw')) {
            _context9.n = 3;
            break;
          }
          rid = pick(musicInfo.songmid, meta.songId, musicInfo.rid, musicInfo.hash, baseId);
          if (rid) {
            _context9.n = 2;
            break;
          }
          throw new Error('缺少歌曲ID');
        case 2:
          return _context9.a(2, kwUrl(rid, type));
        case 3:
          if (!(source === 'kg')) {
            _context9.n = 5;
            break;
          }
          hash = pick(musicInfo.hash, meta.hash, musicInfo.songmid, baseId);
          if (hash) {
            _context9.n = 4;
            break;
          }
          throw new Error('无法找到歌曲标识符');
        case 4:
          return _context9.a(2, gwResolve('kg', hash, GW_LEVEL.kg[type] || 'lossless'));
        case 5:
          if (!(source === 'tx')) {
            _context9.n = 13;
            break;
          }
          // 【QQ 音乐修复】原来的写法是「优先 strMediaMid」，这是 QQ 取链失败的根因。
          //
          // strMediaMid 是媒体文件 id（网关内部用它拼 M500/F000 文件名），而海棠网关
          // /music/resolve-url 的 rid 参数只接受 songmid —— 网关会自己拿 songmid 去
          // 反查 media_mid。把 strMediaMid 当 rid 传进去，网关反查不到歌曲，只能返回
          // 「播放地址解析失败」（实测还要空转重试 13 秒）。
          //
          // 实测（周杰伦《发如雪》）：
          //   rid = 0027oMO61wWi55 (songmid)     -> 128k/320k/flac 全部 1s 内返回
          //   rid = 002A6j2q1tdUUP (strMediaMid) -> 13.6s 后「播放地址解析失败」
          //
          // 所以改为 songmid 优先，strMediaMid 仅作为兜底（部分宿主/旧版本可能只给后者），
          // 且兜底用 fast 模式，失败也只花一次请求，不会拖满宿主超时预算。
          songMid = pick(musicInfo.songmid, meta.songmid);
          mediaMid = pick(musicInfo.strMediaMid, meta.strMediaMid); // songmid / media_mid 都是 14 位 base62；数字 id（如 718475）不是 mid，别拿去撞
          isMidLike = function isMidLike(v) {
            return typeof v === 'string' && v.length >= 11 && v.length <= 20 && /^[0-9A-Za-z]+$/.test(v);
          };
          candidates = [];
          if (isMidLike(songMid)) candidates.push(songMid);
          if (isMidLike(mediaMid) && mediaMid !== songMid) candidates.push(mediaMid);
          if (candidates.length) {
            _context9.n = 6;
            break;
          }
          throw new Error('缺少 QQ音乐 songmid');
        case 6:
          level = GW_LEVEL.tx[type] || 'lossless';
          _lastError = null;
          i = 0;
        case 7:
          if (!(i < candidates.length)) {
            _context9.n = 12;
            break;
          }
          _context9.p = 8;
          _context9.n = 9;
          return gwResolve('tx', candidates[i], level, i > 0 ? {
            fast: true
          } : null);
        case 9:
          return _context9.a(2, _context9.v);
        case 10:
          _context9.p = 10;
          _t8 = _context9.v;
          _lastError = _t8;
        case 11:
          i++;
          _context9.n = 7;
          break;
        case 12:
          throw _lastError || new Error('获取 QQ音乐链接失败');
        case 13:
          if (!(source === 'wy')) {
            _context9.n = 15;
            break;
          }
          id = pick(musicInfo.songmid, meta.songId, baseId);
          if (id) {
            _context9.n = 14;
            break;
          }
          throw new Error('缺少歌曲ID');
        case 14:
          return _context9.a(2, gwResolve('wy', id, GW_LEVEL.wy[type] || 'lossless'));
        case 15:
          throw new Error('不支持的音源: ' + source);
        case 16:
          return _context9.a(2);
      }
    }, _callee9, null, [[8, 10]]);
  }));
  function getMusicUrl(_x12, _x13, _x14) {
    return _getMusicUrl.apply(this, arguments);
  }
  return getMusicUrl;
}();

// ---------------- 洛雪事件注册 ----------------

on(EVENT_NAMES.request, function (_ref2) {
  var source = _ref2.source,
    action = _ref2.action,
    info = _ref2.info;
  if (action !== 'musicUrl') return Promise.reject(new Error('不支持的操作'));
  return getMusicUrl(source, info.musicInfo, info.type).then(function (url) {
    console.log('[安妮独家音源 v7 洛雪版] ' + source + ' ' + info.type + ' 取链成功');
    return url;
  }).catch(function (err) {
    console.log('[安妮独家音源 v7 洛雪版] ' + source + ' ' + info.type + ' 取链失败: ' + err.message);
    return Promise.reject(err);
  });
});
send(EVENT_NAMES.inited, {
  openDevTools: false,
  sources: {
    kw: {
      name: '酷我音乐',
      type: 'music',
      actions: ['musicUrl'],
      qualitys: QUALS
    },
    kg: {
      name: '酷狗音乐',
      type: 'music',
      actions: ['musicUrl'],
      qualitys: QUALS
    },
    tx: {
      name: 'QQ音乐',
      type: 'music',
      actions: ['musicUrl'],
      qualitys: QUALS
    },
    wy: {
      name: '网易云音乐',
      type: 'music',
      actions: ['musicUrl'],
      qualitys: QUALS
    }
  }
});