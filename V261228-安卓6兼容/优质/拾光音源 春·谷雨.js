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
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/**
 * @name 拾光音源
 * @description 聚合五平台与 MF 转 LX 上游的自定义音源（春·谷雨版）｜拾った光を、歌に還す。
 * @version 春·谷雨
 * @author 栀夏
 * @homepage https://github.com/Miao-moe/Lumen-Music-Source
 * @tx_cookie null
 * @wy_cookie null
 * @hyw_key null
 * @canxiang_token null
 * @wanfeng_key null
 * @yunmge_token null
 * @apizero_key null
 * @migu_wen_key null
 * @changelog
 *   - 春·谷雨 QQ 直链修复与多端插件（2026-12-20）：
 *     1) 新增「落月直链」QQ 后端（api.vkeys.cn/music/tencent/song/link），实测《晴天》
 *        VIP 四档均可播：128k 4,317,292 字节、320k 10,792,943 字节、FLAC 55,397,039 字节、
 *        AI00 母带 186,980,254 字节，Range 206 与文件头（ID3/fLaC）全部校验通过；
 *     2) 该接口会因账号风控返回 110001，按「目标档 → 邻近档」逐档重试，并丢弃 RS01/RS02
 *        试听片段；原 /v2/music/tencent/geturl 接口对 VIP 只回试听，降为兜底并保留过滤；
 *     3) 依据 copws/qq-music-api 与 cnblogs 抓包，新增免登录 vkey（req_1、guid、
 *        loginflag=1）变体，作为无 Cookie 时的官方兜底；
 *     4) 数字 songId 转换改用 c.y.qq.com 搜索接口，不再依赖时好时坏的 ws.suol.cc；
 *     5) 项目更名为拾光音源，作者栀夏；主脚本更名为 lumen.js（旧名 coconut.js 保留同步副本，
 *        老订阅仍可用）。新增 MusicFree 插件 lumen.mf.js 与澜音 v3 插件 lumen.ceru.js。
 *   - 春·清明 Walnut 移动端 QQ 播放适配（2026-12-05）：
 *     1) 根据 WalnutBai/lx-lxwalnut-music-mobile 源码，新增 master/atmos_plus/atmos/hires
 *        请求档识别并映射母带优先链；保留标准 LX flac24bit，未知档不再直接掉到 128k。
 *     2) 补齐 Z·QQ 数字 songId 搜索转换 songmid/strMediaMid，兼容 meta 嵌套、tx_ 前缀和
 *        strMediaMid 缺省；MF·Z 搜索与取链接口均改为 HTTPS。
 *     3) Walnut 主流程默认 8 秒超时，脚本总预算从 9.5 秒降到 7 秒，给桥接和播放器留出余量。
 *     4) 使用客户端同款 Android UA 验证免费/VIP/纯数字 ID：Range 206、文件签名正确、
 *        ffprobe 可解码且时长完整；master/atmos_plus/atmos/hires 与标准四档均通过。
 *   - 春·春分 全平台母带优先与 QQ VIP 修复（2026-12-05）：
 *     1) 最高档统一按 Master → Hi-Res/臻品 → Lossless 尝试；新增 Thomas 网易
 *        wy_song_kw 母带后端，《海阔天空》超清母带实测 181,756,578 字节；
 *        网易官方与酷我/酷狗 Thomas 均按 jymaster/hires/lossless 逐级尝试。
 *     2) QQ vkeys 前置，修正 128/320/SQ/最高档代码并统一 HTTPS；16 为 AI 人声消音，已移除。
 *        实测 VIP《一笑倾城》128k/320k/FLAC/臻品全景声四档均取得完整直链。
 *     3) QQ 官方登录请求从 @tx_cookie 提取 uin/loginType，避免 Cookie 与空 uin 不一致；
 *        母带/VIP 可用范围仍取决于上游歌曲和账号权限。
 *     4) 上游静默返回 M500/M800 等有损文件时，不再冒充母带或无损；脚本固定命名 coconut.js。
 *   - 春·惊蛰 MF 转 LX 与结构优化（2026-12-05）：
 *     1) 移植并实测五个 MF 上游：Z·QQ、Thomas·酷我/酷狗、咪咕 PC、温·咪咕；
 *        仅移植 getMediaSource 所需逻辑，不依赖 axios、不远程执行插件代码。
 *     2) 修复 QQ 官方文件名的 mediaMid 误用，修复酷狗 v5 key 签名参数；
 *        新增统一后端注册表，URL 缓存从 6 小时缩短至 15 分钟，避免签名过期。
 *     3) 增加完整降音质链、单后端硬超时与同请求故障路由跳过；内容缺失、
 *        未配置或无权限不再触发全局冷却，避免一首 VIP 歌曲拖垮整个后端。
 *     4) 全局过滤 QQ RS 试听片段；咪咕 PC 按 MF 原逻辑转换 PQ/HQ/SQ/ZQ24 路径。
 *   - 春·雨水 兜底链重写（2026-11-21）：
 *     1) 废除首两后端并发竞速（promiseAny），改为严格按实测可用性排序的顺序兜底——
 *        竞速会把最慢后端的超时叠加进每次取链，导致超过播放器取链窗口而「测试接口失败」；
 *     2) 实测可用后端前置（酷我手机版/官方、网易云官方 EAPI、gdstudio、ikun、酷狗v5签名），
 *        需要填 API/Token 的后端（@apizero_key/@yunmge_token/@hyw_key 等）统一放到队尾；
 *     3) 新增日志输出系统：时间戳+级别+平台标签，环形缓冲最近 300 条，控制台实时输出，
 *        在脚本控制台执行 __coconutLog.dump() 可导出全部日志；
 *     4) 新增失败冷却机制：某后端失败后 10 分钟内自动跳过（全部冷却时忽略冷却照常尝试），
 *        避免每次播放都重复撞死接口；
 *     5) 新增单次请求 9.5 秒时间预算，超预算立即返回已收集的错误摘要，不再无限拖长；
 *     6) 音质降级链简化为「请求音质 → 128k」两轮，减少无效重试；
 *     7) 实测下线后端清理：念心(nxinxz)系列 404、晚风(nonebot)路由 404、远梦(mmp)停服、
 *        长青海棠停止服务、星海(zddyr)失联、笒鬼鬼 Cloudflare 521、ygking/HelloWorld/apibyte 失联、
 *        旧版 FishAPI 签名接口无响应、酷我流媒体服务器音质参数已变更（直链无法校验，移除）；
 *     8) HYWmusic 内置卡密已失效（401 卡密不存在），改为 @hyw_key 用户填写；残像支持
 *        @canxiang_token 覆盖；云萌阁内置 token 实测仍有效；
 *     9) 来源顺序调整为 网易、酷我、QQ、酷狗、咪咕（可用源优先显示）。
 *   - 春·立春 椰子音源首版（由 新星澜音乐源 v0.0.14 改版而来，原项目 Miao-moe/Stellarwave-Music-Source，
 *     原作者 曦&無名&云汀（Miao-moe）；版本号采用「季·节气」制，自二十四节气之首「立春」起）。
 *   - 配置项说明：@tx_cookie / @wy_cookie 为可选平台 Cookie（解锁高音质，按账号权限）；
 *     @hyw_key（HYWmusic 卡密）/ @canxiang_token（残像 API）/ @wanfeng_key / @yunmge_token /
 *     @apizero_key 填写后优先使用你的密钥，不填写则使用内置加密默认值（若有）；这些后端
 *     均排在实测可用后端之后，不填写也不影响主力链路。咪咕官方接口与自建 H5 v2.4 的
 *     token/防爬头均为内置固定配置，不需要用户填写。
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

// ==================== 基础工具 ====================
var httpFetch = function httpFetch(url) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return new Promise(function (resolve, reject) {
    request(url, options, function (err, resp) {
      if (err) return reject(err);
      var body = resp.body;
      if (typeof body === 'string') {
        try {
          body = JSON.parse(body);
        } catch (e) {/* 保留原始字符串 */}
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
var objToForm = function objToForm(obj) {
  return Object.keys(obj || {}).map(function (k) {
    return encodeURIComponent(k) + '=' + encodeURIComponent(obj[k]);
  }).join('&');
};

// ==================== 密钥保险库 ====================
// 设计约定（勿改逻辑）：脚本正文全部明文可读，只有 API 密钥/Token 不以明文出现，
// 统一以「XOR(VAULT_SEED) + Base64」形式存放在 KEY_VAULT，运行时由 unlockKey 还原。
// 注意：该方案用于避免密钥被扫描工具直接命中，属于混淆存储，无法对抗刻意逆向。
var VAULT_SEED = 'StellarWave@2026#vault';
var B64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
var b64Decode = function b64Decode(str) {
  var clean = String(str || '').replace(/=+$/, '');
  var bytes = [];
  var bits = 0;
  var acc = 0;
  for (var i = 0; i < clean.length; i++) {
    var idx = B64_ALPHABET.indexOf(clean.charAt(i));
    if (idx < 0) continue;
    acc = acc << 6 | idx;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      bytes.push(acc >> bits & 0xff);
    }
  }
  return bytes;
};
var unlockKey = function unlockKey(packed) {
  var bytes = b64Decode(packed);
  var out = '';
  for (var i = 0; i < bytes.length; i++) {
    out += String.fromCharCode(bytes[i] ^ VAULT_SEED.charCodeAt(i % VAULT_SEED.length));
  }
  return out;
};
var KEY_VAULT = {
  wanfeng: 'ZRdXXFhXR29YTwd0BgMFVxFOVBAOTGZEVl1eBRE0BEc=',
  // 晚风 API 默认密钥
  yunmge: 'MgQMQVwHRjRYTlJ0AFVRUxNGAkMPQmsWVQ4NB0M0UkRVcQZTUFUWFQVHXhVgQVVeCgRLbg==',
  // 云萌阁默认 token
  miguToken: 'GBsLCQcOOzsOAAA5XUVyBBNEV1tCWn1aXFVBPg==',
  // 自建咪咕 H5 v2.4 token
  miguKoneko: 'GhgKGgkYHSI=',
  // 固定防爬 header: Koneko
  miguYnx: 'GhgKGgkYHSI=',
  // 固定防爬 header: ynx
  miguDes: 'YURXWiUNHSEEDwo1e0dTWFdPWDwYUyAnKiMjLj0kERMGKVNc',
  // 固定防爬 header: des
  miguWen: 'ZUQHXFhQQTJSE1VwU1VRVEdDV0dZQzVCVQlUUUEyUUQ=',
  // 温·咪咕公共接口 key
  canxiang: 'MBULFAUAHDA+AgorV15tBBNEVw==',
  // 残像 API token
  miguAppToken: 'a0BdWFxQQmdRR1Z0AgICBhZOVEdYQGZNVlhYJEdjVUdWcAcCBHcXT1JHWUVkNVBZX1VGE1Y3UHYGAwZzFkNVQF9GZ0RTVFtVRWNWRlYBAHYAcBRGV0RbR2RHUlxaJ0VlVkJXBQR0BA8VQVZAXjFlR1MpXidEElJGVnABAAEHETBVRVpGYE1WWlpTQWBXQFZ0AQIEBRBAUkdaQGBAVlxfWEFiUk9WcwQGBAAVQlJGX0JlQFZYX1BBblJPVnkBAAEFEEZRRlxEY0BVXlVZNxYnNFV0AgACABBEUkdfRGBEVl5fVUJiUUZUdgZ0BgEWT1JAWTVnQFNfW1lGE1JEUQUECAZzF0JVTF9GZzJQW1lXRBVVM1BxdHYCBhFGVkxZRmVHJ1UtUkFkIEJQeAJ1AwVnMlYzXkxrRlUtVCNLYFlOI3MCAAQEZUBRR1kyEkRdLipQQhQiQyR4c3ECAg==',
  // 咪咕官方 listen-url v2.4 设备 token
  miguAversionid: 'FzJcWFRYSm5YRSR1cwIKdxVCWENUNWoyIVwtJTNnVkJccwsHCgEbNCJGVTAXQycvWlkxYllCJHFwcXNwYE9XMC9BakddKFQlShIlRyR0CwALAho3WTNVMRFCXVxVWEVlWEAhBnYAdgUaRyVDLTYRN1NVVVNKFiVGJ3UFdAsPFEFYNi9MEUxdLyglNxQkM115BAIKcBtPIERURmQxXFRaJ0tjWEFdAXYDCwRiQSBHVUVlNVxeVCAzY1lBXXELCQUBGjU=' // 咪咕官方 listen-url v2.4 aversionid
};

// ==================== 头部配置解析（用户填写优先，默认值兜底） ====================
var currentScript = currentScriptInfo ? currentScriptInfo.rawScript : typeof document !== 'undefined' ? document.currentScript ? document.currentScript.textContent : '' : '';
var parseHeader = function parseHeader(str) {
  var comment = /^\/\*\*(?:.|\n)+?\*\//.exec(str);
  var source = comment ? comment[0] : String(str || '');
  var result = {};
  var pairs = [{
    key: 'tx_cookie',
    regex: /\*\s*@tx_cookie\s+(.+)/
  }, {
    key: 'wy_cookie',
    regex: /\*\s*@wy_cookie\s+(.+)/
  }, {
    key: 'hyw_key',
    regex: /\*\s*@hyw_key\s+(.+)/
  }, {
    key: 'canxiang_token',
    regex: /\*\s*@canxiang_token\s+(.+)/
  }, {
    key: 'wanfeng_key',
    regex: /\*\s*@wanfeng_key\s+(.+)/
  }, {
    key: 'yunmge_token',
    regex: /\*\s*@yunmge_token\s+(.+)/
  }, {
    key: 'apizero_key',
    regex: /\*\s*@apizero_key\s+(.+)/
  }, {
    key: 'migu_wen_key',
    regex: /\*\s*@migu_wen_key\s+(.+)/
  }];
  for (var _i = 0, _pairs = pairs; _i < _pairs.length; _i++) {
    var _pairs$_i = _pairs[_i],
      key = _pairs$_i.key,
      regex = _pairs$_i.regex;
    var match = regex.exec(source);
    var val = match ? match[1].trim() : '';
    result[key] = !val || val === 'null' ? '' : val;
  }
  return result;
};
var config = parseHeader(currentScript);
var TX_COOKIE = config.tx_cookie;
var WY_COOKIE = config.wy_cookie;
var HAS_TX_COOKIE = !!TX_COOKIE;
var HAS_WY_COOKIE = !!WY_COOKIE;

