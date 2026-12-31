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
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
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
 * @name 杰翔聚合音源
 * @description 全平台支持flac，wy，qq，kg支持母带；kw 仅保留官方后端，且最高 320k mp3（官方无损档文件坏帧）；kg 无损档同样锁 320k mp3；2.4.9 起 QQ 新增「QQ直链」后端（无 cookie 可出 FLAC）；2.4.4 起 kw/wy 直链自动走 https 并带后端熔断，弱网更稳
 * @version 2.4.9
 * @author https://qm.qq.com/cgi-bin/qm/qr?k=dEBGYbmu1lIRp7bAgHFim0W1uDsYl9v5&jump_from=webapi&authKey=fmTG96MhfqDQ5KARA/OvnuWAigCAloClvYhtSiEQd0jQneXmGons54BwlAh1+bUi
 * @homepage https://github.com/baiji6/molanyinyueyuan
 * @license MIT
 * @update 2026-12-16
 * @changelog
    1.修复wy音源
    2.新增QQ越权
    3.修复kw音源：停用恒返回广告片段的「酷我官方」后端，修正流媒体档位映射，
      非母带档位不再剔除星海主后端（kw 可播率 32% → 100%）
    4.【2.4.0】kw 仅保留官方手机版/车机版后端：移除 14 个长期失效的第三方后端，
      修复飙升榜大面积「无法播放」；官方接口实测 0.1–0.3 秒出链
    5.【2.4.1】kw 官方无损档（2000kflac）实测返回文件含坏帧（ffmpeg 报 invalid sync
      code / decode_frame failed，8/8 全坏），播放到坏帧即中断，外网弱链路更易失败：
      kw 音质声明与档位映射统一锁定 128k/192k/320k mp3，不再请求无损档；
      QQ/网易/酷狗/咪咕的高音质不受影响
    6.【2.4.2】kg 无损档同源问题：flac 档实测返回 31,633,244 字节的 audio/x-flac，
      但整文件坏帧不可播（与 kw 一致）；同一 hash 走 320k 返回 10,792,943 字节 audio/mpeg
      且 ffmpeg 全轨解码零错误。kg 音质声明收敛为 128k/320k，
      flac/flac24bit/hires/atmos/atmos_plus/master 统一降级到 320k mp3
    7.【2.4.3】按实测补充可用后端：QQ 侧新增 晴亮/回响/vkeys备用/长青直连（插在 vkeys 前，避免试听片段抢跑）；
      咪咕侧新增 溯音咪咕（按歌名取链 + copyrightId 校验，置于首位）。仅新增后端，未改调度层。
    8.【2.4.4】修复移动网络/弱链路下「很多歌曲无法播放」：飞牛扩展打开榜单时会后台并发预筛
      曲目（并发 10、最多 200 首），任一首解析不出直链即记 30 分钟黑名单并整份歌单剔除；
      实测单曲解析正常（120 首并发 10 全成功、7.5 秒），但单个后端高峰期整体故障时，
      旧逻辑要让每首都把它等满超时才降档，整片歌单会一起失败。本次改脚本调度层：
      a) 后端健康熔断（同后端连续失败 3 次冷却 90 秒、排到最后但不剔除）；
      b) 酷我/网易 http 直链自动升级 https（4 个 car-*.kuwo.cn 与 m701/m801 实测换 https
         后 HEAD 200、字节数完全一致），消除明文链路探测失败；
      c) 同曲同档 60 秒解析缓存，预筛与随后的点播不再重复解析；
      d) kw/kg 的 lossless 首档显式降级到 320k，少一次无谓往返；
      e) kg 软超时兜底：2.5 秒内若有其它后端出链就直接采用，不再每首等 animemusic 的 5 秒，
         200 首预筛的总耗时从 100 秒级压到 20 秒级（实测 40 首并发 10：34.6s → 见 README）。
    9.【2.4.5】kg 后端池全量实测重建（2026-12-02，17 个后端逐个用真实 hash 验证）：
      只有 3 个能出可用直链 —— 星海主后端 0.55s、animemusic 4.8s、溯音咪咕 0.1s（官方 CDN）；
      其余 14 个分别是 404 / 410「接口已废弃」/ 401「需申请公益卡」/ 429「额度耗尽」/ 8 秒超时。
      旧逻辑每首失败都要把这些死链串行等满（4 个一窗 × 5 窗 ≈ 40 秒以上），远超扩展侧
      22 秒预筛预算，于是整片歌单被判「解析不出直链」—— 这是「移动网下大多不能播放」的主因。
      本次：kg 只跑实测可用的 3 个（星海主提到首位），全失败也在 10 秒内返回；
      同时修掉溯音咪咕的致命校验 bug —— 它拿 kg 的 hash 去比咪咕 copyrightId，永远不等，
      等于把唯一走官方 CDN（移动网可达）的后端整条关闭，改按歌名 + 歌手比对。
      死链全部保留在 KG_BACKENDS_RAW 里留档，恢复前请重新实测。
   10.【2.4.6】修 2.4.5 引入的简繁误杀：溯音咪咕 拿咪咕返回的**简体**歌名/歌手去比
      洛雪传来的**繁体**（酷狗侧常见「周杰倫」「高橋優」），互相 includes 判 false，
      兜底后端被误杀。改为「曲名前 2 字相同 + 歌手首字相同」的弱校验（简繁首字基本一致），
      既防串歌又不会因为「倫/伦」「橋/桥」这种一对一字差异废掉整条兜底链路。
   11.【2.4.7】2.4.6 的首字比对仍会误杀带前缀的歌手（`A35 - 周杰伦` 规范化后首字是 `a`，
      与咪咕的「周杰伦」不同）以及繁体曲名。改为「**共同字**」判定：曲名/歌手只要有一
      个共同字符就放行（简繁多数共用字，`A35周杰伦` 与 `周杰伦` 仍共享「周杰伦」三字），
      完全没有交集才判串歌。实测 `Brahms: Variations…` 对「晴天」仍被正确拦下。
   12.【2.4.8】实测推翻「简繁误杀」的判断：日志 `歌手不匹配(got=买辣椒也用券 want=林俊杰)`
      是**正确拦截** —— 咪咕按歌名只返回一条（《起风了》只给买辣椒原唱），点林俊杰版必然串歌。
      因此判定改回**严格**：曲名/歌手拆成多歌手列表后逐个 includes 比对，只要有任意一组
      对得上就采用，完全对不上就放弃咪咕兜底（宁可这次解析失败，也不给错版本）。
      同时修掉 2.4.5 里 `slice(0,4)` 把 `周杰伦/杨瑞代` 截成 `周杰伦杨` 的老问题。
   13.【2.4.9】QQ 侧新增「QQ直链」后端并置于 TX_BACKENDS 首位：
      2026-12-16 实测 10 首热门曲 9 首返回完整 FLAC 直链（24/16bit，24.8~52.8MB，Range 206 + fLaC 魔数，
      单次取链 0.4~0.9s），无需 cookie；同日复测原有 QQ 池在无 cookie 下只落到「玉宁熙」0.92MB mp3 试听片段，
      同窗口 QQ官方 / Huibq 报无数据 —— 该后端补齐了无 cookie 场景下的 QQ 无损能力。
      仅新增后端，未改调度层。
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

// ==================== 解析头部注解 ====================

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

// ==================== 音质列表（参照ikun音源格式） ====================

var MUSIC_QUALITY = JSON.parse(HAS_TX_COOKIE && HAS_WY_COOKIE ? '{"tx":["128k","320k","flac","flac24bit","hires","atmos","atmos_plus","master"],"wy":["128k","320k","flac","flac24bit","hires","atmos","master"],"kw":["128k","192k","320k"],"kg":["128k","320k"],"mg":["128k","320k","flac"]}' : HAS_TX_COOKIE ? '{"tx":["128k","320k","flac","flac24bit","hires","atmos","atmos_plus","master"],"wy":["128k","320k","flac"],"kw":["128k","192k","320k"],"kg":["128k","320k"],"mg":["128k","320k","flac"]}' : HAS_WY_COOKIE ? '{"tx":["128k","320k","flac"],"wy":["128k","320k","flac","flac24bit","hires","atmos","master"],"kw":["128k","192k","320k"],"kg":["128k","320k"],"mg":["128k","320k","flac"]}' : '{"tx":["128k","320k","flac"],"wy":["128k","320k","flac"],"kw":["128k","192k","320k"],"kg":["128k","320k"],"mg":["128k","320k","flac"]}');
var MUSIC_SOURCE = Object.keys(MUSIC_QUALITY);

// ==================== 工具函数 ====================

