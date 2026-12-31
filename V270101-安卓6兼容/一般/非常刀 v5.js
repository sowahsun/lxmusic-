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
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
/*!
 * @name 非常刀
 * @description 聚合音源，进群链接 https://t.me/gydjlfk
 * @version v5
 * @author 群主要进去
 */

var _globalThis$lx = globalThis.lx,
  EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
  request = _globalThis$lx.request,
  on = _globalThis$lx.on,
  send = _globalThis$lx.send;

// ========== API 端点 ==========
var CHKSZ_API = 'https://api.chksz.top/api';
var XINGHAI_API = 'https://music-api.gdstudio.xyz/api.php?use_xbridge3=true&loader_name=forest&need_sec_link=1&sec_link_scene=im&theme=light';
var SUYIN_QQ_API = 'https://oiapi.net/api/QQ_Music';
var SUYIN_QQ_KEY = 'oiapi-ef6133b7-ac2f-dc7d-878c-d3e207a82575';
var SUYIN_163_API = 'https://oiapi.net/api/Music_163';
var SUYIN_KW_API = 'https://oiapi.net/api/Kuwo';
var SUYIN_MG_API = 'https://api.xcvts.cn/api/music/migu';
var QISHUI_SEARCH_API = 'https://api-vehicle.volcengine.com/v2/search/type';
var QISHUI_H5_API = 'https://api.qishui.com/luna/h5/track';

// ========== 音质映射 ==========
var CHKSZ_LEVEL = {
  '128k': 'standard',
  '320k': 'exhigh',
  'flac': 'lossless',
  'flac24bit': 'jymaster'
};
var CHKSZ_FALLBACK = {
  jymaster: ['jymaster', 'lossless', 'exhigh', 'standard'],
  lossless: ['lossless', 'exhigh', 'standard'],
  exhigh: ['exhigh', 'standard'],
  standard: ['standard']
};
var XINGHAI_BR = {
  '128k': '128',
  '192k': '192',
  '320k': '320',
  'flac': '740',
  'flac24bit': '999'
};
var XINGHAI_SRC = {
  wy: 'netease',
  tx: 'tencent',
  kw: 'kuwo',
  kg: 'kugou',
  mg: 'migu'
};
var SUYIN_QQ_BR = {
  '128k': 7,
  '320k': 5,
  'flac': 4,
  'hires': 3,
  'flac24bit': 1,
  'master': 1
};
var SUYIN_KW_BR = {
  'flac': 1,
  '320k': 5,
  '128k': 7
};

// ========== 长青/念心 URL 模板 ==========
var CHANGQING = {
  tx: 'http://175.27.166.236/kgqq/qq.php?type=mp3&id={id}&level={level}',
  wy: 'http://175.27.166.236/wy/wy.php?type=mp3&id={id}&level={level}',
  kw: 'https://musicapi.haitangw.net/music/kw.php?type=mp3&id={id}&level={level}',
  kg: 'https://music.haitangw.cc/kgqq/kg.php?type=mp3&id={id}&level={level}',
  mg: 'https://music.haitangw.cc/musicapi/mg.php?type=mp3&id={id}&level={level}'
};
var NIANXIN = {
  tx: 'https://music.nxinxz.com/kgqq/tx.php?id={id}&level={level}&type=mp3',
  wy: 'http://music.nxinxz.com/wy.php?id={id}&level={level}&type=mp3',
  kw: 'http://music.nxinxz.com/kw.php?id={id}&level={level}&type=mp3',
  kg: 'https://music.nxinxz.com/kgqq/kg.php?id={id}&level={level}&type=mp3',
  mg: 'http://music.nxinxz.com/mg.php?id={id}&level={level}&type=mp3'
};

// ========== 缓存 ==========
var cache = new Map();
var CACHE_TTL = 300000;
var CACHE_MAX = 200;
function cacheGet(key) {
  var c = cache.get(key);
  if (!c) return null;
  if (Date.now() - c.ts > CACHE_TTL) {
    cache.delete(key);
    return null;
  }
  return c.val;
}
function cacheSet(key, val) {
  if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value);
  cache.set(key, {
    val,
    ts: Date.now()
  });
}