// 用户密钥优先，内置加密默认值兜底
var WANFENG_KEY = config.wanfeng_key || unlockKey(KEY_VAULT.wanfeng);
var YUNMGE_TOKEN = config.yunmge_token || unlockKey(KEY_VAULT.yunmge);
var APIZERO_KEY = config.apizero_key || '';
var MIGU_WEN_KEY = config.migu_wen_key || unlockKey(KEY_VAULT.miguWen);

// 自建咪咕 H5 v2.4：维护者固定接口，带固定防爬 headers，不需要用户填写（v0.0.12 约定）
var MIGU_H5V24_BASE = 'http://111.170.163.118:3037/migu/url/h5v2.4';
var MIGU_H5V24_TOKEN = unlockKey(KEY_VAULT.miguToken);
var MIGU_H5V24_KONEKO = unlockKey(KEY_VAULT.miguKoneko);
var MIGU_H5V24_YNX = unlockKey(KEY_VAULT.miguYnx);
var MIGU_H5V24_DES = unlockKey(KEY_VAULT.miguDes);

// 咪咕官方 listen-url（2026-11-21 实测接口在线；v2.4 内置设备 token 过期时返回软拒，保留兜底）
var MIGU_APP_V24 = 'https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.4';
var MIGU_APP_V22 = 'https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.2';
var MIGU_APP_TOKEN = unlockKey(KEY_VAULT.miguAppToken);
var MIGU_AVERSIONID = unlockKey(KEY_VAULT.miguAversionid);

// 其余密钥（卡密/token 同样只走保险库或用户填写；HYW 内置卡密 2026-11-21 实测 401 失效，
// 春·雨水起改为 @hyw_key 用户填写，不填写则自动跳过该后端）
var HYW_CARD_KEY = config.hyw_key || '';
var CANXIANG_TOKEN = config.canxiang_token || unlockKey(KEY_VAULT.canxiang);
var HYW_API_BASE = 'http://103.79.184.97';

// ==================== 日志输出系统 ====================
// 控制台实时输出（桌面端开发者工具 / 移动端日志页可见），同时保留最近 300 条环形缓冲；
// 在脚本控制台执行 __coconutLog.dump() 导出全部日志，__coconutLog.last(20) 查看最近 20 条。
var LOG_BUFFER_MAX = 300;
var LOG_LEVEL_PAD = {
  debug: 'DEBUG',
  info: 'INFO ',
  warn: 'WARN ',
  error: 'ERROR'
};
var logBuffer = [];
var logStamp = function logStamp() {
  var d = new Date();
  var p2 = function p2(n) {
    return n < 10 ? '0' + n : '' + n;
  };
  var p3 = function p3(n) {
    return n < 10 ? '00' + n : n < 100 ? '0' + n : '' + n;
  };
  return p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()) + '.' + p3(d.getMilliseconds());
};
var pushLog = function pushLog(level, tag, msg) {
  var line = '[拾光 ' + logStamp() + ' ' + LOG_LEVEL_PAD[level] + '][' + tag + '] ' + String(msg);
  logBuffer.push(line);
  if (logBuffer.length > LOG_BUFFER_MAX) logBuffer.shift();
  if (level === 'error') console.error(line);else if (level === 'warn') console.warn(line);else console.log(line);
};
var Logger = {
  debug: function debug(tag, msg) {
    return pushLog('debug', tag, msg);
  },
  info: function info(tag, msg) {
    return pushLog('info', tag, msg);
  },
  warn: function warn(tag, msg) {
    return pushLog('warn', tag, msg);
  },
  error: function error(tag, msg) {
    return pushLog('error', tag, msg);
  },
  dump: function dump() {
    return logBuffer.join('\n');
  },
  last: function last(n) {
    return logBuffer.slice(-(Number(n) || 20)).join('\n');
  }
};
globalThis.__coconutLog = {
  dump: Logger.dump,
  last: Logger.last
};

// ==================== 后端失败冷却 ====================
// 某后端失败后 10 分钟内自动跳过，避免每次播放都重复撞死接口；
// 若某次取链时该平台全部后端都在冷却中，则忽略冷却照常尝试。
var BACKEND_COOLDOWN_MS = 600000;
var backendCooldown = new Map();
var cooldownKey = function cooldownKey(source, name) {
  return source + '/' + name;
};
var markBackendFail = function markBackendFail(source, name, reason) {
  backendCooldown.set(cooldownKey(source, name), {
    at: Date.now(),
    reason: String(reason).slice(0, 120)
  });
};
var clearBackendCooldown = function clearBackendCooldown(source, name) {
  backendCooldown.delete(cooldownKey(source, name));
};
var inBackendCooldown = function inBackendCooldown(source, name) {
  var hit = backendCooldown.get(cooldownKey(source, name));
  if (!hit) return false;
  if (Date.now() - hit.at > BACKEND_COOLDOWN_MS) {
    backendCooldown.delete(cooldownKey(source, name));
    return false;
  }
  return true;
};

// ==================== 音质列表（标准 LX + Walnut 移动端扩展档） ====================
// Walnut 使用 master/atmos_plus/atmos/hires，标准 LX 使用 flac24bit；全部保留，内部统一映射。
var MUSIC_QUALITY = {
  wy: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'],
  kw: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'],
  tx: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'],
  kg: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'],
  mg: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master']
};
var MUSIC_SOURCE = Object.keys(MUSIC_QUALITY);
var LOWEST_QUALITY = '128k';

// ==================== 各平台音质参数映射 ====================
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
    s: 'AI00',
    e: '.flac'
  }
};
var WY_LEVEL_CANDIDATES = {
  '128k': ['standard'],
  '320k': ['exhigh'],
  flac: ['lossless'],
  flac24bit: ['jymaster', 'hires', 'lossless']
};
var KW_BR_MAP = {
  '128k': '128kmp3',
  '320k': '320kmp3',
  flac: '2000kflac',
  flac24bit: '4000kflac'
};
var KW_APIZERO_Q_MAP = {
  '128k': 'h',
  '320k': 'p',
  flac: 'ff',
  flac24bit: 'ff'
};
var KG_LEVEL_MAP = {
  '128k': 'standard',
  '320k': 'exhigh',
  flac: 'lossless',
  flac24bit: 'hires'
};
var MG_TONE_FLAG_MAP = {
  '128k': 'PQ',
  '320k': 'HQ',
  flac: 'SQ',
  flac24bit: 'ZQ'
};
var WY_FISH_BR_MAP = {
  '128k': 128,
  '320k': 320,
  flac: 740,
  flac24bit: 999
};

// ==================== LRU 缓存（15 分钟 / 300 条） ====================
// 网易等签名 URL 约 20 分钟过期，不能按 6 小时缓存，否则重播会拿到失效链接。
var CACHE_TTL_MS = 900000;
var CACHE_MAX_SIZE = 300;
var urlCache = new Map();
var getCachedUrl = function getCachedUrl(key) {
  var entry = urlCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    urlCache.delete(key);
    return null;
  }
  urlCache.delete(key);
  urlCache.set(key, entry); // 刷新 LRU 顺序
  return entry.url;
};
var setCachedUrl = function setCachedUrl(key, url) {
  if (urlCache.has(key)) urlCache.delete(key);
  urlCache.set(key, {
    url,
    timestamp: Date.now()
  });
  if (urlCache.size > CACHE_MAX_SIZE) {
    var firstKey = urlCache.keys().next().value;
    urlCache.delete(firstKey);
  }
};
var buildCacheKey = function buildCacheKey(source, songId, quality) {
  return source + '_' + songId + '_' + quality;
};

// ==================== URL 提取与过滤 ====================
var normalizeUrl = function normalizeUrl(url) {
  return typeof url === 'string' ? url.trim().replace(/\\u0026/g, '&') : '';
};
var getUrlHost = function getUrlHost(url) {
  var m = /^https?:\/\/([^/\s?#]+)/i.exec(String(url || ''));
  return m ? m[1].toLowerCase() : '';
};

// 通用字段提取：按候选路径依次取首个有效 URL
var extractUrl = function extractUrl(d, paths) {
  if (!d) return '';
  var _iterator = _createForOfIteratorHelper(paths),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var path = _step.value;
      var cur = d;
      var ok = true;
      var _iterator2 = _createForOfIteratorHelper(path),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var seg = _step2.value;
          if (cur && _typeof(cur) === 'object' && seg in cur) cur = cur[seg];else {
            ok = false;
            break;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      if (ok && typeof cur === 'string' && cur.startsWith('http')) return cur;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return '';
};
var extractAnyPlayableUrl = function extractAnyPlayableUrl(d) {
  return extractUrl(d, [['url'], ['play_url'], ['playUrl'], ['music_url'], ['data'], ['data', 'url'], ['data', 'play_url'], ['data', 'playUrl'], ['data', 'music_url'], ['data', 'data', 'url'], ['data', 'data', 'play_url'], ['result', 'url'], ['result', 'play_url']]);
};

// 酷我部分后端会返回需要 Referer/Cookie 防盗链的地址，LX 播放器无法携带这些头，
// 这里不做绕过，只识别高风险链接并继续尝试其他后端。
var isKuwoHotlinkRiskUrl = function isKuwoHotlinkRiskUrl(url) {
  var u = normalizeUrl(url);
  var host = getUrlHost(u);
  if (!host) return true;
  if (host === 'www.kuwo.cn' || host === 'kuwo.cn' || host === 'mobi.kuwo.cn' || host === 'nmobi.kuwo.cn' || host === 'antiserver.kuwo.cn') return true;
  if (u.includes('/url?') || u.includes('/mobi.s') || u.includes('/anti.s')) return true;
  // bitrate$1 为酷我试听片段标记（flac 请求被降级为 0.18MB mp3 试听）
  if (u.includes('bitrate$1') || u.includes('bitrate$0')) return true;
  if (/防盗链|盗链|forbidden|unauthorized/i.test(u)) return true;
  return false;
};
var isMiguInvalidUrl = function isMiguInvalidUrl(url) {
  var u = normalizeUrl(url);
  if (!u) return true;
  if (/防盗链|盗链|forbidden|unauthorized|无权限|会员|vip/i.test(u)) return true;
  return false;
};

// QQ 试听片段识别：RS01/RS02 前缀文件为 60 秒试听，不能冒充正曲返回给播放器
var isTxTrialUrl = function isTxTrialUrl(url) {
  var u = normalizeUrl(url);
  if (!u) return false;
  return /\/(RS\d{2})[0-9A-Za-z]+\.(?:mp3|flac|m4a|aac)/i.test(u);
};
var isPlayableUrl = function isPlayableUrl(url) {
  var source = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var u = normalizeUrl(url);
  if (!(u.startsWith('http://') || u.startsWith('https://'))) return false;
  // MF 换源可能跨平台返回 QQ 文件，因此 RS 试听过滤不能只作用于 tx。
  if (isTxTrialUrl(u)) return false;
  if (source === 'kw' && isKuwoHotlinkRiskUrl(u)) return false;
  if (source === 'mg' && isMiguInvalidUrl(u)) return false;
  return true;
};

// ==================== 网易云官方 EAPI 加密 ====================
var aesEncrypt = function aesEncrypt(data, key, iv, mode) {
  if (!version) mode = mode.split('-').pop();
  return utils.crypto.aesEncrypt(data, mode, key, iv);
};
var buf2hex = function buf2hex(buffer) {
  if (version) return utils.buffer.bufToString(buffer, 'hex');
  return _toConsumableArray(new Uint8Array(buffer)).map(function (x) {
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

// ==================== gdstudio 通用（网易已验证可用） ====================
// 公开接口：GET https://music-api.gdstudio.xyz/api.php?types=url&source=netease&id=&br=
// 2026-11 实测 source 仅支持 netease；其余平台由其他后端兜底。
var gdstudioNetease = /*#__PURE__*/function () {
  var _gdstudioNetease = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(songmid, quality) {
    var br, res, url;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          br = WY_FISH_BR_MAP[quality];
          if (br) {
            _context.n = 1;
            break;
          }
          throw new Error('gdstudio 不支持的音质');
        case 1:
          _context.n = 2;
          return httpFetch('https://music-api.gdstudio.xyz/api.php?types=url&source=netease&id=' + encodeURIComponent(songmid) + '&br=' + br, {
            method: 'GET',
            timeout: 5000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
              Accept: 'application/json'
            }
          });
        case 2:
          res = _context.v;
          url = normalizeUrl(res.body && res.body.url);
          if (url.startsWith('http')) {
            _context.n = 3;
            break;
          }
          throw new Error('gdstudio: 无数据');
        case 3:
          return _context.a(2, url);
      }
    }, _callee);
  }));
  function gdstudioNetease(_x, _x2) {
    return _gdstudioNetease.apply(this, arguments);
  }
  return gdstudioNetease;
}();

// ==================== HYWmusic 通用公益接口 ====================
// 春·雨水：内置卡密已失效（401 卡密不存在），改为 @hyw_key 用户填写；未填写直接快速失败。
var getHywUrl = /*#__PURE__*/function () {
  var _getHywUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(source, songId, quality) {
    var res, d;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          if (HYW_CARD_KEY) {
            _context2.n = 1;
            break;
          }
          throw new Error('未配置 @hyw_key（HYW 卡密），已跳过');
        case 1:
          _context2.n = 2;
          return httpFetch(HYW_API_BASE + '/api/music/url?source=' + source + '&songId=' + encodeURIComponent(songId) + '&quality=' + encodeURIComponent(quality) + '&key=' + encodeURIComponent(HYW_CARD_KEY), {
            method: 'GET',
            timeout: 5000,
            headers: {
              'User-Agent': 'Mozilla/5.0',
              Accept: 'application/json',
              'X-Card-Key': HYW_CARD_KEY
            }
          });
        case 2:
          res = _context2.v;
          d = res.body;
          if (!(d && d.code === 200)) {
            _context2.n = 4;
            break;
          }
          if (!d.url) {
            _context2.n = 3;
            break;
          }
          return _context2.a(2, d.url);
        case 3:
          if (!(d.data && d.data.url)) {
            _context2.n = 4;
            break;
          }
          return _context2.a(2, d.data.url);
        case 4:
          throw new Error('HYWmusic: ' + (d && (d.message || d.msg) || '无数据'));
        case 5:
          return _context2.a(2);
      }
    }, _callee2);
  }));
  function getHywUrl(_x3, _x4, _x5) {
    return _getHywUrl.apply(this, arguments);
  }
  return getHywUrl;
}();