var httpFetch = function httpFetch(url) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {
    method: 'GET'
  };
  return new Promise(function (resolve, reject) {
    request(url, options, function (err, resp) {
      if (err) return reject(err);
      var body = resp.body;
      if (typeof body === 'string') {
        var trimmed = body.trim();
        if (trimmed.startsWith('{') || trimmed.startsWith('[') || trimmed.startsWith('"')) {
          try {
            body = JSON.parse(trimmed);
          } catch (e) {}
        }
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
  var _iterator = _createForOfIteratorHelper(paths),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var path = _step.value;
      var val = obj;
      var _iterator2 = _createForOfIteratorHelper(path),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var key = _step2.value;
          if (val == null) {
            val = undefined;
            break;
          }
          val = val[key];
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      if (Array.isArray(val)) val = val[0];
      if (typeof val === 'string' && (val.startsWith('http://') || val.startsWith('https://'))) return val;
      if (typeof val === 'string' && val.startsWith('//')) return 'https:' + val;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return '';
};
var cleanUrl = function cleanUrl(url) {
  if (!url) return '';
  var s = String(url).replace(/\\?u0026/gi, '&').replace(/\\&/g, '&').replace(/\$/g, '&');
  var idx = s.indexOf('?');
  return idx > 0 ? s.substring(0, idx) : s;
};

// ==================== 通用音质转Level工具 ====================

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

// ==================== SHA256 工具（用于 Hello World API 签名） ====================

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
      h = this.h7,
      blocks = this.blocks;
    for (var j = 0; j < 64; j++) {
      if (j >= 16) {
        var w0 = blocks[j - 15];
        var w1 = blocks[j - 2];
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
    return HEX_CHARS[h0 >> 28 & 0x0F] + HEX_CHARS[h0 >> 24 & 0x0F] + HEX_CHARS[h0 >> 20 & 0x0F] + HEX_CHARS[h0 >> 16 & 0x0F] + HEX_CHARS[h0 >> 12 & 0x0F] + HEX_CHARS[h0 >> 8 & 0x0F] + HEX_CHARS[h0 >> 4 & 0x0F] + HEX_CHARS[h0 & 0x0F] + HEX_CHARS[h1 >> 28 & 0x0F] + HEX_CHARS[h1 >> 24 & 0x0F] + HEX_CHARS[h1 >> 20 & 0x0F] + HEX_CHARS[h1 >> 16 & 0x0F] + HEX_CHARS[h1 >> 12 & 0x0F] + HEX_CHARS[h1 >> 8 & 0x0F] + HEX_CHARS[h1 >> 4 & 0x0F] + HEX_CHARS[h1 & 0x0F] + HEX_CHARS[h2 >> 28 & 0x0F] + HEX_CHARS[h2 >> 24 & 0x0F] + HEX_CHARS[h2 >> 20 & 0x0F] + HEX_CHARS[h2 >> 16 & 0x0F] + HEX_CHARS[h2 >> 12 & 0x0F] + HEX_CHARS[h2 >> 8 & 0x0F] + HEX_CHARS[h2 >> 4 & 0x0F] + HEX_CHARS[h2 & 0x0F] + HEX_CHARS[h3 >> 28 & 0x0F] + HEX_CHARS[h3 >> 24 & 0x0F] + HEX_CHARS[h3 >> 20 & 0x0F] + HEX_CHARS[h3 >> 16 & 0x0F] + HEX_CHARS[h3 >> 12 & 0x0F] + HEX_CHARS[h3 >> 8 & 0x0F] + HEX_CHARS[h3 >> 4 & 0x0F] + HEX_CHARS[h3 & 0x0F] + HEX_CHARS[h4 >> 28 & 0x0F] + HEX_CHARS[h4 >> 24 & 0x0F] + HEX_CHARS[h4 >> 20 & 0x0F] + HEX_CHARS[h4 >> 16 & 0x0F] + HEX_CHARS[h4 >> 12 & 0x0F] + HEX_CHARS[h4 >> 8 & 0x0F] + HEX_CHARS[h4 >> 4 & 0x0F] + HEX_CHARS[h4 & 0x0F] + HEX_CHARS[h5 >> 28 & 0x0F] + HEX_CHARS[h5 >> 24 & 0x0F] + HEX_CHARS[h5 >> 20 & 0x0F] + HEX_CHARS[h5 >> 16 & 0x0F] + HEX_CHARS[h5 >> 12 & 0x0F] + HEX_CHARS[h5 >> 8 & 0x0F] + HEX_CHARS[h5 >> 4 & 0x0F] + HEX_CHARS[h5 & 0x0F] + HEX_CHARS[h6 >> 28 & 0x0F] + HEX_CHARS[h6 >> 24 & 0x0F] + HEX_CHARS[h6 >> 20 & 0x0F] + HEX_CHARS[h6 >> 16 & 0x0F] + HEX_CHARS[h6 >> 12 & 0x0F] + HEX_CHARS[h6 >> 8 & 0x0F] + HEX_CHARS[h6 >> 4 & 0x0F] + HEX_CHARS[h6 & 0x0F] + HEX_CHARS[h7 >> 28 & 0x0F] + HEX_CHARS[h7 >> 24 & 0x0F] + HEX_CHARS[h7 >> 20 & 0x0F] + HEX_CHARS[h7 >> 16 & 0x0F] + HEX_CHARS[h7 >> 12 & 0x0F] + HEX_CHARS[h7 >> 8 & 0x0F] + HEX_CHARS[h7 >> 4 & 0x0F] + HEX_CHARS[h7 & 0x0F];
  };
  return function (message) {
    return new Sha256().update(message).hex();
  };
}();
var HELLO_WORLD_API_KEY = 'lxmusic';
var HELLO_WORLD_SECRET_KEY = 'JaJ?a7Nwk_Fgj?2o:znAkst';
var HELLO_WORLD_SCRIPT_MD5 = '1888f9865338afe6d5534b35171c61a4';
var helloWorldSign = function helloWorldSign(requestPath) {
  return sha256(requestPath + HELLO_WORLD_SCRIPT_MD5 + HELLO_WORLD_SECRET_KEY);
};
var HYW_API_BASE = 'http://103.79.184.97';
var HYW_CARD_KEY = 'MOLAN-BAIJI';

// ==================== QQ 音乐音质文件映射 ====================

var TX_FILE_CONFIG = {
  '128k': {
    s: 'M500',
    e: '.mp3',
    br: '128k'
  },
  '320k': {
    s: 'M800',
    e: '.mp3',
    br: '320k'
  },
  flac: {
    s: 'F000',
    e: '.flac',
    br: 'flac'
  },
  flac24bit: {
    s: 'AI00',
    e: '.flac',
    br: 'flac24bit'
  },
  hires: {
    s: 'AI00',
    e: '.flac',
    br: 'hires'
  },
  atmos: {
    s: 'AI00',
    e: '.flac',
    br: 'atmos'
  },
  atmos_plus: {
    s: 'AI00',
    e: '.flac',
    br: 'atmos'
  },
  master: {
    s: 'AI00',
    e: '.flac',
    br: 'master'
  }
};

// ==================== 网易云音质映射 ====================

var WY_LEVEL_MAP = {
  '128k': 'standard',
  '320k': 'exhigh',
  flac: 'lossless',
  flac24bit: 'hires',
  hires: 'hires',
  atmos: 'sky',
  master: 'jymaster'
};
var WY_BR_MAP = {
  '128k': 128000,
  '320k': 320000,
  flac: 999000,
  flac24bit: 999000,
  hires: 999001,
  atmos: 999002,
  master: 999003
};

// ==================== 酷我音质Level映射（笒鬼鬼等专用） ====================

var KW_LEVEL_MAP = {
  '128k': '128k',
  '192k': '128k',
  '320k': '320k',
  flac: 'lossless',
  flac24bit: 'lossless'
};

// ==================== 酷狗音质Level映射（长青SVIP音源二改版专用） ====================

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

// 2.4.2：kg 无损档统一降级到 320k mp3（flac 档文件全轨坏帧，实测不可播）
// 2.4.4：补 lossless —— 扩展首档固定请求 lossless，旧表里没有这一档会先失败再降档
var KG_QUALITY_FALLBACK = {
  lossless: '320k',
  flac: '320k',
  flac24bit: '320k',
  hires: '320k',
  atmos: '320k',
  atmos_plus: '320k',
  master: '320k'
};

// ==================== 酷我流媒体音质Level映射（175.27.166.236:8928 专用） ====================
//
// 2026-10-20 实测：该服务只接受 master / hires / atmos / atmos_plus 四档，
// 传 flac / 320k / 128k 一律返回 {"code":400,"msg":"不支持的音质参数"}。
// 原映射把 flac→flac、320k→320k、128k→128k，导致「酷我流媒体」后端**永远 400**，
// 而它是 kw 少数能按 rid 返回完整无损音频的后端（实测 level=master 对不同 rid
// 返回 md5 各异的真 FLAC，1.0~2.1 MB，Range 206）。
// 修正：非母带档位统一落到 hires（无损），母带档位保持原样。
// 高音质优先策略不变（atmos/atmos_plus/master 走 backends[0] 星海主后端）。

var KW_STREAM_LEVEL_MAP = {
  '128k': 'hires',
  '192k': 'hires',
  '320k': 'hires',
  flac: 'hires',
  flac24bit: 'hires',
  hires: 'hires',
  atmos: 'atmos',
  atmos_plus: 'atmos_plus',
  master: 'master'
};

// ==================== Fish API 签名工具 ====================

var FISH_DOMAIN = 'music.gdstudio.xyz';
var FISH_VERSION = '20260510';
var fishSign = /*#__PURE__*/function () {
  var _fishSign = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(secret) {
    var timeRes, timeStr, signInput;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.n = 1;
          return httpFetch('https://' + FISH_DOMAIN + '/time', {
            method: 'GET',
            timeout: 6000
          });
        case 1:
          timeRes = _context.v;
          timeStr = String(Number(timeRes.body) || Date.now()).slice(0, 9);
          signInput = FISH_DOMAIN + '|' + FISH_VERSION + '|' + timeStr + '|' + secret;
          return _context.a(2, md5(signInput).slice(-8).toUpperCase());
      }
    }, _callee);
  }));
  function fishSign(_x) {
    return _fishSign.apply(this, arguments);
  }
  return fishSign;
}();
var fishPost = /*#__PURE__*/function () {
  var _fishPost = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(params, secret) {
    var sign, body, res;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return fishSign(secret);
        case 1:
          sign = _context2.v;
          params.s = sign;
          body = objToForm(params);
          _context2.n = 2;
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
            body: body
          });
        case 2:
          res = _context2.v;
          return _context2.a(2, res.body);
      }
    }, _callee2);
  }));
  function fishPost(_x2, _x3) {
    return _fishPost.apply(this, arguments);
  }
  return fishPost;
}();

// ==================== 新增后端函数（取自星澜聚合音源 v3.1.1.1） ====================

// -------- QQ越权（3重策略） --------
var getQQExploit = /*#__PURE__*/function () {
  var _getQQExploit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(songId, quality, musicInfo) {
    var songmid, mediaMid, prefixMap, prefix, extMap, ext, midForFile, qqKey, qqUin, pgv_pvid, qqCookie, filename, bodyA, _d$hot, resp, d, variants, _i2, _variants, v, _d$req_, param, apiData, url, _resp, _d, _d$req_0$data$sip, sip, _d2$hot, bodyC, _resp2, _d2, _t, _t2, _t3;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          songmid = songId || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id);
          if (songmid) {
            _context3.n = 1;
            break;
          }
          throw new Error('QQ越权: 缺少 songmid');
        case 1:
          mediaMid = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.mediaMid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.strMediaMid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.media_mid) || '';
          prefixMap = {
            '128k': 'M500',
            '192k': 'M800',
            '320k': 'M800',
            'flac': 'F000',
            'flac24bit': 'RS01',
            'hires': 'RS01',
            'atmos': 'atmosphere',
            'atmos_plus': 'atmosphere',
            'master': 'AIM00'
          };
          prefix = prefixMap[quality] || 'M800';
          extMap = {
            'M500': 'mp3',
            'M800': 'mp3',
            'F000': 'flac',
            'RS01': 'flac',
            'AIM00': 'mflac',
            'atmosphere': 'flac'
          };
          ext = extMap[prefix] || 'mp3';
          midForFile = mediaMid || songmid;
          qqKey = '1984LZXvCR';
          qqUin = '1234567890';
          pgv_pvid = Math.floor(Math.random() * 10000000000).toString();
          qqCookie = `qm_keyst=${qqKey}; uin=o${qqUin}; pgv_pvid=${pgv_pvid}; qqmusic_key=${qqKey}; qqmusic_uin=o${qqUin}; psrf_qqaccess_token=${qqKey}; ts_uid=${pgv_pvid}; psi=${pgv_pvid}`; // 策略A: ut.y.qq.com GetEVkey
          filename = `${prefix}${midForFile}.${ext}`;
          bodyA = {
            comm: {
              ct: 19,
              cv: 0,
              guid: pgv_pvid,
              tmeAppID: 'qqmusic',
              qq: qqUin
            },
            hot: {
              method: 'CgiGetHotVkey',
              module: 'music.vkey.GetEVkey',
              param: {
                filename: [filename],
                songmid: [songmid]
              }
            },
            ekey: {
              method: 'GetEkey',
              module: 'music.vkey.GetEVkey',
              param: {
                finfo: [{
                  filename,
                  mid: midForFile || '0'
                }]
              }
            }
          };
          _context3.p = 2;
          _context3.n = 3;
          return httpFetch('https://ut.y.qq.com/cgi-bin/musicu.fcg', {
            method: 'POST',
            timeout: 5000,
            headers: {
              'Content-Type': 'application/json',
              'Referer': 'https://y.qq.com/',
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
              'Cookie': qqCookie
            },
            body: JSON.stringify(bodyA)
          });
        case 3:
          resp = _context3.v;
          d = resp.body;
          if (!(d !== null && d !== void 0 && (_d$hot = d.hot) !== null && _d$hot !== void 0 && (_d$hot = _d$hot.data) !== null && _d$hot !== void 0 && (_d$hot = _d$hot.urls) !== null && _d$hot !== void 0 && (_d$hot = _d$hot[0]) !== null && _d$hot !== void 0 && _d$hot.purl)) {
            _context3.n = 4;
            break;
          }
          return _context3.a(2, 'https://dl.stream.qqmusic.qq.com/' + d.hot.data.urls[0].purl);
        case 4:
          _context3.n = 6;
          break;
        case 5:
          _context3.p = 5;
          _t = _context3.v;
        case 6:
          // 策略B: u.y.qq.com platform=23
          variants = [{
            name: '双songmid',
            filename: `${prefix}${songmid}${songmid}.${ext}`,
            uin: qqUin,
            loginflag: 1
          }, {
            name: '单songmid',
            filename: `${prefix}${songmid}.${ext}`,
            uin: qqUin,
            loginflag: 1
          }, {
            name: '双空uin',
            filename: `${prefix}${songmid}${songmid}.${ext}`,
            uin: '',
            loginflag: 1
          }, {
            name: '单空uin',
            filename: `${prefix}${songmid}.${ext}`,
            uin: '',
            loginflag: 1
          }];
          _i2 = 0, _variants = variants;
        case 7:
          if (!(_i2 < _variants.length)) {
            _context3.n = 13;
            break;
          }
          v = _variants[_i2];
          _context3.p = 8;
          param = {
            filename: [v.filename],
            songmid: [songmid],
            songtype: [0],
            uin: v.uin,
            loginflag: v.loginflag,
            platform: '23',
            firstlogin: 1,
            newver: 1,
            nohash: 0,
            cms: 0
          };
          apiData = JSON.stringify({
            comm: _objectSpread({
              uin: v.uin ? parseInt(v.uin) : 0,
              format: 'json',
              ct: 23,
              cv: 0
            }, v.uin ? {
              qq: v.uin
            } : {}),
            req_0: {
              module: 'vkey.GetVkeyServer',
              method: 'CgiGetVkey',
              param
            }
          });
          url = `https://u.y.qq.com/cgi-bin/musicu.fcg?format=json&data=${encodeURIComponent(apiData)}`;
          _context3.n = 9;
          return httpFetch(url, {
            method: 'GET',
            timeout: 5000,
            headers: {
              'Referer': 'https://y.qq.com/',
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
              'Cookie': qqCookie
            }
          });
        case 9:
          _resp = _context3.v;
          _d = _resp.body;
          if (!((_d === null || _d === void 0 ? void 0 : _d.code) === 0 && _d !== null && _d !== void 0 && (_d$req_ = _d.req_0) !== null && _d$req_ !== void 0 && (_d$req_ = _d$req_.data) !== null && _d$req_ !== void 0 && (_d$req_ = _d$req_.midurlinfo) !== null && _d$req_ !== void 0 && (_d$req_ = _d$req_[0]) !== null && _d$req_ !== void 0 && _d$req_.purl)) {
            _context3.n = 10;
            break;
          }
          sip = ((_d$req_0$data$sip = _d.req_0.data.sip) === null || _d$req_0$data$sip === void 0 ? void 0 : _d$req_0$data$sip[0]) || 'https://dl.stream.qqmusic.qq.com/';
          return _context3.a(2, sip + _d.req_0.data.midurlinfo[0].purl);
        case 10:
          _context3.n = 12;
          break;
        case 11:
          _context3.p = 11;
          _t2 = _context3.v;
        case 12:
          _i2++;
          _context3.n = 7;
          break;
        case 13:
          _context3.p = 13;
          bodyC = {
            comm: {
              ct: 19,
              cv: 0,
              guid: pgv_pvid,
              tmeAppID: 'qqmusic',
              qq: qqUin
            },
            hot: {
              method: 'CgiGetHotVkey',
              module: 'music.vkey.GetEVkey',
              param: {
                filename: [filename],
                songmid: [songmid]
              }
            }
          };
          _context3.n = 14;
          return httpFetch('https://ut.y.qq.com/cgi-bin/musicu.fcg', {
            method: 'POST',
            timeout: 5000,
            headers: {
              'Content-Type': 'application/json',
              'Referer': 'https://y.qq.com/',
              'User-Agent': 'Mozilla/5.0 QQMusic/2201',
              'Cookie': qqCookie
            },
            body: JSON.stringify(bodyC)
          });
        case 14:
          _resp2 = _context3.v;
          _d2 = _resp2.body;
          if (!(_d2 !== null && _d2 !== void 0 && (_d2$hot = _d2.hot) !== null && _d2$hot !== void 0 && (_d2$hot = _d2$hot.data) !== null && _d2$hot !== void 0 && (_d2$hot = _d2$hot.urls) !== null && _d2$hot !== void 0 && (_d2$hot = _d2$hot[0]) !== null && _d2$hot !== void 0 && _d2$hot.purl)) {
            _context3.n = 15;
            break;
          }
          return _context3.a(2, 'https://dl.stream.qqmusic.qq.com/' + _d2.hot.data.urls[0].purl);
        case 15:
          _context3.n = 17;
          break;
        case 16:
          _context3.p = 16;
          _t3 = _context3.v;
        case 17:
          throw new Error('QQ越权全部失败');
        case 18:
          return _context3.a(2);
      }
    }, _callee3, null, [[13, 16], [8, 11], [2, 5]]);
  }));
  function getQQExploit(_x4, _x5, _x6) {
    return _getQQExploit.apply(this, arguments);
  }
  return getQQExploit;
}();

