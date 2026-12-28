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

function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/*!
 * @name 溯音音源
 * @description 集成QQ、网易、酷我、咪咕音乐平台 ，QQ群1078955749
 * @version v1
 * @author 竹佀
 */

var _globalThis$lx = globalThis.lx,
  EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
  request = _globalThis$lx.request,
  on = _globalThis$lx.on,
  send = _globalThis$lx.send;

// ========== 全局配置 ==========
var QQ_API_KEY = 'oiapi-ef6133b7-ac2f-dc7d-878c-d3e207a82575';

// ========== 缓存配置 ==========
var cache = new Map();
var CACHE_TTL = 300000; // 5分钟缓存

// ========== QQ音乐配置 ==========
var QQ_QUALITY_MAP = {
  '128k': {
    br: 7,
    format: 'mp3'
  },
  '320k': {
    br: 5,
    format: 'mp3'
  },
  'flac': {
    br: 4,
    format: 'flac'
  },
  'hires': {
    br: 3,
    format: 'flac'
  },
  'atmos': {
    br: 2,
    format: 'flac'
  },
  'master': {
    br: 1,
    format: 'flac'
  }
};

// ========== 主事件处理器 ==========
on(EVENT_NAMES.request, /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(_ref) {
    var action, source, info, _t, _t2;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          action = _ref.action, source = _ref.source, info = _ref.info;
          _context.p = 1;
          _t = action;
          _context.n = _t === 'musicUrl' ? 2 : _t === 'search' ? 4 : 6;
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
          throw new Error('不支持的操作');
        case 7:
          _context.n = 9;
          break;
        case 8:
          _context.p = 8;
          _t2 = _context.v;
          console.error(`[溯音音源] ${source} ${action} 错误:`, _t2.message);
          throw _t2;
        case 9:
          return _context.a(2);
      }
    }, _callee, null, [[1, 8]]);
  }));
  return function (_x) {
    return _ref2.apply(this, arguments);
  };
}());