// ==================== MusicFree → LX 适配层 ====================
// 仅移植各插件 getMediaSource 的请求与字段转换，保持单文件 LX 脚本，不加载远程代码。
var contentError = function contentError(message) {
  var error = new Error(message);
  error.noCooldown = true;
  return error;
};

// Z 系列 QQ v0.4.1：补齐原插件的数字 songId → songmid/mediaMid 转换。
var QQ_META_CACHE = new Map();
var resolveQQMeta = /*#__PURE__*/function () {
  var _resolveQQMeta = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(songmid) {
    var musicInfo,
      input,
      nested,
      directMid,
      mediaMid,
      numericId,
      title,
      rows,
      res,
      matched,
      result,
      _args3 = arguments,
      _t;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          musicInfo = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : {};
          input = String(songmid || '').replace(/^tx[_-]/i, '').trim();
          nested = musicInfo.meta || {};
          directMid = String(musicInfo.songmid || nested.songmid || (!/^\d+$/.test(input) ? input : '')).replace(/^tx[_-]/i, '').trim();
          mediaMid = String(musicInfo.strMediaMid || musicInfo.mediaMid || musicInfo.mediaId || nested.strMediaMid || '').trim();
          if (!(directMid && !/^\d+$/.test(directMid))) {
            _context3.n = 1;
            break;
          }
          return _context3.a(2, {
            songmid: directMid,
            mediaMid
          });
        case 1:
          numericId = String(musicInfo.songId || musicInfo.id || nested.songId || nested.id || input).replace(/^tx[_-]/i, '').trim();
          if (/^\d+$/.test(numericId)) {
            _context3.n = 2;
            break;
          }
          throw contentError('QQ: 缺少有效的 songmid 或数字 songId');
        case 2:
          if (!QQ_META_CACHE.has(numericId)) {
            _context3.n = 3;
            break;
          }
          return _context3.a(2, QQ_META_CACHE.get(numericId));
        case 3:
          title = String(musicInfo.name || musicInfo.title || '').trim();
          if (title) {
            _context3.n = 4;
            break;
          }
          throw contentError('QQ: 数字 songId 需要歌曲名称用于转换');
        case 4:
          // 2026-12-20 起改用 c.y.qq.com 搜索接口：ws.suol.cc 已多次 TLS 失败，不再作为唯一转换来源。
          rows = [];
          _context3.p = 5;
          _context3.n = 6;
          return httpFetch('https://c.y.qq.com/soso/fcgi-bin/client_search_cp?' + objToForm({
            p: 1,
            n: 10,
            w: title,
            format: 'json'
          }), {
            method: 'GET',
            timeout: 4500,
            headers: {
              'User-Agent': 'Mozilla/5.0',
              Referer: 'https://y.qq.com/',
              Accept: 'application/json'
            }
          });
        case 6:
          res = _context3.v;
          rows = res.body && res.body.data && res.body.data.song && res.body.data.song.list || [];
          _context3.n = 8;
          break;
        case 7:
          _context3.p = 7;
          _t = _context3.v;
          rows = [];
        case 8:
          if (!(!Array.isArray(rows) || !rows.length)) {
            _context3.n = 9;
            break;
          }
          throw contentError('QQ: 数字 songId 转换无结果');
        case 9:
          matched = rows.find(function (row) {
            return String(row.songid || row.songId || '') === numericId;
          }) || rows[0];
          result = {
            songmid: String(matched.songmid || matched.mid || ''),
            mediaMid: String(matched.media_mid || matched.strMediaMid || matched.file && matched.file.media_mid || '')
          };
          if (result.songmid) {
            _context3.n = 10;
            break;
          }
          throw contentError('QQ: 搜索结果缺少 songmid');
        case 10:
          Logger.info('tx', '数字ID转换 ' + numericId + ' -> ' + result.songmid + (result.mediaMid ? ' / mediaMid 已获取' : ''));
          if (QQ_META_CACHE.size >= 200) QQ_META_CACHE.delete(QQ_META_CACHE.keys().next().value);
          QQ_META_CACHE.set(numericId, result);
          return _context3.a(2, result);
      }
    }, _callee3, null, [[5, 7]]);
  }));
  function resolveQQMeta(_x6) {
    return _resolveQQMeta.apply(this, arguments);
  }
  return resolveQQMeta;
}();
var MF_Z_QQ_QUALITY = {
  '128k': '128',
  '320k': '320',
  flac: 'flac',
  flac24bit: 'flac'
};
var mfZQQ = /*#__PURE__*/function () {
  var _mfZQQ = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(songmid, quality) {
    var musicInfo,
      type,
      meta,
      params,
      res,
      d,
      url,
      _args4 = arguments;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          musicInfo = _args4.length > 2 && _args4[2] !== undefined ? _args4[2] : {};
          type = MF_Z_QQ_QUALITY[quality];
          if (type) {
            _context4.n = 1;
            break;
          }
          throw contentError('Z·QQ: 不支持的音质');
        case 1:
          _context4.n = 2;
          return resolveQQMeta(songmid, musicInfo);
        case 2:
          meta = _context4.v;
          params = {
            path: 'song/url',
            id: meta.songmid,
            type
          };
          if (meta.mediaMid && meta.mediaMid !== meta.songmid) params.mediaId = meta.mediaMid;
          _context4.n = 3;
          return httpFetch('https://ws.suol.cc/qq/qq_php.php?' + objToForm(params), {
            method: 'GET',
            timeout: 4500,
            headers: {
              'User-Agent': 'Mozilla/5.0',
              Referer: 'https://y.qq.com/',
              Accept: 'application/json'
            }
          });
        case 3:
          res = _context4.v;
          d = res.body;
          url = d && (typeof d.data === 'string' ? d.data : d.data && d.data.url);
          if (!(d && Number(d.result) === 100 && url)) {
            _context4.n = 4;
            break;
          }
          return _context4.a(2, normalizeUrl(url).replace(/^http:\/\//, 'https://'));
        case 4:
          throw contentError('Z·QQ: ' + (d && (d.errMsg || d.message || d.msg) || '无可用直链'));
        case 5:
          return _context4.a(2);
      }
    }, _callee4);
  }));
  function mfZQQ(_x7, _x8) {
    return _mfZQQ.apply(this, arguments);
  }
  return mfZQQ;
}();

// Thomas MF：最高档严格按 Master → Hi-Res → Lossless 尝试。
var MF_THOMAS_LEVELS = {
  '128k': ['standard'],
  '320k': ['exhigh'],
  flac: ['lossless'],
  flac24bit: ['jymaster', 'hires', 'lossless']
};
var mfThomas = /*#__PURE__*/function () {
  var _mfThomas = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(source, songId, quality) {
    var id, levels, endpoint, lastError, _iterator3, _step3, level, query, res, d, url, _t2;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          id = String(songId || '').trim();
          levels = MF_THOMAS_LEVELS[quality];
          if (id) {
            _context5.n = 1;
            break;
          }
          throw contentError('Thomas: 缺少歌曲 ID');
        case 1:
          if (levels) {
            _context5.n = 2;
            break;
          }
          throw contentError('Thomas: 不支持的音质');
        case 2:
          endpoint = source === 'kw' ? 'kw.php' : source === 'wy' ? 'wy_song_kw.php' : 'kg_song_kw.php';
          lastError = '无可用直链';
          _iterator3 = _createForOfIteratorHelper(levels);
          _context5.p = 3;
          _iterator3.s();
        case 4:
          if ((_step3 = _iterator3.n()).done) {
            _context5.n = 9;
            break;
          }
          level = _step3.value;
          query = objToForm({
            id,
            type: 'json',
            level
          });
          _context5.n = 5;
          return httpFetch('https://musicapi.haitangw.net/music/' + endpoint + '?' + query, {
            method: 'GET',
            timeout: 4500,
            headers: {
              'User-Agent': 'Mozilla/5.0',
              Accept: 'application/json'
            }
          });
        case 5:
          res = _context5.v;
          d = res.body;
          url = d && d.data && (d.data.url || d.data.music_url);
          if (!(!d || Number(d.code) !== 200 || !url || url === 'None')) {
            _context5.n = 6;
            break;
          }
          lastError = d && (d.msg || d.message) || lastError;
          return _context5.a(3, 8);
        case 6:
          if (!((quality === 'flac' || quality === 'flac24bit') && /\/(?:M500|M800|C2000|C4000|C6000|O6000)/i.test(url))) {
            _context5.n = 7;
            break;
          }
          lastError = level + ' 仅返回有损音频';
          return _context5.a(3, 8);
        case 7:
          return _context5.a(2, url);
        case 8:
          _context5.n = 4;
          break;
        case 9:
          _context5.n = 11;
          break;
        case 10:
          _context5.p = 10;
          _t2 = _context5.v;
          _iterator3.e(_t2);
        case 11:
          _context5.p = 11;
          _iterator3.f();
          return _context5.f(11);
        case 12:
          throw contentError('Thomas: ' + lastError);
        case 13:
          return _context5.a(2);
      }
    }, _callee5, null, [[3, 10, 11, 12]]);
  }));
  function mfThomas(_x9, _x0, _x1) {
    return _mfThomas.apply(this, arguments);
  }
  return mfThomas;
}();

// ==================== QQ 音乐后端池 ====================
// 春·谷雨：落月直链前置（实测 VIP 四档可播），其后依次为官方 vkey、免登录 vkey、
// 旧版 vkeys 接口、MF·Z 与 HYW。最高档使用 14（AI00 母带），16 是 AI 人声消音，禁用。
var VKEYS_QUALITY = {
  '128k': '6',
  '320k': '8',
  flac: '11',
  flac24bit: '14'
};
var getTxLoginInfo = function getTxLoginInfo() {
  if (!HAS_TX_COOKIE) return {
    uin: '0',
    loginType: 0
  };
  var readCookie = function readCookie(name) {
    var match = new RegExp('(?:^|;\\s*)' + name + '=([^;]*)').exec(TX_COOKIE);
    return match ? decodeURIComponent(match[1]) : '';
  };
  var rawUin = readCookie('uin') || readCookie('p_uin') || readCookie('wxuin');
  var uin = rawUin.replace(/\D/g, '') || '0';
  var loginType = !readCookie('uin') && !readCookie('p_uin') && readCookie('wxuin') ? 2 : 1;
  return {
    uin,
    loginType
  };
};
var vkeysQQ = /*#__PURE__*/function () {
  var _vkeysQQ = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(songmid, quality) {
    var musicInfo,
      q,
      meta,
      params,
      query,
      res,
      d,
      _args6 = arguments;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          musicInfo = _args6.length > 2 && _args6[2] !== undefined ? _args6[2] : {};
          q = VKEYS_QUALITY[quality];
          if (q) {
            _context6.n = 1;
            break;
          }
          throw contentError('vkeys: 不支持的音质');
        case 1:
          _context6.n = 2;
          return resolveQQMeta(songmid, musicInfo);
        case 2:
          meta = _context6.v;
          params = {
            mid: meta.songmid,
            quality: q
          };
          if (meta.mediaMid) params.mediaMid = meta.mediaMid;
          query = objToForm(params);
          _context6.n = 3;
          return httpFetch('https://api.vkeys.cn/v2/music/tencent/geturl?' + query, {
            method: 'GET',
            timeout: 5000,
            headers: {
              'User-Agent': 'Mozilla/5.0',
              Accept: 'application/json'
            }
          });
        case 3:
          res = _context6.v;
          d = res.body;
          if (!(d && d.code === 200 && d.data && d.data.url)) {
            _context6.n = 6;
            break;
          }
          if (!(d.data.quality && /消音|伴奏/.test(d.data.quality))) {
            _context6.n = 4;
            break;
          }
          throw contentError('vkeys: 非原曲高音质');
        case 4:
          if (!isTxTrialUrl(d.data.url)) {
            _context6.n = 5;
            break;
          }
          throw contentError('vkeys: 仅试听片段（RS）');
        case 5:
          return _context6.a(2, normalizeUrl(d.data.url).replace(/^http:\/\//, 'https://'));
        case 6:
          throw contentError('vkeys: ' + (d && d.message || '无数据'));
        case 7:
          return _context6.a(2);
      }
    }, _callee6);
  }));
  function vkeysQQ(_x10, _x11) {
    return _vkeysQQ.apply(this, arguments);
  }
  return vkeysQQ;
}();
// 落月直链（api.vkeys.cn/music/tencent/song/link）：2026-12-20 实测 VIP《晴天》
// 128k/320k/FLAC/AI00 母带四档均返回可播直链。该接口在账号风控时会返回
// 「cookie异常：账号被风控无法获取」（code 110001），因此按「目标档 → 邻近档」重试。
var VKEYS_LINK_QUALITY = {
  '128k': ['6'],
  '320k': ['8', '6'],
  flac: ['10', '8'],
  flac24bit: ['14', '13', '10']
};
var vkeysLinkQQ = /*#__PURE__*/function () {
  var _vkeysLinkQQ = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(songmid, quality) {
    var musicInfo,
      candidates,
      meta,
      lastError,
      _iterator4,
      _step4,
      q,
      res,
      d,
      url,
      _args7 = arguments,
      _t3;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          musicInfo = _args7.length > 2 && _args7[2] !== undefined ? _args7[2] : {};
          candidates = VKEYS_LINK_QUALITY[quality];
          if (candidates) {
            _context7.n = 1;
            break;
          }
          throw contentError('落月直链: 不支持的音质');
        case 1:
          _context7.n = 2;
          return resolveQQMeta(songmid, musicInfo);
        case 2:
          meta = _context7.v;
          lastError = '无可用直链';
          _iterator4 = _createForOfIteratorHelper(candidates);
          _context7.p = 3;
          _iterator4.s();
        case 4:
          if ((_step4 = _iterator4.n()).done) {
            _context7.n = 9;
            break;
          }
          q = _step4.value;
          _context7.n = 5;
          return httpFetch('https://api.vkeys.cn/music/tencent/song/link?' + objToForm({
            mid: meta.songmid,
            quality: q
          }), {
            method: 'GET',
            timeout: 5000,
            headers: {
              'User-Agent': 'Mozilla/5.0',
              Accept: 'application/json',
              Referer: 'https://y.qq.com/'
            }
          });
        case 5:
          res = _context7.v;
          d = res.body;
          url = normalizeUrl(d && d.data && d.data.url);
          if (!(Number(d && d.code) !== 0 || !url)) {
            _context7.n = 6;
            break;
          }
          lastError = d && d.message || 'quality ' + q + ' 无数据';
          return _context7.a(3, 8);
        case 6:
          if (!isTxTrialUrl(url)) {
            _context7.n = 7;
            break;
          }
          lastError = 'quality ' + q + ' 仅试听片段';
          return _context7.a(3, 8);
        case 7:
          Logger.info('tx', '落月直链 quality=' + q + ' ' + (d.data && d.data.kbps || ''));
          return _context7.a(2, url.replace(/^http:\/\//, 'https://'));
        case 8:
          _context7.n = 4;
          break;
        case 9:
          _context7.n = 11;
          break;
        case 10:
          _context7.p = 10;
          _t3 = _context7.v;
          _iterator4.e(_t3);
        case 11:
          _context7.p = 11;
          _iterator4.f();
          return _context7.f(11);
        case 12:
          throw contentError('落月直链: ' + lastError);
        case 13:
          return _context7.a(2);
      }
    }, _callee7, null, [[3, 10, 11, 12]]);
  }));
  function vkeysLinkQQ(_x12, _x13) {
    return _vkeysLinkQQ.apply(this, arguments);
  }
  return vkeysLinkQQ;
}();