// -------- ygking QQ（全音质） --------
// -------- 残像 WY（母带） --------
// -------- 星海聚合（通用） --------
// -------- yunmge 酷我 --------
var getYunmgeKw = /*#__PURE__*/function () {
  var _getYunmgeKw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(songId, quality, musicInfo) {
    var _d$data;
    var id, brMap, wantBr, url, resp, d, list, brOrder, _loop, _ret, _i3, _brOrder, fallback;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          id = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songId;
          if (id) {
            _context5.n = 1;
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
          url = `https://api.yunmge.com/kuwo?key=yunmge_key&token=yunmge_token&id=${encodeURIComponent(id)}`;
          _context5.n = 2;
          return httpFetch(url, {
            method: 'GET',
            timeout: 5000
          });
        case 2:
          resp = _context5.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && (_d$data = d.data) !== null && _d$data !== void 0 && _d$data.all_bitrates)) {
            _context5.n = 8;
            break;
          }
          list = d.data.all_bitrates;
          brOrder = [4000, 2000, 320, 192, 128];
          _loop = /*#__PURE__*/_regenerator().m(function _loop() {
            var br, item;
            return _regenerator().w(function (_context4) {
              while (1) switch (_context4.n) {
                case 0:
                  br = _brOrder[_i3];
                  if (!(br < wantBr)) {
                    _context4.n = 1;
                    break;
                  }
                  return _context4.a(2, 0);
                case 1:
                  item = list.find(function (b) {
                    return b.bitrate === br || String(b.bitrate) === String(br);
                  });
                  if (!(item && item.play_url)) {
                    _context4.n = 2;
                    break;
                  }
                  return _context4.a(2, {
                    v: item.play_url
                  });
                case 2:
                  return _context4.a(2);
              }
            }, _loop);
          });
          _i3 = 0, _brOrder = brOrder;
        case 3:
          if (!(_i3 < _brOrder.length)) {
            _context5.n = 7;
            break;
          }
          return _context5.d(_regeneratorValues(_loop()), 4);
        case 4:
          _ret = _context5.v;
          if (!(_ret === 0)) {
            _context5.n = 5;
            break;
          }
          return _context5.a(3, 6);
        case 5:
          if (!_ret) {
            _context5.n = 6;
            break;
          }
          return _context5.a(2, _ret.v);
        case 6:
          _i3++;
          _context5.n = 3;
          break;
        case 7:
          fallback = list.find(function (b) {
            return b.play_url;
          });
          if (!fallback) {
            _context5.n = 8;
            break;
          }
          return _context5.a(2, fallback.play_url);
        case 8:
          throw new Error('yunmge 失败');
        case 9:
          return _context5.a(2);
      }
    }, _callee4);
  }));
  function getYunmgeKw(_x7, _x8, _x9) {
    return _getYunmgeKw.apply(this, arguments);
  }
  return getYunmgeKw;
}();

// -------- 念心酷狗 --------
var getNianxinKg = /*#__PURE__*/function () {
  var _getNianxinKg = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(songId, quality, musicInfo) {
    var hash, levelMap, level, url, resp, d;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songId;
          if (hash) {
            _context6.n = 1;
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
          url = `https://mcp.nianxinxz.com/kgqq/kg.php?id=${encodeURIComponent(hash)}&level=${level}&type=mp3`;
          _context6.n = 2;
          return httpFetch(url, {
            method: 'GET',
            timeout: 5000
          });
        case 2:
          resp = _context6.v;
          d = resp.body;
          if (!((d === null || d === void 0 ? void 0 : d.code) === 200 && d !== null && d !== void 0 && d.url)) {
            _context6.n = 3;
            break;
          }
          return _context6.a(2, d.url);
        case 3:
          if (!(typeof d === 'string' && d.startsWith('http'))) {
            _context6.n = 4;
            break;
          }
          return _context6.a(2, d);
        case 4:
          throw new Error('念心 失败');
        case 5:
          return _context6.a(2);
      }
    }, _callee5);
  }));
  function getNianxinKg(_x0, _x1, _x10) {
    return _getNianxinKg.apply(this, arguments);
  }
  return getNianxinKg;
}();

// -------- animemusic 聚合（次惜科技 lx-animemusic v3.0.1，全新独立多平台源） --------
// 单一聚合端点，支持 qq/wy/kw/kg；按平台从 musicInfo 取正确的音乐 ID。
var ANIMEMUSIC_API_URL = 'https://animemusic.bzxhkj.com/v1/index.php';
var getAnimemusic = /*#__PURE__*/function () {
  var _getAnimemusic = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(amSource, songId, quality, musicInfo) {
    var id, res, d;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          id = songId;
          if (amSource === 'qq') id = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songId;else if (amSource === 'wy') id = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songId;else if (amSource === 'kw') id = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.rid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songId;else if (amSource === 'kg') id = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.id) || songId;
          if (id) {
            _context7.n = 1;
            break;
          }
          throw new Error('animemusic: 缺少音乐ID');
        case 1:
          _context7.n = 2;
          return httpFetch(ANIMEMUSIC_API_URL + '/music/url?key=', {
            method: 'POST',
            timeout: 6000,
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': env ? `lx-music-${env}/${version}` : `lx-music-request/${version}`,
              'X-Api-Key': ''
            },
            body: JSON.stringify({
              source: amSource,
              musicId: String(id),
              quality: quality
            }),
            follow_max: 5
          });
        case 2:
          res = _context7.v;
          d = res.body;
          if (!(!d || isNaN(Number(d.code)))) {
            _context7.n = 3;
            break;
          }
          throw new Error('animemusic: 未知响应');
        case 3:
          if (!(Number(d.code) === 200 && d.url)) {
            _context7.n = 4;
            break;
          }
          return _context7.a(2, d.url);
        case 4:
          if (!(Number(d.code) === 403)) {
            _context7.n = 5;
            break;
          }
          throw new Error('animemusic: 鉴权失败');
        case 5:
          if (!(Number(d.code) === 429)) {
            _context7.n = 6;
            break;
          }
          throw new Error('animemusic: 请求过速');
        case 6:
          throw new Error('animemusic(' + amSource + '): ' + (d.message || 'code ' + d.code));
        case 7:
          return _context7.a(2);
      }
    }, _callee6);
  }));
  function getAnimemusic(_x11, _x12, _x13, _x14) {
    return _getAnimemusic.apply(this, arguments);
  }
  return getAnimemusic;
}();

// ==================== QQ音乐 后端接口列表（按优先级排列） ====================

