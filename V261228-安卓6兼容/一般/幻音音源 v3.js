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
/*!
 * @name 幻音音源
 * @version v3
 * @author 竹佀
 */

var _globalThis$lx = globalThis.lx,
  EVENT_NAMES = _globalThis$lx.EVENT_NAMES,
  request = _globalThis$lx.request,
  on = _globalThis$lx.on,
  send = _globalThis$lx.send;
var cache = new Map();
on(EVENT_NAMES.request, function (_ref) {
  var source = _ref.source,
    action = _ref.action,
    info = _ref.info;
  if (action === 'musicUrl') {
    return getMusicUrl(source, info);
  }
  if (action === 'search' && source === 'mg') {
    return searchMiguMusic(info);
  }
  return Promise.reject(new Error('不支持'));
});
function getMusicUrl(_x, _x2) {
  return _getMusicUrl.apply(this, arguments);
}
function _getMusicUrl() {
  _getMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(source, info) {
    var quality, musicInfo, platformMap, platform, songId, qualityMap, br, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          quality = info.type || '128k';
          musicInfo = info.musicInfo;
          _context.p = 1;
          if (!(source === 'mg')) {
            _context.n = 3;
            break;
          }
          _context.n = 2;
          return getMiguUrl(musicInfo);
        case 2:
          return _context.a(2, _context.v);
        case 3:
          platformMap = {
            'tx': 'qq',
            'kw': 'kuwo',
            'wy': 'netease'
          };
          platform = platformMap[source];
          if (platform) {
            _context.n = 4;
            break;
          }
          throw new Error(`不支持`);
        case 4:
          songId = musicInfo.songmid || musicInfo.id || musicInfo.mid;
          if (songId) {
            _context.n = 5;
            break;
          }
          throw new Error('没ID');
        case 5:
          qualityMap = {
            '128k': '128k',
            '320k': '320k',
            'flac': 'flac',
            'flac24bit': 'flac24bit'
          };
          br = qualityMap[quality] || '128k';
          return _context.a(2, `https://music-dl.sayqz.com/api/?source=${platform}&id=${songId}&type=url&br=${br}`);
        case 6:
          _context.p = 6;
          _t = _context.v;
          console.error(`[幻音] 出错:`, _t.message);
          throw new Error(`${_t.message}`);
        case 7:
          return _context.a(2);
      }
    }, _callee, null, [[1, 6]]);
  }));
  return _getMusicUrl.apply(this, arguments);
}
function getMiguUrl(_x3) {
  return _getMiguUrl.apply(this, arguments);
}
function _getMiguUrl() {
  _getMiguUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(musicInfo) {
    var cacheKey, songName, singer, album, matches, _i, _matches, match, url, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          if (musicInfo.name) {
            _context2.n = 1;
            break;
          }
          throw new Error('要歌名');
        case 1:
          cacheKey = `${musicInfo.name}|${musicInfo.albumName || musicInfo.album || ''}|${musicInfo.singer || ''}`;
          if (!cache.has(cacheKey)) {
            _context2.n = 2;
            break;
          }
          return _context2.a(2, cache.get(cacheKey));
        case 2:
          songName = musicInfo.name;
          singer = musicInfo.singer || '';
          album = musicInfo.albumName || musicInfo.album || ''; // 先按优先级匹配
          matches = []; // 1. 歌名+专辑名
          if (album) {
            matches.push({
              keyword: clean(songName + album),
              strict: true
            });
          }

          // 2. 歌名+歌手
          if (singer) {
            matches.push({
              keyword: clean(songName + singer),
              strict: true
            });
          }

          // 3. 仅歌名
          matches.push({
            keyword: clean(songName),
            strict: false
          });
          _i = 0, _matches = matches;
        case 3:
          if (!(_i < _matches.length)) {
            _context2.n = 9;
            break;
          }
          match = _matches[_i];
          _context2.p = 4;
          _context2.n = 5;
          return fetchMiguUrl(match.keyword, match.strict ? musicInfo : null);
        case 5:
          url = _context2.v;
          if (!url) {
            _context2.n = 6;
            break;
          }
          cache.set(cacheKey, url);
          return _context2.a(2, url);
        case 6:
          _context2.n = 8;
          break;
        case 7:
          _context2.p = 7;
          _t2 = _context2.v;
        case 8:
          _i++;
          _context2.n = 3;
          break;
        case 9:
          throw new Error('咪咕找不到');
        case 10:
          return _context2.a(2);
      }
    }, _callee2, null, [[4, 7]]);
  }));
  return _getMiguUrl.apply(this, arguments);
}
function fetchMiguUrl(_x4, _x5) {
  return _fetchMiguUrl.apply(this, arguments);
}
function _fetchMiguUrl() {
  _fetchMiguUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(keyword, checkInfo) {
    var encoded, url;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          encoded = encodeURIComponent(keyword);
          url = `https://api.xcvts.cn/api/music/migu?gm=${encoded}&n=1&num=1&type=json`;
          return _context3.a(2, new Promise(function (resolve, reject) {
            var timeout = setTimeout(function () {
              reject(new Error('超时'));
            }, 3000);
            request(url, {
              method: 'GET',
              timeout: 3000
            }, function (err, resp) {
              clearTimeout(timeout);
              if (err) {
                reject(new Error('网络问题'));
                return;
              }
              try {
                var text = resp.body;
                var data = typeof text === 'string' ? JSON.parse(text) : text;
                if (data.code === 200 && data.music_url) {
                  // 需要检查信息
                  if (checkInfo) {
                    if (checkMatch(data, checkInfo)) {
                      resolve(data.music_url);
                    } else {
                      reject(new Error('信息不对'));
                    }
                  } else {
                    // 不需要检查，直接返回
                    resolve(data.music_url);
                  }
                } else {
                  reject(new Error('没链接'));
                }
              } catch (e) {
                reject(new Error('解析出错'));
              }
            });
          }));
      }
    }, _callee3);
  }));
  return _fetchMiguUrl.apply(this, arguments);
}
function checkMatch(apiData, musicInfo) {
  var apiTitle = (apiData.title || '').toLowerCase();
  var apiArtist = (apiData.artist || '').toLowerCase();
  var apiAlbum = (apiData.album || '').toLowerCase();
  var songName = (musicInfo.name || '').toLowerCase();
  var singer = (musicInfo.singer || '').toLowerCase();
  var album = (musicInfo.albumName || musicInfo.album || '').toLowerCase();

  // 歌名要对
  if (!apiTitle.includes(songName) && !songName.includes(apiTitle)) {
    return false;
  }

  // 专辑要对（如果有）
  if (album && apiAlbum && !apiAlbum.includes(album) && !album.includes(apiAlbum)) {
    return false;
  }

  // 歌手要对（如果有）
  if (singer && apiArtist && !apiArtist.includes(singer) && !singer.includes(apiArtist)) {
    return false;
  }
  return true;
}
function searchMiguMusic(_x6) {
  return _searchMiguMusic.apply(this, arguments);
}
function _searchMiguMusic() {
  _searchMiguMusic = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(info) {
    var keyword, page, limit, results, searchKeyword, i, song, _t3;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          keyword = info.keyword;
          if (keyword) {
            _context4.n = 1;
            break;
          }
          throw new Error('没关键词');
        case 1:
          page = info.page || 1;
          limit = Math.min(info.limit || 10, 20);
          results = [];
          searchKeyword = keyword.trim(); // 最多试3页
          i = 1;
        case 2:
          if (!(i <= 3 && results.length < limit)) {
            _context4.n = 8;
            break;
          }
          _context4.p = 3;
          _context4.n = 4;
          return searchMigu(searchKeyword, i);
        case 4:
          song = _context4.v;
          if (song) {
            results.push(song);
          }
          _context4.n = 6;
          break;
        case 5:
          _context4.p = 5;
          _t3 = _context4.v;
        case 6:
          if (!(i < 3)) {
            _context4.n = 7;
            break;
          }
          _context4.n = 7;
          return sleep(100);
        case 7:
          i++;
          _context4.n = 2;
          break;
        case 8:
          if (!(results.length === 0)) {
            _context4.n = 9;
            break;
          }
          throw new Error('没找到');
        case 9:
          return _context4.a(2, results);
      }
    }, _callee4, null, [[3, 5]]);
  }));
  return _searchMiguMusic.apply(this, arguments);
}
function searchMigu(_x7, _x8) {
  return _searchMigu.apply(this, arguments);
}
function _searchMigu() {
  _searchMigu = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(keyword, page) {
    var encoded, url;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          encoded = encodeURIComponent(keyword);
          url = `https://api.xcvts.cn/api/music/migu?gm=${encoded}&n=${page}&num=1&type=json`;
          return _context5.a(2, new Promise(function (resolve, reject) {
            var timeout = setTimeout(function () {
              reject(new Error('超时'));
            }, 2000);
            request(url, {
              method: 'GET',
              timeout: 2000
            }, function (err, resp) {
              clearTimeout(timeout);
              if (err) {
                reject(new Error('网络问题'));
                return;
              }
              try {
                var text = resp.body;
                var data = typeof text === 'string' ? JSON.parse(text) : text;
                if (data.code === 200) {
                  var song = {
                    name: data.title || keyword,
                    singer: data.artist || '',
                    albumName: data.album || '',
                    id: `mg_${Date.now()}_${Math.random().toString(36).slice(2)}`,
                    source: 'mg',
                    interval: data.duration || '00:00'
                  };
                  resolve(song);
                } else {
                  reject(new Error('没搜到'));
                }
              } catch (e) {
                reject(new Error('解析出错'));
              }
            });
          }));
      }
    }, _callee5);
  }));
  return _searchMigu.apply(this, arguments);
}
function clean(text) {
  if (!text) return '';
  return text.replace(/\(\s*Live\s*\)/gi, '').replace(/\([^)]*\)/g, '').replace(/\s+/g, '').trim();
}
function sleep(ms) {
  return new Promise(function (resolve) {
    return setTimeout(resolve, ms);
  });
}
send(EVENT_NAMES.inited, {
  openDevTools: false,
  sources: {
    tx: {
      name: 'QQ音乐',
      type: 'music',
      actions: ['musicUrl'],
      qualitys: ['128k', '320k', 'flac', 'flac24bit']
    },
    kw: {
      name: '酷我音乐',
      type: 'music',
      actions: ['musicUrl'],
      qualitys: ['128k', '320k', 'flac', 'flac24bit']
    },
    wy: {
      name: '网易云音乐',
      type: 'music',
      actions: ['musicUrl'],
      qualitys: ['128k', '320k', 'flac', 'flac24bit']
    },
    mg: {
      name: '咪咕音乐',
      type: 'music',
      actions: ['musicUrl', 'search'],
      qualitys: ['128k', '320k'],
      supportSearchSuggestions: false
    }
  }
});
console.log('[幻音音源] 就绪');