// 免登录 vkey 变体（copws/qq-music-api 与 cnblogs 抓包）：req_1 + guid，
// loginflag 固定 1、uin 为 0，不携带 Cookie；官方对免费/部分歌曲仍会给出 purl。
var txGuestVkey = /*#__PURE__*/function () {
  var _txGuestVkey = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(songmid, quality) {
    var musicInfo,
      fileInfo,
      meta,
      file,
      reqData,
      res,
      d,
      info,
      sip,
      full,
      _args8 = arguments;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          musicInfo = _args8.length > 2 && _args8[2] !== undefined ? _args8[2] : {};
          fileInfo = TX_FILE_CONFIG[quality];
          if (fileInfo) {
            _context8.n = 1;
            break;
          }
          throw contentError('QQ免登录vkey: 不支持的音质');
        case 1:
          _context8.n = 2;
          return resolveQQMeta(songmid, musicInfo);
        case 2:
          meta = _context8.v;
          file = fileInfo.s + (meta.mediaMid || meta.songmid) + fileInfo.e;
          reqData = {
            req_1: {
              module: 'vkey.GetVkeyServer',
              method: 'CgiGetVkey',
              param: {
                filename: [file],
                guid: '10000',
                songmid: [meta.songmid],
                songtype: [0],
                uin: '0',
                loginflag: 1,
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
          _context8.n = 3;
          return httpFetch('https://u.y.qq.com/cgi-bin/musicu.fcg', {
            method: 'POST',
            timeout: 5000,
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': 'Mozilla/5.0',
              Referer: 'https://y.qq.com/'
            },
            body: JSON.stringify(reqData)
          });
        case 3:
          res = _context8.v;
          d = res.body;
          info = d && d.req_1 && d.req_1.data && d.req_1.data.midurlinfo && d.req_1.data.midurlinfo[0];
          if (!(info && info.purl)) {
            _context8.n = 5;
            break;
          }
          sip = d.req_1.data.sip && d.req_1.data.sip.length ? d.req_1.data.sip[0] : 'https://ws.stream.qqmusic.qq.com/';
          full = sip + info.purl;
          if (!isTxTrialUrl(full)) {
            _context8.n = 4;
            break;
          }
          throw contentError('QQ免登录vkey: 仅试听片段（RS）');
        case 4:
          return _context8.a(2, normalizeUrl(full).replace(/^http:\/\//, 'https://'));
        case 5:
          throw contentError('QQ免登录vkey: 无数据' + (info && info.result ? '（' + info.result + '）' : ''));
        case 6:
          return _context8.a(2);
      }
    }, _callee8);
  }));
  function txGuestVkey(_x14, _x15) {
    return _txGuestVkey.apply(this, arguments);
  }
  return txGuestVkey;
}();
var TX_BACKENDS = [{
  name: '落月直链',
  fetch: vkeysLinkQQ
}, {
  name: 'QQ官方vkey',
  fetch: function () {
    var _fetch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(songmid, quality) {
      var musicInfo,
        fileInfo,
        meta,
        mediaMid,
        file,
        loginInfo,
        reqData,
        headers,
        res,
        d,
        sip,
        full,
        _args9 = arguments;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            musicInfo = _args9.length > 2 && _args9[2] !== undefined ? _args9[2] : {};
            fileInfo = TX_FILE_CONFIG[quality];
            if (fileInfo) {
              _context9.n = 1;
              break;
            }
            throw contentError('QQ官方vkey: 不支持的音质');
          case 1:
            _context9.n = 2;
            return resolveQQMeta(songmid, musicInfo);
          case 2:
            meta = _context9.v;
            mediaMid = meta.mediaMid || meta.songmid;
            file = fileInfo.s + mediaMid + fileInfo.e;
            loginInfo = getTxLoginInfo();
            reqData = {
              req_0: {
                module: 'vkey.GetVkeyServer',
                method: 'CgiGetVkey',
                param: {
                  filename: [file],
                  guid: randomGuid(),
                  songmid: [meta.songmid],
                  songtype: [0],
                  uin: loginInfo.uin,
                  loginflag: HAS_TX_COOKIE ? 1 : 0,
                  loginType: loginInfo.loginType,
                  platform: '20'
                }
              },
              loginUin: loginInfo.uin,
              comm: {
                uin: loginInfo.uin,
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
            _context9.n = 3;
            return httpFetch('https://u.y.qq.com/cgi-bin/musicu.fcg', {
              method: 'POST',
              timeout: 5000,
              headers,
              body: JSON.stringify(reqData)
            });
          case 3:
            res = _context9.v;
            d = res.body;
            if (!(d && d.req_0 && d.req_0.data && d.req_0.data.midurlinfo && d.req_0.data.midurlinfo[0] && d.req_0.data.midurlinfo[0].purl)) {
              _context9.n = 5;
              break;
            }
            sip = d.req_0.data.sip && d.req_0.data.sip.length ? d.req_0.data.sip : ['https://dl.stream.qqmusic.qq.com/'];
            full = sip[Math.floor(Math.random() * sip.length)] + d.req_0.data.midurlinfo[0].purl;
            if (!isTxTrialUrl(full)) {
              _context9.n = 4;
              break;
            }
            throw contentError('QQ官方vkey: 仅试听片段（RS），配置 @tx_cookie 可按账号权限获取');
          case 4:
            return _context9.a(2, normalizeUrl(full).replace(/^http:\/\//, 'https://'));
          case 5:
            throw contentError('QQ官方vkey: 无数据');
          case 6:
            return _context9.a(2);
        }
      }, _callee9);
    }));
    function fetch(_x16, _x17) {
      return _fetch.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'QQ免登录vkey',
  fetch: txGuestVkey
}, {
  name: 'vkeys·VIP高音质',
  fetch: vkeysQQ
}, {
  name: 'MF·Z QQ',
  fetch: mfZQQ
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(songmid, quality) {
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            return _context0.a(2, getHywUrl('tx', songmid, quality));
        }
      }, _callee0);
    }));
    function fetch(_x18, _x19) {
      return _fetch2.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 网易云后端池 ====================
var WY_BACKENDS = [{
  name: 'MF·Thomas 网易母带',
  fetch: function () {
    var _fetch3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(songmid, quality) {
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.n) {
          case 0:
            return _context1.a(2, mfThomas('wy', songmid, quality));
        }
      }, _callee1);
    }));
    function fetch(_x20, _x21) {
      return _fetch3.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '网易云官方',
  fetch: function () {
    var _fetch4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(songmid, quality) {
      var levels, eapiUrl, cookieValue, lastError, _iterator5, _step5, level, payload, encrypted, res, d, song, _t4;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.p = _context10.n) {
          case 0:
            levels = WY_LEVEL_CANDIDATES[quality] || ['standard'];
            eapiUrl = '/api/song/enhance/player/url/v1';
            cookieValue = 'os=pc; appver=; osver=; deviceId=pyncm!';
            if (HAS_WY_COOKIE) cookieValue = WY_COOKIE + '; ' + cookieValue;
            lastError = '无数据';
            _iterator5 = _createForOfIteratorHelper(levels);
            _context10.p = 1;
            _iterator5.s();
          case 2:
            if ((_step5 = _iterator5.n()).done) {
              _context10.n = 6;
              break;
            }
            level = _step5.value;
            payload = {
              ids: [Number(songmid)],
              level,
              encodeType: 'flac',
              immerseType: 'c51'
            };
            encrypted = wyEapi(eapiUrl, payload);
            _context10.n = 3;
            return httpFetch('https://interface3.music.163.com/eapi/song/enhance/player/url/v1', {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Chrome/91.0.4472.164 NeteaseMusicDesktop/2.10.2.200154',
                Referer: 'https://music.163.com/',
                Cookie: cookieValue
              },
              body: 'params=' + encrypted.params
            });
          case 3:
            res = _context10.v;
            d = res.body;
            song = d && d.data && d.data[0];
            if (!(song && song.url && !song.freeTrialInfo)) {
              _context10.n = 4;
              break;
            }
            return _context10.a(2, song.url);
          case 4:
            lastError = song && song.freeTrialInfo ? 'VIP歌曲仅试听（配置 @wy_cookie 后按账号权限获取）' : level + ' 无数据';
          case 5:
            _context10.n = 2;
            break;
          case 6:
            _context10.n = 8;
            break;
          case 7:
            _context10.p = 7;
            _t4 = _context10.v;
            _iterator5.e(_t4);
          case 8:
            _context10.p = 8;
            _iterator5.f();
            return _context10.f(8);
          case 9:
            throw contentError('网易云官方: ' + lastError);
          case 10:
            return _context10.a(2);
        }
      }, _callee10, null, [[1, 7, 8, 9]]);
    }));
    function fetch(_x22, _x23) {
      return _fetch4.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'gdstudio网易',
  fetch: function () {
    var _fetch5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(songmid, quality) {
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.n) {
          case 0:
            return _context11.a(2, gdstudioNetease(songmid, quality));
        }
      }, _callee11);
    }));
    function fetch(_x24, _x25) {
      return _fetch5.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ikun网易云',
  fetch: function () {
    var _fetch6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(songmid, quality) {
      var musicInfo,
        songId,
        res,
        d,
        _args12 = arguments;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            musicInfo = _args12.length > 2 && _args12[2] !== undefined ? _args12[2] : {};
            songId = musicInfo.hash != null ? musicInfo.hash : songmid;
            _context12.n = 1;
            return httpFetch('https://c.wwwweb.top/music/url', {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'lx-music-request/2.9.0'
              },
              body: JSON.stringify({
                source: 'wy',
                musicId: songId,
                quality
              }),
              follow_max: 5
            });
          case 1:
            res = _context12.v;
            d = res.body;
            if (!(!d || isNaN(Number(d.code)))) {
              _context12.n = 2;
              break;
            }
            throw new Error('ikun网易云: 未知错误');
          case 2:
            if (!(d.code === 200 && d.url)) {
              _context12.n = 3;
              break;
            }
            return _context12.a(2, d.url);
          case 3:
            if (!(d.code === 403)) {
              _context12.n = 4;
              break;
            }
            throw new Error('ikun网易云: 鉴权失败');
          case 4:
            if (!(d.code === 429)) {
              _context12.n = 5;
              break;
            }
            throw new Error('ikun网易云: 请求过速');
          case 5:
            throw new Error('ikun网易云: ' + (d.message || '获取URL失败'));
          case 6:
            return _context12.a(2);
        }
      }, _callee12);
    }));
    function fetch(_x26, _x27) {
      return _fetch6.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '残像WY',
  fetch: function () {
    var _fetch7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(songmid, quality) {
      var res, url;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            _context13.n = 1;
            return httpFetch('https://api.canxiang.cn/api/wyymusic?token=' + encodeURIComponent(CANXIANG_TOKEN) + '&type=' + encodeURIComponent(quality) + '&id=' + encodeURIComponent(songmid), {
              method: 'GET',
              timeout: 4500,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 1:
            res = _context13.v;
            url = extractAnyPlayableUrl(res.body);
            if (!url) {
              _context13.n = 2;
              break;
            }
            return _context13.a(2, url);
          case 2:
            throw new Error('残像WY: 无数据');
          case 3:
            return _context13.a(2);
        }
      }, _callee13);
    }));
    function fetch(_x28, _x29) {
      return _fetch7.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(songmid, quality) {
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            return _context14.a(2, getHywUrl('wy', songmid, quality));
        }
      }, _callee14);
    }));
    function fetch(_x30, _x31) {
      return _fetch8.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 酷我后端池 ====================
// 排序策略（春·惊蛰）：实测支持 320k/FLAC 的 MF·Thomas 前置，手机版/官方/ikun
// 随后，需 API/Token 的极数/云萌阁/HYW 放最后；已下线接口不进入兜底链。
var getKwKeyword = function getKwKeyword() {
  var musicInfo = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var songmid = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var name = musicInfo.name || musicInfo.songName || musicInfo.title || '';
  var singer = musicInfo.singer || musicInfo.artist || musicInfo.author || '';
  return (name + ' ' + singer).trim() || String(songmid || '');
};
var getKwRid = function getKwRid() {
  var musicInfo = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var songmid = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var rid = musicInfo.rid || musicInfo.musicrid || musicInfo.songmid || musicInfo.id || musicInfo.hash || songmid || '';
  return String(rid).replace(/^MUSIC_/, '').trim();
};
var KW_BACKENDS = [{
  name: 'MF·Thomas 酷我',
  fetch: function () {
    var _fetch9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(songmid, quality) {
      var musicInfo,
        rid,
        _args15 = arguments;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            musicInfo = _args15.length > 2 && _args15[2] !== undefined ? _args15[2] : {};
            rid = getKwRid(musicInfo, songmid);
            if (rid) {
              _context15.n = 1;
              break;
            }
            throw contentError('Thomas 酷我: 缺少 rid');
          case 1:
            return _context15.a(2, mfThomas('kw', rid, quality));
        }
      }, _callee15);
    }));
    function fetch(_x32, _x33) {
      return _fetch9.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷我手机版',
  fetch: function () {
    var _fetch0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(songmid, quality) {
      var musicInfo,
        br,
        rid,
        res,
        d,
        _args16 = arguments;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            musicInfo = _args16.length > 2 && _args16[2] !== undefined ? _args16[2] : {};
            br = KW_BR_MAP[quality];
            if (br) {
              _context16.n = 1;
              break;
            }
            throw new Error('酷我手机版: 不支持的音质');
          case 1:
            rid = getKwRid(musicInfo, songmid);
            if (rid) {
              _context16.n = 2;
              break;
            }
            throw new Error('酷我手机版: 缺少 rid');
          case 2:
            _context16.n = 3;
            return httpFetch('https://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayerhd_ar_4.3.0.8_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' + encodeURIComponent(rid) + '&br=' + br, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 3:
            res = _context16.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context16.n = 4;
              break;
            }
            return _context16.a(2, d.data.url);
          case 4:
            if (!(d && d.code === 200 && d.data && d.data.surl)) {
              _context16.n = 5;
              break;
            }
            return _context16.a(2, d.data.surl);
          case 5:
            throw new Error('酷我手机版: 无数据');
          case 6:
            return _context16.a(2);
        }
      }, _callee16);
    }));
    function fetch(_x34, _x35) {
      return _fetch0.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷我官方',
  fetch: function () {
    var _fetch1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(songmid, quality) {
      var musicInfo,
        br,
        rid,
        res,
        d,
        _args17 = arguments;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
          case 0:
            musicInfo = _args17.length > 2 && _args17[2] !== undefined ? _args17[2] : {};
            br = KW_BR_MAP[quality];
            if (br) {
              _context17.n = 1;
              break;
            }
            throw new Error('酷我官方: 不支持的音质');
          case 1:
            rid = getKwRid(musicInfo, songmid);
            if (rid) {
              _context17.n = 2;
              break;
            }
            throw new Error('酷我官方: 缺少 rid');
          case 2:
            _context17.n = 3;
            return httpFetch('https://mobi.kuwo.cn/mobi.s?f=web&rid=' + encodeURIComponent(rid) + '&br=' + br + '&source=jiakong&type=convert_url_with_sign&surl=1', {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 3:
            res = _context17.v;
            d = res.body;
            if (!(d && d.code === 200 && d.data && d.data.surl)) {
              _context17.n = 4;
              break;
            }
            return _context17.a(2, d.data.surl);
          case 4:
            if (!(d && d.code === 200 && d.data && d.data.url)) {
              _context17.n = 5;
              break;
            }
            return _context17.a(2, d.data.url);
          case 5:
            throw new Error('酷我官方: 无数据');
          case 6:
            return _context17.a(2);
        }
      }, _callee17);
    }));
    function fetch(_x36, _x37) {
      return _fetch1.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'ikun酷我',
  fetch: function () {
    var _fetch10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(songmid, quality) {
      var musicInfo,
        songId,
        res,
        d,
        _args18 = arguments;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.n) {
          case 0:
            musicInfo = _args18.length > 2 && _args18[2] !== undefined ? _args18[2] : {};
            songId = getKwRid(musicInfo, songmid);
            if (songId) {
              _context18.n = 1;
              break;
            }
            throw new Error('ikun酷我: 缺少 rid');
          case 1:
            _context18.n = 2;
            return httpFetch('https://c.wwwweb.top/music/url', {
              method: 'POST',
              timeout: 5000,
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'lx-music-request/2.9.0'
              },
              body: JSON.stringify({
                source: 'kw',
                musicId: songId,
                quality
              })
            });
          case 2:
            res = _context18.v;
            d = res.body;
            if (!(d && d.code === 200 && d.url && !isKuwoHotlinkRiskUrl(d.url))) {
              _context18.n = 3;
              break;
            }
            return _context18.a(2, d.url);
          case 3:
            throw new Error('ikun酷我: ' + (d && (d.message || d.msg) || '无数据'));
          case 4:
            return _context18.a(2);
        }
      }, _callee18);
    }));
    function fetch(_x38, _x39) {
      return _fetch10.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '极数本源酷我',
  fetch: function () {
    var _fetch11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(songmid, quality) {
      var musicInfo,
        q,
        keyword,
        headers,
        musicId,
        searchUrl,
        searchRes,
        rows,
        res,
        play,
        _args19 = arguments;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.n) {
          case 0:
            musicInfo = _args19.length > 2 && _args19[2] !== undefined ? _args19[2] : {};
            q = KW_APIZERO_Q_MAP[quality];
            if (q) {
              _context19.n = 1;
              break;
            }
            throw new Error('极数本源酷我: 不支持的音质');
          case 1:
            keyword = getKwKeyword(musicInfo, songmid);
            if (keyword) {
              _context19.n = 2;
              break;
            }
            throw new Error('极数本源酷我: 缺少关键词');
          case 2:
            headers = {
              'User-Agent': 'Mozilla/5.0',
              Accept: 'application/json'
            };
            if (APIZERO_KEY) headers['X-Api-Key'] = APIZERO_KEY;
            musicId = String(musicInfo.rid || musicInfo.musicrid || '').replace(/^MUSIC_/, '').trim();
            if (!(!musicId || !/^\d+$/.test(musicId))) {
              _context19.n = 4;
              break;
            }
            searchUrl = 'https://apione.apibyte.cn/kwmusic?action=search&type=music&page=0&size=5&quality=' + encodeURIComponent(q) + '&keyword=' + encodeURIComponent(keyword);
            _context19.n = 3;
            return httpFetch(searchUrl, {
              method: 'GET',
              timeout: 5000,
              headers
            });
          case 3:
            searchRes = _context19.v;
            rows = searchRes.body && Array.isArray(searchRes.body.data) ? searchRes.body.data : [];
            musicId = rows[0] && (rows[0].rid || rows[0].music_id || rows[0].id) || '';
          case 4:
            if (musicId) {
              _context19.n = 5;
              break;
            }
            throw new Error('极数本源酷我: 缺少 music_id');
          case 5:
            _context19.n = 6;
            return httpFetch('https://apione.apibyte.cn/kwmusic?action=music_url&music_id=' + encodeURIComponent(musicId) + '&quality=' + encodeURIComponent(q), {
              method: 'GET',
              timeout: 5000,
              headers
            });
          case 6:
            res = _context19.v;
            play = extractAnyPlayableUrl(res.body);
            if (!(play && !isKuwoHotlinkRiskUrl(play))) {
              _context19.n = 7;
              break;
            }
            return _context19.a(2, play);
          case 7:
            throw new Error('极数本源酷我: 无可用直链');
          case 8:
            return _context19.a(2);
        }
      }, _callee19);
    }));
    function fetch(_x40, _x41) {
      return _fetch11.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '云萌阁酷我',
  fetch: function () {
    var _fetch12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(songmid, quality) {
      var musicInfo,
        keyword,
        res,
        d,
        list,
        prefer,
        picked,
        _iterator6,
        _step6,
        _loop,
        first,
        play,
        _args21 = arguments,
        _t5;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.p = _context21.n) {
          case 0:
            musicInfo = _args21.length > 2 && _args21[2] !== undefined ? _args21[2] : {};
            if (YUNMGE_TOKEN) {
              _context21.n = 1;
              break;
            }
            throw new Error('云萌阁酷我: 未配置 token');
          case 1:
            keyword = getKwKeyword(musicInfo, songmid);
            if (keyword) {
              _context21.n = 2;
              break;
            }
            throw new Error('云萌阁酷我: 缺少歌曲名');
          case 2:
            _context21.n = 3;
            return httpFetch('https://api.yunmge.com/api/song_kuwo?token=' + encodeURIComponent(YUNMGE_TOKEN) + '&name=' + encodeURIComponent(keyword) + '&n=1&num=10', {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json'
              }
            });
          case 3:
            res = _context21.v;
            d = res.body;
            list = d && d.data && d.data.all_bitrates || d && d.all_bitrates || [];
            prefer = quality === '128k' ? [128, '128', '128kmp3'] : quality === '320k' ? [320, '320', '320kmp3', 128, '128kmp3'] : [128, '128', '128kmp3', 320, '320kmp3', 2000, 'flac'];
            picked = '';
            if (!Array.isArray(list)) {
              _context21.n = 12;
              break;
            }
            _iterator6 = _createForOfIteratorHelper(prefer);
            _context21.p = 4;
            _loop = /*#__PURE__*/_regenerator().m(function _loop() {
              var p, item;
              return _regenerator().w(function (_context20) {
                while (1) switch (_context20.n) {
                  case 0:
                    p = _step6.value;
                    item = list.find(function (x) {
                      return x && (x.bitrate === p || x.label === p) && x.play_url;
                    });
                    if (!item) {
                      _context20.n = 1;
                      break;
                    }
                    picked = item.play_url;
                    return _context20.a(2, 1);
                  case 1:
                    return _context20.a(2);
                }
              }, _loop);
            });
            _iterator6.s();
          case 5:
            if ((_step6 = _iterator6.n()).done) {
              _context21.n = 8;
              break;
            }
            return _context21.d(_regeneratorValues(_loop()), 6);
          case 6:
            if (!_context21.v) {
              _context21.n = 7;
              break;
            }
            return _context21.a(3, 8);
          case 7:
            _context21.n = 5;
            break;
          case 8:
            _context21.n = 10;
            break;
          case 9:
            _context21.p = 9;
            _t5 = _context21.v;
            _iterator6.e(_t5);
          case 10:
            _context21.p = 10;
            _iterator6.f();
            return _context21.f(10);
          case 11:
            if (!picked) {
              first = list.find(function (x) {
                return x && x.play_url;
              });
              if (first) picked = first.play_url;
            }
          case 12:
            play = picked || extractAnyPlayableUrl(d);
            if (!(play && !isKuwoHotlinkRiskUrl(play))) {
              _context21.n = 13;
              break;
            }
            return _context21.a(2, play);
          case 13:
            throw new Error('云萌阁酷我: ' + (d && d.msg || '无可用直链'));
          case 14:
            return _context21.a(2);
        }
      }, _callee20, null, [[4, 9, 10, 11]]);
    }));
    function fetch(_x42, _x43) {
      return _fetch12.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(songmid, quality) {
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.n) {
          case 0:
            return _context22.a(2, getHywUrl('kw', songmid, quality));
        }
      }, _callee21);
    }));
    function fetch(_x44, _x45) {
      return _fetch13.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 酷狗后端池 ====================
// 酷狗 v5 签名直连（gateway.kugou.com/v5/url，2026-11-21 实测免费歌曲返回直链）
var KG_V5_SIGN_A = 'OIlwieks28dk2k092lksi2UIkp';
var KG_V5_KEY_SEED = '57ae12eb6890223e355ccfcb74edf70d';
var sortedParams = function sortedParams(obj, sep) {
  var keys = Object.keys(obj).sort();
  return keys.map(function (k, i) {
    return k + '=' + obj[k] + (i !== keys.length - 1 ? sep : '');
  }).join('');
};
var kgV5Url = /*#__PURE__*/function () {
  var _kgV5Url = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(hash, albumId, albumAudioId, quality) {
    var qMap, normalizedHash, mid, appid, userid, key, params, signature, api, res, d;
    return _regenerator().w(function (_context23) {
      while (1) switch (_context23.n) {
        case 0:
          qMap = {
            '128k': '128',
            '320k': '320',
            flac: 'flac',
            flac24bit: 'high'
          };
          normalizedHash = String(hash || '').toLowerCase();
          mid = randomGuid();
          appid = '1005';
          userid = '0'; // Thomas MF 修正版：key 必须混入 appid / mid / userid，旧版只签 hash 会被上游拒绝。
          key = md5(normalizedHash + KG_V5_KEY_SEED + appid + mid + userid);
          params = {
            quality: qMap[quality] || '128',
            hash: normalizedHash,
            mid,
            appid,
            userid,
            key,
            album_id: albumId || '0',
            album_audio_id: albumAudioId || '0',
            clienttime: Math.floor(Date.now() / 1000),
            token: '',
            area_code: 1,
            module: '',
            ssa_flag: 'is_fromtrack',
            clientver: '12029',
            vipType: 6,
            ptype: 0,
            auth: '',
            mtype: 0,
            behavior: 'play',
            pid: 2,
            dfid: '-',
            pidversion: 3001,
            secret: randomGuid()
          };
          signature = md5(KG_V5_SIGN_A + sortedParams(params, '') + KG_V5_SIGN_A);
          api = 'https://gateway.kugou.com/v5/url?' + sortedParams(params, '&') + '&signature=' + signature;
          _context23.n = 1;
          return httpFetch(api, {
            method: 'GET',
            timeout: 4500,
            headers: {
              'User-Agent': 'Android800-AndroidPhone-12029-56-0-starlive-ctnet(13)',
              'KG-THash': '595ff94',
              'KG-FAKE': userid,
              'KG-Rec': '1',
              'KG-RC': '1',
              'x-router': 'tracker.kugou.com'
            }
          });
        case 1:
          res = _context23.v;
          d = res.body;
          if (!(d && d.status === 1 && Array.isArray(d.url) && d.url[0])) {
            _context23.n = 2;
            break;
          }
          return _context23.a(2, d.url[0]);
        case 2:
          if (!(d && d.status === 2)) {
            _context23.n = 3;
            break;
          }
          throw contentError('酷狗v5: 需要会员/付费（无登录态仅试听）');
        case 3:
          throw new Error('酷狗v5: ' + (d && (d.err_code || d.status) || '无数据'));
        case 4:
          return _context23.a(2);
      }
    }, _callee22);
  }));
  function kgV5Url(_x46, _x47, _x48, _x49) {
    return _kgV5Url.apply(this, arguments);
  }
  return kgV5Url;
}();
var KG_BACKENDS = [{
  name: 'MF·Thomas 酷狗',
  fetch: function () {
    var _fetch14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(songmid, quality) {
      var musicInfo,
        hash,
        _args24 = arguments;
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.n) {
          case 0:
            musicInfo = _args24.length > 2 && _args24[2] !== undefined ? _args24[2] : {};
            hash = musicInfo.hash || musicInfo.songmid || songmid;
            if (hash) {
              _context24.n = 1;
              break;
            }
            throw contentError('Thomas 酷狗: 缺少 hash');
          case 1:
            return _context24.a(2, mfThomas('kg', hash, quality));
        }
      }, _callee23);
    }));
    function fetch(_x50, _x51) {
      return _fetch14.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷狗v5签名',
  fetch: function () {
    var _fetch15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(songmid, quality) {
      var musicInfo,
        hash,
        _args25 = arguments;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.n) {
          case 0:
            musicInfo = _args25.length > 2 && _args25[2] !== undefined ? _args25[2] : {};
            hash = musicInfo.hash || musicInfo.songmid || songmid;
            if (hash) {
              _context25.n = 1;
              break;
            }
            throw new Error('酷狗v5: 缺少 hash');
          case 1:
            return _context25.a(2, kgV5Url(hash, musicInfo.albumId || musicInfo.album_id || '', musicInfo.albumAudioId || musicInfo.album_audio_id || '', quality));
        }
      }, _callee24);
    }));
    function fetch(_x52, _x53) {
      return _fetch15.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '酷狗官方',
  fetch: function () {
    var _fetch16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(songmid, quality) {
      var musicInfo,
        hash,
        albumId,
        mid,
        res,
        d,
        _args26 = arguments;
      return _regenerator().w(function (_context26) {
        while (1) switch (_context26.n) {
          case 0:
            musicInfo = _args26.length > 2 && _args26[2] !== undefined ? _args26[2] : {};
            hash = musicInfo.hash || musicInfo.songmid || songmid;
            if (hash) {
              _context26.n = 1;
              break;
            }
            throw new Error('酷狗官方: 缺少 hash');
          case 1:
            albumId = musicInfo.albumId || '';
            mid = randomGuid();
            _context26.n = 2;
            return httpFetch('https://wwwapi.kugou.com/yy/index.php?r=play/getdata&hash=' + encodeURIComponent(hash) + '&dfid=-&appid=1014&platid=4&album_id=' + encodeURIComponent(albumId) + '&ctype=51&mid=' + mid + '&clientver=10000', {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Referer: 'https://www.kugou.com/',
                Cookie: 'kg_mid=' + mid
              }
            });
          case 2:
            res = _context26.v;
            d = res.body;
            if (!(d && d.status === 1 && d.data && d.data.play_backup_url)) {
              _context26.n = 3;
              break;
            }
            return _context26.a(2, d.data.play_backup_url);
          case 3:
            if (!(d && d.status === 1 && d.data && d.data.play_url)) {
              _context26.n = 4;
              break;
            }
            return _context26.a(2, d.data.play_url);
          case 4:
            throw new Error('酷狗官方: 无数据');
          case 5:
            return _context26.a(2);
        }
      }, _callee25);
    }));
    function fetch(_x54, _x55) {
      return _fetch16.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(songmid, quality) {
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.n) {
          case 0:
            return _context27.a(2, getHywUrl('kg', songmid, quality));
        }
      }, _callee26);
    }));
    function fetch(_x56, _x57) {
      return _fetch17.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 咪咕后端池 ====================
// 排序策略（春·惊蛰）：实测可用的 MF 咪咕 PC / 温·咪咕前置；旧官方 v2.2、直接源、
// 自建 H5/v2.4 依次兜底，需要用户 key 的 HYW 放最后。
var extractMiguUrl = function extractMiguUrl(d) {
  return extractUrl(d, [['url'], ['playUrl'], ['play_url'], ['data'], ['data', 'url'], ['data', 'playUrl'], ['data', 'play_url'], ['data', 'data', 'url'], ['data', 'data', 'playUrl'], ['data', 'walkmanInfo', 'playUrl'], ['walkmanInfo', 'playUrl'], ['result', 'url'], ['result', 'playUrl']]);
};
var getMiguContentIds = function getMiguContentIds() {
  var musicInfo = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var fallback = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var contentId = musicInfo.contentId || musicInfo.content_id || musicInfo.contentid || musicInfo.songId || musicInfo.songid || musicInfo.id || fallback;
  var copyrightId = musicInfo.copyrightId || musicInfo.copyright_id || musicInfo.copyrightid || musicInfo.songmid || musicInfo.hash || fallback;
  return {
    contentId: String(contentId || '').trim(),
    copyrightId: String(copyrightId || '').trim()
  };
};

// LX 的咪咕 musicInfo 通常只带 copyrightId（songmid），没有真实 contentId；
// 而自建 H5 v2.4 接口的 contentId 必须是真实值，否则上游 500。
// 这里用咪咕公开搜索接口按「歌名 + 歌手」匹配，解析出真实 contentId/copyrightId 并缓存。
var MIGU_ID_CACHE_TTL_MS = 21600000; // 6 小时
var miguIdCache = new Map();
var fetchMiguSearch = /*#__PURE__*/function () {
  var _fetchMiguSearch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(keyword) {
    var url, res, d, rows;
    return _regenerator().w(function (_context28) {
      while (1) switch (_context28.n) {
        case 0:
          url = 'https://app.c.nf.migu.cn/MIGUM2.0/v1.0/content/search_all.do?text=' + encodeURIComponent(keyword) + '&pageNo=1&pageSize=10&searchSwitch=' + encodeURIComponent('{"song":1}');
          _context28.n = 1;
          return httpFetch(url, {
            method: 'GET',
            timeout: 5000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Linux; Android 12) AppleWebKit/537.36',
              Accept: 'application/json',
              Referer: 'https://m.music.migu.cn/'
            }
          });
        case 1:
          res = _context28.v;
          d = res.body;
          rows = d && d.songResultData && d.songResultData.result || [];
          return _context28.a(2, Array.isArray(rows) ? rows : []);
      }
    }, _callee27);
  }));
  function fetchMiguSearch(_x58) {
    return _fetchMiguSearch.apply(this, arguments);
  }
  return fetchMiguSearch;
}();
var normalizeCn = function normalizeCn(s) {
  return String(s || '').toLowerCase().replace(/\s+/g, '').replace(/[(（].*?[)）]/g, '');
};
var resolveMiguIds = /*#__PURE__*/function () {
  var _resolveMiguIds = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28() {
    var musicInfo,
      songmid,
      cacheKey,
      cached,
      supplied,
      hasSuppliedContentId,
      name,
      singer,
      candidates,
      normName,
      normSinger,
      _i2,
      _candidates,
      keyword,
      rows,
      hit,
      _iterator7,
      _step7,
      row,
      rowName,
      rowSinger,
      nameOk,
      singerOk,
      ids,
      guess,
      hasRealContentId,
      _args29 = arguments,
      _t6,
      _t7;
    return _regenerator().w(function (_context29) {
      while (1) switch (_context29.p = _context29.n) {
        case 0:
          musicInfo = _args29.length > 0 && _args29[0] !== undefined ? _args29[0] : {};
          songmid = _args29.length > 1 && _args29[1] !== undefined ? _args29[1] : '';
          cacheKey = 'mgid_' + songmid;
          cached = miguIdCache.get(cacheKey);
          if (!(cached && Date.now() - cached.timestamp < MIGU_ID_CACHE_TTL_MS)) {
            _context29.n = 1;
            break;
          }
          return _context29.a(2, cached.ids);
        case 1:
          // 已同时具备真实 contentId 与 copyrightId 时直接使用，不再额外搜索。
          supplied = getMiguContentIds(musicInfo, songmid);
          hasSuppliedContentId = !!(musicInfo.contentId || musicInfo.content_id || musicInfo.contentid);
          if (!(hasSuppliedContentId && supplied.contentId && supplied.copyrightId)) {
            _context29.n = 2;
            break;
          }
          miguIdCache.set(cacheKey, {
            ids: supplied,
            timestamp: Date.now()
          });
          return _context29.a(2, supplied);
        case 2:
          // 先按歌名+歌手匹配，再按歌名匹配
          name = musicInfo.name || musicInfo.songName || musicInfo.title || '';
          singer = musicInfo.singer || musicInfo.artist || musicInfo.author || '';
          candidates = [];
          if (name && singer) candidates.push((name + ' ' + singer).trim());
          if (name) candidates.push(name);
          normName = normalizeCn(name);
          normSinger = normalizeCn(singer);
          _i2 = 0, _candidates = candidates;
        case 3:
          if (!(_i2 < _candidates.length)) {
            _context29.n = 18;
            break;
          }
          keyword = _candidates[_i2];
          rows = [];
          _context29.p = 4;
          _context29.n = 5;
          return fetchMiguSearch(keyword);
        case 5:
          rows = _context29.v;
          _context29.n = 7;
          break;
        case 6:
          _context29.p = 6;
          _t6 = _context29.v;
          rows = [];
        case 7:
          hit = null;
          _iterator7 = _createForOfIteratorHelper(rows);
          _context29.p = 8;
          _iterator7.s();
        case 9:
          if ((_step7 = _iterator7.n()).done) {
            _context29.n = 12;
            break;
          }
          row = _step7.value;
          if (!(!row || !row.contentId || !row.copyrightId)) {
            _context29.n = 10;
            break;
          }
          return _context29.a(3, 11);
        case 10:
          rowName = normalizeCn(row.name);
          rowSinger = normalizeCn((row.singers || []).map(function (x) {
            return x && x.name;
          }).join(','));
          nameOk = normName ? rowName === normName || rowName.indexOf(normName) >= 0 : true;
          singerOk = normSinger ? rowSinger.indexOf(normSinger) >= 0 : true;
          if (!(nameOk && singerOk)) {
            _context29.n = 11;
            break;
          }
          hit = row;
          return _context29.a(3, 12);
        case 11:
          _context29.n = 9;
          break;
        case 12:
          _context29.n = 14;
          break;
        case 13:
          _context29.p = 13;
          _t7 = _context29.v;
          _iterator7.e(_t7);
        case 14:
          _context29.p = 14;
          _iterator7.f();
          return _context29.f(14);
        case 15:
          if (hit) {
            _context29.n = 16;
            break;
          }
          return _context29.a(3, 17);
        case 16:
          ids = {
            contentId: String(hit.contentId).trim(),
            copyrightId: String(hit.copyrightId).trim()
          };
          miguIdCache.set(cacheKey, {
            ids,
            timestamp: Date.now()
          });
          return _context29.a(2, ids);
        case 17:
          _i2++;
          _context29.n = 3;
          break;
        case 18:
          // 搜索无结果：回退到 musicInfo 自带字段（若有真实 contentId 则可用）
          guess = getMiguContentIds(musicInfo, songmid);
          hasRealContentId = !!(musicInfo.contentId || musicInfo.content_id || musicInfo.contentid);
          if (!(hasRealContentId && guess.contentId && guess.copyrightId)) {
            _context29.n = 19;
            break;
          }
          miguIdCache.set(cacheKey, {
            ids: guess,
            timestamp: Date.now()
          });
          return _context29.a(2, guess);
        case 19:
          throw new Error('咪咕搜索解析: 未匹配到歌曲（' + String(name || songmid || '').slice(0, 40) + '）');
        case 20:
          return _context29.a(2);
      }
    }, _callee28, null, [[8, 13, 14, 15], [4, 6]]);
  }));
  function resolveMiguIds() {
    return _resolveMiguIds.apply(this, arguments);
  }
  return resolveMiguIds;
}();
var miguFetchH5v24 = /*#__PURE__*/function () {
  var _miguFetchH5v = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29(ids, toneFlag) {
    var api, res, d, play;
    return _regenerator().w(function (_context30) {
      while (1) switch (_context30.n) {
        case 0:
          api = MIGU_H5V24_BASE + '?token=' + encodeURIComponent(MIGU_H5V24_TOKEN) + '&contentId=' + encodeURIComponent(ids.contentId) + '&copyrightId=' + encodeURIComponent(ids.copyrightId) + '&toneFlag=' + encodeURIComponent(toneFlag);
          _context30.n = 1;
          return httpFetch(api, {
            method: 'GET',
            timeout: 4000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Linux; Android)',
              Koneko: MIGU_H5V24_KONEKO,
              ynx: MIGU_H5V24_YNX,
              des: MIGU_H5V24_DES,
              Accept: 'application/json'
            }
          });
        case 1:
          res = _context30.v;
          d = res.body;
          play = extractMiguUrl(d);
          if (!(play && !isMiguInvalidUrl(play))) {
            _context30.n = 2;
            break;
          }
          return _context30.a(2, play);
        case 2:
          throw new Error('自建咪咕H5v2.4: ' + (d && (d.msg || d.message) || '无可用直链'));
        case 3:
          return _context30.a(2);
      }
    }, _callee29);
  }));
  function miguFetchH5v24(_x59, _x60) {
    return _miguFetchH5v.apply(this, arguments);
  }
  return miguFetchH5v24;
}();