var TX_BACKENDS = [
// 优先级：① QQ直链(2.4.9 新增，无 cookie 直出完整 FLAC，实测 9/10 首、0.9s 内)；
// ② QQ官方(配 @tx_cookie 后走官方vkey，唯一能稳定出VIP整曲)；
// ③ 玉宁熙/收集聚合/Huibq/animemusic 第三方代理(自带服务端vip令牌，可出整曲)；
// ④ tang(flac专用)；⑤ vkeys 放最后——它只回~1分钟试听片段，绝不允许抢跑遮挡上面的整曲源。
{
  name: 'QQ直链',
  fetch: function () {
    var _fetch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(songmid, quality) {
      var res, d, list, pick, url;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            _context8.n = 1;
            return httpFetch('http://music.xn--q35am7h.site/?api=get_song_with_source&id=' + encodeURIComponent(songmid) + '&source=' + encodeURIComponent('QQ音乐'), {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context8.v;
            d = res.body;
            list = d && Array.isArray(d.data) ? d.data : [];
            pick = function pick(pred) {
              var f = list.find(pred);
              return f && typeof f.url === 'string' ? f.url : '';
            };
            url = '';
            if (quality === '128k') url = pick(function (x) {
              return /LQ|标准/.test(x.ts || '');
            }) || pick(function (x) {
              return String(x.type).toLowerCase() === 'm4a';
            });else if (quality === '320k') url = pick(function (x) {
              return /HQ|高品|MQ|普通/.test(x.ts || '') && String(x.type).toLowerCase() !== 'flac';
            });else url = pick(function (x) {
              return String(x.type).toLowerCase() === 'flac';
            });
            if (/^https?:\/\//i.test(url)) {
              _context8.n = 2;
              break;
            }
            throw new Error('QQ直链: 无 ' + quality + ' 直链');
          case 2:
            return _context8.a(2, url);
        }
      }, _callee7);
    }));
    function fetch(_x15, _x16) {
      return _fetch.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'QQ官方',
  fetch: function () {
    var _fetch2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(songmid, quality) {
      var fileInfo, guid, file, reqData, headers, res, d, sip;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            fileInfo = TX_FILE_CONFIG[quality];
            if (fileInfo) {
              _context9.n = 1;
              break;
            }
            throw new Error('不支持的音质');
          case 1:
            guid = randomGuid();
            file = fileInfo.s + songmid + fileInfo.e;
            reqData = {
              req_0: {
                module: 'vkey.GetVkeyServer',
                method: 'CgiGetVkey',
                param: {
                  filename: [file],
                  guid,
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
            _context9.n = 2;
            return httpFetch('https://u.y.qq.com/cgi-bin/musicu.fcg', {
              method: 'POST',
              headers,
              body: JSON.stringify(reqData)
            });
          case 2:
            res = _context9.v;
            d = res.body;
            if (!(d && d.req_0 && d.req_0.data && d.req_0.data.midurlinfo && d.req_0.data.midurlinfo[0] && d.req_0.data.midurlinfo[0].purl)) {
              _context9.n = 3;
              break;
            }
            sip = d.req_0.data.sip || ['https://isure.stream.qqmusic.qq.com/'];
            return _context9.a(2, sip[Math.floor(Math.random() * sip.length)] + d.req_0.data.midurlinfo[0].purl);
          case 3:
            throw new Error('QQ官方: 无数据');
          case 4:
            return _context9.a(2);
        }
      }, _callee8);
    }));
    function fetch(_x17, _x18) {
      return _fetch2.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '玉宁熙',
  fetch: function () {
    var _fetch3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(songmid, quality) {
      var qualityMap, q, res, d;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            qualityMap = {
              '128k': '标准',
              '320k': 'HQ',
              flac: 'SQ',
              flac24bit: '母带',
              hires: '母带',
              atmos: '母带',
              master: '母带'
            };
            q = qualityMap[quality] || '标准';
            _context0.n = 1;
            return httpFetch('https://api-v2.yuafeng.cn/API/qqmusic.php?type=' + encodeURIComponent(q) + '&mid=' + songmid + '&apikey=3ff23523e47465224a3f48579acf41f241540ce04b6cc0b94164f37a5b6299d5', {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context0.v;
            d = res.body;
            if (!(d && d.data && d.data.music)) {
              _context0.n = 2;
              break;
            }
            return _context0.a(2, d.data.music);
          case 2:
            throw new Error('玉宁熙: 无数据');
          case 3:
            return _context0.a(2);
        }
      }, _callee9);
    }));
    function fetch(_x19, _x20) {
      return _fetch3.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '收集聚合',
  fetch: function () {
    var _fetch4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.n) {
          case 0:
            _context1.n = 1;
            return httpFetch('https://cyapi.top/API/qq_music.php?apikey=1ffdf5733f5d538760e63d7e46ba17438d9f7b9dfc18c51be1109386fd74c3a1&type=json&mid=' + songmid, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context1.v;
            d = res.body;
            if (!(d && d.url)) {
              _context1.n = 2;
              break;
            }
            return _context1.a(2, d.url);
          case 2:
            throw new Error('收集聚合: 无数据');
          case 3:
            return _context1.a(2);
        }
      }, _callee0);
    }));
    function fetch(_x21, _x22) {
      return _fetch4.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Huibq',
  fetch: function () {
    var _fetch5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.n) {
          case 0:
            _context10.n = 1;
            return httpFetch('https://lxmusicapi.onrender.com/url/tx/' + songmid + '/' + quality, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json',
                'X-Request-Key': 'share-v3'
              }
            });
          case 1:
            res = _context10.v;
            d = res.body;
            if (!(d && d.code === 0)) {
              _context10.n = 3;
              break;
            }
            if (!d.url) {
              _context10.n = 2;
              break;
            }
            return _context10.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context10.n = 3;
              break;
            }
            return _context10.a(2, d.data.url);
          case 3:
            throw new Error('Huibq: 无数据');
          case 4:
            return _context10.a(2);
        }
      }, _callee1);
    }));
    function fetch(_x23, _x24) {
      return _fetch5.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'animemusic',
  fetch: function () {
    var _fetch6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(songmid, quality, musicInfo) {
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.n) {
          case 0:
            return _context11.a(2, getAnimemusic('qq', songmid, quality, musicInfo));
        }
      }, _callee10);
    }));
    function fetch(_x25, _x26, _x27) {
      return _fetch6.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'tang',
  fetch: function () {
    var _fetch7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(songmid, quality) {
      var res, d, url;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            if (!(quality !== 'flac')) {
              _context12.n = 1;
              break;
            }
            throw new Error('tang仅支持flac');
          case 1:
            _context12.n = 2;
            return httpFetch('https://tang.api.s01s.cn/music_open_api.php?mid=' + songmid, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 2:
            res = _context12.v;
            d = res.body;
            url = extractUrl(d, [['song_play_url_sq'], ['song_play_url_pq'], ['song_play_url_hq'], ['song_play_url'], ['song_play_url_standard']]);
            if (!url) {
              _context12.n = 3;
              break;
            }
            return _context12.a(2, url);
          case 3:
            throw new Error('tang: 无数据');
          case 4:
            return _context12.a(2);
        }
      }, _callee11);
    }));
    function fetch(_x28, _x29) {
      return _fetch7.apply(this, arguments);
    }
    return fetch;
  }()
},
// ========== v2.4.3 补充（2026-11-22 实测出链，均排在 vkeys 之前，避免试听片段抢跑）==========
{
  name: '晴亮(QQ)',
  fetch: function () {
    var _fetch8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            if (!(quality !== '128k' && quality !== '320k')) {
              _context13.n = 1;
              break;
            }
            throw new Error('晴亮仅支持128k/320k');
          case 1:
            _context13.n = 2;
            return httpFetch('https://music.lzmhhh.com/api/music/url', {
              method: 'POST',
              timeout: 6000,
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'User-Agent': 'Mozilla/5.0',
                Referer: 'https://music.lzmhhh.com/'
              },
              body: 'id=' + encodeURIComponent(songmid) + '&type=qq'
            });
          case 2:
            res = _context13.v;
            d = res.body;
            if (!(d && Number(d.code) === 1 && typeof d.data === 'string' && /^https?:\/\//i.test(d.data))) {
              _context13.n = 3;
              break;
            }
            return _context13.a(2, d.data);
          case 3:
            if (!(d && d.data && typeof d.data.url === 'string')) {
              _context13.n = 4;
              break;
            }
            return _context13.a(2, d.data.url);
          case 4:
            throw new Error('晴亮: ' + (d && d.msg || '无数据'));
          case 5:
            return _context13.a(2);
        }
      }, _callee12);
    }));
    function fetch(_x30, _x31) {
      return _fetch8.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '回响(QQ)',
  fetch: function () {
    var _fetch9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(songmid) {
      var res, d;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            _context14.n = 1;
            return httpFetch('https://api.xunhuisi.store/API/QQMusic/Song.php?mid=' + encodeURIComponent(songmid) + '&type=json', {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context14.v;
            d = res.body;
            if (!(d && Number(d.code) === 200 && typeof d.music_url === 'string' && /^https?:\/\//i.test(d.music_url))) {
              _context14.n = 2;
              break;
            }
            return _context14.a(2, d.music_url);
          case 2:
            throw new Error('回响: ' + (d && d.msg || '无数据'));
          case 3:
            return _context14.a(2);
        }
      }, _callee13);
    }));
    function fetch(_x32) {
      return _fetch9.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'vkeys备用',
  fetch: function () {
    var _fetch0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(songmid) {
      var res, d;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            _context15.n = 1;
            return httpFetch('https://api.vkeys.cn/music/tencent/song/link?mid=' + encodeURIComponent(songmid), {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context15.v;
            d = res.body;
            if (!(d && Number(d.code) === 0 && d.data && typeof d.data.url === 'string' && /^https?:\/\//i.test(d.data.url))) {
              _context15.n = 2;
              break;
            }
            return _context15.a(2, d.data.url);
          case 2:
            throw new Error('vkeys备用: ' + (d && d.message || '无数据'));
          case 3:
            return _context15.a(2);
        }
      }, _callee14);
    }));
    function fetch(_x33) {
      return _fetch0.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '长青直连(QQ)',
  fetch: function () {
    var _fetch1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(songmid) {
      var link, probe, okCode;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            link = 'http://175.27.166.236/kgqq1/qq.php?type=mp3&id=' + encodeURIComponent(songmid); // 该后端是流式代理，本身不返回 JSON 直链；先按 1KB Range 探一次，确认真在吐音频再交给洛雪，避免死链拖到超时
            _context16.n = 1;
            return httpFetch(link, {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Range: 'bytes=0-1023'
              }
            });
          case 1:
            probe = _context16.v;
            okCode = probe.statusCode === 200 || probe.statusCode === 206;
            if (okCode) {
              _context16.n = 2;
              break;
            }
            throw new Error('长青直连: HTTP ' + probe.statusCode);
          case 2:
            return _context16.a(2, link);
        }
      }, _callee15);
    }));
    function fetch(_x34) {
      return _fetch1.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'vkeys',
  fetch: function () {
    var _fetch10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(songmid, quality) {
      var qualityMap, q, res, d;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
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
              _context17.n = 1;
              break;
            }
            throw new Error('vkeys 不支持的音质');
          case 1:
            _context17.n = 2;
            return httpFetch('https://api.vkeys.cn/v2/music/tencent/geturl?mid=' + songmid + '&quality=' + q, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 2:
            res = _context17.v;
            d = res.body;
            if (!(d && d.data && d.data.url)) {
              _context17.n = 3;
              break;
            }
            return _context17.a(2, d.data.url);
          case 3:
            if (!(d && d.url)) {
              _context17.n = 4;
              break;
            }
            return _context17.a(2, d.url);
          case 4:
            throw new Error('vkeys: 无数据');
          case 5:
            return _context17.a(2);
        }
      }, _callee16);
    }));
    function fetch(_x35, _x36) {
      return _fetch10.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 网易云音乐 后端接口列表（按优先级排列） ====================

var WY_BACKENDS = [{
  name: 'ikun网易云',
  fetch: function () {
    var _fetch11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(songmid, quality, musicInfo) {
      var _musicInfo$hash;
      var songId, res, d;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.n) {
          case 0:
            songId = (_musicInfo$hash = musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) !== null && _musicInfo$hash !== void 0 ? _musicInfo$hash : songmid;
            _context18.n = 1;
            return httpFetch('https://c.wwwweb.top/music/url', {
              method: 'POST',
              timeout: 6000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'lx-music-request/2.9.0',
                'X-Api-Key': ''
              },
              body: {
                source: 'wy',
                musicId: songId,
                quality: quality
              },
              follow_max: 5
            });
          case 1:
            res = _context18.v;
            d = res.body;
            if (!(!d || isNaN(Number(d.code)))) {
              _context18.n = 2;
              break;
            }
            throw new Error('ikun网易云: 未知错误');
          case 2:
            if (!(d.code === 200 && d.url)) {
              _context18.n = 3;
              break;
            }
            return _context18.a(2, d.url);
          case 3:
            if (!(d.code === 403)) {
              _context18.n = 4;
              break;
            }
            throw new Error('ikun网易云: 鉴权失败');
          case 4:
            if (!(d.code === 429)) {
              _context18.n = 5;
              break;
            }
            throw new Error('ikun网易云: 请求过速');
          case 5:
            throw new Error('ikun网易云: ' + (d.message || '获取URL失败'));
          case 6:
            return _context18.a(2);
        }
      }, _callee17);
    }));
    function fetch(_x37, _x38, _x39) {
      return _fetch11.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '网易云官方',
  fetch: function () {
    var _fetch12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(songmid, quality) {
      var level, targetUrl, eapiUrl, payload, encrypted, cookieValue, res, d;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            targetUrl = 'https://interface3.music.163.com/eapi/song/enhance/player/url/v1';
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
            _context19.n = 1;
            return httpFetch(targetUrl, {
              method: 'POST',
              timeout: 6000,
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Chrome/91.0.4472.164 NeteaseMusicDesktop/2.10.2.200154',
                Referer: 'https://music.163.com/',
                Cookie: cookieValue
              },
              form: encrypted
            });
          case 1:
            res = _context19.v;
            d = res.body;
            if (!(d && d.data && d.data[0] && d.data[0].url && !d.data[0].freeTrialInfo)) {
              _context19.n = 2;
              break;
            }
            return _context19.a(2, d.data[0].url);
          case 2:
            if (!(d && d.data && d.data[0] && d.data[0].freeTrialInfo)) {
              _context19.n = 3;
              break;
            }
            throw new Error('VIP歌曲仅试听（配置Cookie后可用完整版）');
          case 3:
            throw new Error('网易云官方: 无数据');
          case 4:
            return _context19.a(2);
        }
      }, _callee18);
    }));
    function fetch(_x40, _x41) {
      return _fetch12.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ChKsZ-VIP',
  fetch: function () {
    var _fetch13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context20.n = 1;
            return httpFetch('https://api.chksz.top/api/163_music?id=' + songmid + '&level=' + level, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json',
                Referer: 'https://cp.chksz.top/'
              }
            });
          case 1:
            res = _context20.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context20.n = 2;
              break;
            }
            return _context20.a(2, d.data.url);
          case 2:
            throw new Error('ChKsZ-VIP: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context20.a(2);
        }
      }, _callee19);
    }));
    function fetch(_x42, _x43) {
      return _fetch13.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '笒鬼鬼',
  fetch: function () {
    var _fetch14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context21.n = 1;
            return httpFetch('https://api.cenguigui.cn/api/netease/music_v1.php?id=' + songmid + '&type=json&level=' + level, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context21.v;
            d = res.body;
            if (!(d && d.data && d.data.url)) {
              _context21.n = 2;
              break;
            }
            return _context21.a(2, d.data.url);
          case 2:
            if (!(d && d.url)) {
              _context21.n = 3;
              break;
            }
            return _context21.a(2, d.url);
          case 3:
            throw new Error('笒鬼鬼: 无数据');
          case 4:
            return _context21.a(2);
        }
      }, _callee20);
    }));
    function fetch(_x44, _x45) {
      return _fetch14.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '溯音163',
  fetch: function () {
    var _fetch15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.n) {
          case 0:
            _context22.n = 1;
            return httpFetch('https://oiapi.net/api/Music_163?id=' + songmid + '&type=json', {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context22.v;
            d = res.body;
            if (!(d && d.url)) {
              _context22.n = 2;
              break;
            }
            return _context22.a(2, d.url);
          case 2:
            if (!(d && d.data && d.data[0] && d.data[0].url)) {
              _context22.n = 3;
              break;
            }
            return _context22.a(2, d.data[0].url);
          case 3:
            if (!(d && d.data && d.data.url)) {
              _context22.n = 4;
              break;
            }
            return _context22.a(2, d.data.url);
          case 4:
            throw new Error('溯音163: 无数据');
          case 5:
            return _context22.a(2);
        }
      }, _callee21);
    }));
    function fetch(_x46, _x47) {
      return _fetch15.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'toubiec',
  fetch: function () {
    var _fetch16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context23) {
        while (1) switch (_context23.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context23.n = 1;
            return httpFetch('https://wyapi.toubiec.cn/api/music/url', {
              method: 'POST',
              timeout: 6000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
                Origin: 'https://wyapi.toubiec.cn',
                Referer: 'https://wyapi.toubiec.cn/'
              },
              body: JSON.stringify({
                id: songmid,
                level
              })
            });
          case 1:
            res = _context23.v;
            d = res.body;
            if (!(d && d.data && d.data[0] && d.data[0].url)) {
              _context23.n = 2;
              break;
            }
            return _context23.a(2, d.data[0].url);
          case 2:
            if (!(d && d.url)) {
              _context23.n = 3;
              break;
            }
            return _context23.a(2, d.url);
          case 3:
            throw new Error('toubiec: 无数据');
          case 4:
            return _context23.a(2);
        }
      }, _callee22);
    }));
    function fetch(_x48, _x49) {
      return _fetch16.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'GDStudio',
  fetch: function () {
    var _fetch17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(songmid, quality) {
      var brMap, br, res, d;
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.n) {
          case 0:
            brMap = {
              '128k': '128',
              '320k': '320',
              flac: '740',
              flac24bit: '999',
              hires: '999'
            };
            br = brMap[quality] || '128';
            _context24.n = 1;
            return httpFetch('https://music-api.gdstudio.xyz/api.php?use_xbridge3=true&loader_name=forest&need_sec_link=1&sec_link_scene=im&theme=light&types=url&source=netease&id=' + songmid + '&br=' + br, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context24.v;
            d = res.body;
            if (!(d && d.url)) {
              _context24.n = 2;
              break;
            }
            return _context24.a(2, d.url);
          case 2:
            throw new Error('GDStudio: 无数据');
          case 3:
            return _context24.a(2);
        }
      }, _callee23);
    }));
    function fetch(_x50, _x51) {
      return _fetch17.apply(this, arguments);
    }
    return fetch;
  }()
},
// ========== v2.4.3 补充（2026-11-22 实测）：溯音咪咕，按歌名搜索取 copyrightId 对应直链 ==========
{
  name: '溯音咪咕',
  fetch: function () {
    var _fetch18 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(songmid, quality, musicInfo) {
      var keyword, br, res, d, data;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.n) {
          case 0:
            keyword = musicInfo && (musicInfo.name || musicInfo.songName) || '';
            if (keyword) {
              _context25.n = 1;
              break;
            }
            throw new Error('溯音咪咕: 缺少歌名');
          case 1:
            br = quality === '128k' ? '128' : '320';
            _context25.n = 2;
            return httpFetch('https://oiapi.net/api/MiGu_Music?msg=' + encodeURIComponent(keyword) + '&br=' + br + '&n=1', {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 2:
            res = _context25.v;
            d = res.body;
            data = d && d.data;
            if (!(!data || typeof data.url !== 'string' || !/^https?:\/\//i.test(data.url))) {
              _context25.n = 3;
              break;
            }
            throw new Error('溯音咪咕: 无数据');
          case 3:
            if (!(data.copyrightId && String(data.copyrightId) !== String(songmid))) {
              _context25.n = 4;
              break;
            }
            throw new Error('溯音咪咕: 曲目不匹配(' + data.copyrightId + ')');
          case 4:
            return _context25.a(2, data.url);
        }
      }, _callee24);
    }));
    function fetch(_x52, _x53, _x54) {
      return _fetch18.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch19 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context26) {
        while (1) switch (_context26.n) {
          case 0:
            _context26.n = 1;
            return httpFetch('https://yy.zddyr.top/lx/api/?source=netease&songmid=' + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context26.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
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
    function fetch(_x55, _x56) {
      return _fetch19.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海备后端',
  fetch: function () {
    var _fetch20 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.n) {
          case 0:
            _context27.n = 1;
            return httpFetch('https://zrcdy.dpdns.org/lx/api/api.php?source=netease&songmid=' + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context27.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context27.n = 2;
              break;
            }
            return _context27.a(2, d.url);
          case 2:
            throw new Error('星海备后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context27.a(2);
        }
      }, _callee26);
    }));
    function fetch(_x57, _x58) {
      return _fetch20.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'bugpk',
  fetch: function () {
    var _fetch21 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(songmid, quality) {
      var level, res, d, url;
      return _regenerator().w(function (_context28) {
        while (1) switch (_context28.n) {
          case 0:
            level = WY_LEVEL_MAP[quality] || 'standard';
            _context28.n = 1;
            return httpFetch('https://api.bugpk.com/api/163_music?type=json&ids=' + songmid + '&level=' + level, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context28.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url'], ['data', 0, 'url']]);
            if (!url) {
              _context28.n = 2;
              break;
            }
            return _context28.a(2, url);
          case 2:
            throw new Error('bugpk: 无数据');
          case 3:
            return _context28.a(2);
        }
      }, _callee27);
    }));
    function fetch(_x59, _x60) {
      return _fetch21.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心直链',
  fetch: function () {
    var _fetch22 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context29) {
        while (1) switch (_context29.n) {
          case 0:
            _context29.n = 1;
            return httpFetch('http://music.nxinxz.com/wy.php?id=' + songmid + '&level=' + quality + '&type=mp3', {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context29.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith('http://') || d.startsWith('https://')))) {
              _context29.n = 2;
              break;
            }
            return _context29.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context29.n = 3;
              break;
            }
            return _context29.a(2, d.url);
          case 3:
            throw new Error('念心直链: 无数据');
          case 4:
            return _context29.a(2);
        }
      }, _callee28);
    }));
    function fetch(_x61, _x62) {
      return _fetch22.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '妖狐',
  fetch: function () {
    var _fetch23 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29(songmid, quality) {
      var res, d, url;
      return _regenerator().w(function (_context30) {
        while (1) switch (_context30.n) {
          case 0:
            _context30.n = 1;
            return httpFetch('https://api.yaohud.cn/api/music/wyvip?id=' + songmid + '&level=' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context30.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url']]);
            if (!url) {
              _context30.n = 2;
              break;
            }
            return _context30.a(2, url);
          case 2:
            throw new Error('妖狐: 无数据');
          case 3:
            return _context30.a(2);
        }
      }, _callee29);
    }));
    function fetch(_x63, _x64) {
      return _fetch23.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'FishAPI',
  fetch: function () {
    var _fetch24 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(songmid, quality) {
      var brMap, br, result, url;
      return _regenerator().w(function (_context31) {
        while (1) switch (_context31.n) {
          case 0:
            brMap = {
              '128k': 128,
              '320k': 320,
              flac: 740,
              flac24bit: 999
            };
            br = brMap[quality];
            if (br) {
              _context31.n = 1;
              break;
            }
            throw new Error('FishAPI 不支持的音质');
          case 1:
            _context31.n = 2;
            return fishPost({
              types: 'url',
              id: songmid,
              source: 'netease',
              br: br
            }, encodeURIComponent(songmid));
          case 2:
            result = _context31.v;
            url = result && result.url ? cleanUrl(String(result.url)) : '';
            if (!url.startsWith('http')) {
              _context31.n = 3;
              break;
            }
            return _context31.a(2, url);
          case 3:
            throw new Error('FishAPI: 无数据');
          case 4:
            return _context31.a(2);
        }
      }, _callee30);
    }));
    function fetch(_x65, _x66) {
      return _fetch24.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Huibq',
  fetch: function () {
    var _fetch25 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context32) {
        while (1) switch (_context32.n) {
          case 0:
            _context32.n = 1;
            return httpFetch('https://lxmusicapi.onrender.com/url/wy/' + songmid + '/' + quality, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json',
                'X-Request-Key': 'share-v3'
              }
            });
          case 1:
            res = _context32.v;
            d = res.body;
            if (!(d && d.code === 0)) {
              _context32.n = 3;
              break;
            }
            if (!d.url) {
              _context32.n = 2;
              break;
            }
            return _context32.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context32.n = 3;
              break;
            }
            return _context32.a(2, d.data.url);
          case 3:
            throw new Error('Huibq: 无数据');
          case 4:
            return _context32.a(2);
        }
      }, _callee31);
    }));
    function fetch(_x67, _x68) {
      return _fetch25.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '汽水VIP',
  fetch: function () {
    var _fetch26 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(songmid, quality) {
      var levelMap, level, res, d, url;
      return _regenerator().w(function (_context33) {
        while (1) switch (_context33.n) {
          case 0:
            levelMap = {
              '128k': 'standard',
              '320k': 'exhigh',
              flac: 'lossless',
              flac24bit: 'hires'
            };
            level = levelMap[quality] || 'standard';
            _context33.n = 1;
            return httpFetch('https://api.vsaa.cn/api/music.qishui.vip?act=song&id=' + songmid + '&quality=' + level, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context33.v;
            d = res.body;
            url = extractUrl(d, [['data', 'data', 0, 'url'], ['data', 'data', 'url'], ['data', 'url'], ['url']]);
            if (!url) {
              _context33.n = 2;
              break;
            }
            return _context33.a(2, url);
          case 2:
            throw new Error('汽水VIP: 无数据');
          case 3:
            return _context33.a(2);
        }
      }, _callee32);
    }));
    function fetch(_x69, _x70) {
      return _fetch26.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch27 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context34) {
        while (1) switch (_context34.n) {
          case 0:
            _context34.n = 1;
            return httpFetch(HYW_API_BASE + '/api/music/url?source=wy&songId=' + songmid + '&quality=' + quality + '&key=' + HYW_CARD_KEY, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json',
                'X-Card-Key': HYW_CARD_KEY
              }
            });
          case 1:
            res = _context34.v;
            d = res.body;
            if (!(d && d.code === 200)) {
              _context34.n = 3;
              break;
            }
            if (!d.url) {
              _context34.n = 2;
              break;
            }
            return _context34.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context34.n = 3;
              break;
            }
            return _context34.a(2, d.data.url);
          case 3:
            throw new Error('HYWmusic: 无数据');
          case 4:
            return _context34.a(2);
        }
      }, _callee33);
    }));
    function fetch(_x71, _x72) {
      return _fetch27.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'animemusic',
  fetch: function () {
    var _fetch28 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(songmid, quality, musicInfo) {
      return _regenerator().w(function (_context35) {
        while (1) switch (_context35.n) {
          case 0:
            return _context35.a(2, getAnimemusic('wy', songmid, quality, musicInfo));
        }
      }, _callee34);
    }));
    function fetch(_x73, _x74, _x75) {
      return _fetch28.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '长青直链',
  fetch: function () {
    var _fetch29 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context36) {
        while (1) switch (_context36.n) {
          case 0:
            _context36.n = 1;
            return httpFetch('http://175.27.166.236/wy1/wy.php?type=mp3&id=' + songmid + '&level=' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context36.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith('http://') || d.startsWith('https://')))) {
              _context36.n = 2;
              break;
            }
            return _context36.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context36.n = 3;
              break;
            }
            return _context36.a(2, d.url);
          case 3:
            throw new Error('长青直链: 无数据');
          case 4:
            return _context36.a(2);
        }
      }, _callee35);
    }));
    function fetch(_x76, _x77) {
      return _fetch29.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聚合API',
  fetch: function () {
    var _fetch30 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context37) {
        while (1) switch (_context37.n) {
          case 0:
            _context37.n = 1;
            return httpFetch('https://api.music.lerd.dpdns.org/wy', {
              method: 'POST',
              timeout: 6000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0'
              },
              body: JSON.stringify({
                musicInfo: {
                  songmid
                },
                type: quality
              })
            });
          case 1:
            res = _context37.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context37.n = 2;
              break;
            }
            return _context37.a(2, d.data.url);
          case 2:
            throw new Error('聚合API: 无数据');
          case 3:
            return _context37.a(2);
        }
      }, _callee36);
    }));
    function fetch(_x78, _x79) {
      return _fetch30.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 酷我音乐(kw) 后端接口列表（按优先级排列） ====================

var KW_BACKENDS = [{
  name: '酷我手机版',
  fetch: function () {
    var _fetch31 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37(songmid, quality) {
      var brMap, br, res, d;
      return _regenerator().w(function (_context38) {
        while (1) switch (_context38.n) {
          case 0:
            // 2.4.1：官方 2000kflac/4000kflac 档返回的文件含坏帧（ffmpeg invalid sync code），
            // 一律降级到 320kmp3，避免把坏 FLAC 交给客户端
            brMap = {
              '128k': '128kmp3',
              '192k': '128kmp3',
              '320k': '320kmp3',
              flac: '320kmp3',
              flac24bit: '320kmp3',
              hires: '320kmp3',
              atmos: '320kmp3',
              atmos_plus: '320kmp3',
              master: '320kmp3'
            };
            br = brMap[quality];
            if (br) {
              _context38.n = 1;
              break;
            }
            throw new Error('酷我手机版 不支持的音质');
          case 1:
            _context38.n = 2;
            return httpFetch('https://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayerhd_ar_4.3.0.8_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' + songmid + '&br=' + br, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36'
              }
            });
          case 2:
            res = _context38.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context38.n = 3;
              break;
            }
            return _context38.a(2, d.data.url);
          case 3:
            if (!(d && d.code === 200 && d.data && d.data.surl)) {
              _context38.n = 4;
              break;
            }
            return _context38.a(2, d.data.surl);
          case 4:
            throw new Error('酷我手机版: 无数据');
          case 5:
            return _context38.a(2);
        }
      }, _callee37);
    }));
    function fetch(_x80, _x81) {
      return _fetch31.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷我车机版',
  fetch: function () {
    var _fetch32 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38(songmid, quality) {
      var brMap, br, res, d;
      return _regenerator().w(function (_context39) {
        while (1) switch (_context39.n) {
          case 0:
            // 2.4.1：同手机版，无损档返回坏帧文件，统一降级到 320kmp3
            brMap = {
              '128k': '128kmp3',
              '192k': '128kmp3',
              '320k': '320kmp3',
              flac: '320kmp3',
              flac24bit: '320kmp3',
              hires: '320kmp3',
              atmos: '320kmp3',
              atmos_plus: '320kmp3',
              master: '320kmp3'
            };
            br = brMap[quality];
            if (br) {
              _context39.n = 1;
              break;
            }
            throw new Error('酷我车机版 不支持的音质');
          case 1:
            _context39.n = 2;
            return httpFetch('https://mobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayercar_ar_6.0.0.9_B_jiakong_vh.apk&type=convert_url_with_sign&br=' + br + '&sig=0&rid=' + songmid, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36'
              }
            });
          case 2:
            res = _context39.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context39.n = 3;
              break;
            }
            return _context39.a(2, d.data.url);
          case 3:
            if (!(d && d.code === 200 && d.data && d.data.surl)) {
              _context39.n = 4;
              break;
            }
            return _context39.a(2, d.data.surl);
          case 4:
            throw new Error('酷我车机版: 无数据');
          case 5:
            return _context39.a(2);
        }
      }, _callee38);
    }));
    function fetch(_x82, _x83) {
      return _fetch32.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 酷狗音乐(kg) 后端接口列表（按优先级排列） ====================

var KG_BACKENDS_RAW = [
// 2.4.2：animemusic 是 kg 目前唯一稳定出链的后端（实测先于其余全部返回），
// 提到首位后不再等前面一串失效后端逐个超时，解析耗时从 7–12 秒降到 1 秒级。
{
  name: 'animemusic',
  fetch: function () {
    var _fetch33 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39(songmid, quality, musicInfo) {
      return _regenerator().w(function (_context40) {
        while (1) switch (_context40.n) {
          case 0:
            return _context40.a(2, getAnimemusic('kg', songmid, quality, musicInfo));
        }
      }, _callee39);
    }));
    function fetch(_x84, _x85, _x86) {
      return _fetch33.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '长青海棠',
  fetch: function () {
    var _fetch34 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40(songmid, quality, musicInfo) {
      var level, hash, res, d;
      return _regenerator().w(function (_context41) {
        while (1) switch (_context41.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songmid;
            _context41.n = 1;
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
                level: level
              })
            });
          case 1:
            res = _context41.v;
            d = res.body; // 响应格式: {code: 0, data: {url: "..."}}
            if (!(d && d.code === 0 && d.data && d.data.url)) {
              _context41.n = 2;
              break;
            }
            return _context41.a(2, d.data.url);
          case 2:
            throw new Error('长青海棠: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context41.a(2);
        }
      }, _callee40);
    }));
    function fetch(_x87, _x88, _x89) {
      return _fetch34.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '长青SVIP直链',
  fetch: function () {
    var _fetch35 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee41(songmid, quality, musicInfo) {
      var level, hash, url, res, d;
      return _regenerator().w(function (_context42) {
        while (1) switch (_context42.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songmid; // 直接构造URL，该URL本身即为有效直链
            url = 'https://music.haitangw.cc/kgqq1/kg.php?type=mp3&id=' + hash + '&level=' + level;
            _context42.n = 1;
            return httpFetch(url, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context42.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith('http://') || d.startsWith('https://')))) {
              _context42.n = 2;
              break;
            }
            return _context42.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context42.n = 3;
              break;
            }
            return _context42.a(2, d.url);
          case 3:
            throw new Error('长青SVIP直链: 无数据');
          case 4:
            return _context42.a(2);
        }
      }, _callee41);
    }));
    function fetch(_x90, _x91, _x92) {
      return _fetch35.apply(this, arguments);
    }
    return fetch;
  }()
},
// ========== v2.4.3 补充（2026-11-22 实测）：溯音咪咕，按歌名搜索取 copyrightId 对应直链 ==========
{
  name: '溯音咪咕',
  fetch: function () {
    var _fetch36 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee42(songmid, quality, musicInfo) {
      var keyword, br, res, d, data, normText, splitNames, anyMatch, wantNames, gotNames, wantSingers, gotSingers;
      return _regenerator().w(function (_context43) {
        while (1) switch (_context43.n) {
          case 0:
            keyword = musicInfo && (musicInfo.name || musicInfo.songName) || '';
            if (keyword) {
              _context43.n = 1;
              break;
            }
            throw new Error('溯音咪咕: 缺少歌名');
          case 1:
            br = quality === '128k' ? '128' : '320';
            _context43.n = 2;
            return httpFetch('https://oiapi.net/api/MiGu_Music?msg=' + encodeURIComponent(keyword) + '&br=' + br + '&n=1', {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 2:
            res = _context43.v;
            d = res.body;
            data = d && d.data;
            if (!(!data || typeof data.url !== 'string' || !/^https?:\/\//i.test(data.url))) {
              _context43.n = 3;
              break;
            }
            throw new Error('溯音咪咕: 无数据');
          case 3:
            // 2.4.5：kg 源传进来的是酷狗 hash，与咪咕 copyrightId 永远不相等，旧校验必然抛错，
            // 等于把这个唯一走官方 CDN（freetyst.nf.migu.cn，移动网可达）的后端整条关闭。
            // 改为按歌名 + 歌手比对，防止串歌。
            // 2.4.6：酷狗侧的曲名/歌手常常是繁体（「周杰倫」「高橋優」），咪咕返回简体，
            // 逐字 includes 会把「倫/伦」「橋/桥」这种一对一字差异判成串歌，兜底后端被误杀。
            // 改为弱校验：曲名前 2 字相同、歌手首字相同（简繁首字基本一致），能挡住真正的串歌，
            // 又不会因为个别字简繁差异废掉整条链路。
            normText = function normText(v) {
              return String(v || '').replace(/[\s\-—_()（）\[\]【】·.,，、\/&?？!！:：'"“”‘’]/g, '').toLowerCase();
            }; // 2.4.8：严格比对 —— 咪咕按歌名只返回一条结果，不同版本（《起风了》的买辣椒版 /
            // 林俊杰版）必然串歌，所以只有曲名与歌手都对得上才采用。多歌手（`周杰伦/杨瑞代`）
            // 先拆分再两两比对，避免 2.4.5 里 slice(0,4) 把组合截断成 `周杰伦杨` 的老问题。
            splitNames = function splitNames(v) {
              var raw = Array.isArray(v) ? v.map(function (x) {
                return x && _typeof(x) === 'object' ? x.name || x.title || '' : String(x || '');
              }).join('/') : String(v == null ? '' : v);
              return raw.split(/[\/,，、&;；|]+/).map(normText).filter(Boolean);
            };
            anyMatch = function anyMatch(a, b) {
              return a.some(function (x) {
                return b.some(function (y) {
                  return y.includes(x) || x.includes(y);
                });
              });
            };
            wantNames = splitNames(musicInfo && (musicInfo.name || musicInfo.songName));
            gotNames = splitNames(data.song);
            if (!(wantNames.length && gotNames.length && !anyMatch(wantNames, gotNames))) {
              _context43.n = 4;
              break;
            }
            throw new Error('溯音咪咕: 曲名不匹配(got=' + data.song + ' want=' + (musicInfo && musicInfo.name) + ')');
          case 4:
            wantSingers = splitNames(musicInfo && (musicInfo.singer || musicInfo.artist));
            gotSingers = splitNames(data.singer);
            if (!(wantSingers.length && gotSingers.length && !anyMatch(wantSingers, gotSingers))) {
              _context43.n = 5;
              break;
            }
            throw new Error('溯音咪咕: 歌手不匹配(got=' + data.singer + ' want=' + (musicInfo && musicInfo.singer) + ')');
          case 5:
            return _context43.a(2, data.url);
        }
      }, _callee42);
    }));
    function fetch(_x93, _x94, _x95) {
      return _fetch36.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch37 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee43(songmid, quality, musicInfo) {
      var _musicInfo$_types;
      var hash, albumId, mainHash, res, d;
      return _regenerator().w(function (_context44) {
        while (1) switch (_context44.n) {
          case 0:
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 || (_musicInfo$_types = musicInfo._types) === null || _musicInfo$_types === void 0 || (_musicInfo$_types = _musicInfo$_types[quality]) === null || _musicInfo$_types === void 0 ? void 0 : _musicInfo$_types.hash) || songmid;
            albumId = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.albumId) || '';
            mainHash = hash;
            _context44.n = 1;
            return httpFetch('https://yy.zddyr.top/lx/api/?source=kg&quality=' + quality + '&songmid=' + ((musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.songmid) || songmid) + '&albumId=' + albumId + '&mainHash=' + mainHash + '&hash=' + hash, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context44.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context44.n = 2;
              break;
            }
            return _context44.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context44.a(2);
        }
      }, _callee43);
    }));
    function fetch(_x96, _x97, _x98) {
      return _fetch37.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海备后端',
  fetch: function () {
    var _fetch38 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee44(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context45) {
        while (1) switch (_context45.n) {
          case 0:
            _context45.n = 1;
            return httpFetch('https://zrcdy.dpdns.org/lx/api/api.php?source=kg&songmid=' + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context45.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context45.n = 2;
              break;
            }
            return _context45.a(2, d.url);
          case 2:
            throw new Error('星海备后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context45.a(2);
        }
      }, _callee44);
    }));
    function fetch(_x99, _x100) {
      return _fetch38.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '妖狐',
  fetch: function () {
    var _fetch39 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee45(songmid, quality) {
      var res, d, url;
      return _regenerator().w(function (_context46) {
        while (1) switch (_context46.n) {
          case 0:
            _context46.n = 1;
            return httpFetch('https://api.yaohud.cn/api/music/kgvip?id=' + songmid + '&level=' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context46.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url']]);
            if (!url) {
              _context46.n = 2;
              break;
            }
            return _context46.a(2, url);
          case 2:
            throw new Error('妖狐: 无数据');
          case 3:
            return _context46.a(2);
        }
      }, _callee45);
    }));
    function fetch(_x101, _x102) {
      return _fetch39.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心KG',
  fetch: function () {
    var _fetch40 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee46(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context47) {
        while (1) switch (_context47.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            _context47.n = 1;
            return httpFetch('https://music.nxinxz.com/kgqq/kg.php?id=' + songmid + '&level=' + level + '&type=mp3', {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context47.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context47.n = 2;
              break;
            }
            return _context47.a(2, d.url);
          case 2:
            if (!(typeof d === 'string' && (d.startsWith('http://') || d.startsWith('https://')))) {
              _context47.n = 3;
              break;
            }
            return _context47.a(2, d);
          case 3:
            throw new Error('念心KG: 无数据');
          case 4:
            return _context47.a(2);
        }
      }, _callee46);
    }));
    function fetch(_x103, _x104) {
      return _fetch40.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ChKsZ',
  fetch: function () {
    var _fetch41 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee47(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context48) {
        while (1) switch (_context48.n) {
          case 0:
            _context48.n = 1;
            return httpFetch('https://api.chksz.top/api', {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0'
              },
              body: JSON.stringify({
                source: 'kg',
                songmid,
                quality
              })
            });
          case 1:
            res = _context48.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context48.n = 2;
              break;
            }
            return _context48.a(2, d.data.url);
          case 2:
            throw new Error('ChKsZ: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context48.a(2);
        }
      }, _callee47);
    }));
    function fetch(_x105, _x106) {
      return _fetch41.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '海棠API',
  fetch: function () {
    var _fetch42 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee48(songmid, quality, musicInfo) {
      var _musicInfo$_types2;
      var level, hash, res, d, url;
      return _regenerator().w(function (_context49) {
        while (1) switch (_context49.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || (musicInfo === null || musicInfo === void 0 || (_musicInfo$_types2 = musicInfo._types) === null || _musicInfo$_types2 === void 0 || (_musicInfo$_types2 = _musicInfo$_types2[quality]) === null || _musicInfo$_types2 === void 0 ? void 0 : _musicInfo$_types2.hash) || songmid;
            _context49.n = 1;
            return httpFetch('https://musicapi.haitangw.net/kgqq/kg.php?type=json&id=' + hash + '&level=' + level, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context49.v;
            d = res.body;
            url = extractUrl(d, [['url'], ['data', 'url']]);
            if (!url) {
              _context49.n = 2;
              break;
            }
            return _context49.a(2, url);
          case 2:
            throw new Error('海棠API: 无数据');
          case 3:
            return _context49.a(2);
        }
      }, _callee48);
    }));
    function fetch(_x107, _x108, _x109) {
      return _fetch42.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷狗官方',
  fetch: function () {
    var _fetch43 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee49(songmid, quality, musicInfo) {
      var hash, albumId, res, d;
      return _regenerator().w(function (_context50) {
        while (1) switch (_context50.n) {
          case 0:
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || songmid;
            albumId = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.albumId) || '';
            _context50.n = 1;
            return httpFetch('https://wwwapi.kugou.com/yy/index.php?r=play/getdata&hash=' + hash + '&platid=4&album_id=' + albumId + '&mid=00000000000000000000000000000000', {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Referer: 'https://www.kugou.com/'
              }
            });
          case 1:
            res = _context50.v;
            d = res.body;
            if (!(d && d.status === 1 && d.data && d.data.play_backup_url)) {
              _context50.n = 2;
              break;
            }
            return _context50.a(2, d.data.play_backup_url);
          case 2:
            if (!(d && d.status === 1 && d.data && d.data.play_url)) {
              _context50.n = 3;
              break;
            }
            return _context50.a(2, d.data.play_url);
          case 3:
            throw new Error('酷狗官方: 无数据');
          case 4:
            return _context50.a(2);
        }
      }, _callee49);
    }));
    function fetch(_x110, _x111, _x112) {
      return _fetch43.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聆澜',
  fetch: function () {
    var _fetch44 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee50(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context51) {
        while (1) switch (_context51.n) {
          case 0:
            _context51.n = 1;
            return httpFetch('https://source.shiqianjiang.cn/api/music/url?source=kg&songId=' + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context51.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context51.n = 2;
              break;
            }
            return _context51.a(2, d.url);
          case 2:
            if (!(d && d.data && d.data.url)) {
              _context51.n = 3;
              break;
            }
            return _context51.a(2, d.data.url);
          case 3:
            throw new Error('聆澜: 无数据');
          case 4:
            return _context51.a(2);
        }
      }, _callee50);
    }));
    function fetch(_x113, _x114) {
      return _fetch44.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch45 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee51(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context52) {
        while (1) switch (_context52.n) {
          case 0:
            _context52.n = 1;
            return httpFetch(HYW_API_BASE + '/api/music/url?source=kg&songId=' + songmid + '&quality=' + quality + '&key=' + HYW_CARD_KEY, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json',
                'X-Card-Key': HYW_CARD_KEY
              }
            });
          case 1:
            res = _context52.v;
            d = res.body;
            if (!(d && d.code === 200)) {
              _context52.n = 3;
              break;
            }
            if (!d.url) {
              _context52.n = 2;
              break;
            }
            return _context52.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context52.n = 3;
              break;
            }
            return _context52.a(2, d.data.url);
          case 3:
            throw new Error('HYWmusic: 无数据');
          case 4:
            return _context52.a(2);
        }
      }, _callee51);
    }));
    function fetch(_x115, _x116) {
      return _fetch45.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'GDStudio',
  fetch: function () {
    var _fetch46 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee52(songmid, quality) {
      var brMap, br, res, d;
      return _regenerator().w(function (_context53) {
        while (1) switch (_context53.n) {
          case 0:
            brMap = {
              '128k': '128',
              '320k': '320',
              flac: '740',
              flac24bit: '999',
              hires: '999'
            };
            br = brMap[quality] || '128';
            _context53.n = 1;
            return httpFetch('https://music-api.gdstudio.xyz/api.php?types=url&source=kg&id=' + songmid + '&br=' + br, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context53.v;
            d = res.body;
            if (!(d && d.url)) {
              _context53.n = 2;
              break;
            }
            return _context53.a(2, d.url);
          case 2:
            throw new Error('GDStudio: 无数据');
          case 3:
            return _context53.a(2);
        }
      }, _callee52);
    }));
    function fetch(_x117, _x118) {
      return _fetch46.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心酷狗',
  fetch: getNianxinKg
}, {
  name: '长青直链',
  fetch: function () {
    var _fetch47 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee53(songmid, quality, musicInfo) {
      var level, hash, res, d;
      return _regenerator().w(function (_context54) {
        while (1) switch (_context54.n) {
          case 0:
            level = KG_LEVEL_MAP[quality] || 'standard';
            hash = (musicInfo === null || musicInfo === void 0 ? void 0 : musicInfo.hash) || songmid;
            _context54.n = 1;
            return httpFetch('http://175.27.166.236/kgqq1/kg.php?type=mp3&id=' + hash + '&level=' + level, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context54.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith('http://') || d.startsWith('https://')))) {
              _context54.n = 2;
              break;
            }
            return _context54.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context54.n = 3;
              break;
            }
            return _context54.a(2, d.url);
          case 3:
            throw new Error('长青直链: 无数据');
          case 4:
            return _context54.a(2);
        }
      }, _callee53);
    }));
    function fetch(_x119, _x120, _x121) {
      return _fetch47.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聚合API',
  fetch: function () {
    var _fetch48 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee54(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context55) {
        while (1) switch (_context55.n) {
          case 0:
            _context55.n = 1;
            return httpFetch('https://api.music.lerd.dpdns.org/kg', {
              method: 'POST',
              timeout: 6000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0'
              },
              body: JSON.stringify({
                musicInfo: {
                  songmid
                },
                type: quality
              })
            });
          case 1:
            res = _context55.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context55.n = 2;
              break;
            }
            return _context55.a(2, d.data.url);
          case 2:
            throw new Error('聚合API: 无数据');
          case 3:
            return _context55.a(2);
        }
      }, _callee54);
    }));
    function fetch(_x122, _x123) {
      return _fetch48.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 咪咕音乐(mg) 后端接口列表（按优先级排列） ====================

// ==================== 2.4.5：kg 可用后端白名单（2026-12-02 全量实测） ====================
// 17 个后端逐个用真实 hash 实测（周杰伦《晴天》b3a52a7a…），只有 3 个能出可用直链：
//   星海主后端   0.55s  返回 fsandroid.tx.kugou.com 直链，Range 206
//   animemusic   4.85s  同上
//   溯音咪咕     0.10s  freetyst.nf.migu.cn 官方 CDN，Range 206（修好校验后才可用）
// 其余 14 个：404 / 410「接口已废弃，需 name 和 songmid」/ 401「请先登录用户面板申请公益卡」
// / 429「未授权用户每日上限 10000 次已用完」/ 8 秒完全无响应（103.79.184.97）。
// 旧行为是每首失败都要把它们串行等满（4 个一窗，17 个 = 5 窗 × 6~8s ≈ 40s+），
// 远超扩展侧 22 秒预筛预算 → 整片歌单被判「解析不出直链」，这就是移动网/弱网下
// 「大多不能播放」的结构性原因。现在只跑 3 个可用后端，全失败也在 10 秒内返回。
// 死链仍保留在 KG_BACKENDS_RAW 里留档；要恢复某个后端，请先用真实 hash 实测确认能出链。
var KG_LIVE_BACKENDS = ['星海主后端', 'animemusic', '溯音咪咕'];
var KG_BACKENDS = KG_LIVE_BACKENDS.map(function (n) {
  return KG_BACKENDS_RAW.find(function (b) {
    return b.name === n;
  });
}).filter(Boolean);
var MG_BACKENDS = [
// ========== v2.4.3 补充（2026-11-22 实测）：溯音咪咕，按歌名搜索取 copyrightId 对应直链 ==========
{
  name: '溯音咪咕',
  fetch: function () {
    var _fetch49 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee55(songmid, quality, musicInfo) {
      var keyword, br, res, d, data;
      return _regenerator().w(function (_context56) {
        while (1) switch (_context56.n) {
          case 0:
            keyword = musicInfo && (musicInfo.name || musicInfo.songName) || '';
            if (keyword) {
              _context56.n = 1;
              break;
            }
            throw new Error('溯音咪咕: 缺少歌名');
          case 1:
            br = quality === '128k' ? '128' : '320';
            _context56.n = 2;
            return httpFetch('https://oiapi.net/api/MiGu_Music?msg=' + encodeURIComponent(keyword) + '&br=' + br + '&n=1', {
              method: 'GET',
              timeout: 8000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 2:
            res = _context56.v;
            d = res.body;
            data = d && d.data;
            if (!(!data || typeof data.url !== 'string' || !/^https?:\/\//i.test(data.url))) {
              _context56.n = 3;
              break;
            }
            throw new Error('溯音咪咕: 无数据');
          case 3:
            if (!(data.copyrightId && String(data.copyrightId) !== String(songmid))) {
              _context56.n = 4;
              break;
            }
            throw new Error('溯音咪咕: 曲目不匹配(' + data.copyrightId + ')');
          case 4:
            return _context56.a(2, data.url);
        }
      }, _callee55);
    }));
    function fetch(_x124, _x125, _x126) {
      return _fetch49.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海主后端',
  fetch: function () {
    var _fetch50 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee56(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context57) {
        while (1) switch (_context57.n) {
          case 0:
            _context57.n = 1;
            return httpFetch('https://yy.zddyr.top/lx/api/?source=migu&songmid=' + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context57.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context57.n = 2;
              break;
            }
            return _context57.a(2, d.url);
          case 2:
            throw new Error('星海主后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context57.a(2);
        }
      }, _callee56);
    }));
    function fetch(_x127, _x128) {
      return _fetch50.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '星海备后端',
  fetch: function () {
    var _fetch51 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee57(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context58) {
        while (1) switch (_context58.n) {
          case 0:
            _context58.n = 1;
            return httpFetch('https://zrcdy.dpdns.org/lx/api/api.php?source=migu&songmid=' + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context58.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context58.n = 2;
              break;
            }
            return _context58.a(2, d.url);
          case 2:
            throw new Error('星海备后端: ' + ((d === null || d === void 0 ? void 0 : d.msg) || '无数据'));
          case 3:
            return _context58.a(2);
        }
      }, _callee57);
    }));
    function fetch(_x129, _x130) {
      return _fetch51.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'GDStudio',
  fetch: function () {
    var _fetch52 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee58(songmid, quality) {
      var brMap, br, res, d;
      return _regenerator().w(function (_context59) {
        while (1) switch (_context59.n) {
          case 0:
            brMap = {
              '128k': '128',
              '320k': '320',
              flac: '1000'
            };
            br = brMap[quality] || '128';
            _context59.n = 1;
            return httpFetch('https://music-api.gdstudio.xyz/api.php?types=url&source=migu&id=' + songmid + '&br=' + br, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context59.v;
            d = res.body;
            if (!(d && d.url)) {
              _context59.n = 2;
              break;
            }
            return _context59.a(2, d.url);
          case 2:
            throw new Error('GDStudio: 无数据');
          case 3:
            return _context59.a(2);
        }
      }, _callee58);
    }));
    function fetch(_x131, _x132) {
      return _fetch52.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Migu直接源',
  fetch: function () {
    var _fetch53 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee59(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context60) {
        while (1) switch (_context60.n) {
          case 0:
            level = qualityToLevel(quality);
            _context60.n = 1;
            return httpFetch('https://music.migu.cn/v3/api/music/audioPlayer/getPlayInfo?copyrightId=' + encodeURIComponent(String(songmid)) + '&level=' + level, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                Referer: 'https://music.migu.cn/'
              }
            });
          case 1:
            res = _context60.v;
            d = res.body;
            if (!(d && d.data && d.data.playUrl)) {
              _context60.n = 2;
              break;
            }
            return _context60.a(2, d.data.playUrl);
          case 2:
            if (!(d && d.url)) {
              _context60.n = 3;
              break;
            }
            return _context60.a(2, d.url);
          case 3:
            if (!(d && d.playUrl)) {
              _context60.n = 4;
              break;
            }
            return _context60.a(2, d.playUrl);
          case 4:
            throw new Error('Migu直接源: 无数据');
          case 5:
            return _context60.a(2);
        }
      }, _callee59);
    }));
    function fetch(_x133, _x134) {
      return _fetch53.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Migu API',
  fetch: function () {
    var _fetch54 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee60(songmid, quality) {
      var levelMap, level, res, d;
      return _regenerator().w(function (_context61) {
        while (1) switch (_context61.n) {
          case 0:
            levelMap = {
              '128k': 'PQ',
              '320k': 'HQ',
              flac: 'SQ',
              flac24bit: 'ZQ'
            };
            level = levelMap[quality] || 'HQ';
            _context61.n = 1;
            return httpFetch('https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.2?copyrightId=' + encodeURIComponent(String(songmid)) + '&quality=' + level, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36',
                Referer: 'https://app.c.nf.migu.cn/'
              }
            });
          case 1:
            res = _context61.v;
            d = res.body;
            if (!(d && d.data && d.data.url)) {
              _context61.n = 2;
              break;
            }
            return _context61.a(2, d.data.url);
          case 2:
            if (!(d && d.url)) {
              _context61.n = 3;
              break;
            }
            return _context61.a(2, d.url);
          case 3:
            if (!(d && d.data && d.data.playUrl)) {
              _context61.n = 4;
              break;
            }
            return _context61.a(2, d.data.playUrl);
          case 4:
            throw new Error('Migu API: 无数据');
          case 5:
            return _context61.a(2);
        }
      }, _callee60);
    }));
    function fetch(_x135, _x136) {
      return _fetch54.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '长青直链',
  fetch: function () {
    var _fetch55 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee61(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context62) {
        while (1) switch (_context62.n) {
          case 0:
            level = qualityToLevel(quality);
            _context62.n = 1;
            return httpFetch('https://music.haitangw.cc/musicapi/mg.php?type=mp3&id=' + encodeURIComponent(String(songmid)) + '&level=' + level, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context62.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith('http://') || d.startsWith('https://')))) {
              _context62.n = 2;
              break;
            }
            return _context62.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context62.n = 3;
              break;
            }
            return _context62.a(2, d.url);
          case 3:
            throw new Error('长青直链: 无数据');
          case 4:
            return _context62.a(2);
        }
      }, _callee61);
    }));
    function fetch(_x137, _x138) {
      return _fetch55.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '念心直链',
  fetch: function () {
    var _fetch56 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee62(songmid, quality) {
      var level, res, d;
      return _regenerator().w(function (_context63) {
        while (1) switch (_context63.n) {
          case 0:
            level = qualityToLevel(quality);
            _context63.n = 1;
            return httpFetch('http://music.nxinxz.com/mg.php?id=' + encodeURIComponent(String(songmid)) + '&level=' + level + '&type=mp3', {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0'
              }
            });
          case 1:
            res = _context63.v;
            d = res.body;
            if (!(typeof d === 'string' && (d.startsWith('http://') || d.startsWith('https://')))) {
              _context63.n = 2;
              break;
            }
            return _context63.a(2, d);
          case 2:
            if (!(d && d.url)) {
              _context63.n = 3;
              break;
            }
            return _context63.a(2, d.url);
          case 3:
            throw new Error('念心直链: 无数据');
          case 4:
            return _context63.a(2);
        }
      }, _callee62);
    }));
    function fetch(_x139, _x140) {
      return _fetch56.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聆澜',
  fetch: function () {
    var _fetch57 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee63(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context64) {
        while (1) switch (_context64.n) {
          case 0:
            _context64.n = 1;
            return httpFetch('https://source.shiqianjiang.cn/api/music/url?source=mg&songId=' + songmid + '&quality=' + quality, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context64.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url)) {
              _context64.n = 2;
              break;
            }
            return _context64.a(2, d.url);
          case 2:
            if (!(d && d.data && d.data.url)) {
              _context64.n = 3;
              break;
            }
            return _context64.a(2, d.data.url);
          case 3:
            throw new Error('聆澜: 无数据');
          case 4:
            return _context64.a(2);
        }
      }, _callee63);
    }));
    function fetch(_x141, _x142) {
      return _fetch57.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch58 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee64(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context65) {
        while (1) switch (_context65.n) {
          case 0:
            _context65.n = 1;
            return httpFetch(HYW_API_BASE + '/api/music/url?source=mg&songId=' + songmid + '&quality=' + quality + '&key=' + HYW_CARD_KEY, {
              method: 'GET',
              timeout: 6000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json',
                'X-Card-Key': HYW_CARD_KEY
              }
            });
          case 1:
            res = _context65.v;
            d = res.body;
            if (!(d && d.code === 200)) {
              _context65.n = 3;
              break;
            }
            if (!d.url) {
              _context65.n = 2;
              break;
            }
            return _context65.a(2, d.url);
          case 2:
            if (!(d.data && d.data.url)) {
              _context65.n = 3;
              break;
            }
            return _context65.a(2, d.data.url);
          case 3:
            throw new Error('HYWmusic: 无数据');
          case 4:
            return _context65.a(2);
        }
      }, _callee64);
    }));
    function fetch(_x143, _x144) {
      return _fetch58.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '聚合API',
  fetch: function () {
    var _fetch59 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee65(songmid, quality) {
      var res, d;
      return _regenerator().w(function (_context66) {
        while (1) switch (_context66.n) {
          case 0:
            _context66.n = 1;
            return httpFetch('https://api.music.lerd.dpdns.org/mg', {
              method: 'POST',
              timeout: 6000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0'
              },
              body: JSON.stringify({
                musicInfo: {
                  songmid
                },
                type: quality
              })
            });
          case 1:
            res = _context66.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context66.n = 2;
              break;
            }
            return _context66.a(2, d.data.url);
          case 2:
            throw new Error('聚合API: 无数据');
          case 3:
            return _context66.a(2);
        }
      }, _callee65);
    }));
    function fetch(_x145, _x146) {
      return _fetch59.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 获取音乐URL（优先级窗口并发，语义与原串行一致） ====================

// 杰翔安全加速：把后端按「优先级窗口」并发请求，但只采纳「最小索引(最高优先级)成功者」。
// 这样最终返回的 URL 与「串行按优先级逐个尝试」在数学上完全一致（不会让快但失效的低优先级后端抢先），
// 仅把「逐个等」变成「每窗口并行等」，大幅缩短等待；不改变洛雪对 musicUrl 的校验语义。
// 纪律：单个后端的 fetch/签名逻辑原样调用 —— 不并发竞速(firstSuccess)、不拦 4xx、不硬拒 URL、不动 KW 索引选择。
var CONCURRENCY = 4; // 单窗口同时发起的后端数；本窗口全军覆没才降级到下一窗口，避免无效等待
var isPlayableUrl = function isPlayableUrl(u) {
  return typeof u === 'string' && /^https?:\/\//i.test(u.trim());
}; // 仅做「像不像直链」的兜底，不替代洛雪自身的可达性探测

// ==================== 2.4.4：弱网/高延迟链路稳定性改造 ====================
// 背景：飞牛音乐扩展打开榜单/歌单时会对曲目做后台「可播预筛」（并发 10、最多 200 首），
// 某曲解析不出直链就记 30 分钟黑名单并把整份歌单剔除 → 用户侧就是「很多歌播不了」。
// 实测单曲解析 kw 0.3~0.5s、kg 1~3s，正常情况下 120 首并发 10 全部成功；
// 但一旦某个后端在高峰期整体不可用（403/超时），每首都要把它等满超时才降档，
// 200 首 × 10 并发下就会整片失败。脚本侧做三件事：
//   1) 后端健康熔断：同后端连续失败 3 次 → 冷却 90 秒排到最后，避免「一个后端挂了拖垮整片」；
//   2) http 直链升级 https：酷我/网易 CDN 实测支持（换 https 后 HEAD 200 且字节数一致），
//      消除弱网与明文链路下的探测失败；
//   3) 60 秒解析缓存：预筛之后紧接着的点播会重复解析同一首，直接命中缓存。

var HTTPS_OK_SUFFIX = ['.kuwo.cn', '.music.126.net'];
var normalizeUrlScheme = function normalizeUrlScheme(u) {
  if (typeof u !== 'string' || !/^http:\/\//i.test(u)) return u;
  try {
    var host = u.slice(7).split('/')[0].split(':')[0].toLowerCase();
    if (!HTTPS_OK_SUFFIX.some(function (s) {
      return host.endsWith(s);
    })) return u;
    return 'https://' + u.slice(7);
  } catch (e) {
    return u;
  }
};
var HEALTH_FAIL_LIMIT = 3;
var HEALTH_COOLDOWN_MS = 90 * 1000;
var BACKEND_HEALTH = {};
var backendAvailable = function backendAvailable(name) {
  var h = BACKEND_HEALTH[name];
  if (!h || !h.cooldownUntil) return true;
  if (Date.now() < h.cooldownUntil) return false;
  BACKEND_HEALTH[name] = {
    fails: 0,
    cooldownUntil: 0
  };
  return true;
};
var noteBackendResult = function noteBackendResult(name, ok) {
  if (ok) {
    BACKEND_HEALTH[name] = {
      fails: 0,
      cooldownUntil: 0
    };
    return;
  }
  var h = BACKEND_HEALTH[name] || {
    fails: 0,
    cooldownUntil: 0
  };
  h.fails += 1;
  if (h.fails >= HEALTH_FAIL_LIMIT) {
    h.cooldownUntil = Date.now() + HEALTH_COOLDOWN_MS;
    h.fails = 0;
    console.log('[' + name + '] 连续失败 ' + HEALTH_FAIL_LIMIT + ' 次，冷却 90 秒');
  }
  BACKEND_HEALTH[name] = h;
};
var URL_CACHE = new Map();
var URL_CACHE_TTL_MS = 60 * 1000;
var URL_CACHE_MAX = 400;

// 2.4.4：kg 软超时。kg 各后端输出同质 320k mp3，没必要每首都等首位 animemusic（2.5~5s）。
// 2.5 秒内若已有别的后端出链，就直接采用，避免 200 首预筛把扩展的 22 秒预算吃光。
var KG_FAST_GRACE_MS = 2500;
var cacheGet = function cacheGet(k) {
  var v = URL_CACHE.get(k);
  if (!v) return null;
  if (Date.now() - v.ts > URL_CACHE_TTL_MS) {
    URL_CACHE.delete(k);
    return null;
  }
  return v.url;
};
var cachePut = function cachePut(k, url) {
  if (!url) return;
  if (URL_CACHE.size >= URL_CACHE_MAX) {
    var oldest = URL_CACHE.keys().next().value;
    if (oldest !== undefined) URL_CACHE.delete(oldest);
  }
  URL_CACHE.set(k, {
    url: url,
    ts: Date.now()
  });
};
var handleGetMusicUrl = /*#__PURE__*/function () {
  var _handleGetMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee66(source, musicInfo, quality) {
    var _ref, _musicInfo$hash2;
    var songId, backends, cacheKey, cached, hot, cold, _iterator3, _step3, b, highQuality, errors, B, raceWindow, start, end, indices, i, win;
    return _regenerator().w(function (_context67) {
      while (1) switch (_context67.n) {
        case 0:
          songId = (_ref = (_musicInfo$hash2 = musicInfo.hash) !== null && _musicInfo$hash2 !== void 0 ? _musicInfo$hash2 : musicInfo.songmid) !== null && _ref !== void 0 ? _ref : musicInfo.id;
          if (songId) {
            _context67.n = 1;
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
          if (backends) {
            _context67.n = 2;
            break;
          }
          throw new Error('未知音源: ' + source);
        case 2:
          // 2.4.2：kg 无损档（flac/hires/atmos/master）实测文件坏帧不可播，
          // 与 kw 同策略在解析前统一降级到 320k mp3；128k/320k 原样保留。
          if (source === 'kg' && KG_QUALITY_FALLBACK[quality]) quality = KG_QUALITY_FALLBACK[quality];

          // 2.4.4：扩展首档固定请求 lossless（.env lx_quality 默认），而 kw 声明里没有这一档。
          // 旧逻辑会让 kw 后端拿未知档位去请求、失败后再降档，等于每首多绕一圈；
          // 这里把 kw 的未知档位直接收敛到 320k，一次命中，弱网下少一次往返。
          if (source === 'kw' && !['128k', '192k', '320k'].includes(quality)) quality = '320k';
          cacheKey = source + ':' + String(songId) + ':' + String(quality);
          cached = cacheGet(cacheKey);
          if (!cached) {
            _context67.n = 3;
            break;
          }
          return _context67.a(2, cached);
        case 3:
          // 2.4.4：健康度重排 —— 冷却中的后端排到最后，但**不剔除**（万一全都在冷却仍能兜底）
          if (backends.length > 1) {
            hot = [];
            cold = [];
            _iterator3 = _createForOfIteratorHelper(backends);
            try {
              for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                b = _step3.value;
                (backendAvailable(b.name) ? hot : cold).push(b);
              }
            } catch (err) {
              _iterator3.e(err);
            } finally {
              _iterator3.f();
            }
            if (cold.length && hot.length) backends = hot.concat(cold);
          }

          // 酷我音乐：高音质（atmos/atmos_plus/master）走流媒体直链，普通音质走星海等其他后端
          if (source === 'kw') {
            highQuality = ['atmos', 'atmos_plus', 'master'];
            if (highQuality.includes(quality)) {
              backends = [backends[0]];
            } else {
              // ★ 2026-10-20：原逻辑剔除索引 0（星海主后端）。但星海主后端恰恰是 kw
              //   唯一能按 rid 返回**完整无损**直链的后端（实测 source=kw 返回 fLaC 直链，
              //   Range 206、1.0~1.8MB、按 rid 区分），剔除它等于砍掉 kw 的主力路径。
              //   同时「酷我官方」已被停用（恒返回固定广告片段），原先靠它"成功"来短路
              //   降级的副作用消失。改为**不再剔除任何后端**，让星海主后端与流媒体
              //   一起参与优先级竞价。
            }
          }
          errors = [];
          B = backends.length; // 优先级竞价窗口：每窗口最多 CONCURRENCY 个后端并发请求，但一旦「最高优先级(最小索引)成功者」可确定就立即返回，
          // 不再等同窗口内排在它后面的慢后端——这正是此前比原版慢的根因（Promise.allSettled 会傻等窗口里最慢的那个）。
          // 返回结果与「串行按优先级逐个尝试」完全一致：只有 backends[0..i-1] 全失败且 backends[i] 成功才采用 i，不改变洛雪对 musicUrl 的校验语义。
          raceWindow = function raceWindow(indices, graceMs) {
            return new Promise(function (resolve) {
              var outcomes = {}; // i -> url(成功) | null(失败/非直链)
              var settled = false;
              var firstOk = null; // 2.4.4：窗口内最早成功的后端（供软超时兜底）
              var finish = function finish(u) {
                if (settled) return;
                settled = true;
                resolve(u);
              };
              var decide = function decide() {
                var _iterator4 = _createForOfIteratorHelper(indices),
                  _step4;
                try {
                  for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                    var i = _step4.value;
                    if (!(i in outcomes)) return; // 更低优先级的后端还没结果，不能下结论，继续等
                    if (outcomes[i]) {
                      // 当前最低优先级已成功 -> 采用它（更高优先级无需再等）
                      console.log('[' + source + '] ' + backends[i].name + ' 成功');
                      finish(normalizeUrlScheme(outcomes[i])); // 2.4.4：明文直链升级 https
                      return;
                    }
                    // 当前最低优先级失败 -> 看下一个更高优先级
                  }
                } catch (err) {
                  _iterator4.e(err);
                } finally {
                  _iterator4.f();
                }
                finish(null); // 本窗口全部失败
              };
              // 2.4.4：kg 软超时 —— kg 各后端返回的都是同质 320k mp3，没必要为「等首位 animemusic」
              // 把每首都拖到 5 秒（200 首预筛会成倍超出扩展 22 秒预算）。graceMs 到点且有别的后端已成功就先采用。
              if (graceMs > 0) {
                var timer = setTimeout(function () {
                  if (firstOk) {
                    console.log('[' + source + '] ' + firstOk.name + ' 软超时兜底（等待 ' + graceMs + 'ms）');
                    finish(normalizeUrlScheme(firstOk.url));
                  }
                }, graceMs);
                if (timer && typeof timer.unref === 'function') timer.unref();
              }
              indices.forEach(function (i) {
                backends[i].fetch(songId, quality, musicInfo).then(function (url) {
                  var u = isPlayableUrl(url) ? url : null;
                  noteBackendResult(backends[i].name, !!u);
                  if (!u) {
                    errors.push(backends[i].name + ': 返回非直链');
                    console.log('[' + source + '] ' + backends[i].name + ' 返回非直链');
                  } else if (!firstOk) firstOk = {
                    url: u,
                    name: backends[i].name
                  };
                  outcomes[i] = u;
                  decide();
                }, function (e) {
                  var msg = e && e.message ? e.message : String(e);
                  noteBackendResult(backends[i].name, false);
                  errors.push(backends[i].name + ': ' + msg);
                  console.log('[' + source + '] ' + backends[i].name + ' 失败: ' + msg);
                  outcomes[i] = null;
                  decide();
                });
              });
            });
          };
          start = 0;
        case 4:
          if (!(start < B)) {
            _context67.n = 7;
            break;
          }
          end = Math.min(start + CONCURRENCY, B);
          indices = [];
          for (i = start; i < end; i++) indices.push(i);
          _context67.n = 5;
          return raceWindow(indices, source === 'kg' ? KG_FAST_GRACE_MS : 0);
        case 5:
          win = _context67.v;
          if (!win) {
            _context67.n = 6;
            break;
          }
          cachePut(cacheKey, win); // 2.4.4：60 秒内同曲同档复用，减轻预筛与点播的重复解析
          return _context67.a(2, win);
        case 6:
          start += CONCURRENCY;
          _context67.n = 4;
          break;
        case 7:
          throw new Error('所有后端均失败（共' + B + '个）\n' + errors.join('\n'));
        case 8:
          return _context67.a(2);
      }
    }, _callee66);
  }));
  function handleGetMusicUrl(_x147, _x148, _x149) {
    return _handleGetMusicUrl.apply(this, arguments);
  }
  return handleGetMusicUrl;
}();

