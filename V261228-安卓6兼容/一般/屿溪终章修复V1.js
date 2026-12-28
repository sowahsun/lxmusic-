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
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/*!
 * @name 屿溪-终章（修复版）
 * @description 山水两相离，此篇至终章
 * @version 0.1.0
 * @author 屿溪（接口修复：Kodi）
 * @homepage https://www.97abc.com/
 * 原版解析服务已停服（APP_UPGRADE_REQUIRED / sign+ticket），本版改为多通路容灾：
 *   主通路 星海音乐源公开聚合接口（按其公告要求标注来源、控制频率）
 *   备用通路 各平台公开取流接口（网易/GD API、QQ vkey、酷狗 playInfo、酷我 mobi）
 * 咪咕（mg）通路在本次实测中取流失败，已从音源列表中移除。
 * 仅做接口适配，不内置任何账号或密钥。
 */

var _globalThis$lx = globalThis.lx,
  EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
  request = _globalThis$lx.request,
  on = _globalThis$lx.on,
  send = _globalThis$lx.send;
var PLATFORM_NAME = {
  wy: '网易云音乐',
  tx: 'QQ音乐',
  kg: '酷狗音乐',
  kw: '酷我音乐'
};
var SOURCE_QUALITY_LIST = {
  wy: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master'],
  tx: ['128k', '320k', 'flac', 'flac24bit', 'atmos', 'atmos_plus', 'master'],
  kg: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master'],
  kw: ['128k', '320k', 'flac', 'flac24bit', 'atmos', 'atmos_plus', 'master']
};
var LX_LEVELS = ['master', 'atmos_plus', 'atmos', 'hires', 'flac24bit', 'flac', '320k', '128k'];

// 星海后端接受的档位名
var BACKEND_LEVEL = {
  master: 'master',
  atmos_plus: 'atmos',
  atmos: 'atmos',
  hires: 'hires',
  flac24bit: 'hires',
  flac: 'flac',
  '320k': '320k',
  '128k': '128k'
};

// 酷我 mobi 档位（br + format）
var KW_LEVEL = {
  master: ['320kmp3', 'mp3'],
  atmos_plus: ['320kmp3', 'mp3'],
  atmos: ['320kmp3', 'mp3'],
  hires: ['4000kflac', 'flac'],
  flac24bit: ['4000kflac', 'flac'],
  flac: ['2000kflac', 'flac'],
  '320k': ['320kmp3', 'mp3'],
  '128k': ['128kmp3', 'mp3']
};
var GD_BR = {
  master: 999,
  atmos_plus: 999,
  atmos: 999,
  hires: 999,
  flac24bit: 999,
  flac: 999,
  '320k': 320,
  '128k': 128
};
var TAG = '[屿溪-终章]';
var log = function log() {
  var _console;
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }
  return (_console = console).log.apply(_console, [TAG].concat(args));
};
var UA_PC = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36';
var UA_MOBILE = 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Mobile Safari/537.36';
function parseBody(body) {
  if (body == null) return null;
  if (_typeof(body) === 'object') return body;
  try {
    return JSON.parse(body);
  } catch (e) {
    return body;
  }
}
function httpFetch(url) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var opts = Object.assign({}, options);
  var timeout = opts.timeout || 8000;
  delete opts.timeout;
  opts.headers = Object.assign({
    'User-Agent': UA_PC
  }, opts.headers || {});
  return new Promise(function (resolve, reject) {
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      reject(new Error('请求超时'));
    }, timeout);
    request(url, opts, function (err, resp) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) return reject(err instanceof Error ? err : new Error(String(err)));
      var raw = resp && resp.body;
      resolve({
        body: parseBody(raw),
        raw,
        statusCode: resp && resp.statusCode,
        headers: resp && resp.headers || {}
      });
    });
  });
}
function isHttpUrl(str) {
  return typeof str === 'string' && /^https?:\/\//i.test(str.trim());
}
function pick(url) {
  if (isHttpUrl(url)) return url.trim();
  return null;
}
function degradeOrder(level) {
  var idx = LX_LEVELS.indexOf(level);
  if (idx < 0) return ['320k', '128k'];
  return LX_LEVELS.slice(idx);
}