// 咪咕官方 listen-url v2.4：songId 用 copyrightId（resourceType=E），返回 data[0].url
var miguAppV24 = /*#__PURE__*/function () {
  var _miguAppV = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(copyrightId, toneFlag) {
    var api, res, d, list, url, play;
    return _regenerator().w(function (_context31) {
      while (1) switch (_context31.n) {
        case 0:
          api = MIGU_APP_V24 + '?netType=01&resourceType=E&songId=' + encodeURIComponent(copyrightId) + '&toneFlag=' + encodeURIComponent(toneFlag);
          _context31.n = 1;
          return httpFetch(api, {
            method: 'GET',
            timeout: 5000,
            headers: {
              channel: '014000D',
              token: MIGU_APP_TOKEN,
              aversionid: MIGU_AVERSIONID,
              'User-Agent': 'Mozilla/5.0 (Linux; Android 12) AppleWebKit/537.36'
            }
          });
        case 1:
          res = _context31.v;
          d = res.body;
          list = d && d.data || [];
          url = (Array.isArray(list) ? list[0] : list) && (Array.isArray(list) ? list[0].url : list.url);
          play = normalizeUrl(url || '');
          if (!(play && !isMiguInvalidUrl(play))) {
            _context31.n = 2;
            break;
          }
          return _context31.a(2, play);
        case 2:
          throw new Error('咪咕官方v2.4: ' + (d && d.info || '无可用直链'));
        case 3:
          return _context31.a(2);
      }
    }, _callee30);
  }));
  function miguAppV24(_x61, _x62) {
    return _miguAppV.apply(this, arguments);
  }
  return miguAppV24;
}();