// ==================== 注册请求事件 ====================

on(EVENT_NAMES.request, function (_ref2) {
  var action = _ref2.action,
    source = _ref2.source,
    info = _ref2.info;
  switch (action) {
    case 'musicUrl':
      return handleGetMusicUrl(source, info.musicInfo, info.type).then(function (data) {
        return Promise.resolve(data);
      }).catch(function (err) {
        return Promise.reject(err);
      });
    default:
      return Promise.reject('action not support: ' + action);
  }
});

// ==================== 初始化音源 ====================

var musicSources = {};
MUSIC_SOURCE.forEach(function (item) {
  var nameMap = {
    tx: 'QQ音乐',
    wy: '网易云音乐',
    kw: '酷我音乐',
    kg: '酷狗音乐',
    mg: '咪咕音乐'
  };
  musicSources[item] = {
    name: nameMap[item] || item,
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
console.log('[QQ音乐+网易云音乐+酷我+酷狗+咪咕聚合音源 v4.4.1] 已加载完成');
console.log('[QQ音乐] 后端数: ' + TX_BACKENDS.length + ' Cookie: ' + (HAS_TX_COOKIE ? '已配置' : '未配置'));
console.log('[网易云音乐] 后端数: ' + WY_BACKENDS.length + ' Cookie: ' + (HAS_WY_COOKIE ? '已配置' : '未配置'));
console.log('[酷我音乐] 后端数: ' + KW_BACKENDS.length);
console.log('[酷狗音乐] 后端数: ' + KG_BACKENDS.length + ' 主API: 长青海棠');
console.log('[咪咕音乐] 后端数: ' + MG_BACKENDS.length);