// ========== 获取音乐URL ==========
function handleMusicUrl(_x2, _x3) {
  return _handleMusicUrl.apply(this, arguments);
}
function _handleMusicUrl() {
  _handleMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(source, info) {
    var musicInfo, quality, _t3;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          if (info !== null && info !== void 0 && info.musicInfo) {
            _context2.n = 1;
            break;
          }
          throw new Error('需要歌曲信息');
        case 1:
          musicInfo = info.musicInfo;
          quality = info.type || '128k';
          _t3 = source;
          _context2.n = _t3 === 'tx' ? 2 : _t3 === 'wy' ? 4 : _t3 === 'kw' ? 6 : _t3 === 'mg' ? 8 : 10;
          break;
        case 2:
          _context2.n = 3;
          return getQqMusicUrl(musicInfo, quality);
        case 3:
          return _context2.a(2, _context2.v);
        case 4:
          _context2.n = 5;
          return getWyMusicUrl(musicInfo);
        case 5:
          return _context2.a(2, _context2.v);
        case 6:
          _context2.n = 7;
          return getKwMusicUrl(musicInfo, quality);
        case 7:
          return _context2.a(2, _context2.v);
        case 8:
          _context2.n = 9;
          return getMgMusicUrl(musicInfo);
        case 9:
          return _context2.a(2, _context2.v);
        case 10:
          throw new Error('不支持的平台');
        case 11:
          return _context2.a(2);
      }
    }, _callee2);
  }));
  return _handleMusicUrl.apply(this, arguments);
} // ========== QQ音乐模块 ==========
function getQqMusicUrl(_x4, _x5) {
  return _getQqMusicUrl.apply(this, arguments);
}
function _getQqMusicUrl() {
  _getQqMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(musicInfo, quality) {
    var songId, qualityConfig, params, data, _t4;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          if (QQ_API_KEY) {
            _context3.n = 1;
            break;
          }
          throw new Error('请先配置QQ音乐API Key');
        case 1:
          songId = getQqSongId(musicInfo);
          if (songId) {
            _context3.n = 2;
            break;
          }
          throw new Error('歌曲缺少ID信息');
        case 2:
          qualityConfig = QQ_QUALITY_MAP[quality] || QQ_QUALITY_MAP['128k'];
          _context3.p = 3;
          params = {
            key: QQ_API_KEY,
            type: 'json',
            br: qualityConfig.br,
            n: 1
          };
          if (songId.type === 'mid') {
            params.mid = songId.value;
          } else {
            params.songid = songId.value;
          }
          _context3.n = 4;
          return sendRequest('https://oiapi.net/api/QQ_Music', params);
        case 4:
          data = _context3.v;
          return _context3.a(2, extractQqAudioUrl(data));
        case 5:
          _context3.p = 5;
          _t4 = _context3.v;
          _context3.n = 6;
          return tryQqQualityFallback(songId, qualityConfig.br);
        case 6:
          return _context3.a(2, _context3.v);
      }
    }, _callee3, null, [[3, 5]]);
  }));
  return _getQqMusicUrl.apply(this, arguments);
}
function getQqSongId(musicInfo) {
  var _musicInfo$meta, _musicInfo$meta2, _musicInfo$meta3, _musicInfo$meta4;
  var mid = ((_musicInfo$meta = musicInfo.meta) === null || _musicInfo$meta === void 0 || (_musicInfo$meta = _musicInfo$meta.qq) === null || _musicInfo$meta === void 0 ? void 0 : _musicInfo$meta.mid) || ((_musicInfo$meta2 = musicInfo.meta) === null || _musicInfo$meta2 === void 0 ? void 0 : _musicInfo$meta2.mid) || musicInfo.songmid || (musicInfo.id && typeof musicInfo.id === 'string' && !/^\d+$/.test(musicInfo.id) ? musicInfo.id : null);
  if (mid) return {
    type: 'mid',
    value: mid
  };
  var songid = ((_musicInfo$meta3 = musicInfo.meta) === null || _musicInfo$meta3 === void 0 || (_musicInfo$meta3 = _musicInfo$meta3.qq) === null || _musicInfo$meta3 === void 0 ? void 0 : _musicInfo$meta3.songid) || ((_musicInfo$meta4 = musicInfo.meta) === null || _musicInfo$meta4 === void 0 ? void 0 : _musicInfo$meta4.songid) || (musicInfo.id && /^\d+$/.test(musicInfo.id) ? parseInt(musicInfo.id) : null);
  if (songid) return {
    type: 'songid',
    value: songid
  };
  return null;
}
function extractQqAudioUrl(data) {
  if (data !== null && data !== void 0 && data.music) return data.music;
  if (data !== null && data !== void 0 && data.url) return data.url;
  if (data !== null && data !== void 0 && data.message) {
    var match = data.message.match(/音频链接：(.+?)(?:\n|$)/);
    if (match && match[1]) return match[1];
  }
  throw new Error('未找到音频链接');
}
function tryQqQualityFallback(_x6, _x7) {
  return _tryQqQualityFallback.apply(this, arguments);
}
function _tryQqQualityFallback() {
  _tryQqQualityFallback = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(songId, originalBr) {
    var brValues, _i, _brValues, br, params, data, _t5;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          brValues = [1, 2, 3, 4, 5, 7];
          _i = 0, _brValues = brValues;
        case 1:
          if (!(_i < _brValues.length)) {
            _context4.n = 6;
            break;
          }
          br = _brValues[_i];
          if (!(br === originalBr)) {
            _context4.n = 2;
            break;
          }
          return _context4.a(3, 5);
        case 2:
          _context4.p = 2;
          params = {
            key: QQ_API_KEY,
            type: 'json',
            br: br,
            n: 1
          };
          if (songId.type === 'mid') {
            params.mid = songId.value;
          } else {
            params.songid = songId.value;
          }
          _context4.n = 3;
          return sendRequest('https://oiapi.net/api/QQ_Music', params);
        case 3:
          data = _context4.v;
          return _context4.a(2, extractQqAudioUrl(data));
        case 4:
          _context4.p = 4;
          _t5 = _context4.v;
          return _context4.a(3, 5);
        case 5:
          _i++;
          _context4.n = 1;
          break;
        case 6:
          throw new Error('所有音质尝试均失败');
        case 7:
          return _context4.a(2);
      }
    }, _callee4, null, [[2, 4]]);
  }));
  return _tryQqQualityFallback.apply(this, arguments);
} // ========== 网易云音乐模块 ==========
function getWyMusicUrl(_x8) {
  return _getWyMusicUrl.apply(this, arguments);
}
function _getWyMusicUrl() {
  _getWyMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(musicInfo) {
    var songId, data, song;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          songId = musicInfo.songmid || musicInfo.id;
          if (songId) {
            _context5.n = 1;
            break;
          }
          throw new Error('缺少ID');
        case 1:
          _context5.n = 2;
          return sendRequest(`https://oiapi.net/api/Music_163?id=${songId}`);
        case 2:
          data = _context5.v;
          if (!(data.code === 0 && data.data)) {
            _context5.n = 3;
            break;
          }
          song = Array.isArray(data.data) ? data.data[0] : data.data;
          if (!song.url) {
            _context5.n = 3;
            break;
          }
          return _context5.a(2, song.url);
        case 3:
          throw new Error('获取失败');
        case 4:
          return _context5.a(2);
      }
    }, _callee5);
  }));
  return _getWyMusicUrl.apply(this, arguments);
} // ========== 酷我音乐模块 ==========
var KW_QUALITY_MAP = {
  'flac': 1,
  // 无损
  '320k': 2,
  // 高品质
  '128k': 3 // 标准
};
function getKwMusicUrl(_x9, _x0) {
  return _getKwMusicUrl.apply(this, arguments);
}
function _getKwMusicUrl() {
  _getKwMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(musicInfo, quality) {
    var cacheKey, cached, br, searchPriority, _iterator2, _step2, term, url, _t6, _t7;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          if (musicInfo.name) {
            _context6.n = 1;
            break;
          }
          throw new Error('需要歌曲名');
        case 1:
          cacheKey = `kw_${musicInfo.name}_${musicInfo.albumName || ''}_${musicInfo.singer || ''}_${quality}`;
          if (!cache.has(cacheKey)) {
            _context6.n = 2;
            break;
          }
          cached = cache.get(cacheKey);
          if (!(Date.now() - cached.timestamp < CACHE_TTL)) {
            _context6.n = 2;
            break;
          }
          return _context6.a(2, cached.url);
        case 2:
          br = KW_QUALITY_MAP[quality] || 3;
          searchPriority = getSearchPriority(musicInfo);
          _iterator2 = _createForOfIteratorHelper(searchPriority);
          _context6.p = 3;
          _iterator2.s();
        case 4:
          if ((_step2 = _iterator2.n()).done) {
            _context6.n = 10;
            break;
          }
          term = _step2.value;
          _context6.p = 5;
          console.log(`[溯音音源-酷我] 尝试搜索: ${term.keyword} (严格: ${term.strict}) 音质: ${quality}`);
          _context6.n = 6;
          return fetchKwAudio(term.keyword, br, term.strict ? musicInfo : null);
        case 6:
          url = _context6.v;
          if (!url) {
            _context6.n = 7;
            break;
          }
          cache.set(cacheKey, {
            url,
            timestamp: Date.now()
          });
          return _context6.a(2, url);
        case 7:
          _context6.n = 9;
          break;
        case 8:
          _context6.p = 8;
          _t6 = _context6.v;
          console.log(`[溯音音源-酷我] 搜索失败: ${term.keyword} - ${_t6.message}`);
        case 9:
          _context6.n = 4;
          break;
        case 10:
          _context6.n = 12;
          break;
        case 11:
          _context6.p = 11;
          _t7 = _context6.v;
          _iterator2.e(_t7);
        case 12:
          _context6.p = 12;
          _iterator2.f();
          return _context6.f(12);
        case 13:
          throw new Error('无法获取音频链接');
        case 14:
          return _context6.a(2);
      }
    }, _callee6, null, [[5, 8], [3, 11, 12, 13]]);
  }));
  return _getKwMusicUrl.apply(this, arguments);
}
function fetchKwAudio(_x1, _x10) {
  return _fetchKwAudio.apply(this, arguments);
}
function _fetchKwAudio() {
  _fetchKwAudio = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(keyword, br) {
    var _data$data;
    var checkInfo,
      data,
      match,
      songInfo,
      _args7 = arguments;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          checkInfo = _args7.length > 2 && _args7[2] !== undefined ? _args7[2] : null;
          _context7.n = 1;
          return sendRequest('https://oiapi.net/api/Kuwo', {
            msg: keyword,
            n: 1,
            br: br
          });
        case 1:
          data = _context7.v;
          if (!((_data$data = data.data) !== null && _data$data !== void 0 && _data$data.url)) {
            _context7.n = 3;
            break;
          }
          if (!(checkInfo && !checkKwMatch(data, checkInfo))) {
            _context7.n = 2;
            break;
          }
          throw new Error('歌曲信息不匹配');
        case 2:
          return _context7.a(2, data.data.url);
        case 3:
          if (!data.message) {
            _context7.n = 5;
            break;
          }
          match = data.message.match(/音乐链接：(\S+)/);
          if (!match) {
            _context7.n = 5;
            break;
          }
          if (!checkInfo) {
            _context7.n = 4;
            break;
          }
          songInfo = parseKwFromMessage(data.message);
          if (!(songInfo && !checkKwMatch(songInfo, checkInfo))) {
            _context7.n = 4;
            break;
          }
          throw new Error('歌曲信息不匹配');
        case 4:
          return _context7.a(2, match[1]);
        case 5:
          throw new Error('未找到链接');
        case 6:
          return _context7.a(2);
      }
    }, _callee7);
  }));
  return _fetchKwAudio.apply(this, arguments);
}
function checkKwMatch(apiData, musicInfo) {
  var _apiData$data, _apiData$data2, _apiData$data3;
  var apiTitle = (apiData.song || ((_apiData$data = apiData.data) === null || _apiData$data === void 0 ? void 0 : _apiData$data.song) || '').toLowerCase();
  var apiArtist = (apiData.singer || ((_apiData$data2 = apiData.data) === null || _apiData$data2 === void 0 ? void 0 : _apiData$data2.singer) || '').toLowerCase();
  var apiAlbum = (apiData.album || ((_apiData$data3 = apiData.data) === null || _apiData$data3 === void 0 ? void 0 : _apiData$data3.album) || '').toLowerCase();
  var songName = (musicInfo.name || '').toLowerCase();
  var singer = (musicInfo.singer || '').toLowerCase();
  var album = (musicInfo.albumName || musicInfo.album || '').toLowerCase();
  if (!apiTitle.includes(songName) && !songName.includes(apiTitle)) {
    return false;
  }
  if (album && apiAlbum && !apiAlbum.includes(album) && !album.includes(apiAlbum)) {
    return false;
  }
  if (singer && apiArtist && !apiArtist.includes(singer) && !singer.includes(apiArtist)) {
    return false;
  }
  return true;
}
function parseKwFromMessage(message) {
  if (!message) return null;
  var lines = message.split('\n');
  var result = {};
  var _iterator = _createForOfIteratorHelper(lines),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var line = _step.value;
      if (line.includes('歌名：')) {
        result.song = line.replace('歌名：', '').trim();
      } else if (line.includes('歌手：')) {
        result.singer = line.replace('歌手：', '').trim();
      } else if (line.includes('专辑：')) {
        result.album = line.replace('专辑：', '').trim();
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return result.song ? result : null;
}

// ========== 咪咕音乐模块 ==========
function getMgMusicUrl(_x11) {
  return _getMgMusicUrl.apply(this, arguments);
}
function _getMgMusicUrl() {
  _getMgMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(musicInfo) {
    var cacheKey, cached, searchPriority, _iterator3, _step3, term, data, _t8, _t9;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.p = _context8.n) {
        case 0:
          if (musicInfo.name) {
            _context8.n = 1;
            break;
          }
          throw new Error('需要歌曲名称');
        case 1:
          cacheKey = `mg_${musicInfo.name}_${musicInfo.albumName || ''}_${musicInfo.singer || ''}`;
          if (!cache.has(cacheKey)) {
            _context8.n = 2;
            break;
          }
          cached = cache.get(cacheKey);
          if (!(Date.now() - cached.timestamp < CACHE_TTL)) {
            _context8.n = 2;
            break;
          }
          return _context8.a(2, cached.url);
        case 2:
          searchPriority = getSearchPriority(musicInfo);
          _iterator3 = _createForOfIteratorHelper(searchPriority);
          _context8.p = 3;
          _iterator3.s();
        case 4:
          if ((_step3 = _iterator3.n()).done) {
            _context8.n = 11;
            break;
          }
          term = _step3.value;
          _context8.p = 5;
          console.log(`[溯音音源-咪咕] 尝试搜索: ${term.keyword} (严格: ${term.strict})`);
          _context8.n = 6;
          return sendRequest('https://api.xcvts.cn/api/music/migu', {
            gm: term.keyword,
            n: 1,
            num: 1,
            type: 'json'
          });
        case 6:
          data = _context8.v;
          if (!(data.code === 200 && data.music_url)) {
            _context8.n = 8;
            break;
          }
          if (!(term.strict && !checkMgMatch(data, musicInfo))) {
            _context8.n = 7;
            break;
          }
          console.log(`[溯音音源-咪咕] 信息不匹配: ${data.title} vs ${musicInfo.name}`);
          throw new Error('歌曲信息不匹配');
        case 7:
          cache.set(cacheKey, {
            url: data.music_url,
            timestamp: Date.now()
          });
          return _context8.a(2, data.music_url);
        case 8:
          _context8.n = 10;
          break;
        case 9:
          _context8.p = 9;
          _t8 = _context8.v;
          console.log(`[溯音音源-咪咕] 搜索失败: ${term.keyword} - ${_t8.message}`);
        case 10:
          _context8.n = 4;
          break;
        case 11:
          _context8.n = 13;
          break;
        case 12:
          _context8.p = 12;
          _t9 = _context8.v;
          _iterator3.e(_t9);
        case 13:
          _context8.p = 13;
          _iterator3.f();
          return _context8.f(13);
        case 14:
          throw new Error('未找到咪咕音乐链接');
        case 15:
          return _context8.a(2);
      }
    }, _callee8, null, [[5, 9], [3, 12, 13, 14]]);
  }));
  return _getMgMusicUrl.apply(this, arguments);
}
function checkMgMatch(apiData, musicInfo) {
  var apiTitle = (apiData.title || '').toLowerCase();
  var apiArtist = (apiData.artist || '').toLowerCase();
  var apiAlbum = (apiData.album || '').toLowerCase();
  var songName = (musicInfo.name || '').toLowerCase();
  var singer = (musicInfo.singer || '').toLowerCase();
  var album = (musicInfo.albumName || musicInfo.album || '').toLowerCase();
  if (!apiTitle.includes(songName) && !songName.includes(apiTitle)) {
    return false;
  }
  if (album && apiAlbum && !apiAlbum.includes(album) && !album.includes(apiAlbum)) {
    return false;
  }
  if (singer && apiArtist && !apiArtist.includes(singer) && !singer.includes(apiArtist)) {
    return false;
  }
  return true;
}