// 咪咕官方 listen-url v2.2：轻头（channel+uid），返回 data.url
var miguAppV22 = /*#__PURE__*/function () {
  var _miguAppV2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31(copyrightId, toneFlag) {
    var api, res, d, play;
    return _regenerator().w(function (_context32) {
      while (1) switch (_context32.n) {
        case 0:
          api = MIGU_APP_V22 + '?netType=01&resourceType=E&songId=' + encodeURIComponent(copyrightId) + '&toneFlag=' + encodeURIComponent(toneFlag);
          _context32.n = 1;
          return httpFetch(api, {
            method: 'GET',
            timeout: 5000,
            headers: {
              channel: '0146951',
              uid: '0',
              'User-Agent': 'Mozilla/5.0 (Linux; Android 12)'
            }
          });
        case 1:
          res = _context32.v;
          d = res.body;
          play = normalizeUrl(d && d.data && (d.data.url || d.data.playUrl) || '');
          if (play.startsWith('//')) play = 'https:' + play;
          if (!(play && !isMiguInvalidUrl(play))) {
            _context32.n = 2;
            break;
          }
          return _context32.a(2, play);
        case 2:
          throw new Error('咪咕官方v2.2: ' + (d && d.info || '无可用直链'));
        case 3:
          return _context32.a(2);
      }
    }, _callee31);
  }));
  function miguAppV22(_x63, _x64) {
    return _miguAppV2.apply(this, arguments);
  }
  return miguAppV22;
}();