// ---------- 星海公开聚合接口 ----------
function fromBackend(_x, _x2, _x3) {
  return _fromBackend.apply(this, arguments);
}
function _fromBackend() {
  _fromBackend = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(source, level, musicInfo) {
    var map, params, qs, resp, d, url;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          map = {
            wy: 'wy',
            tx: 'qq',
            kg: 'kg',
            kw: 'kw'
          };
          params = {
            source: map[source],
            quality: BACKEND_LEVEL[level] || '320k'
          };
          if (source === 'kg') {
            params.songmid = musicInfo.songmid || musicInfo.id || '';
            params.albumId = musicInfo.albumId || musicInfo.meta && musicInfo.meta.albumId || '';
            params.mainHash = musicInfo.hash || '';
            params.hash = musicInfo.hash || '';
          } else {
            params.name = musicInfo.name || '';
            params.singer = musicInfo.singer || '';
            params.songmid = musicInfo.songmid || musicInfo.id || '';
            params.interval = musicInfo.interval || '';
            params.albumName = musicInfo.albumName || musicInfo.meta && musicInfo.meta.albumName || '';
          }
          qs = Object.keys(params).filter(function (k) {
            return params[k] !== '' && params[k] != null;
          }).map(function (k) {
            return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
          }).join('&');
          _context2.n = 1;
          return httpFetch('https://yy.zddyr.top/lx/api/?' + qs, {
            timeout: 8000
          });
        case 1:
          resp = _context2.v;
          d = resp.body || {};
          url = pick(d.url);
          if (!(d.code === 200 && url)) {
            _context2.n = 2;
            break;
          }
          return _context2.a(2, {
            url,
            quality: d.quality || level,
            from: '星海后端'
          });
        case 2:
          throw new Error(d.msg || '后端返回 ' + (d.code == null ? resp.statusCode : d.code));
        case 3:
          return _context2.a(2);
      }
    }, _callee2);
  }));
  return _fromBackend.apply(this, arguments);
} // ---------- 网易云 ----------
function fromWyGd(_x4, _x5) {
  return _fromWyGd.apply(this, arguments);
}
function _fromWyGd() {
  _fromWyGd = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(id, level) {
    var br, resp, d, url;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          br = GD_BR[level] || 320;
          _context3.n = 1;
          return httpFetch('https://music-api.gdstudio.xyz/api.php?types=url&source=netease&id=' + encodeURIComponent(id) + '&br=' + br, {
            timeout: 13000
          });
        case 1:
          resp = _context3.v;
          d = resp.body || {};
          url = pick(d.url);
          if (!url) {
            _context3.n = 2;
            break;
          }
          return _context3.a(2, {
            url,
            quality: level,
            from: 'GD API'
          });
        case 2:
          throw new Error('GD API 无链接');
        case 3:
          return _context3.a(2);
      }
    }, _callee3);
  }));
  return _fromWyGd.apply(this, arguments);
}
function fromWyOuter(id) {
  return {
    url: 'https://music.163.com/song/media/outer/url?id=' + encodeURIComponent(id) + '.mp3',
    quality: '128k',
    from: '网易外链'
  };
}
function fromWyMeting(_x6, _x7) {
  return _fromWyMeting.apply(this, arguments);
}
function _fromWyMeting() {
  _fromWyMeting = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(id, level) {
    var br, inst, lastErr, _i, _inst, base, resp, loc, _t;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          br = level === '128k' ? 128 : 320;
          inst = ['https://api.qijieya.cn/meting/', 'https://metingapi.nanorocky.top/'];
          _i = 0, _inst = inst;
        case 1:
          if (!(_i < _inst.length)) {
            _context4.n = 8;
            break;
          }
          base = _inst[_i];
          _context4.p = 2;
          _context4.n = 3;
          return httpFetch(base + '?server=netease&type=url&br=' + br + '&id=' + encodeURIComponent(id), {
            timeout: 9000
          });
        case 3:
          resp = _context4.v;
          loc = resp.headers && (resp.headers.location || resp.headers.Location);
          if (!pick(loc)) {
            _context4.n = 4;
            break;
          }
          return _context4.a(2, {
            url: loc,
            quality: level,
            from: 'Meting'
          });
        case 4:
          if (!pick(resp.body)) {
            _context4.n = 5;
            break;
          }
          return _context4.a(2, {
            url: resp.body,
            quality: level,
            from: 'Meting'
          });
        case 5:
          lastErr = new Error('Meting 未返回直链');
          _context4.n = 7;
          break;
        case 6:
          _context4.p = 6;
          _t = _context4.v;
          lastErr = _t;
        case 7:
          _i++;
          _context4.n = 1;
          break;
        case 8:
          throw lastErr || new Error('Meting 无链接');
        case 9:
          return _context4.a(2);
      }
    }, _callee4, null, [[2, 6]]);
  }));
  return _fromWyMeting.apply(this, arguments);
} // ---------- QQ 音乐 ----------
var QQ_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36';
function qqPost(_x8) {
  return _qqPost.apply(this, arguments);
}
function _qqPost() {
  _qqPost = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(payload) {
    var resp, d;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return httpFetch('https://u.y.qq.com/cgi-bin/musicu.fcg', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Referer: 'https://y.qq.com/'
            },
            body: JSON.stringify(payload),
            timeout: 9000
          });
        case 1:
          resp = _context5.v;
          d = resp.body;
          if (!(!d || _typeof(d) !== 'object')) {
            _context5.n = 2;
            break;
          }
          throw new Error('QQ 接口返回异常');
        case 2:
          return _context5.a(2, d);
      }
    }, _callee5);
  }));
  return _qqPost.apply(this, arguments);
}
function qqMediaMid(_x9) {
  return _qqMediaMid.apply(this, arguments);
}
function _qqMediaMid() {
  _qqMediaMid = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(songmid) {
    var d, ti;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          _context6.n = 1;
          return qqPost({
            comm: {
              ct: 24,
              cv: 0
            },
            req_1: {
              module: 'music.pf_song_detail_svr',
              method: 'get_song_detail',
              param: {
                song_mid: songmid
              }
            }
          });
        case 1:
          d = _context6.v;
          ti = d.req_1 && d.req_1.data && d.req_1.data.track_info;
          if (ti) {
            _context6.n = 2;
            break;
          }
          throw new Error('QQ 歌曲信息缺失');
        case 2:
          return _context6.a(2, ti.file && ti.file.media_mid || ti.mid || songmid);
      }
    }, _callee6);
  }));
  return _qqMediaMid.apply(this, arguments);
}
function fromTxVkey(_x0, _x1) {
  return _fromTxVkey.apply(this, arguments);
}
function _fromTxVkey() {
  _fromTxVkey = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(mid, level) {
    var mediaMid, nameMap, filename, guid, payload, d, sips, info, hosts;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          _context7.n = 1;
          return qqMediaMid(mid);
        case 1:
          mediaMid = _context7.v;
          nameMap = {
            '128k': 'M500' + mediaMid + '.mp3',
            '320k': 'M800' + mediaMid + '.mp3',
            flac: 'F000' + mediaMid + '.flac',
            flac24bit: 'F000' + mediaMid + '.flac',
            hires: 'F000' + mediaMid + '.flac',
            atmos: 'M800' + mediaMid + '.mp3',
            atmos_plus: 'M800' + mediaMid + '.mp3',
            master: 'F000' + mediaMid + '.flac'
          };
          filename = nameMap[level] || nameMap['128k'];
          guid = '10000';
          payload = {
            req: {
              module: 'CDN.SrfCdnDispatchServer',
              method: 'GetCdnDispatch',
              param: {
                guid: guid,
                calltype: 0,
                userip: ''
              }
            },
            req_0: {
              module: 'vkey.GetVkeyServer',
              method: 'CgiGetVkey',
              param: {
                guid: guid,
                songmid: [mid],
                songtype: [0],
                uin: '0',
                loginflag: 1,
                platform: '20',
                filename: [filename]
              }
            },
            comm: {
              uin: 0,
              format: 'json',
              ct: 24,
              cv: 0
            }
          };
          _context7.n = 2;
          return qqPost(payload);
        case 2:
          d = _context7.v;
          sips = d.req && d.req.data && d.req.data.sip || [];
          info = d.req_0 && d.req_0.data && d.req_0.data.midurlinfo && d.req_0.data.midurlinfo[0] || {};
          if (info.purl) {
            _context7.n = 3;
            break;
          }
          throw new Error('QQ 无播放权限(' + (info.result || info.errtype || 'empty') + ')');
        case 3:
          hosts = [];
          sips.forEach(function (u) {
            var h = String(u).replace(/^https?:\/\//, '').split('/')[0];
            if (h && !/^\d+\.\d+\.\d+\.\d+$/.test(h)) hosts.push('https://' + h + '/');
          });
          hosts.push('https://ws.stream.qqmusic.qq.com/', 'https://isure.stream.qqmusic.qq.com/');
          return _context7.a(2, {
            url: hosts[0] + info.purl,
            quality: level,
            from: 'QQ vkey',
            altHosts: hosts,
            purl: info.purl
          });
      }
    }, _callee7);
  }));
  return _fromTxVkey.apply(this, arguments);
} // ---------- 酷狗 ----------
function fromKgPlayInfo(_x10) {
  return _fromKgPlayInfo.apply(this, arguments);
}
function _fromKgPlayInfo() {
  _fromKgPlayInfo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(hash) {
    var resp, d, url;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          _context8.n = 1;
          return httpFetch('http://m.kugou.com/app/i/getSongInfo.php?cmd=playInfo&hash=' + encodeURIComponent(hash), {
            headers: {
              'User-Agent': UA_MOBILE
            },
            timeout: 9000
          });
        case 1:
          resp = _context8.v;
          d = resp.body || {};
          url = pick(d.url);
          if (!url) {
            _context8.n = 2;
            break;
          }
          return _context8.a(2, {
            url,
            quality: d.bitRate ? d.bitRate + 'k' : '128k',
            from: '酷狗 playInfo'
          });
        case 2:
          throw new Error('酷狗无直链(版权限制)');
        case 3:
          return _context8.a(2);
      }
    }, _callee8);
  }));
  return _fromKgPlayInfo.apply(this, arguments);
} // ---------- 酷我 ----------
function fromKwMobi(_x11, _x12, _x13) {
  return _fromKwMobi.apply(this, arguments);
}
function _fromKwMobi() {
  _fromKwMobi = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(rid, level, useCar) {
    var channels, lastErr, _i2, _channels, ch, br, qs, resp, body, url, quality, m, _t2;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.p = _context9.n) {
        case 0:
          channels = useCar ? [{
            base: 'http://anymatch.kuwo.cn/mobi.s',
            type: 'convert_url2',
            src: 'kwplayercar_ar_6.0.0.9_B_jiakong_vh.apk'
          }] : [{
            base: 'https://mobi.kuwo.cn/mobi.s',
            type: 'convert_url_with_sign',
            src: 'kwplayer_ar_8.5.5.0_apk_keluze.apk'
          }, {
            base: 'http://mobi.kuwo.cn/mobi.s',
            type: 'convert_url2',
            src: 'kwplayer_ar_8.5.5.0_apk_keluze.apk'
          }];
          _i2 = 0, _channels = channels;
        case 1:
          if (!(_i2 < _channels.length)) {
            _context9.n = 7;
            break;
          }
          ch = _channels[_i2];
          br = KW_LEVEL[level] || KW_LEVEL['320k'];
          qs = ['user=0', 'source=' + encodeURIComponent(ch.src), 'type=' + ch.type, 'br=' + br[0], 'format=' + br[1], 'rid=' + encodeURIComponent(rid), 'network=WIFI', 'f=web', 'mode=download'].join('&') + (ch.type === 'convert_url_with_sign' ? '&sig=0' : '');
          _context9.p = 2;
          _context9.n = 3;
          return httpFetch(ch.base + '?' + qs, {
            headers: {
              'User-Agent': UA_MOBILE
            },
            timeout: 9000
          });
        case 3:
          resp = _context9.v;
          body = resp.body;
          url = null;
          quality = level;
          if (body && _typeof(body) === 'object' && body.data && body.data.url) {
            url = pick(body.data.url);
            if (body.data.bitrate) quality = body.data.bitrate + 'k';
          } else if (typeof body === 'string') {
            m = /(?:^|\n)url=(https?:\/\/\S+)/.exec(body);
            if (m) url = m[1].trim();
          }
          if (!url) {
            _context9.n = 4;
            break;
          }
          return _context9.a(2, {
            url,
            quality,
            from: '酷我 mobi'
          });
        case 4:
          lastErr = new Error('酷我通道无链接');
          _context9.n = 6;
          break;
        case 5:
          _context9.p = 5;
          _t2 = _context9.v;
          lastErr = _t2;
        case 6:
          _i2++;
          _context9.n = 1;
          break;
        case 7:
          throw lastErr || new Error('酷我无链接');
        case 8:
          return _context9.a(2);
      }
    }, _callee9, null, [[2, 5]]);
  }));
  return _fromKwMobi.apply(this, arguments);
} // ---------- 统一解析 ----------
function getRid(source, musicInfo) {
  if (!musicInfo) return '';
  if (source === 'kg') return musicInfo.hash || musicInfo.songmid || musicInfo.id || '';
  return musicInfo.songmid || musicInfo.id || musicInfo.hash || '';
}
function resolveUrl(_x14, _x15, _x16) {
  return _resolveUrl.apply(this, arguments);
}
function _resolveUrl() {
  _resolveUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(source, level, musicInfo) {
    var rid, levels, lastErr, _iterator, _step, _loop, _ret, _t4;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.p = _context10.n) {
        case 0:
          rid = getRid(source, musicInfo);
          if (rid) {
            _context10.n = 1;
            break;
          }
          throw new Error('缺少歌曲ID(songmid/hash)');
        case 1:
          levels = degradeOrder(level);
          lastErr = null;
          _iterator = _createForOfIteratorHelper(levels);
          _context10.p = 2;
          _loop = /*#__PURE__*/_regenerator().m(function _loop() {
            var lv, attempts, _i3, _attempts, fn, r, _t3;
            return _regenerator().w(function (_context1) {
              while (1) switch (_context1.p = _context1.n) {
                case 0:
                  lv = _step.value;
                  attempts = [];
                  attempts.push(function () {
                    return fromBackend(source, lv, musicInfo);
                  });
                  if (source === 'wy') {
                    attempts.push(function () {
                      return fromWyGd(rid, lv);
                    });
                    attempts.push(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
                      return _regenerator().w(function (_context0) {
                        while (1) switch (_context0.n) {
                          case 0:
                            return _context0.a(2, fromWyOuter(rid));
                        }
                      }, _callee0);
                    })));
                    attempts.push(function () {
                      return fromWyMeting(rid, lv);
                    });
                  } else if (source === 'tx') {
                    attempts.push(function () {
                      return fromTxVkey(rid, lv);
                    });
                  } else if (source === 'kg') {
                    attempts.push(function () {
                      return fromKgPlayInfo(rid);
                    });
                  } else if (source === 'kw') {
                    attempts.push(function () {
                      return fromKwMobi(rid, lv, false);
                    });
                    attempts.push(function () {
                      return fromKwMobi(rid, lv, true);
                    });
                  }
                  _i3 = 0, _attempts = attempts;
                case 1:
                  if (!(_i3 < _attempts.length)) {
                    _context1.n = 7;
                    break;
                  }
                  fn = _attempts[_i3];
                  _context1.p = 2;
                  _context1.n = 3;
                  return fn();
                case 3:
                  r = _context1.v;
                  if (!(r && r.url)) {
                    _context1.n = 4;
                    break;
                  }
                  log('解析成功', source, level, '->', r.quality, '(' + r.from + ')');
                  return _context1.a(2, {
                    v: r.url
                  });
                case 4:
                  _context1.n = 6;
                  break;
                case 5:
                  _context1.p = 5;
                  _t3 = _context1.v;
                  lastErr = _t3;
                  log('通路失败', source, lv, _t3 && _t3.message);
                case 6:
                  _i3++;
                  _context1.n = 1;
                  break;
                case 7:
                  return _context1.a(2);
              }
            }, _loop, null, [[2, 5]]);
          });
          _iterator.s();
        case 3:
          if ((_step = _iterator.n()).done) {
            _context10.n = 6;
            break;
          }
          return _context10.d(_regeneratorValues(_loop()), 4);
        case 4:
          _ret = _context10.v;
          if (!_ret) {
            _context10.n = 5;
            break;
          }
          return _context10.a(2, _ret.v);
        case 5:
          _context10.n = 3;
          break;
        case 6:
          _context10.n = 8;
          break;
        case 7:
          _context10.p = 7;
          _t4 = _context10.v;
          _iterator.e(_t4);
        case 8:
          _context10.p = 8;
          _iterator.f();
          return _context10.f(8);
        case 9:
          throw new Error('无可用播放链接：' + (lastErr && lastErr.message ? lastErr.message : '未知原因'));
        case 10:
          return _context10.a(2);
      }
    }, _callee1, null, [[2, 7, 8, 9]]);
  }));
  return _resolveUrl.apply(this, arguments);
}
on(EVENT_NAMES.request, /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(_ref) {
    var action, source, info, musicInfo, level;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          action = _ref.action, source = _ref.source, info = _ref.info;
          if (SOURCE_QUALITY_LIST[source]) {
            _context.n = 1;
            break;
          }
          throw new Error('不支持音源：' + source);
        case 1:
          if (!(action !== 'musicUrl')) {
            _context.n = 2;
            break;
          }
          throw new Error('不支持动作：' + action);
        case 2:
          musicInfo = info && info.musicInfo || {};
          level = info && info.type || '320k';
          _context.n = 3;
          return resolveUrl(source, level, musicInfo);
        case 3:
          return _context.a(2, _context.v);
      }
    }, _callee);
  }));
  return function (_x17) {
    return _ref2.apply(this, arguments);
  };
}());
(function () {
  var sources = {};
  Object.keys(SOURCE_QUALITY_LIST).forEach(function (key) {
    sources[key] = {
      name: PLATFORM_NAME[key],
      type: 'music',
      actions: ['musicUrl'],
      qualitys: SOURCE_QUALITY_LIST[key]
    };
  });
  send(EVENT_NAMES.inited, {
    status: true,
    sources: sources
  });
  log('初始化完成，可用音源：' + Object.keys(sources).join(','));
})();