// ========== 搜索功能 ==========
function handleSearch(_x12, _x13) {
  return _handleSearch.apply(this, arguments);
}
function _handleSearch() {
  _handleSearch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(source, info) {
    var keyword, page, limit, _t0;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          if (info !== null && info !== void 0 && info.keyword) {
            _context9.n = 1;
            break;
          }
          throw new Error('需要搜索关键词');
        case 1:
          keyword = info.keyword.trim();
          page = info.page || 1;
          limit = Math.min(info.limit || 20, 30);
          _t0 = source;
          _context9.n = _t0 === 'kw' ? 2 : _t0 === 'mg' ? 4 : 6;
          break;
        case 2:
          _context9.n = 3;
          return searchKwMusic(keyword, page, limit);
        case 3:
          return _context9.a(2, _context9.v);
        case 4:
          _context9.n = 5;
          return searchMgMusic(keyword, page, limit);
        case 5:
          return _context9.a(2, _context9.v);
        case 6:
          throw new Error('该平台不支持搜索');
        case 7:
          return _context9.a(2);
      }
    }, _callee9);
  }));
  return _handleSearch.apply(this, arguments);
}
function searchKwMusic(_x14, _x15, _x16) {
  return _searchKwMusic.apply(this, arguments);
}
function _searchKwMusic() {
  _searchKwMusic = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(keyword, page, limit) {
    var results, maxPages, i, data, song, _t1;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          results = [];
          maxPages = Math.ceil(limit / 5);
          i = page;
        case 1:
          if (!(i <= maxPages && results.length < limit)) {
            _context0.n = 6;
            break;
          }
          _context0.p = 2;
          _context0.n = 3;
          return sendRequest('https://oiapi.net/api/Kuwo', {
            msg: keyword,
            n: i
          });
        case 3:
          data = _context0.v;
          song = parseKwSong(data);
          if (song) {
            results.push(song);
          }
          _context0.n = 5;
          break;
        case 4:
          _context0.p = 4;
          _t1 = _context0.v;
        case 5:
          i++;
          _context0.n = 1;
          break;
        case 6:
          if (!(results.length === 0)) {
            _context0.n = 7;
            break;
          }
          throw new Error('未找到相关歌曲');
        case 7:
          return _context0.a(2, results);
      }
    }, _callee0, null, [[2, 4]]);
  }));
  return _searchKwMusic.apply(this, arguments);
}
function searchMgMusic(_x17, _x18, _x19) {
  return _searchMgMusic.apply(this, arguments);
}
function _searchMgMusic() {
  _searchMgMusic = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(keyword, page, limit) {
    var results, i, data, _t10;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          results = [];
          i = page;
        case 1:
          if (!(i <= page + 2 && results.length < limit)) {
            _context1.n = 6;
            break;
          }
          _context1.p = 2;
          _context1.n = 3;
          return sendRequest('https://api.xcvts.cn/api/music/migu', {
            gm: keyword,
            n: i,
            num: 1,
            type: 'json'
          });
        case 3:
          data = _context1.v;
          if (data.code === 200) {
            results.push({
              name: data.title || keyword,
              singer: data.artist || '',
              albumName: data.album || '',
              id: `mg_${Date.now()}_${Math.random().toString(36).slice(2)}`,
              source: 'mg',
              interval: data.duration || '00:00'
            });
          }
          _context1.n = 5;
          break;
        case 4:
          _context1.p = 4;
          _t10 = _context1.v;
        case 5:
          i++;
          _context1.n = 1;
          break;
        case 6:
          if (!(results.length === 0)) {
            _context1.n = 7;
            break;
          }
          throw new Error('未找到相关歌曲');
        case 7:
          return _context1.a(2, results);
      }
    }, _callee1, null, [[2, 4]]);
  }));
  return _searchMgMusic.apply(this, arguments);
} // ========== 核心工具函数 ==========
function getSearchPriority(musicInfo) {
  var priority = [];

  // 第一优先级：歌名 + 专辑
  if (musicInfo.albumName || musicInfo.album) {
    var album = musicInfo.albumName || musicInfo.album;
    var _keyword = cleanText(musicInfo.name + album);
    if (_keyword) {
      priority.push({
        keyword: _keyword,
        strict: true,
        type: 'name+album'
      });
    }
  }

  // 第二优先级：歌名 + 歌手
  if (musicInfo.singer) {
    var _keyword2 = cleanText(musicInfo.name + musicInfo.singer);
    if (_keyword2) {
      priority.push({
        keyword: _keyword2,
        strict: true,
        type: 'name+singer'
      });
    }
  }

  // 第三优先级：仅歌名
  var keyword = cleanText(musicInfo.name);
  if (keyword) {
    priority.push({
      keyword: keyword,
      strict: false,
      type: 'name'
    });
  }
  return priority;
}
function parseKwSong(data) {
  var songInfo = data.data || data;
  if (!(songInfo !== null && songInfo !== void 0 && songInfo.song)) {
    if (data.message) {
      var parsed = parseKwFromMessage(data.message);
      if (parsed !== null && parsed !== void 0 && parsed.song) {
        songInfo.song = parsed.song;
        songInfo.singer = parsed.singer;
        songInfo.album = parsed.album;
      }
    }
  }
  if (!(songInfo !== null && songInfo !== void 0 && songInfo.song)) return null;
  var duration = parseInt(songInfo.time) || 0;
  var minutes = Math.floor(duration / 60);
  var seconds = duration % 60;
  return {
    name: songInfo.song,
    singer: songInfo.singer || '',
    albumName: songInfo.album || '',
    id: songInfo.rid || `kw_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    source: 'kw',
    interval: `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`,
    meta: {
      picture: songInfo.picture || ''
    }
  };
}
function sendRequest(baseUrl) {
  var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return new Promise(function (resolve, reject) {
    var query = Object.keys(params).map(function (k) {
      return `${k}=${encodeURIComponent(params[k])}`;
    }).join('&');
    var url = `${baseUrl}${query ? '?' + query : ''}`;
    request(url, {
      method: 'GET',
      timeout: 8000
    }, function (err, resp) {
      if (err) {
        reject(new Error(`请求失败: ${err.message}`));
        return;
      }
      try {
        var data = typeof resp.body === 'string' ? JSON.parse(resp.body) : resp.body;
        resolve(data);
      } catch (e) {
        reject(new Error('响应格式错误'));
      }
    });
  });
}
function cleanText(text) {
  if (!text) return '';
  return text.replace(/\(\s*Live\s*\)/gi, '').replace(/\([^)]*\)/g, '').replace(/\s+/g, '').replace(/[^\w\u4e00-\u9fa5]/g, '').trim();
}

// ========== 配置界面 ==========
on(EVENT_NAMES.showConfigView, function () {
  var view = {
    title: '溯音音源配置',
    width: 450,
    height: 200,
    config: [{
      key: 'qq_api_key',
      type: 'input',
      title: 'QQ音乐API Key',
      placeholder: '输入oiapi密钥',
      value: QQ_API_KEY,
      description: '用于获取QQ音乐的高品质音源'
    }],
    onSave: function onSave(config) {
      QQ_API_KEY = config.qq_api_key.trim();
      return {
        result: true,
        message: QQ_API_KEY ? '密钥已保存' : '密钥已清空'
      };
    }
  };
  send(EVENT_NAMES.showConfigView, view);
});

// ========== 初始化 ==========
var registeredSources = {
  tx: {
    name: 'QQ音乐',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: Object.keys(QQ_QUALITY_MAP),
    features: ['idOnly'],
    defaultQuality: '128k'
  },
  wy: {
    name: '网易云音乐',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac']
  },
  kw: {
    name: '酷我音乐',
    type: 'music',
    actions: ['musicUrl', 'search'],
    qualitys: ['128k', '320k', 'flac'],
    supportSearchSuggestions: true
  },
  mg: {
    name: '咪咕音乐',
    type: 'music',
    actions: ['musicUrl', 'search'],
    qualitys: ['128k', '320k'],
    supportSearchSuggestions: false
  }
};
send(EVENT_NAMES.inited, {
  openDevTools: false,
  sources: registeredSources
});
console.log('[溯音音源] v1 已加载 - 支持QQ、网易、酷我、咪咕音乐');