// Domdkw/MusicFree-migu：先取公开 PQ，再按原插件规则替换音质目录和扩展名。
var MIGU_MF_QUALITY = {
  '128k': 'PQ',
  '320k': 'HQ',
  flac: 'SQ',
  flac24bit: 'ZQ24'
};
var MIGU_MF_PATH = {
  LQ: encodeURI('全曲试听/Mp3_64_22_16'),
  PQ: encodeURI('标清高清/MP3_128_16_Stero'),
  HQ: encodeURI('标清高清/MP3_320_16_Stero'),
  SQ: encodeURI('歌曲下载/flac'),
  ZQ24: encodeURI('歌曲下载/flac_24bit')
};
var MIGU_MF_EXT = {
  LQ: '.mp3',
  PQ: '.mp3',
  HQ: '.mp3',
  SQ: '.flac',
  ZQ24: '.flac'
};
var convertMiguQualityUrl = function convertMiguQualityUrl(url, quality) {
  var target = MIGU_MF_QUALITY[quality];
  if (!target) throw contentError('咪咕PC: 不支持的音质');
  var clean = normalizeUrl(url).split('?')[0];
  var from = Object.keys(MIGU_MF_PATH).find(function (key) {
    return clean.includes(MIGU_MF_PATH[key]);
  });
  if (!from) throw contentError('咪咕PC: 无法识别音质目录');
  var converted = clean.replace(MIGU_MF_PATH[from], MIGU_MF_PATH[target]);
  var fromExt = MIGU_MF_EXT[from];
  if (fromExt && converted.toLowerCase().endsWith(fromExt)) {
    converted = converted.slice(0, -fromExt.length) + MIGU_MF_EXT[target];
  }
  return converted;
};
var miguPcV1 = /*#__PURE__*/function () {
  var _miguPcV = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(songmid, quality) {
    var musicInfo,
      ids,
      query,
      res,
      d,
      _args33 = arguments;
    return _regenerator().w(function (_context33) {
      while (1) switch (_context33.n) {
        case 0:
          musicInfo = _args33.length > 2 && _args33[2] !== undefined ? _args33[2] : {};
          _context33.n = 1;
          return resolveMiguIds(musicInfo, songmid);
        case 1:
          ids = _context33.v;
          query = objToForm({
            contentId: ids.contentId,
            copyrightId: ids.copyrightId,
            resourceType: String(musicInfo.resourceType || musicInfo.resource_type || '2'),
            toneFlag: 'PQ'
          });
          _context33.n = 2;
          return httpFetch('https://app.c.vip.migu.cn/MIGUM3.0/strategy/pc/listen/v1.0?' + query, {
            method: 'GET',
            timeout: 4500,
            headers: {
              Channel: '014X031',
              'User-Agent': 'Mozilla/5.0',
              Accept: 'application/json'
            }
          });
        case 2:
          res = _context33.v;
          d = res.body;
          if (!(d && String(d.code) === '000000' && d.data && d.data.url)) {
            _context33.n = 3;
            break;
          }
          return _context33.a(2, convertMiguQualityUrl(d.data.url, quality));
        case 3:
          throw contentError('咪咕PC: ' + (d && d.info || '无可用直链'));
        case 4:
          return _context33.a(2);
      }
    }, _callee32);
  }));
  function miguPcV1(_x65, _x66) {
    return _miguPcV.apply(this, arguments);
  }
  return miguPcV1;
}();

// 温·咪咕 MF（101.200.224.166/musicfree/wmg.js）：搜索补全 ID 后取真实 contentId。
var miguWen = /*#__PURE__*/function () {
  var _miguWen = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(songmid, quality) {
    var musicInfo,
      ids,
      toneFlag,
      query,
      res,
      d,
      _args34 = arguments;
    return _regenerator().w(function (_context34) {
      while (1) switch (_context34.n) {
        case 0:
          musicInfo = _args34.length > 2 && _args34[2] !== undefined ? _args34[2] : {};
          if (MIGU_WEN_KEY) {
            _context34.n = 1;
            break;
          }
          throw contentError('温·咪咕: 未配置 @migu_wen_key');
        case 1:
          _context34.n = 2;
          return resolveMiguIds(musicInfo, songmid);
        case 2:
          ids = _context34.v;
          toneFlag = quality === '320k' ? 'HQ' : quality === 'flac' || quality === 'flac24bit' ? 'SQ' : 'PQ';
          query = objToForm({
            key: MIGU_WEN_KEY,
            action: 'musicSource',
            id: ids.contentId,
            copyright_id: ids.copyrightId,
            resource_type: '2',
            quality: toneFlag
          });
          _context34.n = 3;
          return httpFetch('http://101.200.224.166/musicfree/index.php?' + query, {
            method: 'GET',
            timeout: 4500,
            headers: {
              'User-Agent': 'Mozilla/5.0',
              Accept: 'application/json'
            }
          });
        case 3:
          res = _context34.v;
          d = res.body;
          if (!(d && d.url)) {
            _context34.n = 4;
            break;
          }
          return _context34.a(2, d.url);
        case 4:
          throw contentError('温·咪咕: ' + (d && (d.message || d.msg || d.error) || '无可用直链'));
        case 5:
          return _context34.a(2);
      }
    }, _callee33);
  }));
  function miguWen(_x67, _x68) {
    return _miguWen.apply(this, arguments);
  }
  return miguWen;
}();
var MG_BACKENDS = [{
  name: 'MF·咪咕 PC',
  fetch: miguPcV1
}, {
  name: 'MF·温 咪咕',
  fetch: miguWen
}, {
  name: '咪咕官方v2.2',
  fetch: function () {
    var _fetch18 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(songmid, quality) {
      var musicInfo,
        ids,
        copyrightId,
        _args35 = arguments;
      return _regenerator().w(function (_context35) {
        while (1) switch (_context35.n) {
          case 0:
            musicInfo = _args35.length > 2 && _args35[2] !== undefined ? _args35[2] : {};
            ids = getMiguContentIds(musicInfo, songmid);
            copyrightId = ids.copyrightId || songmid;
            if (copyrightId) {
              _context35.n = 1;
              break;
            }
            throw new Error('咪咕官方v2.2: 缺少 copyrightId');
          case 1:
            return _context35.a(2, miguAppV22(copyrightId, MG_TONE_FLAG_MAP[quality] || 'PQ'));
        }
      }, _callee34);
    }));
    function fetch(_x69, _x70) {
      return _fetch18.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Migu直接源',
  fetch: function () {
    var _fetch19 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(songmid, quality) {
      var musicInfo,
        level,
        ids,
        copyrightId,
        res,
        d,
        play,
        _args36 = arguments;
      return _regenerator().w(function (_context36) {
        while (1) switch (_context36.n) {
          case 0:
            musicInfo = _args36.length > 2 && _args36[2] !== undefined ? _args36[2] : {};
            level = MG_TONE_FLAG_MAP[quality] || 'PQ';
            ids = getMiguContentIds(musicInfo, songmid);
            copyrightId = ids.copyrightId || songmid;
            _context36.n = 1;
            return httpFetch('https://music.migu.cn/v3/api/music/audioPlayer/getPlayInfo?copyrightId=' + encodeURIComponent(copyrightId) + '&type=1&level=' + level, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Referer: 'https://music.migu.cn/'
              }
            });
          case 1:
            res = _context36.v;
            d = res.body;
            play = extractMiguUrl(d);
            if (!(play && !isMiguInvalidUrl(play))) {
              _context36.n = 2;
              break;
            }
            return _context36.a(2, play);
          case 2:
            throw new Error('Migu直接源: 无数据');
          case 3:
            return _context36.a(2);
        }
      }, _callee35);
    }));
    function fetch(_x71, _x72) {
      return _fetch19.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'Migu API',
  fetch: function () {
    var _fetch20 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36(songmid, quality) {
      var musicInfo,
        qualityParam,
        ids,
        copyrightId,
        res,
        d,
        play,
        _args37 = arguments;
      return _regenerator().w(function (_context37) {
        while (1) switch (_context37.n) {
          case 0:
            musicInfo = _args37.length > 2 && _args37[2] !== undefined ? _args37[2] : {};
            qualityParam = MG_TONE_FLAG_MAP[quality] || 'PQ';
            ids = getMiguContentIds(musicInfo, songmid);
            copyrightId = ids.copyrightId || songmid;
            _context37.n = 1;
            return httpFetch('https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.2?copyrightId=' + encodeURIComponent(copyrightId) + '&quality=' + qualityParam, {
              method: 'GET',
              timeout: 5000,
              headers: {
                'User-Agent': 'Mozilla/5.0',
                Accept: 'application/json',
                Referer: 'https://app.c.nf.migu.cn/'
              }
            });
          case 1:
            res = _context37.v;
            d = res.body;
            play = extractMiguUrl(d);
            if (!(play && !isMiguInvalidUrl(play))) {
              _context37.n = 2;
              break;
            }
            return _context37.a(2, play);
          case 2:
            throw new Error('Migu API: ' + (d && (d.info || d.msg) || '无数据'));
          case 3:
            return _context37.a(2);
        }
      }, _callee36);
    }));
    function fetch(_x73, _x74) {
      return _fetch20.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '自建咪咕H5v2.4',
  fetch: function () {
    var _fetch21 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37(songmid, quality) {
      var musicInfo,
        toneFlag,
        guess,
        hasRealContentId,
        ids,
        _args38 = arguments,
        _t8;
      return _regenerator().w(function (_context38) {
        while (1) switch (_context38.p = _context38.n) {
          case 0:
            musicInfo = _args38.length > 2 && _args38[2] !== undefined ? _args38[2] : {};
            if (!(!MIGU_H5V24_BASE || !MIGU_H5V24_TOKEN)) {
              _context38.n = 1;
              break;
            }
            throw new Error('自建咪咕H5v2.4: 未配置接口');
          case 1:
            toneFlag = MG_TONE_FLAG_MAP[quality] || 'PQ'; // 优先用 musicInfo 自带的真实 contentId；失败则走搜索解析兜底
            guess = getMiguContentIds(musicInfo, songmid);
            hasRealContentId = !!(musicInfo.contentId || musicInfo.content_id || musicInfo.contentid);
            if (!(hasRealContentId && guess.contentId && guess.copyrightId)) {
              _context38.n = 5;
              break;
            }
            _context38.p = 2;
            _context38.n = 3;
            return miguFetchH5v24(guess, toneFlag);
          case 3:
            return _context38.a(2, _context38.v);
          case 4:
            _context38.p = 4;
            _t8 = _context38.v;
          case 5:
            _context38.n = 6;
            return resolveMiguIds(musicInfo, songmid);
          case 6:
            ids = _context38.v;
            return _context38.a(2, miguFetchH5v24(ids, toneFlag));
        }
      }, _callee37, null, [[2, 4]]);
    }));
    function fetch(_x75, _x76) {
      return _fetch21.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: '咪咕官方v2.4',
  fetch: function () {
    var _fetch22 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38(songmid, quality) {
      var musicInfo,
        ids,
        copyrightId,
        _args39 = arguments;
      return _regenerator().w(function (_context39) {
        while (1) switch (_context39.n) {
          case 0:
            musicInfo = _args39.length > 2 && _args39[2] !== undefined ? _args39[2] : {};
            ids = getMiguContentIds(musicInfo, songmid);
            copyrightId = ids.copyrightId || songmid;
            if (copyrightId) {
              _context39.n = 1;
              break;
            }
            throw new Error('咪咕官方v2.4: 缺少 copyrightId');
          case 1:
            return _context39.a(2, miguAppV24(copyrightId, MG_TONE_FLAG_MAP[quality] || 'PQ'));
        }
      }, _callee38);
    }));
    function fetch(_x77, _x78) {
      return _fetch22.apply(this, arguments);
    }
    return fetch;
  }()
}, {
  name: 'HYWmusic',
  fetch: function () {
    var _fetch23 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39(songmid, quality) {
      return _regenerator().w(function (_context40) {
        while (1) switch (_context40.n) {
          case 0:
            return _context40.a(2, getHywUrl('mg', songmid, quality));
        }
      }, _callee39);
    }));
    function fetch(_x79, _x80) {
      return _fetch23.apply(this, arguments);
    }
    return fetch;
  }()
}];

// ==================== 统一音源注册表 ====================
// 平台名称、音质和后端在同一处注册，事件处理与初始化不再各自维护映射。
var SOURCE_CONFIG = {
  wy: {
    name: '网易云音乐',
    qualitys: MUSIC_QUALITY.wy,
    backends: WY_BACKENDS
  },
  kw: {
    name: '酷我音乐',
    qualitys: MUSIC_QUALITY.kw,
    backends: KW_BACKENDS
  },
  tx: {
    name: 'QQ音乐',
    qualitys: MUSIC_QUALITY.tx,
    backends: TX_BACKENDS
  },
  kg: {
    name: '酷狗音乐',
    qualitys: MUSIC_QUALITY.kg,
    backends: KG_BACKENDS
  },
  mg: {
    name: '咪咕音乐',
    qualitys: MUSIC_QUALITY.mg,
    backends: MG_BACKENDS
  }
};