// ========== 工具函数 ==========
function httpGet(url) {
  var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
    _ref$timeout = _ref.timeout,
    timeout = _ref$timeout === void 0 ? 10000 : _ref$timeout,
    _ref$headers = _ref.headers,
    headers = _ref$headers === void 0 ? {} : _ref$headers;
  return new Promise(function (resolve, reject) {
    request(url, {
      method: 'GET',
      timeout,
      headers: _objectSpread({
        Accept: 'application/json'
      }, headers)
    }, function (err, resp) {
      if (err) return reject(new Error(err.message));
      try {
        resolve(typeof resp.body === 'string' ? JSON.parse(resp.body) : resp.body);
      } catch (_unused) {
        reject(new Error('响应解析失败'));
      }
    });
  });
}
function validateUrl(url) {
  if (typeof url === 'string' && /^https?:\/\//.test(url)) return url;
  throw new Error('无效URL');
}
function getSongId(info) {
  return (info.hash || info.songmid || info.id || info.rid || info.songId || '').toString();
}
function getQqSongId(info) {
  var _info$meta, _info$meta2, _info$meta3, _info$meta4;
  var mid = ((_info$meta = info.meta) === null || _info$meta === void 0 || (_info$meta = _info$meta.qq) === null || _info$meta === void 0 ? void 0 : _info$meta.mid) || ((_info$meta2 = info.meta) === null || _info$meta2 === void 0 ? void 0 : _info$meta2.mid) || info.songmid || (typeof info.id === 'string' && !/^\d+$/.test(info.id) ? info.id : null);
  if (mid) return {
    type: 'mid',
    value: mid
  };
  var songid = ((_info$meta3 = info.meta) === null || _info$meta3 === void 0 || (_info$meta3 = _info$meta3.qq) === null || _info$meta3 === void 0 ? void 0 : _info$meta3.songid) || ((_info$meta4 = info.meta) === null || _info$meta4 === void 0 ? void 0 : _info$meta4.songid) || info.id;
  if (songid) return {
    type: 'songid',
    value: songid
  };
  return null;
}
function qualityToLevel(q) {
  if (['flac', 'flac24bit', '24bit', 'hires', 'master'].includes(q)) return 'lossless';
  if (['320k', '192k'].includes(q)) return 'exhigh';
  return 'standard';
}
function cleanText(text) {
  if (!text) return '';
  return text.replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '').replace(/\[[^\]]*\]/g, '').replace(/\s+/g, '').replace(/[【】《》"""'''·,，。!！?？:：;；/\\|\-]/g, '').trim().toLowerCase();
}
function formatDuration(ms) {
  var sec = typeof ms === 'number' ? Math.floor(ms > 1000 ? ms / 1000 : ms) : 0;
  if (sec <= 0) return '00:00';
  return `${Math.floor(sec / 60).toString().padStart(2, '0')}:${(sec % 60).toString().padStart(2, '0')}`;
}
function buildSearchKeywords(info) {
  var kws = [];
  if (info.singer) kws.push({
    kw: `${info.name} ${info.singer}`,
    strict: true
  });
  if (info.albumName || info.album) kws.push({
    kw: `${info.name} ${info.albumName || info.album}`,
    strict: true
  });
  kws.push({
    kw: info.name,
    strict: false
  });
  return kws;
}
function checkSongMatch(apiName, apiArtist, musicInfo) {
  var a = cleanText(apiName),
    b = cleanText(musicInfo.name || '');
  if (!a || !b || !a.includes(b) && !b.includes(a)) return false;
  var singer = cleanText(musicInfo.singer || '');
  if (singer) {
    var c = cleanText(apiArtist || '');
    if (c && !c.includes(singer) && !singer.includes(c)) return false;
  }
  return true;
}

// ========== Provider: CHKSZ (网易云) ==========
function chkszGetUrl(_x, _x2) {
  return _chkszGetUrl.apply(this, arguments);
}
function _chkszGetUrl() {
  _chkszGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(info, quality) {
    var level, levels, id, _iterator2, _step2, lv, _body$data, body, _t3, _t4;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          level = CHKSZ_LEVEL[quality] || 'standard';
          levels = CHKSZ_FALLBACK[level] || ['standard'];
          id = getSongId(info);
          if (id) {
            _context2.n = 1;
            break;
          }
          throw new Error('缺少ID');
        case 1:
          _iterator2 = _createForOfIteratorHelper(levels);
          _context2.p = 2;
          _iterator2.s();
        case 3:
          if ((_step2 = _iterator2.n()).done) {
            _context2.n = 9;
            break;
          }
          lv = _step2.value;
          _context2.p = 4;
          _context2.n = 5;
          return httpGet(`${CHKSZ_API}/163_music?id=${id}&level=${lv}`, {
            headers: {
              Referer: 'https://cp.chksz.top/'
            }
          });
        case 5:
          body = _context2.v;
          if (!((body === null || body === void 0 ? void 0 : body.code) === 200 && (_body$data = body.data) !== null && _body$data !== void 0 && _body$data.url)) {
            _context2.n = 6;
            break;
          }
          return _context2.a(2, body.data.url);
        case 6:
          _context2.n = 8;
          break;
        case 7:
          _context2.p = 7;
          _t3 = _context2.v;
          return _context2.a(3, 8);
        case 8:
          _context2.n = 3;
          break;
        case 9:
          _context2.n = 11;
          break;
        case 10:
          _context2.p = 10;
          _t4 = _context2.v;
          _iterator2.e(_t4);
        case 11:
          _context2.p = 11;
          _iterator2.f();
          return _context2.f(11);
        case 12:
          throw new Error('CHKSZ失败');
        case 13:
          return _context2.a(2);
      }
    }, _callee2, null, [[4, 7], [2, 10, 11, 12]]);
  }));
  return _chkszGetUrl.apply(this, arguments);
} // ========== Provider: 星海 (全平台) ==========
function xinghaiGetUrl(_x3, _x4, _x5) {
  return _xinghaiGetUrl.apply(this, arguments);
}
function _xinghaiGetUrl() {
  _xinghaiGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(platform, info, quality) {
    var source, br, id, body;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          source = XINGHAI_SRC[platform];
          br = XINGHAI_BR[quality] || '320';
          id = getSongId(info);
          if (!(!source || !id)) {
            _context3.n = 1;
            break;
          }
          throw new Error('参数缺失');
        case 1:
          _context3.n = 2;
          return httpGet(`${XINGHAI_API}&types=url&source=${source}&id=${encodeURIComponent(id)}&br=${br}`);
        case 2:
          body = _context3.v;
          return _context3.a(2, validateUrl(body === null || body === void 0 ? void 0 : body.url));
      }
    }, _callee3);
  }));
  return _xinghaiGetUrl.apply(this, arguments);
} // ========== Provider: 溯音QQ ==========
function suyinQQGetUrl(_x6, _x7) {
  return _suyinQQGetUrl.apply(this, arguments);
}
function _suyinQQGetUrl() {
  _suyinQQGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(info, quality) {
    var qqId, startBr, brs, _iterator3, _step3, br, _body$data2, _body$data3, _body$data4, params, body, url, _t5, _t6;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          qqId = getQqSongId(info);
          if (qqId) {
            _context4.n = 1;
            break;
          }
          throw new Error('缺少QQ歌曲ID');
        case 1:
          startBr = SUYIN_QQ_BR[quality] || 5;
          brs = _toConsumableArray(new Set([startBr, 4, 5, 7]));
          _iterator3 = _createForOfIteratorHelper(brs);
          _context4.p = 2;
          _iterator3.s();
        case 3:
          if ((_step3 = _iterator3.n()).done) {
            _context4.n = 9;
            break;
          }
          br = _step3.value;
          _context4.p = 4;
          params = `key=${SUYIN_QQ_KEY}&type=json&br=${br}&n=1&${qqId.type}=${qqId.value}`;
          _context4.n = 5;
          return httpGet(`${SUYIN_QQ_API}?${params}`);
        case 5:
          body = _context4.v;
          url = (body === null || body === void 0 || (_body$data2 = body.data) === null || _body$data2 === void 0 ? void 0 : _body$data2.music) || (body === null || body === void 0 || (_body$data3 = body.data) === null || _body$data3 === void 0 ? void 0 : _body$data3.url) || extractUrlFromMsg((body === null || body === void 0 || (_body$data4 = body.data) === null || _body$data4 === void 0 ? void 0 : _body$data4.message) || (body === null || body === void 0 ? void 0 : body.message));
          if (!url) {
            _context4.n = 6;
            break;
          }
          return _context4.a(2, validateUrl(url));
        case 6:
          _context4.n = 8;
          break;
        case 7:
          _context4.p = 7;
          _t5 = _context4.v;
          return _context4.a(3, 8);
        case 8:
          _context4.n = 3;
          break;
        case 9:
          _context4.n = 11;
          break;
        case 10:
          _context4.p = 10;
          _t6 = _context4.v;
          _iterator3.e(_t6);
        case 11:
          _context4.p = 11;
          _iterator3.f();
          return _context4.f(11);
        case 12:
          throw new Error('溯音QQ失败');
        case 13:
          return _context4.a(2);
      }
    }, _callee4, null, [[4, 7], [2, 10, 11, 12]]);
  }));
  return _suyinQQGetUrl.apply(this, arguments);
}
function extractUrlFromMsg(msg) {
  if (!msg) return null;
  var m = msg.match(/https?:\/\/[^\s"'<>]+/);
  return m ? m[0] : null;
}

// ========== Provider: 溯音163 ==========
function suyin163GetUrl(_x8) {
  return _suyin163GetUrl.apply(this, arguments);
}
function _suyin163GetUrl() {
  _suyin163GetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(info) {
    var id, body, data;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          id = getSongId(info);
          if (id) {
            _context5.n = 1;
            break;
          }
          throw new Error('缺少ID');
        case 1:
          _context5.n = 2;
          return httpGet(`${SUYIN_163_API}?id=${id}`);
        case 2:
          body = _context5.v;
          data = Array.isArray(body === null || body === void 0 ? void 0 : body.data) ? body.data[0] : body === null || body === void 0 ? void 0 : body.data;
          return _context5.a(2, validateUrl(data === null || data === void 0 ? void 0 : data.url));
      }
    }, _callee5);
  }));
  return _suyin163GetUrl.apply(this, arguments);
} // ========== Provider: 溯音酷我 (搜索式) ==========
function suyinKwGetUrl(_x9, _x0) {
  return _suyinKwGetUrl.apply(this, arguments);
}
function _suyinKwGetUrl() {
  _suyinKwGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(info, quality) {
    var br, _iterator4, _step4, _step4$value, kw, strict, _body$data5, _body$data6, _body$data7, _body$data8, body, url, _t7, _t8;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          br = SUYIN_KW_BR[quality] || 5;
          _iterator4 = _createForOfIteratorHelper(buildSearchKeywords(info));
          _context6.p = 1;
          _iterator4.s();
        case 2:
          if ((_step4 = _iterator4.n()).done) {
            _context6.n = 8;
            break;
          }
          _step4$value = _step4.value, kw = _step4$value.kw, strict = _step4$value.strict;
          _context6.p = 3;
          _context6.n = 4;
          return httpGet(`${SUYIN_KW_API}?msg=${encodeURIComponent(kw)}&n=1&br=${br}`);
        case 4:
          body = _context6.v;
          url = (body === null || body === void 0 || (_body$data5 = body.data) === null || _body$data5 === void 0 ? void 0 : _body$data5.url) || extractUrlFromMsg((body === null || body === void 0 || (_body$data6 = body.data) === null || _body$data6 === void 0 ? void 0 : _body$data6.message) || (body === null || body === void 0 ? void 0 : body.message));
          if (!(url && (!strict || checkSongMatch((body === null || body === void 0 || (_body$data7 = body.data) === null || _body$data7 === void 0 ? void 0 : _body$data7.song) || '', (body === null || body === void 0 || (_body$data8 = body.data) === null || _body$data8 === void 0 ? void 0 : _body$data8.singer) || '', info)))) {
            _context6.n = 5;
            break;
          }
          return _context6.a(2, validateUrl(url));
        case 5:
          _context6.n = 7;
          break;
        case 6:
          _context6.p = 6;
          _t7 = _context6.v;
          return _context6.a(3, 7);
        case 7:
          _context6.n = 2;
          break;
        case 8:
          _context6.n = 10;
          break;
        case 9:
          _context6.p = 9;
          _t8 = _context6.v;
          _iterator4.e(_t8);
        case 10:
          _context6.p = 10;
          _iterator4.f();
          return _context6.f(10);
        case 11:
          throw new Error('溯音酷我失败');
        case 12:
          return _context6.a(2);
      }
    }, _callee6, null, [[3, 6], [1, 9, 10, 11]]);
  }));
  return _suyinKwGetUrl.apply(this, arguments);
} // ========== Provider: 溯音咪咕 (搜索式) ==========
function suyinMgGetUrl(_x1) {
  return _suyinMgGetUrl.apply(this, arguments);
}
function _suyinMgGetUrl() {
  _suyinMgGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(info) {
    var _iterator5, _step5, _step5$value, kw, strict, body, _t9, _t0;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          _iterator5 = _createForOfIteratorHelper(buildSearchKeywords(info));
          _context7.p = 1;
          _iterator5.s();
        case 2:
          if ((_step5 = _iterator5.n()).done) {
            _context7.n = 8;
            break;
          }
          _step5$value = _step5.value, kw = _step5$value.kw, strict = _step5$value.strict;
          _context7.p = 3;
          _context7.n = 4;
          return httpGet(`${SUYIN_MG_API}?gm=${encodeURIComponent(kw)}&n=1&num=1&type=json`);
        case 4:
          body = _context7.v;
          if (!((body === null || body === void 0 ? void 0 : body.code) === 200 && body !== null && body !== void 0 && body.music_url)) {
            _context7.n = 5;
            break;
          }
          if (!(!strict || checkSongMatch(body.title || '', body.artist || '', info))) {
            _context7.n = 5;
            break;
          }
          return _context7.a(2, validateUrl(body.music_url));
        case 5:
          _context7.n = 7;
          break;
        case 6:
          _context7.p = 6;
          _t9 = _context7.v;
          return _context7.a(3, 7);
        case 7:
          _context7.n = 2;
          break;
        case 8:
          _context7.n = 10;
          break;
        case 9:
          _context7.p = 9;
          _t0 = _context7.v;
          _iterator5.e(_t0);
        case 10:
          _context7.p = 10;
          _iterator5.f();
          return _context7.f(10);
        case 11:
          throw new Error('溯音咪咕失败');
        case 12:
          return _context7.a(2);
      }
    }, _callee7, null, [[3, 6], [1, 9, 10, 11]]);
  }));
  return _suyinMgGetUrl.apply(this, arguments);
} // ========== Provider: 模板URL (长青/念心) ==========
function templateGetUrl(_x10, _x11, _x12, _x13) {
  return _templateGetUrl.apply(this, arguments);
}
function _templateGetUrl() {
  _templateGetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(platform, info, quality, templates) {
    var _body$data9;
    var tpl, id, level, url, body;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          tpl = templates[platform];
          if (tpl) {
            _context8.n = 1;
            break;
          }
          throw new Error('模板不支持该平台');
        case 1:
          id = getSongId(info);
          if (id) {
            _context8.n = 2;
            break;
          }
          throw new Error('缺少ID');
        case 2:
          level = qualityToLevel(quality);
          url = tpl.replace('{id}', encodeURIComponent(id)).replace('{level}', level);
          _context8.n = 3;
          return httpGet(url);
        case 3:
          body = _context8.v;
          return _context8.a(2, validateUrl((body === null || body === void 0 ? void 0 : body.url) || (body === null || body === void 0 || (_body$data9 = body.data) === null || _body$data9 === void 0 ? void 0 : _body$data9.url) || extractUrlFromMsg(typeof body === 'string' ? body : JSON.stringify(body))));
      }
    }, _callee8);
  }));
  return _templateGetUrl.apply(this, arguments);
} // ========== Provider: 汽水H5 (免费直链) ==========
function qishuiH5GetUrl(_x14) {
  return _qishuiH5GetUrl.apply(this, arguments);
}
function _qishuiH5GetUrl() {
  _qishuiH5GetUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(info) {
    var _body$track_player, _JSON$parse$video_lis;
    var id, body, songStr, song;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          id = getSongId(info);
          if (id) {
            _context9.n = 1;
            break;
          }
          throw new Error('缺少ID');
        case 1:
          _context9.n = 2;
          return httpGet(`${QISHUI_H5_API}?track_id=${id}`);
        case 2:
          body = _context9.v;
          songStr = body === null || body === void 0 || (_body$track_player = body.track_player) === null || _body$track_player === void 0 ? void 0 : _body$track_player.video_model;
          if (songStr) {
            _context9.n = 3;
            break;
          }
          throw new Error('汽水H5无数据');
        case 3:
          song = (_JSON$parse$video_lis = JSON.parse(songStr).video_list) === null || _JSON$parse$video_lis === void 0 ? void 0 : _JSON$parse$video_lis[0];
          if (song !== null && song !== void 0 && song.main_url) {
            _context9.n = 4;
            break;
          }
          throw new Error('汽水H5无链接');
        case 4:
          return _context9.a(2, validateUrl(song.main_url));
      }
    }, _callee9);
  }));
  return _qishuiH5GetUrl.apply(this, arguments);
} // ========== 回退链 ==========
var CHAINS = {
  wy: [{
    name: 'CHKSZ',
    fn: function fn(si, q) {
      return chkszGetUrl(si, q);
    }
  }, {
    name: '星海',
    fn: function fn(si, q) {
      return xinghaiGetUrl('wy', si, q);
    }
  }, {
    name: '溯音163',
    fn: function fn(si, q) {
      return suyin163GetUrl(si);
    }
  }, {
    name: '长青',
    fn: function fn(si, q) {
      return templateGetUrl('wy', si, q, CHANGQING);
    }
  }, {
    name: '念心',
    fn: function fn(si, q) {
      return templateGetUrl('wy', si, q, NIANXIN);
    }
  }],
  tx: [{
    name: '溯音QQ',
    fn: function fn(si, q) {
      return suyinQQGetUrl(si, q);
    }
  }, {
    name: '星海',
    fn: function fn(si, q) {
      return xinghaiGetUrl('tx', si, q);
    }
  }, {
    name: '长青',
    fn: function fn(si, q) {
      return templateGetUrl('tx', si, q, CHANGQING);
    }
  }, {
    name: '念心',
    fn: function fn(si, q) {
      return templateGetUrl('tx', si, q, NIANXIN);
    }
  }],
  kw: [{
    name: '星海',
    fn: function fn(si, q) {
      return xinghaiGetUrl('kw', si, q);
    }
  }, {
    name: '溯音酷我',
    fn: function fn(si, q) {
      return suyinKwGetUrl(si, q);
    }
  }, {
    name: '长青',
    fn: function fn(si, q) {
      return templateGetUrl('kw', si, q, CHANGQING);
    }
  }, {
    name: '念心',
    fn: function fn(si, q) {
      return templateGetUrl('kw', si, q, NIANXIN);
    }
  }],
  kg: [{
    name: '星海',
    fn: function fn(si, q) {
      return xinghaiGetUrl('kg', si, q);
    }
  }, {
    name: '长青',
    fn: function fn(si, q) {
      return templateGetUrl('kg', si, q, CHANGQING);
    }
  }, {
    name: '念心',
    fn: function fn(si, q) {
      return templateGetUrl('kg', si, q, NIANXIN);
    }
  }],
  mg: [{
    name: '星海',
    fn: function fn(si, q) {
      return xinghaiGetUrl('mg', si, q);
    }
  }, {
    name: '溯音咪咕',
    fn: function fn(si, q) {
      return suyinMgGetUrl(si);
    }
  }, {
    name: '长青',
    fn: function fn(si, q) {
      return templateGetUrl('mg', si, q, CHANGQING);
    }
  }, {
    name: '念心',
    fn: function fn(si, q) {
      return templateGetUrl('mg', si, q, NIANXIN);
    }
  }],
  qs: [{
    name: '汽水H5',
    fn: function fn(si, q) {
      return qishuiH5GetUrl(si);
    }
  }]
};
function getUrlWithFallback(_x15, _x16, _x17) {
  return _getUrlWithFallback.apply(this, arguments);
}
function _getUrlWithFallback() {
  _getUrlWithFallback = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(platform, songInfo, quality) {
    var chain, key, cached, concurrent, url, _iterator6, _step6, s, _url, _t1, _t10, _t11, _t12;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          chain = CHAINS[platform];
          if (chain) {
            _context0.n = 1;
            break;
          }
          throw new Error('不支持的平台');
        case 1:
          key = `url_${platform}_${getSongId(songInfo)}_${quality}`;
          cached = cacheGet(key);
          if (!cached) {
            _context0.n = 2;
            break;
          }
          return _context0.a(2, cached);
        case 2:
          // Phase 1: 前3个源并发竞速
          concurrent = chain.slice(0, 3);
          _context0.p = 3;
          _context0.n = 4;
          return Promise.any(concurrent.map(function (s) {
            return s.fn(songInfo, quality).then(validateUrl);
          }));
        case 4:
          url = _context0.v;
          cacheSet(key, url);
          return _context0.a(2, url);
        case 5:
          _context0.p = 5;
          _t1 = _context0.v;
          // Phase 2: 剩余源顺序尝试
          _iterator6 = _createForOfIteratorHelper(chain.slice(3));
          _context0.p = 6;
          _iterator6.s();
        case 7:
          if ((_step6 = _iterator6.n()).done) {
            _context0.n = 12;
            break;
          }
          s = _step6.value;
          _context0.p = 8;
          _t10 = validateUrl;
          _context0.n = 9;
          return s.fn(songInfo, quality);
        case 9:
          _url = _t10(_context0.v);
          cacheSet(key, _url);
          return _context0.a(2, _url);
        case 10:
          _context0.p = 10;
          _t11 = _context0.v;
          return _context0.a(3, 11);
        case 11:
          _context0.n = 7;
          break;
        case 12:
          _context0.n = 14;
          break;
        case 13:
          _context0.p = 13;
          _t12 = _context0.v;
          _iterator6.e(_t12);
        case 14:
          _context0.p = 14;
          _iterator6.f();
          return _context0.f(14);
        case 15:
          throw new Error('所有音源均失败');
        case 16:
          return _context0.a(2);
      }
    }, _callee0, null, [[8, 10], [6, 13, 14, 15], [3, 5]]);
  }));
  return _getUrlWithFallback.apply(this, arguments);
} // ========== 事件处理 ==========
on(EVENT_NAMES.request, /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(_ref2) {
    var action, source, info, _t, _t2;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          action = _ref2.action, source = _ref2.source, info = _ref2.info;
          _context.p = 1;
          _t = action;
          _context.n = _t === 'musicUrl' ? 2 : _t === 'search' ? 4 : _t === 'lyric' ? 6 : 8;
          break;
        case 2:
          _context.n = 3;
          return handleMusicUrl(source, info);
        case 3:
          return _context.a(2, _context.v);
        case 4:
          _context.n = 5;
          return handleSearch(source, info);
        case 5:
          return _context.a(2, _context.v);
        case 6:
          _context.n = 7;
          return handleLyric(source, info);
        case 7:
          return _context.a(2, _context.v);
        case 8:
          throw new Error('不支持的操作');
        case 9:
          _context.n = 11;
          break;
        case 10:
          _context.p = 10;
          _t2 = _context.v;
          console.error(`[非常刀] ${source} ${action} 错误:`, _t2.message);
          throw _t2;
        case 11:
          return _context.a(2);
      }
    }, _callee, null, [[1, 10]]);
  }));
  return function (_x18) {
    return _ref3.apply(this, arguments);
  };
}());
function handleMusicUrl(_x19, _x20) {
  return _handleMusicUrl.apply(this, arguments);
}
function _handleMusicUrl() {
  _handleMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(source, info) {
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          if (info !== null && info !== void 0 && info.musicInfo) {
            _context1.n = 1;
            break;
          }
          throw new Error('需要歌曲信息');
        case 1:
          _context1.n = 2;
          return getUrlWithFallback(source, info.musicInfo, info.type || '128k');
        case 2:
          return _context1.a(2, _context1.v);
      }
    }, _callee1);
  }));
  return _handleMusicUrl.apply(this, arguments);
} // ========== 搜索 ==========
function handleSearch(_x21, _x22) {
  return _handleSearch.apply(this, arguments);
}
function _handleSearch() {
  _handleSearch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(source, info) {
    var keyword, limit, _t13;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          if (info !== null && info !== void 0 && info.keyword) {
            _context10.n = 1;
            break;
          }
          throw new Error('需要搜索关键词');
        case 1:
          keyword = info.keyword.trim();
          limit = Math.min(info.limit || 20, 30);
          _t13 = source;
          _context10.n = _t13 === 'wy' ? 2 : _t13 === 'kw' ? 4 : _t13 === 'mg' ? 6 : _t13 === 'qs' ? 8 : 10;
          break;
        case 2:
          _context10.n = 3;
          return searchChksz(keyword, limit);
        case 3:
          return _context10.a(2, _context10.v);
        case 4:
          _context10.n = 5;
          return searchKuwo(keyword, limit);
        case 5:
          return _context10.a(2, _context10.v);
        case 6:
          _context10.n = 7;
          return searchMigu(keyword, limit);
        case 7:
          return _context10.a(2, _context10.v);
        case 8:
          _context10.n = 9;
          return searchQishui(keyword, limit);
        case 9:
          return _context10.a(2, _context10.v);
        case 10:
          throw new Error('该平台不支持搜索');
        case 11:
          return _context10.a(2);
      }
    }, _callee10);
  }));
  return _handleSearch.apply(this, arguments);
}
function searchChksz(_x23, _x24) {
  return _searchChksz.apply(this, arguments);
}
function _searchChksz() {
  _searchChksz = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(keyword, limit) {
    var _body$data0;
    var body, items;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.n) {
        case 0:
          _context11.n = 1;
          return httpGet(`${CHKSZ_API}/163_search?keyword=${encodeURIComponent(keyword)}&limit=${limit}`, {
            headers: {
              Referer: 'https://cp.chksz.top/'
            }
          });
        case 1:
          body = _context11.v;
          if (!((body === null || body === void 0 ? void 0 : body.code) !== 200)) {
            _context11.n = 2;
            break;
          }
          throw new Error('搜索失败');
        case 2:
          items = Array.isArray(body.data) ? body.data : ((_body$data0 = body.data) === null || _body$data0 === void 0 ? void 0 : _body$data0.songs) || [];
          if (items.length) {
            _context11.n = 3;
            break;
          }
          throw new Error('未找到相关歌曲');
        case 3:
          return _context11.a(2, items.slice(0, limit).map(function (s) {
            var _s$album;
            return {
              name: s.name || '',
              singer: s.artists || '',
              albumName: typeof s.album === 'string' ? s.album : ((_s$album = s.album) === null || _s$album === void 0 ? void 0 : _s$album.name) || '',
              id: s.id,
              source: 'wy',
              interval: formatDuration(s.duration),
              meta: {
                picture: s.picUrl || '',
                wy: {
                  id: s.id,
                  url_id: s.id,
                  lyric_id: s.id
                }
              }
            };
          }));
      }
    }, _callee11);
  }));
  return _searchChksz.apply(this, arguments);
}
function searchKuwo(_x25, _x26) {
  return _searchKuwo.apply(this, arguments);
}
function _searchKuwo() {
  _searchKuwo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(keyword, limit) {
    var results, page, body, d, _t14;
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.p = _context12.n) {
        case 0:
          results = [];
          page = 1;
        case 1:
          if (!(results.length < limit && page <= 3)) {
            _context12.n = 7;
            break;
          }
          _context12.p = 2;
          _context12.n = 3;
          return httpGet(`${SUYIN_KW_API}?msg=${encodeURIComponent(keyword)}&n=${page}`);
        case 3:
          body = _context12.v;
          d = body === null || body === void 0 ? void 0 : body.data;
          if (d !== null && d !== void 0 && d.song) {
            _context12.n = 4;
            break;
          }
          return _context12.a(3, 7);
        case 4:
          results.push({
            name: d.song || '',
            singer: d.singer || '',
            albumName: d.album || '',
            id: d.rid || `kw_${Date.now()}_${page}`,
            source: 'kw',
            interval: formatDuration(d.duration || d.time),
            meta: {
              kw: {
                id: d.rid || d.id
              }
            }
          });
          _context12.n = 6;
          break;
        case 5:
          _context12.p = 5;
          _t14 = _context12.v;
          return _context12.a(3, 7);
        case 6:
          page++;
          _context12.n = 1;
          break;
        case 7:
          if (results.length) {
            _context12.n = 8;
            break;
          }
          throw new Error('未找到相关歌曲');
        case 8:
          return _context12.a(2, results);
      }
    }, _callee12, null, [[2, 5]]);
  }));
  return _searchKuwo.apply(this, arguments);
}
function searchMigu(_x27, _x28) {
  return _searchMigu.apply(this, arguments);
}
function _searchMigu() {
  _searchMigu = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(keyword, limit) {
    var results, page, body, _t15;
    return _regenerator().w(function (_context13) {
      while (1) switch (_context13.p = _context13.n) {
        case 0:
          results = [];
          page = 1;
        case 1:
          if (!(results.length < limit && page <= 3)) {
            _context13.n = 7;
            break;
          }
          _context13.p = 2;
          _context13.n = 3;
          return httpGet(`${SUYIN_MG_API}?gm=${encodeURIComponent(keyword)}&n=${page}&num=1&type=json`);
        case 3:
          body = _context13.v;
          if (!((body === null || body === void 0 ? void 0 : body.code) !== 200 || !body.title)) {
            _context13.n = 4;
            break;
          }
          return _context13.a(3, 7);
        case 4:
          results.push({
            name: body.title || '',
            singer: body.artist || '',
            albumName: body.album || '',
            id: `mg_${Date.now()}_${page}`,
            source: 'mg',
            interval: body.duration || '00:00',
            meta: {
              mg: {
                id: body.id || ''
              }
            }
          });
          _context13.n = 6;
          break;
        case 5:
          _context13.p = 5;
          _t15 = _context13.v;
          return _context13.a(3, 7);
        case 6:
          page++;
          _context13.n = 1;
          break;
        case 7:
          if (results.length) {
            _context13.n = 8;
            break;
          }
          throw new Error('未找到相关歌曲');
        case 8:
          return _context13.a(2, results);
      }
    }, _callee13, null, [[2, 5]]);
  }));
  return _searchMigu.apply(this, arguments);
} // ========== 歌词 ==========
function handleLyric(_x29, _x30) {
  return _handleLyric.apply(this, arguments);
}
function _handleLyric() {
  _handleLyric = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(source, info) {
    var _body$lyric;
    var id, body, raw;
    return _regenerator().w(function (_context14) {
      while (1) switch (_context14.n) {
        case 0:
          if (!(source !== 'qs')) {
            _context14.n = 1;
            break;
          }
          throw new Error('该平台不支持歌词');
        case 1:
          id = getSongId((info === null || info === void 0 ? void 0 : info.musicInfo) || {});
          if (id) {
            _context14.n = 2;
            break;
          }
          throw new Error('缺少ID');
        case 2:
          _context14.n = 3;
          return httpGet(`${QISHUI_H5_API}?track_id=${id}`);
        case 3:
          body = _context14.v;
          raw = (body === null || body === void 0 || (_body$lyric = body.lyric) === null || _body$lyric === void 0 ? void 0 : _body$lyric.content) || '';
          if (raw) {
            _context14.n = 4;
            break;
          }
          throw new Error('无歌词');
        case 4:
          return _context14.a(2, {
            lyric: krcToLrc(raw)
          });
      }
    }, _callee14);
  }));
  return _handleLyric.apply(this, arguments);
}
function krcToLrc(krc) {
  var lines = krc.split('\n');
  var result = [];
  var _iterator = _createForOfIteratorHelper(lines),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var line = _step.value;
      var m = line.match(/^\[(\d+),(\d+)\](.*)$/);
      if (!m) continue;
      var startMs = parseInt(m[1]);
      var min = Math.floor(startMs / 60000);
      var sec = Math.floor(startMs % 60000 / 1000);
      var ms = Math.floor(startMs % 1000 / 10);
      var text = m[3].replace(/<\d+,\d+,\d+>/g, '');
      if (text.trim()) result.push(`[${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(ms).padStart(2, '0')}]${text}`);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return result.join('\n');
}
function searchQishui(_x31, _x32) {
  return _searchQishui.apply(this, arguments);
}
function _searchQishui() {
  _searchQishui = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(keyword, limit) {
    var _body$data1;
    var body, items;
    return _regenerator().w(function (_context15) {
      while (1) switch (_context15.n) {
        case 0:
          _context15.n = 1;
          return httpGet(`${QISHUI_SEARCH_API}?keyword=${encodeURIComponent(keyword)}&search_type=music&limit=${limit}&real_offset=0&search_source=qishui`);
        case 1:
          body = _context15.v;
          items = body === null || body === void 0 || (_body$data1 = body.data) === null || _body$data1 === void 0 ? void 0 : _body$data1.list;
          if (!(!Array.isArray(items) || !items.length)) {
            _context15.n = 2;
            break;
          }
          throw new Error('未找到相关歌曲');
        case 2:
          return _context15.a(2, items.slice(0, limit).map(function (s) {
            var _s$author_info;
            return {
              name: s.title || '',
              singer: ((_s$author_info = s.author_info) === null || _s$author_info === void 0 ? void 0 : _s$author_info.name) || '',
              albumName: '',
              id: s.item_id,
              source: 'qs',
              interval: formatDuration(s.duration),
              img: s.cover_url || '',
              meta: {
                picture: s.cover_url || '',
                qs: {
                  id: s.item_id
                }
              }
            };
          }));
      }
    }, _callee15);
  }));
  return _searchQishui.apply(this, arguments);
} // ========== 初始化 ==========
send(EVENT_NAMES.inited, {
  openDevTools: false,
  sources: {
    wy: {
      name: '网易云音乐',
      type: 'music',
      actions: ['musicUrl', 'search'],
      qualitys: ['128k', '320k', 'flac', 'flac24bit'],
      defaultQuality: 'flac'
    },
    tx: {
      name: 'QQ音乐',
      type: 'music',
      actions: ['musicUrl'],
      qualitys: ['128k', '320k', 'flac', 'flac24bit']
    },
    kw: {
      name: '酷我音乐',
      type: 'music',
      actions: ['musicUrl', 'search'],
      qualitys: ['128k', '320k', 'flac']
    },
    kg: {
      name: '酷狗音乐',
      type: 'music',
      actions: ['musicUrl'],
      qualitys: ['128k', '320k', 'flac', 'flac24bit']
    },
    mg: {
      name: '咪咕音乐',
      type: 'music',
      actions: ['musicUrl', 'search'],
      qualitys: ['128k', '320k', 'flac']
    },
    qs: {
      name: '汽水音乐',
      type: 'music',
      actions: ['musicUrl', 'search', 'lyric'],
      qualitys: ['128k']
    }
  }
});
console.log('[非常刀] v4 已加载 - 网易/QQ/酷我/酷狗/咪咕/汽水 多源聚合');