// ==================== 歌曲 ID 提取与音质候选 ====================
var getSongIdBySource = function getSongIdBySource(source) {
  var musicInfo = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  if (source === 'kw') return getKwRid(musicInfo);
  if (source === 'kg') return musicInfo.hash || musicInfo.songmid || musicInfo.id || musicInfo.albumAudioId || '';
  if (source === 'mg') return musicInfo.copyrightId || musicInfo.copyright_id || musicInfo.contentId || musicInfo.songmid || musicInfo.id || musicInfo.hash || '';
  if (source === 'tx') return musicInfo.songmid || musicInfo.mediaMid || musicInfo.strMediaMid || musicInfo.songId || musicInfo.id || musicInfo.hash || '';
  if (source === 'wy') return musicInfo.hash || musicInfo.songmid || musicInfo.id || ''; // LX 网易源 hash 即数字 id
  return musicInfo.hash || musicInfo.songmid || musicInfo.id || '';
};
var uniq = function uniq(arr) {
  var list = [];
  var _iterator8 = _createForOfIteratorHelper(arr),
    _step8;
  try {
    for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
      var item = _step8.value;
      if (item && !list.includes(item)) list.push(item);
    }
  } catch (err) {
    _iterator8.e(err);
  } finally {
    _iterator8.f();
  }
  return list;
};

// 从请求档位逐级向下回退，避免 flac 不可用时直接跳到 128k；故障路由在同一请求内
// 不会重复消耗后续音质的预算，内容缺失/无权限则允许继续降级。
var QUALITY_ORDER = ['flac24bit', 'flac', '320k', '128k'];
var WALNUT_QUALITY_ALIAS = {
  master: 'flac24bit',
  atmos_plus: 'flac24bit',
  atmos: 'flac24bit',
  hires: 'flac24bit'
};
var getQualityCandidates = function getQualityCandidates(source, requestedQuality) {
  var supported = MUSIC_QUALITY[source] || [LOWEST_QUALITY];
  var normalized = WALNUT_QUALITY_ALIAS[requestedQuality] || requestedQuality;
  var requested = supported.includes(normalized) ? normalized : LOWEST_QUALITY;
  var start = QUALITY_ORDER.indexOf(requested);
  var candidates = uniq(QUALITY_ORDER.slice(start < 0 ? QUALITY_ORDER.length - 1 : start)).filter(function (q) {
    return supported.includes(q);
  });
  return candidates.length ? candidates : [LOWEST_QUALITY];
};

// ==================== 核心请求（日志 + 冷却 + 时间预算 + 顺序兜底） ====================
// 调度策略：顺序兜底 + 路由级冷却 + 单后端硬超时 + 逐级降音质。
// 网络/协议故障才冷却；歌曲不存在、未配置、无权限等内容错误不影响其他歌曲。
// Walnut 主流程默认 8 秒超时，留 1 秒给脚本桥接与播放器，避免 URL 已生成却被客户端取消。
var REQUEST_BUDGET_MS = 7000;
var MIN_ATTEMPT_BUDGET_MS = 1200;
var BACKEND_TIMEOUT_MS = 4500;
var CONTENT_ERROR_PATTERN = /缺少|不支持|未配置|会员|付费|试听|无权限|无数据|歌曲下线|未匹配|暂无音源|鉴权失败|无可用直链/;
var shouldCooldown = function shouldCooldown(error) {
  var reason = error && error.message || String(error);
  return !(error && error.noCooldown) && !CONTENT_ERROR_PATTERN.test(reason);
};
var withTimeout = function withTimeout(promise, timeout, name) {
  return new Promise(function (resolve, reject) {
    var timer = setTimeout(function () {
      return reject(new Error(name + ': 后端硬超时'));
    }, timeout);
    Promise.resolve(promise).then(function (value) {
      clearTimeout(timer);
      resolve(value);
    }, function (error) {
      clearTimeout(timer);
      reject(error);
    });
  });
};
var handleGetMusicUrl = /*#__PURE__*/function () {
  var _handleGetMusicUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40(source) {
    var musicInfo,
      quality,
      t0,
      songId,
      name,
      singer,
      sourceConfig,
      backends,
      qualityCandidates,
      deadline,
      cooling,
      hot,
      tryList,
      errors,
      attemptedQualities,
      failedRoutes,
      budgetExhausted,
      _iterator9,
      _step9,
      targetQuality,
      cacheKey,
      cached,
      _iterator0,
      _step0,
      backend,
      routeKey,
      remaining,
      at,
      url,
      ms,
      clean,
      _ms,
      reason,
      cool,
      head,
      summary,
      _args41 = arguments,
      _t9,
      _t0,
      _t1;
    return _regenerator().w(function (_context41) {
      while (1) switch (_context41.p = _context41.n) {
        case 0:
          musicInfo = _args41.length > 1 && _args41[1] !== undefined ? _args41[1] : {};
          quality = _args41.length > 2 && _args41[2] !== undefined ? _args41[2] : LOWEST_QUALITY;
          t0 = Date.now();
          songId = getSongIdBySource(source, musicInfo);
          if (!songId && source === 'mg') {
            // 咪咕兜底：musicInfo 缺少 ID 时允许纯搜索解析（按歌名+歌手）
            name = musicInfo.name || musicInfo.songName || musicInfo.title || '';
            singer = musicInfo.singer || musicInfo.artist || musicInfo.author || '';
            if ((name + singer).trim()) songId = 'search:' + name + ' ' + singer;
          }
          if (songId) {
            _context41.n = 1;
            break;
          }
          Logger.error(source, '无法获取歌曲ID（musicInfo 缺少 id/hash/rid/copyrightId 等字段）');
          throw new Error('无法获取歌曲ID');
        case 1:
          sourceConfig = SOURCE_CONFIG[source];
          backends = sourceConfig && sourceConfig.backends;
          if (!(!backends || !backends.length)) {
            _context41.n = 2;
            break;
          }
          Logger.error(source, '未知音源或没有可用后端: ' + source);
          throw new Error('未知音源或没有可用后端: ' + source);
        case 2:
          qualityCandidates = getQualityCandidates(source, quality);
          deadline = t0 + REQUEST_BUDGET_MS; // 失败冷却：跳过近期失败过的后端；若该平台全部后端都在冷却中则照常尝试
          cooling = backends.filter(function (b) {
            return inBackendCooldown(source, b.name);
          });
          hot = backends.filter(function (b) {
            return !inBackendCooldown(source, b.name);
          });
          tryList = hot.length ? hot : backends;
          if (cooling.length && hot.length) {
            Logger.info(source, '冷却跳过 ' + cooling.length + ' 个后端: ' + cooling.map(function (b) {
              return b.name;
            }).join(', '));
          }
          Logger.info(source, '取链开始 songId=' + songId + ' 请求音质=' + quality + ' 候选音质=' + qualityCandidates.join('/') + ' 后端=' + tryList.length + '/' + backends.length + (hot.length ? '' : '（全部冷却中，忽略冷却照常尝试）'));
          errors = [];
          attemptedQualities = [];
          failedRoutes = new Set();
          budgetExhausted = false;
          _iterator9 = _createForOfIteratorHelper(qualityCandidates);
          _context41.p = 3;
          _iterator9.s();
        case 4:
          if ((_step9 = _iterator9.n()).done) {
            _context41.n = 19;
            break;
          }
          targetQuality = _step9.value;
          attemptedQualities.push(targetQuality);
          cacheKey = buildCacheKey(source, songId, targetQuality);
          cached = getCachedUrl(cacheKey);
          if (!cached) {
            _context41.n = 5;
            break;
          }
          Logger.info(source, '缓存命中 ' + songId + ' ' + targetQuality + '（总耗时 ' + (Date.now() - t0) + 'ms）');
          return _context41.a(2, cached);
        case 5:
          _iterator0 = _createForOfIteratorHelper(tryList);
          _context41.p = 6;
          _iterator0.s();
        case 7:
          if ((_step0 = _iterator0.n()).done) {
            _context41.n = 15;
            break;
          }
          backend = _step0.value;
          routeKey = cooldownKey(source, backend.name); // 网络故障已在本次请求中确认，后续音质不再重复撞击同一路由。
          if (!failedRoutes.has(routeKey)) {
            _context41.n = 8;
            break;
          }
          return _context41.a(3, 14);
        case 8:
          remaining = deadline - Date.now();
          if (!(remaining < MIN_ATTEMPT_BUDGET_MS)) {
            _context41.n = 9;
            break;
          }
          budgetExhausted = true;
          Logger.warn(source, '时间预算用尽（' + REQUEST_BUDGET_MS + 'ms），停止后续尝试');
          return _context41.a(3, 19);
        case 9:
          at = Date.now();
          _context41.p = 10;
          _context41.n = 11;
          return withTimeout(backend.fetch(songId, targetQuality, musicInfo), Math.min(BACKEND_TIMEOUT_MS, remaining), backend.name);
        case 11:
          url = _context41.v;
          ms = Date.now() - at;
          if (!isPlayableUrl(url, source)) {
            _context41.n = 12;
            break;
          }
          clean = normalizeUrl(url);
          setCachedUrl(cacheKey, clean);
          clearBackendCooldown(source, backend.name);
          Logger.info(source, backend.name + ' 成功 ' + targetQuality + ' ' + ms + 'ms -> ' + clean.slice(0, 80));
          Logger.info(source, '取链完成 总耗时 ' + (Date.now() - t0) + 'ms（后端 ' + backend.name + '，音质 ' + targetQuality + '）');
          return _context41.a(2, clean);
        case 12:
          markBackendFail(source, backend.name, '返回无效URL');
          failedRoutes.add(routeKey);
          Logger.warn(source, backend.name + ' 返回无效URL ' + ms + 'ms（冷却 ' + Math.round(BACKEND_COOLDOWN_MS / 60000) + ' 分钟）');
          errors.push(targetQuality + ' ' + backend.name + ': 返回无效URL');
          _context41.n = 14;
          break;
        case 13:
          _context41.p = 13;
          _t9 = _context41.v;
          _ms = Date.now() - at;
          reason = _t9 && _t9.message || String(_t9);
          cool = shouldCooldown(_t9);
          if (cool) {
            markBackendFail(source, backend.name, reason);
            failedRoutes.add(routeKey);
          }
          Logger.warn(source, backend.name + ' 失败 ' + _ms + 'ms ' + reason + (cool ? '' : '（内容错误，不冷却）'));
          errors.push(targetQuality + ' ' + backend.name + ': ' + reason);
        case 14:
          _context41.n = 7;
          break;
        case 15:
          _context41.n = 17;
          break;
        case 16:
          _context41.p = 16;
          _t0 = _context41.v;
          _iterator0.e(_t0);
        case 17:
          _context41.p = 17;
          _iterator0.f();
          return _context41.f(17);
        case 18:
          _context41.n = 4;
          break;
        case 19:
          _context41.n = 21;
          break;
        case 20:
          _context41.p = 20;
          _t1 = _context41.v;
          _iterator9.e(_t1);
        case 21:
          _context41.p = 21;
          _iterator9.f();
          return _context41.f(21);
        case 22:
          head = budgetExhausted ? '时间预算用尽，部分后端未及尝试（耗时 ' + (Date.now() - t0) + 'ms，已尝试音质：' + attemptedQualities.join(', ') + '）' : '所有后端均失败（耗时 ' + (Date.now() - t0) + 'ms，已尝试音质：' + attemptedQualities.join(', ') + '）';
          summary = head + '\n' + errors.join('\n');
          Logger.error(source, '取链失败 ' + songId + ' —— ' + summary.replace(/\n/g, ' | '));
          throw new Error(summary);
        case 23:
          return _context41.a(2);
      }
    }, _callee40, null, [[10, 13], [6, 16, 17, 18], [3, 20, 21, 22]]);
  }));
  function handleGetMusicUrl(_x81) {
    return _handleGetMusicUrl.apply(this, arguments);
  }
  return handleGetMusicUrl;
}();

// ==================== 事件注册 ====================
on(EVENT_NAMES.request, function (_ref) {
  var action = _ref.action,
    source = _ref.source,
    info = _ref.info;
  switch (action) {
    case 'musicUrl':
      return handleGetMusicUrl(source, info.musicInfo, info.type).then(function (url) {
        return Promise.resolve(url);
      }).catch(function (err) {
        return Promise.reject(err);
      });
    default:
      return Promise.reject(new Error('action not support: ' + action));
  }
});

// ==================== 初始化 ====================
var musicSources = {};
MUSIC_SOURCE.forEach(function (item) {
  var source = SOURCE_CONFIG[item];
  musicSources[item] = {
    name: source.name,
    type: 'music',
    actions: ['musicUrl'],
    qualitys: source.qualitys
  };
});
send(EVENT_NAMES.inited, {
  openDevTools: false,
  sources: musicSources
});

// 启动日志（同时写入环形缓冲，可用 __coconutLog.dump() 导出）
Logger.info('INIT', '拾光音源 春·谷雨 已加载完成 (' + (env || 'unknown') + (version ? '，LX ' + version : '') + ')');
Logger.info('INIT', '平台顺序: ' + MUSIC_SOURCE.join(' -> '));
Logger.info('INIT', '后端数: ' + MUSIC_SOURCE.map(function (key) {
  return SOURCE_CONFIG[key].name + '=' + SOURCE_CONFIG[key].backends.length;
}).join(' | '));
Logger.info('INIT', '兜底策略: MF/LX 顺序兜底 + 路由冷却 ' + Math.round(BACKEND_COOLDOWN_MS / 60000) + ' 分钟 + 单后端 ' + BACKEND_TIMEOUT_MS + 'ms + 总预算 ' + REQUEST_BUDGET_MS + 'ms');
Logger.info('INIT', '可选配置: @tx_cookie ' + (HAS_TX_COOKIE ? '已填写' : '未填') + ' | @wy_cookie ' + (HAS_WY_COOKIE ? '已填写' : '未填') + ' | @hyw_key ' + (HYW_CARD_KEY ? '已填写' : '未填') + ' | @canxiang_token ' + (config.canxiang_token ? '已填写' : '使用内置') + ' | @wanfeng_key/@yunmge_token/@apizero_key ' + (config.wanfeng_key || config.yunmge_token || config.apizero_key ? '部分已填' : '未填（用内置默认值）') + ' | @migu_wen_key ' + (config.migu_wen_key ? '已填写' : '使用公共默认值'));