(function () {
  /* The client module loader serves a bundle under the id of the Loader row
     that owns it. A row can outlive a rename, so take the id from the request
     URL when it names one bundle; the package name is the fallback for combo
     URLs and test harnesses without a document. */
  const moduleId = (() => {
    try {
      const src = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || '';
      const at = src.indexOf('/plugins/??');
      if (at === -1) return null;
      const rest = src.slice(at + '/plugins/??'.length);
      if (rest.indexOf(',') !== -1) return null;
      const cut = rest.indexOf('/client.js');
      if (cut <= 0) return null;
      return decodeURIComponent(rest.slice(0, cut));
    } catch (error) {
      return null;
    }
  })() || 'dsh-json-tree-preview';

  window.__ModuleLoader__.load({
    id: moduleId,
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      var __create = Object.create;
      var __defProp = Object.defineProperty;
      var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
      var __getOwnPropNames = Object.getOwnPropertyNames;
      var __getProtoOf = Object.getPrototypeOf;
      var __hasOwnProp = Object.prototype.hasOwnProperty;
      var __commonJS = (cb, mod) => function __require() {
        try {
          return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
        } catch (e) {
          throw mod = 0, e;
        }
      };
      var __export = (target, all) => {
        for (var name in all)
          __defProp(target, name, { get: all[name], enumerable: true });
      };
      var __copyProps = (to, from, except, desc) => {
        if (from && typeof from === "object" || typeof from === "function") {
          for (let key of __getOwnPropNames(from))
            if (!__hasOwnProp.call(to, key) && key !== except)
              __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
        }
        return to;
      };
      var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
        // If the importer is in node compatibility mode or this is not an ESM
        // file that has been converted to a CommonJS file using a Babel-
        // compatible transform (i.e. "__esModule" has not been set), then set
        // "default" to the CommonJS "module.exports" for node compatibility.
        isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
        mod
      ));
      var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

      // node_modules/.pnpm/json5@2.2.3/node_modules/json5/dist/index.js
      var require_dist = __commonJS({
        "node_modules/.pnpm/json5@2.2.3/node_modules/json5/dist/index.js"(exports, module2) {
          (function(global, factory) {
            typeof exports === "object" && typeof module2 !== "undefined" ? module2.exports = factory() : typeof define === "function" && define.amd ? define(factory) : global.JSON5 = factory();
          })(exports, (function() {
            "use strict";
            function createCommonjsModule(fn, module3) {
              return module3 = { exports: {} }, fn(module3, module3.exports), module3.exports;
            }
            var _global = createCommonjsModule(function(module3) {
              var global = module3.exports = typeof window != "undefined" && window.Math == Math ? window : typeof self != "undefined" && self.Math == Math ? self : Function("return this")();
              if (typeof __g == "number") {
                __g = global;
              }
            });
            var _core = createCommonjsModule(function(module3) {
              var core = module3.exports = { version: "2.6.5" };
              if (typeof __e == "number") {
                __e = core;
              }
            });
            var _core_1 = _core.version;
            var _isObject = function(it) {
              return typeof it === "object" ? it !== null : typeof it === "function";
            };
            var _anObject = function(it) {
              if (!_isObject(it)) {
                throw TypeError(it + " is not an object!");
              }
              return it;
            };
            var _fails = function(exec) {
              try {
                return !!exec();
              } catch (e) {
                return true;
              }
            };
            var _descriptors = !_fails(function() {
              return Object.defineProperty({}, "a", { get: function() {
                return 7;
              } }).a != 7;
            });
            var document2 = _global.document;
            var is = _isObject(document2) && _isObject(document2.createElement);
            var _domCreate = function(it) {
              return is ? document2.createElement(it) : {};
            };
            var _ie8DomDefine = !_descriptors && !_fails(function() {
              return Object.defineProperty(_domCreate("div"), "a", { get: function() {
                return 7;
              } }).a != 7;
            });
            var _toPrimitive = function(it, S) {
              if (!_isObject(it)) {
                return it;
              }
              var fn, val;
              if (S && typeof (fn = it.toString) == "function" && !_isObject(val = fn.call(it))) {
                return val;
              }
              if (typeof (fn = it.valueOf) == "function" && !_isObject(val = fn.call(it))) {
                return val;
              }
              if (!S && typeof (fn = it.toString) == "function" && !_isObject(val = fn.call(it))) {
                return val;
              }
              throw TypeError("Can't convert object to primitive value");
            };
            var dP = Object.defineProperty;
            var f = _descriptors ? Object.defineProperty : function defineProperty(O, P, Attributes) {
              _anObject(O);
              P = _toPrimitive(P, true);
              _anObject(Attributes);
              if (_ie8DomDefine) {
                try {
                  return dP(O, P, Attributes);
                } catch (e) {
                }
              }
              if ("get" in Attributes || "set" in Attributes) {
                throw TypeError("Accessors not supported!");
              }
              if ("value" in Attributes) {
                O[P] = Attributes.value;
              }
              return O;
            };
            var _objectDp = {
              f
            };
            var _propertyDesc = function(bitmap, value) {
              return {
                enumerable: !(bitmap & 1),
                configurable: !(bitmap & 2),
                writable: !(bitmap & 4),
                value
              };
            };
            var _hide = _descriptors ? function(object, key2, value) {
              return _objectDp.f(object, key2, _propertyDesc(1, value));
            } : function(object, key2, value) {
              object[key2] = value;
              return object;
            };
            var hasOwnProperty = {}.hasOwnProperty;
            var _has = function(it, key2) {
              return hasOwnProperty.call(it, key2);
            };
            var id = 0;
            var px = Math.random();
            var _uid = function(key2) {
              return "Symbol(".concat(key2 === void 0 ? "" : key2, ")_", (++id + px).toString(36));
            };
            var _library = false;
            var _shared = createCommonjsModule(function(module3) {
              var SHARED = "__core-js_shared__";
              var store = _global[SHARED] || (_global[SHARED] = {});
              (module3.exports = function(key2, value) {
                return store[key2] || (store[key2] = value !== void 0 ? value : {});
              })("versions", []).push({
                version: _core.version,
                mode: _library ? "pure" : "global",
                copyright: "© 2019 Denis Pushkarev (zloirock.ru)"
              });
            });
            var _functionToString = _shared("native-function-to-string", Function.toString);
            var _redefine = createCommonjsModule(function(module3) {
              var SRC = _uid("src");
              var TO_STRING = "toString";
              var TPL = ("" + _functionToString).split(TO_STRING);
              _core.inspectSource = function(it) {
                return _functionToString.call(it);
              };
              (module3.exports = function(O, key2, val, safe) {
                var isFunction = typeof val == "function";
                if (isFunction) {
                  _has(val, "name") || _hide(val, "name", key2);
                }
                if (O[key2] === val) {
                  return;
                }
                if (isFunction) {
                  _has(val, SRC) || _hide(val, SRC, O[key2] ? "" + O[key2] : TPL.join(String(key2)));
                }
                if (O === _global) {
                  O[key2] = val;
                } else if (!safe) {
                  delete O[key2];
                  _hide(O, key2, val);
                } else if (O[key2]) {
                  O[key2] = val;
                } else {
                  _hide(O, key2, val);
                }
              })(Function.prototype, TO_STRING, function toString() {
                return typeof this == "function" && this[SRC] || _functionToString.call(this);
              });
            });
            var _aFunction = function(it) {
              if (typeof it != "function") {
                throw TypeError(it + " is not a function!");
              }
              return it;
            };
            var _ctx = function(fn, that, length) {
              _aFunction(fn);
              if (that === void 0) {
                return fn;
              }
              switch (length) {
                case 1:
                  return function(a) {
                    return fn.call(that, a);
                  };
                case 2:
                  return function(a, b) {
                    return fn.call(that, a, b);
                  };
                case 3:
                  return function(a, b, c2) {
                    return fn.call(that, a, b, c2);
                  };
              }
              return function() {
                return fn.apply(that, arguments);
              };
            };
            var PROTOTYPE = "prototype";
            var $export = function(type, name, source2) {
              var IS_FORCED = type & $export.F;
              var IS_GLOBAL = type & $export.G;
              var IS_STATIC = type & $export.S;
              var IS_PROTO = type & $export.P;
              var IS_BIND = type & $export.B;
              var target = IS_GLOBAL ? _global : IS_STATIC ? _global[name] || (_global[name] = {}) : (_global[name] || {})[PROTOTYPE];
              var exports2 = IS_GLOBAL ? _core : _core[name] || (_core[name] = {});
              var expProto = exports2[PROTOTYPE] || (exports2[PROTOTYPE] = {});
              var key2, own, out, exp;
              if (IS_GLOBAL) {
                source2 = name;
              }
              for (key2 in source2) {
                own = !IS_FORCED && target && target[key2] !== void 0;
                out = (own ? target : source2)[key2];
                exp = IS_BIND && own ? _ctx(out, _global) : IS_PROTO && typeof out == "function" ? _ctx(Function.call, out) : out;
                if (target) {
                  _redefine(target, key2, out, type & $export.U);
                }
                if (exports2[key2] != out) {
                  _hide(exports2, key2, exp);
                }
                if (IS_PROTO && expProto[key2] != out) {
                  expProto[key2] = out;
                }
              }
            };
            _global.core = _core;
            $export.F = 1;
            $export.G = 2;
            $export.S = 4;
            $export.P = 8;
            $export.B = 16;
            $export.W = 32;
            $export.U = 64;
            $export.R = 128;
            var _export = $export;
            var ceil = Math.ceil;
            var floor = Math.floor;
            var _toInteger = function(it) {
              return isNaN(it = +it) ? 0 : (it > 0 ? floor : ceil)(it);
            };
            var _defined = function(it) {
              if (it == void 0) {
                throw TypeError("Can't call method on  " + it);
              }
              return it;
            };
            var _stringAt = function(TO_STRING) {
              return function(that, pos2) {
                var s = String(_defined(that));
                var i = _toInteger(pos2);
                var l = s.length;
                var a, b;
                if (i < 0 || i >= l) {
                  return TO_STRING ? "" : void 0;
                }
                a = s.charCodeAt(i);
                return a < 55296 || a > 56319 || i + 1 === l || (b = s.charCodeAt(i + 1)) < 56320 || b > 57343 ? TO_STRING ? s.charAt(i) : a : TO_STRING ? s.slice(i, i + 2) : (a - 55296 << 10) + (b - 56320) + 65536;
              };
            };
            var $at = _stringAt(false);
            _export(_export.P, "String", {
              // 21.1.3.3 String.prototype.codePointAt(pos)
              codePointAt: function codePointAt2(pos2) {
                return $at(this, pos2);
              }
            });
            var codePointAt = _core.String.codePointAt;
            var max = Math.max;
            var min = Math.min;
            var _toAbsoluteIndex = function(index, length) {
              index = _toInteger(index);
              return index < 0 ? max(index + length, 0) : min(index, length);
            };
            var fromCharCode = String.fromCharCode;
            var $fromCodePoint = String.fromCodePoint;
            _export(_export.S + _export.F * (!!$fromCodePoint && $fromCodePoint.length != 1), "String", {
              // 21.1.2.2 String.fromCodePoint(...codePoints)
              fromCodePoint: function fromCodePoint2(x) {
                var arguments$1 = arguments;
                var res = [];
                var aLen = arguments.length;
                var i = 0;
                var code;
                while (aLen > i) {
                  code = +arguments$1[i++];
                  if (_toAbsoluteIndex(code, 1114111) !== code) {
                    throw RangeError(code + " is not a valid code point");
                  }
                  res.push(
                    code < 65536 ? fromCharCode(code) : fromCharCode(((code -= 65536) >> 10) + 55296, code % 1024 + 56320)
                  );
                }
                return res.join("");
              }
            });
            var fromCodePoint = _core.String.fromCodePoint;
            var Space_Separator = /[\u1680\u2000-\u200A\u202F\u205F\u3000]/;
            var ID_Start = /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312E\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEA\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC03-\uDC37\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDF00-\uDF19]|\uD806[\uDCA0-\uDCDF\uDCFF\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE83\uDE86-\uDE89\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50\uDF93-\uDF9F\uDFE0\uDFE1]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00-\uDD1E\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]/;
            var ID_Continue = /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u08D4-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D00-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19D9\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C88\u1CD0-\u1CD2\u1CD4-\u1CF9\u1D00-\u1DF9\u1DFB-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u2E2F\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099\u309A\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312E\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEA\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC00-\uDC46\uDC66-\uDC6F\uDC7F-\uDCBA\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDCA-\uDDCC\uDDD0-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3C-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB7\uDEC0-\uDEC9\uDF00-\uDF19\uDF1D-\uDF2B\uDF30-\uDF39]|\uD806[\uDCA0-\uDCE9\uDCFF\uDE00-\uDE3E\uDE47\uDE50-\uDE83\uDE86-\uDE99\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50-\uDF7E\uDF8F-\uDF9F\uDFE0\uDFE1]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00-\uDD1E\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4A\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]|\uDB40[\uDD00-\uDDEF]/;
            var unicode = {
              Space_Separator,
              ID_Start,
              ID_Continue
            };
            var util = {
              isSpaceSeparator: function isSpaceSeparator(c2) {
                return typeof c2 === "string" && unicode.Space_Separator.test(c2);
              },
              isIdStartChar: function isIdStartChar(c2) {
                return typeof c2 === "string" && (c2 >= "a" && c2 <= "z" || c2 >= "A" && c2 <= "Z" || c2 === "$" || c2 === "_" || unicode.ID_Start.test(c2));
              },
              isIdContinueChar: function isIdContinueChar(c2) {
                return typeof c2 === "string" && (c2 >= "a" && c2 <= "z" || c2 >= "A" && c2 <= "Z" || c2 >= "0" && c2 <= "9" || c2 === "$" || c2 === "_" || c2 === "‌" || c2 === "‍" || unicode.ID_Continue.test(c2));
              },
              isDigit: function isDigit2(c2) {
                return typeof c2 === "string" && /[0-9]/.test(c2);
              },
              isHexDigit: function isHexDigit(c2) {
                return typeof c2 === "string" && /[0-9A-Fa-f]/.test(c2);
              }
            };
            var source;
            var parseState;
            var stack;
            var pos;
            var line;
            var column;
            var token;
            var key;
            var root;
            var parse3 = function parse4(text, reviver) {
              source = String(text);
              parseState = "start";
              stack = [];
              pos = 0;
              line = 1;
              column = 0;
              token = void 0;
              key = void 0;
              root = void 0;
              do {
                token = lex();
                parseStates[parseState]();
              } while (token.type !== "eof");
              if (typeof reviver === "function") {
                return internalize({ "": root }, "", reviver);
              }
              return root;
            };
            function internalize(holder, name, reviver) {
              var value = holder[name];
              if (value != null && typeof value === "object") {
                if (Array.isArray(value)) {
                  for (var i = 0; i < value.length; i++) {
                    var key2 = String(i);
                    var replacement = internalize(value, key2, reviver);
                    if (replacement === void 0) {
                      delete value[key2];
                    } else {
                      Object.defineProperty(value, key2, {
                        value: replacement,
                        writable: true,
                        enumerable: true,
                        configurable: true
                      });
                    }
                  }
                } else {
                  for (var key$1 in value) {
                    var replacement$1 = internalize(value, key$1, reviver);
                    if (replacement$1 === void 0) {
                      delete value[key$1];
                    } else {
                      Object.defineProperty(value, key$1, {
                        value: replacement$1,
                        writable: true,
                        enumerable: true,
                        configurable: true
                      });
                    }
                  }
                }
              }
              return reviver.call(holder, name, value);
            }
            var lexState;
            var buffer;
            var doubleQuote;
            var sign;
            var c;
            function lex() {
              lexState = "default";
              buffer = "";
              doubleQuote = false;
              sign = 1;
              for (; ; ) {
                c = peek();
                var token2 = lexStates[lexState]();
                if (token2) {
                  return token2;
                }
              }
            }
            function peek() {
              if (source[pos]) {
                return String.fromCodePoint(source.codePointAt(pos));
              }
            }
            function read() {
              var c2 = peek();
              if (c2 === "\n") {
                line++;
                column = 0;
              } else if (c2) {
                column += c2.length;
              } else {
                column++;
              }
              if (c2) {
                pos += c2.length;
              }
              return c2;
            }
            var lexStates = {
              default: function default$1() {
                switch (c) {
                  case "	":
                  case "\v":
                  case "\f":
                  case " ":
                  case " ":
                  case "\uFEFF":
                  case "\n":
                  case "\r":
                  case "\u2028":
                  case "\u2029":
                    read();
                    return;
                  case "/":
                    read();
                    lexState = "comment";
                    return;
                  case void 0:
                    read();
                    return newToken("eof");
                }
                if (util.isSpaceSeparator(c)) {
                  read();
                  return;
                }
                return lexStates[parseState]();
              },
              comment: function comment() {
                switch (c) {
                  case "*":
                    read();
                    lexState = "multiLineComment";
                    return;
                  case "/":
                    read();
                    lexState = "singleLineComment";
                    return;
                }
                throw invalidChar(read());
              },
              multiLineComment: function multiLineComment() {
                switch (c) {
                  case "*":
                    read();
                    lexState = "multiLineCommentAsterisk";
                    return;
                  case void 0:
                    throw invalidChar(read());
                }
                read();
              },
              multiLineCommentAsterisk: function multiLineCommentAsterisk() {
                switch (c) {
                  case "*":
                    read();
                    return;
                  case "/":
                    read();
                    lexState = "default";
                    return;
                  case void 0:
                    throw invalidChar(read());
                }
                read();
                lexState = "multiLineComment";
              },
              singleLineComment: function singleLineComment() {
                switch (c) {
                  case "\n":
                  case "\r":
                  case "\u2028":
                  case "\u2029":
                    read();
                    lexState = "default";
                    return;
                  case void 0:
                    read();
                    return newToken("eof");
                }
                read();
              },
              value: function value() {
                switch (c) {
                  case "{":
                  case "[":
                    return newToken("punctuator", read());
                  case "n":
                    read();
                    literal("ull");
                    return newToken("null", null);
                  case "t":
                    read();
                    literal("rue");
                    return newToken("boolean", true);
                  case "f":
                    read();
                    literal("alse");
                    return newToken("boolean", false);
                  case "-":
                  case "+":
                    if (read() === "-") {
                      sign = -1;
                    }
                    lexState = "sign";
                    return;
                  case ".":
                    buffer = read();
                    lexState = "decimalPointLeading";
                    return;
                  case "0":
                    buffer = read();
                    lexState = "zero";
                    return;
                  case "1":
                  case "2":
                  case "3":
                  case "4":
                  case "5":
                  case "6":
                  case "7":
                  case "8":
                  case "9":
                    buffer = read();
                    lexState = "decimalInteger";
                    return;
                  case "I":
                    read();
                    literal("nfinity");
                    return newToken("numeric", Infinity);
                  case "N":
                    read();
                    literal("aN");
                    return newToken("numeric", NaN);
                  case '"':
                  case "'":
                    doubleQuote = read() === '"';
                    buffer = "";
                    lexState = "string";
                    return;
                }
                throw invalidChar(read());
              },
              identifierNameStartEscape: function identifierNameStartEscape() {
                if (c !== "u") {
                  throw invalidChar(read());
                }
                read();
                var u = unicodeEscape();
                switch (u) {
                  case "$":
                  case "_":
                    break;
                  default:
                    if (!util.isIdStartChar(u)) {
                      throw invalidIdentifier();
                    }
                    break;
                }
                buffer += u;
                lexState = "identifierName";
              },
              identifierName: function identifierName() {
                switch (c) {
                  case "$":
                  case "_":
                  case "‌":
                  case "‍":
                    buffer += read();
                    return;
                  case "\\":
                    read();
                    lexState = "identifierNameEscape";
                    return;
                }
                if (util.isIdContinueChar(c)) {
                  buffer += read();
                  return;
                }
                return newToken("identifier", buffer);
              },
              identifierNameEscape: function identifierNameEscape() {
                if (c !== "u") {
                  throw invalidChar(read());
                }
                read();
                var u = unicodeEscape();
                switch (u) {
                  case "$":
                  case "_":
                  case "‌":
                  case "‍":
                    break;
                  default:
                    if (!util.isIdContinueChar(u)) {
                      throw invalidIdentifier();
                    }
                    break;
                }
                buffer += u;
                lexState = "identifierName";
              },
              sign: function sign$1() {
                switch (c) {
                  case ".":
                    buffer = read();
                    lexState = "decimalPointLeading";
                    return;
                  case "0":
                    buffer = read();
                    lexState = "zero";
                    return;
                  case "1":
                  case "2":
                  case "3":
                  case "4":
                  case "5":
                  case "6":
                  case "7":
                  case "8":
                  case "9":
                    buffer = read();
                    lexState = "decimalInteger";
                    return;
                  case "I":
                    read();
                    literal("nfinity");
                    return newToken("numeric", sign * Infinity);
                  case "N":
                    read();
                    literal("aN");
                    return newToken("numeric", NaN);
                }
                throw invalidChar(read());
              },
              zero: function zero() {
                switch (c) {
                  case ".":
                    buffer += read();
                    lexState = "decimalPoint";
                    return;
                  case "e":
                  case "E":
                    buffer += read();
                    lexState = "decimalExponent";
                    return;
                  case "x":
                  case "X":
                    buffer += read();
                    lexState = "hexadecimal";
                    return;
                }
                return newToken("numeric", sign * 0);
              },
              decimalInteger: function decimalInteger() {
                switch (c) {
                  case ".":
                    buffer += read();
                    lexState = "decimalPoint";
                    return;
                  case "e":
                  case "E":
                    buffer += read();
                    lexState = "decimalExponent";
                    return;
                }
                if (util.isDigit(c)) {
                  buffer += read();
                  return;
                }
                return newToken("numeric", sign * Number(buffer));
              },
              decimalPointLeading: function decimalPointLeading() {
                if (util.isDigit(c)) {
                  buffer += read();
                  lexState = "decimalFraction";
                  return;
                }
                throw invalidChar(read());
              },
              decimalPoint: function decimalPoint() {
                switch (c) {
                  case "e":
                  case "E":
                    buffer += read();
                    lexState = "decimalExponent";
                    return;
                }
                if (util.isDigit(c)) {
                  buffer += read();
                  lexState = "decimalFraction";
                  return;
                }
                return newToken("numeric", sign * Number(buffer));
              },
              decimalFraction: function decimalFraction() {
                switch (c) {
                  case "e":
                  case "E":
                    buffer += read();
                    lexState = "decimalExponent";
                    return;
                }
                if (util.isDigit(c)) {
                  buffer += read();
                  return;
                }
                return newToken("numeric", sign * Number(buffer));
              },
              decimalExponent: function decimalExponent() {
                switch (c) {
                  case "+":
                  case "-":
                    buffer += read();
                    lexState = "decimalExponentSign";
                    return;
                }
                if (util.isDigit(c)) {
                  buffer += read();
                  lexState = "decimalExponentInteger";
                  return;
                }
                throw invalidChar(read());
              },
              decimalExponentSign: function decimalExponentSign() {
                if (util.isDigit(c)) {
                  buffer += read();
                  lexState = "decimalExponentInteger";
                  return;
                }
                throw invalidChar(read());
              },
              decimalExponentInteger: function decimalExponentInteger() {
                if (util.isDigit(c)) {
                  buffer += read();
                  return;
                }
                return newToken("numeric", sign * Number(buffer));
              },
              hexadecimal: function hexadecimal() {
                if (util.isHexDigit(c)) {
                  buffer += read();
                  lexState = "hexadecimalInteger";
                  return;
                }
                throw invalidChar(read());
              },
              hexadecimalInteger: function hexadecimalInteger() {
                if (util.isHexDigit(c)) {
                  buffer += read();
                  return;
                }
                return newToken("numeric", sign * Number(buffer));
              },
              string: function string() {
                switch (c) {
                  case "\\":
                    read();
                    buffer += escape();
                    return;
                  case '"':
                    if (doubleQuote) {
                      read();
                      return newToken("string", buffer);
                    }
                    buffer += read();
                    return;
                  case "'":
                    if (!doubleQuote) {
                      read();
                      return newToken("string", buffer);
                    }
                    buffer += read();
                    return;
                  case "\n":
                  case "\r":
                    throw invalidChar(read());
                  case "\u2028":
                  case "\u2029":
                    separatorChar(c);
                    break;
                  case void 0:
                    throw invalidChar(read());
                }
                buffer += read();
              },
              start: function start() {
                switch (c) {
                  case "{":
                  case "[":
                    return newToken("punctuator", read());
                }
                lexState = "value";
              },
              beforePropertyName: function beforePropertyName() {
                switch (c) {
                  case "$":
                  case "_":
                    buffer = read();
                    lexState = "identifierName";
                    return;
                  case "\\":
                    read();
                    lexState = "identifierNameStartEscape";
                    return;
                  case "}":
                    return newToken("punctuator", read());
                  case '"':
                  case "'":
                    doubleQuote = read() === '"';
                    lexState = "string";
                    return;
                }
                if (util.isIdStartChar(c)) {
                  buffer += read();
                  lexState = "identifierName";
                  return;
                }
                throw invalidChar(read());
              },
              afterPropertyName: function afterPropertyName() {
                if (c === ":") {
                  return newToken("punctuator", read());
                }
                throw invalidChar(read());
              },
              beforePropertyValue: function beforePropertyValue() {
                lexState = "value";
              },
              afterPropertyValue: function afterPropertyValue() {
                switch (c) {
                  case ",":
                  case "}":
                    return newToken("punctuator", read());
                }
                throw invalidChar(read());
              },
              beforeArrayValue: function beforeArrayValue() {
                if (c === "]") {
                  return newToken("punctuator", read());
                }
                lexState = "value";
              },
              afterArrayValue: function afterArrayValue() {
                switch (c) {
                  case ",":
                  case "]":
                    return newToken("punctuator", read());
                }
                throw invalidChar(read());
              },
              end: function end() {
                throw invalidChar(read());
              }
            };
            function newToken(type, value) {
              return {
                type,
                value,
                line,
                column
              };
            }
            function literal(s) {
              for (var i = 0, list = s; i < list.length; i += 1) {
                var c2 = list[i];
                var p = peek();
                if (p !== c2) {
                  throw invalidChar(read());
                }
                read();
              }
            }
            function escape() {
              var c2 = peek();
              switch (c2) {
                case "b":
                  read();
                  return "\b";
                case "f":
                  read();
                  return "\f";
                case "n":
                  read();
                  return "\n";
                case "r":
                  read();
                  return "\r";
                case "t":
                  read();
                  return "	";
                case "v":
                  read();
                  return "\v";
                case "0":
                  read();
                  if (util.isDigit(peek())) {
                    throw invalidChar(read());
                  }
                  return "\0";
                case "x":
                  read();
                  return hexEscape();
                case "u":
                  read();
                  return unicodeEscape();
                case "\n":
                case "\u2028":
                case "\u2029":
                  read();
                  return "";
                case "\r":
                  read();
                  if (peek() === "\n") {
                    read();
                  }
                  return "";
                case "1":
                case "2":
                case "3":
                case "4":
                case "5":
                case "6":
                case "7":
                case "8":
                case "9":
                  throw invalidChar(read());
                case void 0:
                  throw invalidChar(read());
              }
              return read();
            }
            function hexEscape() {
              var buffer2 = "";
              var c2 = peek();
              if (!util.isHexDigit(c2)) {
                throw invalidChar(read());
              }
              buffer2 += read();
              c2 = peek();
              if (!util.isHexDigit(c2)) {
                throw invalidChar(read());
              }
              buffer2 += read();
              return String.fromCodePoint(parseInt(buffer2, 16));
            }
            function unicodeEscape() {
              var buffer2 = "";
              var count = 4;
              while (count-- > 0) {
                var c2 = peek();
                if (!util.isHexDigit(c2)) {
                  throw invalidChar(read());
                }
                buffer2 += read();
              }
              return String.fromCodePoint(parseInt(buffer2, 16));
            }
            var parseStates = {
              start: function start() {
                if (token.type === "eof") {
                  throw invalidEOF();
                }
                push();
              },
              beforePropertyName: function beforePropertyName() {
                switch (token.type) {
                  case "identifier":
                  case "string":
                    key = token.value;
                    parseState = "afterPropertyName";
                    return;
                  case "punctuator":
                    pop();
                    return;
                  case "eof":
                    throw invalidEOF();
                }
              },
              afterPropertyName: function afterPropertyName() {
                if (token.type === "eof") {
                  throw invalidEOF();
                }
                parseState = "beforePropertyValue";
              },
              beforePropertyValue: function beforePropertyValue() {
                if (token.type === "eof") {
                  throw invalidEOF();
                }
                push();
              },
              beforeArrayValue: function beforeArrayValue() {
                if (token.type === "eof") {
                  throw invalidEOF();
                }
                if (token.type === "punctuator" && token.value === "]") {
                  pop();
                  return;
                }
                push();
              },
              afterPropertyValue: function afterPropertyValue() {
                if (token.type === "eof") {
                  throw invalidEOF();
                }
                switch (token.value) {
                  case ",":
                    parseState = "beforePropertyName";
                    return;
                  case "}":
                    pop();
                }
              },
              afterArrayValue: function afterArrayValue() {
                if (token.type === "eof") {
                  throw invalidEOF();
                }
                switch (token.value) {
                  case ",":
                    parseState = "beforeArrayValue";
                    return;
                  case "]":
                    pop();
                }
              },
              end: function end() {
              }
            };
            function push() {
              var value;
              switch (token.type) {
                case "punctuator":
                  switch (token.value) {
                    case "{":
                      value = {};
                      break;
                    case "[":
                      value = [];
                      break;
                  }
                  break;
                case "null":
                case "boolean":
                case "numeric":
                case "string":
                  value = token.value;
                  break;
              }
              if (root === void 0) {
                root = value;
              } else {
                var parent = stack[stack.length - 1];
                if (Array.isArray(parent)) {
                  parent.push(value);
                } else {
                  Object.defineProperty(parent, key, {
                    value,
                    writable: true,
                    enumerable: true,
                    configurable: true
                  });
                }
              }
              if (value !== null && typeof value === "object") {
                stack.push(value);
                if (Array.isArray(value)) {
                  parseState = "beforeArrayValue";
                } else {
                  parseState = "beforePropertyName";
                }
              } else {
                var current = stack[stack.length - 1];
                if (current == null) {
                  parseState = "end";
                } else if (Array.isArray(current)) {
                  parseState = "afterArrayValue";
                } else {
                  parseState = "afterPropertyValue";
                }
              }
            }
            function pop() {
              stack.pop();
              var current = stack[stack.length - 1];
              if (current == null) {
                parseState = "end";
              } else if (Array.isArray(current)) {
                parseState = "afterArrayValue";
              } else {
                parseState = "afterPropertyValue";
              }
            }
            function invalidChar(c2) {
              if (c2 === void 0) {
                return syntaxError("JSON5: invalid end of input at " + line + ":" + column);
              }
              return syntaxError("JSON5: invalid character '" + formatChar(c2) + "' at " + line + ":" + column);
            }
            function invalidEOF() {
              return syntaxError("JSON5: invalid end of input at " + line + ":" + column);
            }
            function invalidIdentifier() {
              column -= 5;
              return syntaxError("JSON5: invalid identifier character at " + line + ":" + column);
            }
            function separatorChar(c2) {
              console.warn("JSON5: '" + formatChar(c2) + "' in strings is not valid ECMAScript; consider escaping");
            }
            function formatChar(c2) {
              var replacements = {
                "'": "\\'",
                '"': '\\"',
                "\\": "\\\\",
                "\b": "\\b",
                "\f": "\\f",
                "\n": "\\n",
                "\r": "\\r",
                "	": "\\t",
                "\v": "\\v",
                "\0": "\\0",
                "\u2028": "\\u2028",
                "\u2029": "\\u2029"
              };
              if (replacements[c2]) {
                return replacements[c2];
              }
              if (c2 < " ") {
                var hexString = c2.charCodeAt(0).toString(16);
                return "\\x" + ("00" + hexString).substring(hexString.length);
              }
              return c2;
            }
            function syntaxError(message) {
              var err = new SyntaxError(message);
              err.lineNumber = line;
              err.columnNumber = column;
              return err;
            }
            var stringify = function stringify2(value, replacer, space) {
              var stack2 = [];
              var indent = "";
              var propertyList;
              var replacerFunc;
              var gap = "";
              var quote;
              if (replacer != null && typeof replacer === "object" && !Array.isArray(replacer)) {
                space = replacer.space;
                quote = replacer.quote;
                replacer = replacer.replacer;
              }
              if (typeof replacer === "function") {
                replacerFunc = replacer;
              } else if (Array.isArray(replacer)) {
                propertyList = [];
                for (var i = 0, list = replacer; i < list.length; i += 1) {
                  var v = list[i];
                  var item = void 0;
                  if (typeof v === "string") {
                    item = v;
                  } else if (typeof v === "number" || v instanceof String || v instanceof Number) {
                    item = String(v);
                  }
                  if (item !== void 0 && propertyList.indexOf(item) < 0) {
                    propertyList.push(item);
                  }
                }
              }
              if (space instanceof Number) {
                space = Number(space);
              } else if (space instanceof String) {
                space = String(space);
              }
              if (typeof space === "number") {
                if (space > 0) {
                  space = Math.min(10, Math.floor(space));
                  gap = "          ".substr(0, space);
                }
              } else if (typeof space === "string") {
                gap = space.substr(0, 10);
              }
              return serializeProperty("", { "": value });
              function serializeProperty(key2, holder) {
                var value2 = holder[key2];
                if (value2 != null) {
                  if (typeof value2.toJSON5 === "function") {
                    value2 = value2.toJSON5(key2);
                  } else if (typeof value2.toJSON === "function") {
                    value2 = value2.toJSON(key2);
                  }
                }
                if (replacerFunc) {
                  value2 = replacerFunc.call(holder, key2, value2);
                }
                if (value2 instanceof Number) {
                  value2 = Number(value2);
                } else if (value2 instanceof String) {
                  value2 = String(value2);
                } else if (value2 instanceof Boolean) {
                  value2 = value2.valueOf();
                }
                switch (value2) {
                  case null:
                    return "null";
                  case true:
                    return "true";
                  case false:
                    return "false";
                }
                if (typeof value2 === "string") {
                  return quoteString(value2, false);
                }
                if (typeof value2 === "number") {
                  return String(value2);
                }
                if (typeof value2 === "object") {
                  return Array.isArray(value2) ? serializeArray(value2) : serializeObject(value2);
                }
                return void 0;
              }
              function quoteString(value2) {
                var quotes = {
                  "'": 0.1,
                  '"': 0.2
                };
                var replacements = {
                  "'": "\\'",
                  '"': '\\"',
                  "\\": "\\\\",
                  "\b": "\\b",
                  "\f": "\\f",
                  "\n": "\\n",
                  "\r": "\\r",
                  "	": "\\t",
                  "\v": "\\v",
                  "\0": "\\0",
                  "\u2028": "\\u2028",
                  "\u2029": "\\u2029"
                };
                var product = "";
                for (var i2 = 0; i2 < value2.length; i2++) {
                  var c2 = value2[i2];
                  switch (c2) {
                    case "'":
                    case '"':
                      quotes[c2]++;
                      product += c2;
                      continue;
                    case "\0":
                      if (util.isDigit(value2[i2 + 1])) {
                        product += "\\x00";
                        continue;
                      }
                  }
                  if (replacements[c2]) {
                    product += replacements[c2];
                    continue;
                  }
                  if (c2 < " ") {
                    var hexString = c2.charCodeAt(0).toString(16);
                    product += "\\x" + ("00" + hexString).substring(hexString.length);
                    continue;
                  }
                  product += c2;
                }
                var quoteChar = quote || Object.keys(quotes).reduce(function(a, b) {
                  return quotes[a] < quotes[b] ? a : b;
                });
                product = product.replace(new RegExp(quoteChar, "g"), replacements[quoteChar]);
                return quoteChar + product + quoteChar;
              }
              function serializeObject(value2) {
                if (stack2.indexOf(value2) >= 0) {
                  throw TypeError("Converting circular structure to JSON5");
                }
                stack2.push(value2);
                var stepback = indent;
                indent = indent + gap;
                var keys = propertyList || Object.keys(value2);
                var partial = [];
                for (var i2 = 0, list2 = keys; i2 < list2.length; i2 += 1) {
                  var key2 = list2[i2];
                  var propertyString = serializeProperty(key2, value2);
                  if (propertyString !== void 0) {
                    var member = serializeKey(key2) + ":";
                    if (gap !== "") {
                      member += " ";
                    }
                    member += propertyString;
                    partial.push(member);
                  }
                }
                var final;
                if (partial.length === 0) {
                  final = "{}";
                } else {
                  var properties;
                  if (gap === "") {
                    properties = partial.join(",");
                    final = "{" + properties + "}";
                  } else {
                    var separator = ",\n" + indent;
                    properties = partial.join(separator);
                    final = "{\n" + indent + properties + ",\n" + stepback + "}";
                  }
                }
                stack2.pop();
                indent = stepback;
                return final;
              }
              function serializeKey(key2) {
                if (key2.length === 0) {
                  return quoteString(key2, true);
                }
                var firstChar = String.fromCodePoint(key2.codePointAt(0));
                if (!util.isIdStartChar(firstChar)) {
                  return quoteString(key2, true);
                }
                for (var i2 = firstChar.length; i2 < key2.length; i2++) {
                  if (!util.isIdContinueChar(String.fromCodePoint(key2.codePointAt(i2)))) {
                    return quoteString(key2, true);
                  }
                }
                return key2;
              }
              function serializeArray(value2) {
                if (stack2.indexOf(value2) >= 0) {
                  throw TypeError("Converting circular structure to JSON5");
                }
                stack2.push(value2);
                var stepback = indent;
                indent = indent + gap;
                var partial = [];
                for (var i2 = 0; i2 < value2.length; i2++) {
                  var propertyString = serializeProperty(String(i2), value2);
                  partial.push(propertyString !== void 0 ? propertyString : "null");
                }
                var final;
                if (partial.length === 0) {
                  final = "[]";
                } else {
                  if (gap === "") {
                    var properties = partial.join(",");
                    final = "[" + properties + "]";
                  } else {
                    var separator = ",\n" + indent;
                    var properties$1 = partial.join(separator);
                    final = "[\n" + indent + properties$1 + ",\n" + stepback + "]";
                  }
                }
                stack2.pop();
                indent = stepback;
                return final;
              }
            };
            var JSON52 = {
              parse: parse3,
              stringify
            };
            var lib = JSON52;
            var es5 = lib;
            return es5;
          }));
        }
      });

      // src/client/index.js
      var index_exports = {};
      __export(index_exports, {
        createClient: () => createClient
      });
      module.exports = __toCommonJS(index_exports);

      // src/client/app.js
      var import_react2 = __toESM(require("react"), 1);

      // src/client/constants.js
      var DEF_ID = "dsh-json-tree-preview/json";
      var NS = "jsonTreePreview";
      var C = "dsh-json-tree";
      var ROW_H = 20;
      var OVERSCAN = 30;
      var FALLBACK_ROWS = 60;
      var EXTENSIONS = ["json", "jsonc", "json5"];
      var VERSION = "1.6.1";
      var API_VERSION = 3;

      // src/client/style.js
      var CSS = `
      .${C}{--jt-key:#e45649;--jt-str:#50a14f;--jt-num:#986801;--jt-bool:#0184bc;--jt-null:#a626a4;--jt-punct:#383a42;position:relative;display:flex;flex-direction:column;height:100%;min-height:0;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);container-type:inline-size;font-family:ui-monospace,"SFMono-Regular","Cascadia Mono",Consolas,"Liberation Mono",monospace}
      body[data-ds-dark-theme] .${C}{--jt-key:#e06c75;--jt-str:#98c379;--jt-num:#d19a66;--jt-bool:#61afef;--jt-null:#c678dd;--jt-punct:#abb2bf}
      .${C}-root{display:flex;flex-direction:column;height:100%;min-height:0;flex:1 1 auto}
      .${C}-root>.${C}{flex:1 1 auto;height:auto;min-height:0}
      .${C}-modebar{flex:none;display:flex;align-items:center;gap:4px;padding:5px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
      .${C}-modebtn{appearance:none;border:1px solid transparent;border-radius:5px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:1;padding:4px 9px;cursor:pointer}
      .${C}-modebtn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
      .${C}-modebtn[data-active="true"]{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-active)}
      .${C}-toolbar{flex:none;display:flex;align-items:center;flex-wrap:wrap;gap:4px 6px;padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
      .${C}-btn{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border:1px solid transparent;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:1;cursor:pointer;white-space:nowrap}
      .${C}-btn:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
      .${C}-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}
      .${C}-btn svg{display:block;flex:none}
      .${C}-level{flex:none;height:24px;max-width:84px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;padding:0 4px;outline:none}
      .${C}-level:focus-visible{border-color:var(--dsw-alias-brand-primary)}
      .${C}-stat{flex:none;margin-left:auto;color:var(--dsw-alias-label-secondary);font-size:11px;white-space:nowrap;font-variant-numeric:tabular-nums}
      .${C}-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:6px 0 32px;outline:none}
      .${C}-row{position:relative;display:flex;align-items:baseline;gap:4px;padding-right:12px;font-size:12.5px;line-height:20px;white-space:pre;outline:none}
      .${C}-row[data-branch="true"]{cursor:pointer}
      .${C}-row[data-branch="true"]:hover{background:var(--dsw-alias-bg-layer-1)}
      .${C}-row:focus-visible{box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary);border-radius:4px}
      .${C}-row[data-match="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent)}
      .${C}-row[data-active="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}
      .${C}-row[data-selected="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent)}
      .${C}-guides{position:absolute;top:0;bottom:0;pointer-events:none;background-image:repeating-linear-gradient(to right,var(--dsw-alias-border-l1) 0 1px,transparent 1px 14px);background-position:6px 0;opacity:.85}
      .${C}-chev{flex:none;width:14px;height:14px;display:inline-flex;align-items:center;justify-content:center;align-self:center;color:var(--dsw-alias-state-idle-primary)}
      .${C}-chev svg{transition:transform .12s ease}
      .${C}-row[data-open="true"]>.${C}-chev svg{transform:rotate(90deg)}
      .${C}-key{cursor:pointer}
      .${C}-index{cursor:pointer}
      .${C}-value{cursor:pointer}
      .${C}-key{color:var(--jt-key)}
      .${C}-index{color:var(--dsw-alias-state-idle-primary);font-variant-numeric:tabular-nums}
      .${C}-punct{color:var(--jt-punct)}
      .${C}-brace{color:var(--jt-punct);font-weight:500}
      .${C}-colon{color:var(--jt-punct);margin-right:2px}
      .${C}-count{display:inline-block;align-self:center;margin:0 4px;padding:0 5px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:10px;line-height:15px;font-variant-numeric:tabular-nums;vertical-align:baseline}
      .${C}-preview{color:var(--dsw-alias-label-secondary);opacity:.72;margin-left:4px}
      .${C}-row[data-branch="true"][data-open="false"]>.${C}-value{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .${C}-value{flex:0 1 auto;min-width:0;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}
      .${C}-fill{flex:1 1 auto;min-width:0}
      .${C}-status{flex:none;display:flex;align-items:center;gap:8px;padding:4px 10px;font-size:11px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary)}
      .${C}-status[data-error="true"]{color:var(--dsw-alias-state-error-primary)}
      .${C}-reload{flex:none;height:20px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:5px;background:var(--dsw-alias-bg-base);color:inherit;font:inherit;font-size:11px;cursor:pointer}
      .${C}-prim[data-kind="string"]{color:var(--jt-str)}
      .${C}-prim[data-kind="number"]{color:var(--jt-num);font-variant-numeric:tabular-nums}
      .${C}-prim[data-kind="boolean"]{color:var(--jt-bool)}
      .${C}-prim[data-kind="null"]{color:var(--jt-null)}
      .${C}-state{flex:1 1 auto;min-height:0;overflow:auto;padding:24px 18px;display:flex;flex-direction:column;gap:8px;align-items:flex-start}
      .${C}-state-title{font-size:13px;font-weight:600;color:var(--dsw-alias-state-error-primary)}
      .${C}-state-msg{font-size:12px;color:var(--dsw-alias-label-primary);word-break:break-word}
      .${C}-state-at{font-size:11px;color:var(--dsw-alias-label-secondary)}
      .${C}-state-code{margin:0;padding:8px 10px;border-radius:8px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);font:inherit;font-size:11.5px;line-height:1.5;overflow:auto;max-width:100%;white-space:pre}
      .${C}-state-hint{font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .${C}-empty{padding:24px 18px;color:var(--dsw-alias-label-secondary);font-size:12px}
      .${C}-crumbs{flex:none;display:flex;align-items:center;gap:8px;padding:5px 10px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);font-size:11px;min-height:26px}
      .${C}-path{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
      .${C}-path{display:flex;align-items:center;gap:2px}
      .${C}-crumb{flex:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:18px;padding:0 4px;border-radius:4px;cursor:pointer;white-space:nowrap}
      .${C}-crumb:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
      .${C}-sep{flex:none;color:var(--dsw-alias-label-tertiary);opacity:.7}
      .${C}-version{flex:none;color:var(--dsw-alias-label-tertiary);font-size:10px;opacity:.75}
      .${C}-path[title=""]{color:var(--dsw-alias-label-secondary);opacity:.8}
      .${C}-copy{flex:none;height:20px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:5px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer}
      .${C}-copy:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2)}
      .${C}-btn[data-active="true"]{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-active)}
      @container (max-width:340px){.${C}-stat{display:none}.${C}-btn-label{display:none}}
      .${C}-modebar-spacer{flex:1 1 auto}
      .${C}-pluginpanel{flex:none;display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);font-size:11.5px;max-height:40%;overflow:auto}
      .${C}-plugin-head{display:flex;align-items:center;gap:8px;min-width:0}
      .${C}-plugin-title{flex:none;font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary)}
      .${C}-plugin-hint{flex:1 1 auto;min-width:0;color:var(--dsw-alias-label-secondary);font-size:10.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .${C}-plugin-list{display:flex;flex-direction:column;gap:4px}
      .${C}-plugin-row{display:flex;align-items:center;gap:6px;min-width:0;padding:3px 0;border-top:1px solid var(--dsw-alias-border-l1)}
      .${C}-plugin-row[data-enabled="false"] .${C}-plugin-name{opacity:.55}
      .${C}-plugin-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary)}
      .${C}-plugin-desc{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font-size:10.5px}
      .${C}-plugin-status{flex:0 0 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:10.5px}
      .${C}-plugin-status[data-error="true"]{flex:1 1 auto;color:var(--dsw-alias-state-error-primary);white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:anywhere}
      .${C}-plugin-remove{flex:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;padding:0 3px;font-size:13px;line-height:1;border-radius:4px}
      .${C}-plugin-remove:hover{color:var(--dsw-alias-state-error-primary);background:var(--dsw-alias-bg-layer-2)}
      .${C}-plugin-tag{flex:none;padding:1px 5px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;color:var(--dsw-alias-label-tertiary);font-size:9.5px;line-height:1.25}
      .${C}-plugin-empty{color:var(--dsw-alias-label-tertiary);font-size:10.5px}
      .${C}-pluginbar{flex:none;display:flex;align-items:center;justify-content:flex-end;padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
      .${C}-plugin-slot{display:inline-flex;align-items:center}
      .${C}-rowact{flex:none;align-self:flex-start;margin-top:1px;display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;margin-left:2px;padding:0 4px;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10.5px;line-height:1;cursor:pointer;opacity:.55;transition:opacity .12s ease,background-color .12s ease,color .12s ease}
      .${C}-row:hover .${C}-rowact,.${C}-row:focus-within .${C}-rowact{opacity:1}
      .${C}-rowact:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
      .${C}-rowact:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-1px}
      `;

      // src/client/i18n.js
      var EN = {
        title: "JSON tree",
        expandAll: "Expand all",
        collapseAll: "Collapse all",
        expandControls: "Expand",
        filter: "Filter keys and values",
        noMatch: "No matching nodes",
        nodes: "nodes",
        empty: "Empty document",
        invalid: "Invalid JSON",
        line: "Line",
        column: "Column",
        hint: "Use the viewer menu above to switch to Code and read the raw text.",
        copy: "Copy path",
        copied: "Copied",
        copyValue: "Copy value",
        pick: "Click a key to see its path",
        editValue: "Edit value",
        addChild: "Add child",
        deleteNode: "Delete",
        saved: "Saved",
        saving: "Saving…",
        invalidValue: "Invalid JSON value",
        duplicateKey: "Key already exists",
        saveFailed: "Save failed",
        conflict: "File changed on disk — reload to edit",
        reload: "Reload",
        confirmDelete: "Delete this node?",
        viewTree: "Tree",
        viewSource: "Source",
        expandTo: "Expand to",
        levelUnit: "level",
        scope: "Search",
        scopeAll: "All",
        scopeKeys: "Keys",
        scopeValues: "Values",
        scopePath: "Paths",
        matchCase: "Match case",
        useRegex: "Regex",
        regexInvalid: "Invalid regular expression",
        results: "matches",
        locateSource: "Locate in source",
        loadingEditor: "Loading editor…",
        editorFailed: "Editor failed to load",
        editorUnavailable: "This host does not expose an embedded editor. Open the file with the host editor instead; the tree and other features still work.",
        viewTable: "Table",
        tableBack: "Back to tree",
        tableBackLevel: "Back to parent",
        tableRows: "rows",
        tableCols: "columns",
        tableMore: "Show more",
        tableOpenSubtable: "Open as subtable",
        tablePin: "Pin column left",
        tableUnpin: "Unpin column",
        tableMoveColumn: "Drag to reorder (Alt+←/→)",
        tableColumnsTruncated: "Column limit reached; more fields hidden",
        copyRow: "Copy row",
        tableFields: "fields",
        tableItems: "items",
        tableCellDetails: "Cell details",
        copyJson: "Copy JSON",
        locateTree: "Locate in tree",
        plugins: "Plugins",
        pluginsHint: "Built-in features are bundled modules; local .js plugins are stored in this browser and run with full page access.",
        addPlugin: "Add plugin script…",
        pluginsEmpty: "No plugin scripts yet. Choose a local .js file to extend the JSON viewer.",
        pluginTrustConfirm: 'Run "{name}" as a plugin? A local plugin script can access this page and your JSON document. Only add scripts you trust.',
        pluginEnabled: "Enable plugin",
        pluginActive: "Loaded",
        pluginDisabled: "Disabled",
        pluginRemove: "Remove plugin",
        pluginBundled: "Built-in",
        pluginsStorageError: "Could not save plugins to browser storage",
        sortKeys: "Sort keys",
        sortOff: "Original order",
        sortAsc: "Ascending A→Z",
        sortDesc: "Descending Z→A",
        close: "Close"
      };
      var ZH = {
        title: "JSON 树",
        expandAll: "全部展开",
        collapseAll: "全部折叠",
        expandControls: "展开",
        filter: "筛选键和值",
        noMatch: "没有匹配的节点",
        nodes: "个节点",
        empty: "空文档",
        invalid: "JSON 解析失败",
        line: "行",
        column: "列",
        hint: "可在上方视图菜单切换为「代码」查看原文。",
        copy: "复制路径",
        copied: "已复制",
        copyValue: "复制值",
        pick: "点击键名查看路径",
        editValue: "编辑值",
        addChild: "添加子项",
        deleteNode: "删除",
        saved: "已保存",
        saving: "保存中…",
        invalidValue: "JSON 值无效",
        duplicateKey: "键名已存在",
        saveFailed: "保存失败",
        conflict: "文件已被其他程序修改，请重新加载",
        reload: "重新加载",
        confirmDelete: "确认删除该节点？",
        viewTree: "树形",
        viewSource: "源码编辑",
        expandTo: "展开到",
        levelUnit: "层",
        scope: "搜索",
        scopeAll: "全部",
        scopeKeys: "键",
        scopeValues: "值",
        scopePath: "路径",
        matchCase: "区分大小写",
        useRegex: "正则",
        regexInvalid: "正则表达式无效",
        results: "条匹配",
        locateSource: "定位源码",
        loadingEditor: "正在加载编辑器…",
        editorFailed: "编辑器加载失败",
        editorUnavailable: "当前宿主未提供内嵌编辑器接口，请用宿主编辑器打开该文件；树视图和其它功能不受影响。",
        viewTable: "表格",
        tableBack: "返回树形",
        tableBackLevel: "返回上一级",
        tableRows: "行",
        tableCols: "列",
        tableMore: "显示更多",
        tableOpenSubtable: "以子表格打开",
        tablePin: "固定列到左侧",
        tableUnpin: "取消固定列",
        tableMoveColumn: "拖动调整列顺序（Alt+←/→）",
        tableColumnsTruncated: "已达到列数上限，更多字段已隐藏",
        copyRow: "复制此行",
        tableFields: "个字段",
        tableItems: "项",
        tableCellDetails: "单元格详情",
        copyJson: "复制 JSON",
        locateTree: "在树形中定位",
        plugins: "插件",
        pluginsHint: "内置功能随查看器一起打包为模块；本地 .js 插件保存在此浏览器中，脚本可访问本页面与 JSON 文档。",
        addPlugin: "添加插件脚本…",
        pluginsEmpty: "还没有插件脚本。选择一个本地 .js 文件来扩展 JSON 查看器。",
        pluginTrustConfirm: "以插件方式运行「{name}」？本地插件脚本可以访问此页面和你的 JSON 文档。只添加你信任的脚本。",
        pluginEnabled: "启用插件",
        pluginActive: "已加载",
        pluginDisabled: "已停用",
        pluginRemove: "删除插件",
        pluginBundled: "内置",
        pluginsStorageError: "无法保存插件到浏览器存储",
        sortKeys: "键名排序",
        sortOff: "原始顺序",
        sortAsc: "升序 A→Z",
        sortDesc: "降序 Z→A",
        close: "关闭"
      };
      var localeService = null;
      function setLocaleService(service) {
        localeService = service || null;
      }
      var EXTRA_LOCALE = /* @__PURE__ */ new Map();
      var localeMessageKey = (lang, key) => String(lang) + "\0" + String(key);
      function activeLocaleId() {
        try {
          const snapshot = localeService && typeof localeService.getLocale === "function" ? localeService.getLocale() : null;
          return snapshot && typeof snapshot.active === "string" ? snapshot.active : "en";
        } catch (error) {
          return "en";
        }
      }
      function isChineseLocale() {
        return String(activeLocaleId()).toLowerCase().indexOf("zh") === 0;
      }
      function currentLocaleChain() {
        const active = String(activeLocaleId()).toLowerCase();
        const chain = [active];
        const base = active.split("-")[0];
        if (base && chain.indexOf(base) === -1) chain.push(base);
        if (chain.indexOf("en") === -1) chain.push("en");
        return chain;
      }
      function addLocaleMessages(dict) {
        if (!dict || typeof dict !== "object") return () => {
        };
        const added = [];
        for (const lang of Object.keys(dict)) {
          const entries = dict[lang];
          if (!entries || typeof entries !== "object") continue;
          for (const key of Object.keys(entries)) {
            const value = entries[key];
            if (typeof value !== "string") continue;
            const id = localeMessageKey(lang, key);
            const previous = EXTRA_LOCALE.get(id);
            EXTRA_LOCALE.set(id, {
              value,
              count: (previous ? previous.count : 0) + 1,
              previous: previous ? previous.value : void 0
            });
            added.push({ id, value });
          }
        }
        let active = true;
        return () => {
          if (!active) return;
          active = false;
          for (const item of added) {
            const current = EXTRA_LOCALE.get(item.id);
            if (!current) continue;
            if (current.count > 1) {
              current.count -= 1;
              if (current.value === item.value) current.value = current.previous;
            } else {
              EXTRA_LOCALE.delete(item.id);
            }
          }
        };
      }
      function lookupExtraLocale(key) {
        const chain = currentLocaleChain();
        for (const lang of chain) {
          const hit = EXTRA_LOCALE.get(localeMessageKey(lang, key));
          if (hit && typeof hit.value === "string") return hit.value;
        }
        return void 0;
      }
      function resolveText(rawT, key) {
        if (typeof rawT === "function") {
          try {
            const value = rawT(key);
            if (typeof value === "string" && value !== key) return value;
          } catch (error) {
          }
        }
        const extra = lookupExtraLocale(key);
        if (typeof extra === "string") return extra;
        return EN[key] || key;
      }

      // src/tree-model.js
      var import_json5 = __toESM(require_dist(), 1);

      // node_modules/.pnpm/jsonc-parser@3.3.1/node_modules/jsonc-parser/lib/esm/impl/scanner.js
      function createScanner(text, ignoreTrivia = false) {
        const len = text.length;
        let pos = 0, value = "", tokenOffset = 0, token = 16, lineNumber = 0, lineStartOffset = 0, tokenLineStartOffset = 0, prevTokenLineStartOffset = 0, scanError = 0;
        function scanHexDigits(count, exact) {
          let digits = 0;
          let value2 = 0;
          while (digits < count || !exact) {
            let ch = text.charCodeAt(pos);
            if (ch >= 48 && ch <= 57) {
              value2 = value2 * 16 + ch - 48;
            } else if (ch >= 65 && ch <= 70) {
              value2 = value2 * 16 + ch - 65 + 10;
            } else if (ch >= 97 && ch <= 102) {
              value2 = value2 * 16 + ch - 97 + 10;
            } else {
              break;
            }
            pos++;
            digits++;
          }
          if (digits < count) {
            value2 = -1;
          }
          return value2;
        }
        function setPosition(newPosition) {
          pos = newPosition;
          value = "";
          tokenOffset = 0;
          token = 16;
          scanError = 0;
        }
        function scanNumber() {
          let start = pos;
          if (text.charCodeAt(pos) === 48) {
            pos++;
          } else {
            pos++;
            while (pos < text.length && isDigit(text.charCodeAt(pos))) {
              pos++;
            }
          }
          if (pos < text.length && text.charCodeAt(pos) === 46) {
            pos++;
            if (pos < text.length && isDigit(text.charCodeAt(pos))) {
              pos++;
              while (pos < text.length && isDigit(text.charCodeAt(pos))) {
                pos++;
              }
            } else {
              scanError = 3;
              return text.substring(start, pos);
            }
          }
          let end = pos;
          if (pos < text.length && (text.charCodeAt(pos) === 69 || text.charCodeAt(pos) === 101)) {
            pos++;
            if (pos < text.length && text.charCodeAt(pos) === 43 || text.charCodeAt(pos) === 45) {
              pos++;
            }
            if (pos < text.length && isDigit(text.charCodeAt(pos))) {
              pos++;
              while (pos < text.length && isDigit(text.charCodeAt(pos))) {
                pos++;
              }
              end = pos;
            } else {
              scanError = 3;
            }
          }
          return text.substring(start, end);
        }
        function scanString() {
          let result = "", start = pos;
          while (true) {
            if (pos >= len) {
              result += text.substring(start, pos);
              scanError = 2;
              break;
            }
            const ch = text.charCodeAt(pos);
            if (ch === 34) {
              result += text.substring(start, pos);
              pos++;
              break;
            }
            if (ch === 92) {
              result += text.substring(start, pos);
              pos++;
              if (pos >= len) {
                scanError = 2;
                break;
              }
              const ch2 = text.charCodeAt(pos++);
              switch (ch2) {
                case 34:
                  result += '"';
                  break;
                case 92:
                  result += "\\";
                  break;
                case 47:
                  result += "/";
                  break;
                case 98:
                  result += "\b";
                  break;
                case 102:
                  result += "\f";
                  break;
                case 110:
                  result += "\n";
                  break;
                case 114:
                  result += "\r";
                  break;
                case 116:
                  result += "	";
                  break;
                case 117:
                  const ch3 = scanHexDigits(4, true);
                  if (ch3 >= 0) {
                    result += String.fromCharCode(ch3);
                  } else {
                    scanError = 4;
                  }
                  break;
                default:
                  scanError = 5;
              }
              start = pos;
              continue;
            }
            if (ch >= 0 && ch <= 31) {
              if (isLineBreak(ch)) {
                result += text.substring(start, pos);
                scanError = 2;
                break;
              } else {
                scanError = 6;
              }
            }
            pos++;
          }
          return result;
        }
        function scanNext() {
          value = "";
          scanError = 0;
          tokenOffset = pos;
          lineStartOffset = lineNumber;
          prevTokenLineStartOffset = tokenLineStartOffset;
          if (pos >= len) {
            tokenOffset = len;
            return token = 17;
          }
          let code = text.charCodeAt(pos);
          if (isWhiteSpace(code)) {
            do {
              pos++;
              value += String.fromCharCode(code);
              code = text.charCodeAt(pos);
            } while (isWhiteSpace(code));
            return token = 15;
          }
          if (isLineBreak(code)) {
            pos++;
            value += String.fromCharCode(code);
            if (code === 13 && text.charCodeAt(pos) === 10) {
              pos++;
              value += "\n";
            }
            lineNumber++;
            tokenLineStartOffset = pos;
            return token = 14;
          }
          switch (code) {
            // tokens: []{}:,
            case 123:
              pos++;
              return token = 1;
            case 125:
              pos++;
              return token = 2;
            case 91:
              pos++;
              return token = 3;
            case 93:
              pos++;
              return token = 4;
            case 58:
              pos++;
              return token = 6;
            case 44:
              pos++;
              return token = 5;
            // strings
            case 34:
              pos++;
              value = scanString();
              return token = 10;
            // comments
            case 47:
              const start = pos - 1;
              if (text.charCodeAt(pos + 1) === 47) {
                pos += 2;
                while (pos < len) {
                  if (isLineBreak(text.charCodeAt(pos))) {
                    break;
                  }
                  pos++;
                }
                value = text.substring(start, pos);
                return token = 12;
              }
              if (text.charCodeAt(pos + 1) === 42) {
                pos += 2;
                const safeLength = len - 1;
                let commentClosed = false;
                while (pos < safeLength) {
                  const ch = text.charCodeAt(pos);
                  if (ch === 42 && text.charCodeAt(pos + 1) === 47) {
                    pos += 2;
                    commentClosed = true;
                    break;
                  }
                  pos++;
                  if (isLineBreak(ch)) {
                    if (ch === 13 && text.charCodeAt(pos) === 10) {
                      pos++;
                    }
                    lineNumber++;
                    tokenLineStartOffset = pos;
                  }
                }
                if (!commentClosed) {
                  pos++;
                  scanError = 1;
                }
                value = text.substring(start, pos);
                return token = 13;
              }
              value += String.fromCharCode(code);
              pos++;
              return token = 16;
            // numbers
            case 45:
              value += String.fromCharCode(code);
              pos++;
              if (pos === len || !isDigit(text.charCodeAt(pos))) {
                return token = 16;
              }
            // found a minus, followed by a number so
            // we fall through to proceed with scanning
            // numbers
            case 48:
            case 49:
            case 50:
            case 51:
            case 52:
            case 53:
            case 54:
            case 55:
            case 56:
            case 57:
              value += scanNumber();
              return token = 11;
            // literals and unknown symbols
            default:
              while (pos < len && isUnknownContentCharacter(code)) {
                pos++;
                code = text.charCodeAt(pos);
              }
              if (tokenOffset !== pos) {
                value = text.substring(tokenOffset, pos);
                switch (value) {
                  case "true":
                    return token = 8;
                  case "false":
                    return token = 9;
                  case "null":
                    return token = 7;
                }
                return token = 16;
              }
              value += String.fromCharCode(code);
              pos++;
              return token = 16;
          }
        }
        function isUnknownContentCharacter(code) {
          if (isWhiteSpace(code) || isLineBreak(code)) {
            return false;
          }
          switch (code) {
            case 125:
            case 93:
            case 123:
            case 91:
            case 34:
            case 58:
            case 44:
            case 47:
              return false;
          }
          return true;
        }
        function scanNextNonTrivia() {
          let result;
          do {
            result = scanNext();
          } while (result >= 12 && result <= 15);
          return result;
        }
        return {
          setPosition,
          getPosition: () => pos,
          scan: ignoreTrivia ? scanNextNonTrivia : scanNext,
          getToken: () => token,
          getTokenValue: () => value,
          getTokenOffset: () => tokenOffset,
          getTokenLength: () => pos - tokenOffset,
          getTokenStartLine: () => lineStartOffset,
          getTokenStartCharacter: () => tokenOffset - prevTokenLineStartOffset,
          getTokenError: () => scanError
        };
      }
      function isWhiteSpace(ch) {
        return ch === 32 || ch === 9;
      }
      function isLineBreak(ch) {
        return ch === 10 || ch === 13;
      }
      function isDigit(ch) {
        return ch >= 48 && ch <= 57;
      }
      var CharacterCodes;
      (function(CharacterCodes2) {
        CharacterCodes2[CharacterCodes2["lineFeed"] = 10] = "lineFeed";
        CharacterCodes2[CharacterCodes2["carriageReturn"] = 13] = "carriageReturn";
        CharacterCodes2[CharacterCodes2["space"] = 32] = "space";
        CharacterCodes2[CharacterCodes2["_0"] = 48] = "_0";
        CharacterCodes2[CharacterCodes2["_1"] = 49] = "_1";
        CharacterCodes2[CharacterCodes2["_2"] = 50] = "_2";
        CharacterCodes2[CharacterCodes2["_3"] = 51] = "_3";
        CharacterCodes2[CharacterCodes2["_4"] = 52] = "_4";
        CharacterCodes2[CharacterCodes2["_5"] = 53] = "_5";
        CharacterCodes2[CharacterCodes2["_6"] = 54] = "_6";
        CharacterCodes2[CharacterCodes2["_7"] = 55] = "_7";
        CharacterCodes2[CharacterCodes2["_8"] = 56] = "_8";
        CharacterCodes2[CharacterCodes2["_9"] = 57] = "_9";
        CharacterCodes2[CharacterCodes2["a"] = 97] = "a";
        CharacterCodes2[CharacterCodes2["b"] = 98] = "b";
        CharacterCodes2[CharacterCodes2["c"] = 99] = "c";
        CharacterCodes2[CharacterCodes2["d"] = 100] = "d";
        CharacterCodes2[CharacterCodes2["e"] = 101] = "e";
        CharacterCodes2[CharacterCodes2["f"] = 102] = "f";
        CharacterCodes2[CharacterCodes2["g"] = 103] = "g";
        CharacterCodes2[CharacterCodes2["h"] = 104] = "h";
        CharacterCodes2[CharacterCodes2["i"] = 105] = "i";
        CharacterCodes2[CharacterCodes2["j"] = 106] = "j";
        CharacterCodes2[CharacterCodes2["k"] = 107] = "k";
        CharacterCodes2[CharacterCodes2["l"] = 108] = "l";
        CharacterCodes2[CharacterCodes2["m"] = 109] = "m";
        CharacterCodes2[CharacterCodes2["n"] = 110] = "n";
        CharacterCodes2[CharacterCodes2["o"] = 111] = "o";
        CharacterCodes2[CharacterCodes2["p"] = 112] = "p";
        CharacterCodes2[CharacterCodes2["q"] = 113] = "q";
        CharacterCodes2[CharacterCodes2["r"] = 114] = "r";
        CharacterCodes2[CharacterCodes2["s"] = 115] = "s";
        CharacterCodes2[CharacterCodes2["t"] = 116] = "t";
        CharacterCodes2[CharacterCodes2["u"] = 117] = "u";
        CharacterCodes2[CharacterCodes2["v"] = 118] = "v";
        CharacterCodes2[CharacterCodes2["w"] = 119] = "w";
        CharacterCodes2[CharacterCodes2["x"] = 120] = "x";
        CharacterCodes2[CharacterCodes2["y"] = 121] = "y";
        CharacterCodes2[CharacterCodes2["z"] = 122] = "z";
        CharacterCodes2[CharacterCodes2["A"] = 65] = "A";
        CharacterCodes2[CharacterCodes2["B"] = 66] = "B";
        CharacterCodes2[CharacterCodes2["C"] = 67] = "C";
        CharacterCodes2[CharacterCodes2["D"] = 68] = "D";
        CharacterCodes2[CharacterCodes2["E"] = 69] = "E";
        CharacterCodes2[CharacterCodes2["F"] = 70] = "F";
        CharacterCodes2[CharacterCodes2["G"] = 71] = "G";
        CharacterCodes2[CharacterCodes2["H"] = 72] = "H";
        CharacterCodes2[CharacterCodes2["I"] = 73] = "I";
        CharacterCodes2[CharacterCodes2["J"] = 74] = "J";
        CharacterCodes2[CharacterCodes2["K"] = 75] = "K";
        CharacterCodes2[CharacterCodes2["L"] = 76] = "L";
        CharacterCodes2[CharacterCodes2["M"] = 77] = "M";
        CharacterCodes2[CharacterCodes2["N"] = 78] = "N";
        CharacterCodes2[CharacterCodes2["O"] = 79] = "O";
        CharacterCodes2[CharacterCodes2["P"] = 80] = "P";
        CharacterCodes2[CharacterCodes2["Q"] = 81] = "Q";
        CharacterCodes2[CharacterCodes2["R"] = 82] = "R";
        CharacterCodes2[CharacterCodes2["S"] = 83] = "S";
        CharacterCodes2[CharacterCodes2["T"] = 84] = "T";
        CharacterCodes2[CharacterCodes2["U"] = 85] = "U";
        CharacterCodes2[CharacterCodes2["V"] = 86] = "V";
        CharacterCodes2[CharacterCodes2["W"] = 87] = "W";
        CharacterCodes2[CharacterCodes2["X"] = 88] = "X";
        CharacterCodes2[CharacterCodes2["Y"] = 89] = "Y";
        CharacterCodes2[CharacterCodes2["Z"] = 90] = "Z";
        CharacterCodes2[CharacterCodes2["asterisk"] = 42] = "asterisk";
        CharacterCodes2[CharacterCodes2["backslash"] = 92] = "backslash";
        CharacterCodes2[CharacterCodes2["closeBrace"] = 125] = "closeBrace";
        CharacterCodes2[CharacterCodes2["closeBracket"] = 93] = "closeBracket";
        CharacterCodes2[CharacterCodes2["colon"] = 58] = "colon";
        CharacterCodes2[CharacterCodes2["comma"] = 44] = "comma";
        CharacterCodes2[CharacterCodes2["dot"] = 46] = "dot";
        CharacterCodes2[CharacterCodes2["doubleQuote"] = 34] = "doubleQuote";
        CharacterCodes2[CharacterCodes2["minus"] = 45] = "minus";
        CharacterCodes2[CharacterCodes2["openBrace"] = 123] = "openBrace";
        CharacterCodes2[CharacterCodes2["openBracket"] = 91] = "openBracket";
        CharacterCodes2[CharacterCodes2["plus"] = 43] = "plus";
        CharacterCodes2[CharacterCodes2["slash"] = 47] = "slash";
        CharacterCodes2[CharacterCodes2["formFeed"] = 12] = "formFeed";
        CharacterCodes2[CharacterCodes2["tab"] = 9] = "tab";
      })(CharacterCodes || (CharacterCodes = {}));

      // node_modules/.pnpm/jsonc-parser@3.3.1/node_modules/jsonc-parser/lib/esm/impl/string-intern.js
      var cachedSpaces = new Array(20).fill(0).map((_, index) => {
        return " ".repeat(index);
      });
      var maxCachedValues = 200;
      var cachedBreakLinesWithSpaces = {
        " ": {
          "\n": new Array(maxCachedValues).fill(0).map((_, index) => {
            return "\n" + " ".repeat(index);
          }),
          "\r": new Array(maxCachedValues).fill(0).map((_, index) => {
            return "\r" + " ".repeat(index);
          }),
          "\r\n": new Array(maxCachedValues).fill(0).map((_, index) => {
            return "\r\n" + " ".repeat(index);
          })
        },
        "	": {
          "\n": new Array(maxCachedValues).fill(0).map((_, index) => {
            return "\n" + "	".repeat(index);
          }),
          "\r": new Array(maxCachedValues).fill(0).map((_, index) => {
            return "\r" + "	".repeat(index);
          }),
          "\r\n": new Array(maxCachedValues).fill(0).map((_, index) => {
            return "\r\n" + "	".repeat(index);
          })
        }
      };

      // node_modules/.pnpm/jsonc-parser@3.3.1/node_modules/jsonc-parser/lib/esm/impl/parser.js
      var ParseOptions;
      (function(ParseOptions2) {
        ParseOptions2.DEFAULT = {
          allowTrailingComma: false
        };
      })(ParseOptions || (ParseOptions = {}));
      function parse(text, errors = [], options = ParseOptions.DEFAULT) {
        let currentProperty = null;
        let currentParent = [];
        const previousParents = [];
        function onValue(value) {
          if (Array.isArray(currentParent)) {
            currentParent.push(value);
          } else if (currentProperty !== null) {
            currentParent[currentProperty] = value;
          }
        }
        const visitor = {
          onObjectBegin: () => {
            const object = {};
            onValue(object);
            previousParents.push(currentParent);
            currentParent = object;
            currentProperty = null;
          },
          onObjectProperty: (name) => {
            currentProperty = name;
          },
          onObjectEnd: () => {
            currentParent = previousParents.pop();
          },
          onArrayBegin: () => {
            const array = [];
            onValue(array);
            previousParents.push(currentParent);
            currentParent = array;
            currentProperty = null;
          },
          onArrayEnd: () => {
            currentParent = previousParents.pop();
          },
          onLiteralValue: onValue,
          onError: (error, offset, length) => {
            errors.push({ error, offset, length });
          }
        };
        visit(text, visitor, options);
        return currentParent[0];
      }
      function parseTree(text, errors = [], options = ParseOptions.DEFAULT) {
        let currentParent = { type: "array", offset: -1, length: -1, children: [], parent: void 0 };
        function ensurePropertyComplete(endOffset) {
          if (currentParent.type === "property") {
            currentParent.length = endOffset - currentParent.offset;
            currentParent = currentParent.parent;
          }
        }
        function onValue(valueNode) {
          currentParent.children.push(valueNode);
          return valueNode;
        }
        const visitor = {
          onObjectBegin: (offset) => {
            currentParent = onValue({ type: "object", offset, length: -1, parent: currentParent, children: [] });
          },
          onObjectProperty: (name, offset, length) => {
            currentParent = onValue({ type: "property", offset, length: -1, parent: currentParent, children: [] });
            currentParent.children.push({ type: "string", value: name, offset, length, parent: currentParent });
          },
          onObjectEnd: (offset, length) => {
            ensurePropertyComplete(offset + length);
            currentParent.length = offset + length - currentParent.offset;
            currentParent = currentParent.parent;
            ensurePropertyComplete(offset + length);
          },
          onArrayBegin: (offset, length) => {
            currentParent = onValue({ type: "array", offset, length: -1, parent: currentParent, children: [] });
          },
          onArrayEnd: (offset, length) => {
            currentParent.length = offset + length - currentParent.offset;
            currentParent = currentParent.parent;
            ensurePropertyComplete(offset + length);
          },
          onLiteralValue: (value, offset, length) => {
            onValue({ type: getNodeType(value), offset, length, parent: currentParent, value });
            ensurePropertyComplete(offset + length);
          },
          onSeparator: (sep, offset, length) => {
            if (currentParent.type === "property") {
              if (sep === ":") {
                currentParent.colonOffset = offset;
              } else if (sep === ",") {
                ensurePropertyComplete(offset);
              }
            }
          },
          onError: (error, offset, length) => {
            errors.push({ error, offset, length });
          }
        };
        visit(text, visitor, options);
        const result = currentParent.children[0];
        if (result) {
          delete result.parent;
        }
        return result;
      }
      function visit(text, visitor, options = ParseOptions.DEFAULT) {
        const _scanner = createScanner(text, false);
        const _jsonPath = [];
        let suppressedCallbacks = 0;
        function toNoArgVisit(visitFunction) {
          return visitFunction ? () => suppressedCallbacks === 0 && visitFunction(_scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter()) : () => true;
        }
        function toOneArgVisit(visitFunction) {
          return visitFunction ? (arg) => suppressedCallbacks === 0 && visitFunction(arg, _scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter()) : () => true;
        }
        function toOneArgVisitWithPath(visitFunction) {
          return visitFunction ? (arg) => suppressedCallbacks === 0 && visitFunction(arg, _scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter(), () => _jsonPath.slice()) : () => true;
        }
        function toBeginVisit(visitFunction) {
          return visitFunction ? () => {
            if (suppressedCallbacks > 0) {
              suppressedCallbacks++;
            } else {
              let cbReturn = visitFunction(_scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter(), () => _jsonPath.slice());
              if (cbReturn === false) {
                suppressedCallbacks = 1;
              }
            }
          } : () => true;
        }
        function toEndVisit(visitFunction) {
          return visitFunction ? () => {
            if (suppressedCallbacks > 0) {
              suppressedCallbacks--;
            }
            if (suppressedCallbacks === 0) {
              visitFunction(_scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter());
            }
          } : () => true;
        }
        const onObjectBegin = toBeginVisit(visitor.onObjectBegin), onObjectProperty = toOneArgVisitWithPath(visitor.onObjectProperty), onObjectEnd = toEndVisit(visitor.onObjectEnd), onArrayBegin = toBeginVisit(visitor.onArrayBegin), onArrayEnd = toEndVisit(visitor.onArrayEnd), onLiteralValue = toOneArgVisitWithPath(visitor.onLiteralValue), onSeparator = toOneArgVisit(visitor.onSeparator), onComment = toNoArgVisit(visitor.onComment), onError = toOneArgVisit(visitor.onError);
        const disallowComments = options && options.disallowComments;
        const allowTrailingComma = options && options.allowTrailingComma;
        function scanNext() {
          while (true) {
            const token = _scanner.scan();
            switch (_scanner.getTokenError()) {
              case 4:
                handleError(
                  14
                  /* ParseErrorCode.InvalidUnicode */
                );
                break;
              case 5:
                handleError(
                  15
                  /* ParseErrorCode.InvalidEscapeCharacter */
                );
                break;
              case 3:
                handleError(
                  13
                  /* ParseErrorCode.UnexpectedEndOfNumber */
                );
                break;
              case 1:
                if (!disallowComments) {
                  handleError(
                    11
                    /* ParseErrorCode.UnexpectedEndOfComment */
                  );
                }
                break;
              case 2:
                handleError(
                  12
                  /* ParseErrorCode.UnexpectedEndOfString */
                );
                break;
              case 6:
                handleError(
                  16
                  /* ParseErrorCode.InvalidCharacter */
                );
                break;
            }
            switch (token) {
              case 12:
              case 13:
                if (disallowComments) {
                  handleError(
                    10
                    /* ParseErrorCode.InvalidCommentToken */
                  );
                } else {
                  onComment();
                }
                break;
              case 16:
                handleError(
                  1
                  /* ParseErrorCode.InvalidSymbol */
                );
                break;
              case 15:
              case 14:
                break;
              default:
                return token;
            }
          }
        }
        function handleError(error, skipUntilAfter = [], skipUntil = []) {
          onError(error);
          if (skipUntilAfter.length + skipUntil.length > 0) {
            let token = _scanner.getToken();
            while (token !== 17) {
              if (skipUntilAfter.indexOf(token) !== -1) {
                scanNext();
                break;
              } else if (skipUntil.indexOf(token) !== -1) {
                break;
              }
              token = scanNext();
            }
          }
        }
        function parseString(isValue) {
          const value = _scanner.getTokenValue();
          if (isValue) {
            onLiteralValue(value);
          } else {
            onObjectProperty(value);
            _jsonPath.push(value);
          }
          scanNext();
          return true;
        }
        function parseLiteral() {
          switch (_scanner.getToken()) {
            case 11:
              const tokenValue = _scanner.getTokenValue();
              let value = Number(tokenValue);
              if (isNaN(value)) {
                handleError(
                  2
                  /* ParseErrorCode.InvalidNumberFormat */
                );
                value = 0;
              }
              onLiteralValue(value);
              break;
            case 7:
              onLiteralValue(null);
              break;
            case 8:
              onLiteralValue(true);
              break;
            case 9:
              onLiteralValue(false);
              break;
            default:
              return false;
          }
          scanNext();
          return true;
        }
        function parseProperty() {
          if (_scanner.getToken() !== 10) {
            handleError(3, [], [
              2,
              5
              /* SyntaxKind.CommaToken */
            ]);
            return false;
          }
          parseString(false);
          if (_scanner.getToken() === 6) {
            onSeparator(":");
            scanNext();
            if (!parseValue()) {
              handleError(4, [], [
                2,
                5
                /* SyntaxKind.CommaToken */
              ]);
            }
          } else {
            handleError(5, [], [
              2,
              5
              /* SyntaxKind.CommaToken */
            ]);
          }
          _jsonPath.pop();
          return true;
        }
        function parseObject() {
          onObjectBegin();
          scanNext();
          let needsComma = false;
          while (_scanner.getToken() !== 2 && _scanner.getToken() !== 17) {
            if (_scanner.getToken() === 5) {
              if (!needsComma) {
                handleError(4, [], []);
              }
              onSeparator(",");
              scanNext();
              if (_scanner.getToken() === 2 && allowTrailingComma) {
                break;
              }
            } else if (needsComma) {
              handleError(6, [], []);
            }
            if (!parseProperty()) {
              handleError(4, [], [
                2,
                5
                /* SyntaxKind.CommaToken */
              ]);
            }
            needsComma = true;
          }
          onObjectEnd();
          if (_scanner.getToken() !== 2) {
            handleError(7, [
              2
              /* SyntaxKind.CloseBraceToken */
            ], []);
          } else {
            scanNext();
          }
          return true;
        }
        function parseArray() {
          onArrayBegin();
          scanNext();
          let isFirstElement = true;
          let needsComma = false;
          while (_scanner.getToken() !== 4 && _scanner.getToken() !== 17) {
            if (_scanner.getToken() === 5) {
              if (!needsComma) {
                handleError(4, [], []);
              }
              onSeparator(",");
              scanNext();
              if (_scanner.getToken() === 4 && allowTrailingComma) {
                break;
              }
            } else if (needsComma) {
              handleError(6, [], []);
            }
            if (isFirstElement) {
              _jsonPath.push(0);
              isFirstElement = false;
            } else {
              _jsonPath[_jsonPath.length - 1]++;
            }
            if (!parseValue()) {
              handleError(4, [], [
                4,
                5
                /* SyntaxKind.CommaToken */
              ]);
            }
            needsComma = true;
          }
          onArrayEnd();
          if (!isFirstElement) {
            _jsonPath.pop();
          }
          if (_scanner.getToken() !== 4) {
            handleError(8, [
              4
              /* SyntaxKind.CloseBracketToken */
            ], []);
          } else {
            scanNext();
          }
          return true;
        }
        function parseValue() {
          switch (_scanner.getToken()) {
            case 3:
              return parseArray();
            case 1:
              return parseObject();
            case 10:
              return parseString(true);
            default:
              return parseLiteral();
          }
        }
        scanNext();
        if (_scanner.getToken() === 17) {
          if (options.allowEmptyContent) {
            return true;
          }
          handleError(4, [], []);
          return false;
        }
        if (!parseValue()) {
          handleError(4, [], []);
          return false;
        }
        if (_scanner.getToken() !== 17) {
          handleError(9, [], []);
        }
        return true;
      }
      function getNodeType(value) {
        switch (typeof value) {
          case "boolean":
            return "boolean";
          case "number":
            return "number";
          case "string":
            return "string";
          case "object": {
            if (!value) {
              return "null";
            } else if (Array.isArray(value)) {
              return "array";
            }
            return "object";
          }
          default:
            return "null";
        }
      }

      // node_modules/.pnpm/jsonc-parser@3.3.1/node_modules/jsonc-parser/lib/esm/main.js
      var ScanError;
      (function(ScanError2) {
        ScanError2[ScanError2["None"] = 0] = "None";
        ScanError2[ScanError2["UnexpectedEndOfComment"] = 1] = "UnexpectedEndOfComment";
        ScanError2[ScanError2["UnexpectedEndOfString"] = 2] = "UnexpectedEndOfString";
        ScanError2[ScanError2["UnexpectedEndOfNumber"] = 3] = "UnexpectedEndOfNumber";
        ScanError2[ScanError2["InvalidUnicode"] = 4] = "InvalidUnicode";
        ScanError2[ScanError2["InvalidEscapeCharacter"] = 5] = "InvalidEscapeCharacter";
        ScanError2[ScanError2["InvalidCharacter"] = 6] = "InvalidCharacter";
      })(ScanError || (ScanError = {}));
      var SyntaxKind;
      (function(SyntaxKind2) {
        SyntaxKind2[SyntaxKind2["OpenBraceToken"] = 1] = "OpenBraceToken";
        SyntaxKind2[SyntaxKind2["CloseBraceToken"] = 2] = "CloseBraceToken";
        SyntaxKind2[SyntaxKind2["OpenBracketToken"] = 3] = "OpenBracketToken";
        SyntaxKind2[SyntaxKind2["CloseBracketToken"] = 4] = "CloseBracketToken";
        SyntaxKind2[SyntaxKind2["CommaToken"] = 5] = "CommaToken";
        SyntaxKind2[SyntaxKind2["ColonToken"] = 6] = "ColonToken";
        SyntaxKind2[SyntaxKind2["NullKeyword"] = 7] = "NullKeyword";
        SyntaxKind2[SyntaxKind2["TrueKeyword"] = 8] = "TrueKeyword";
        SyntaxKind2[SyntaxKind2["FalseKeyword"] = 9] = "FalseKeyword";
        SyntaxKind2[SyntaxKind2["StringLiteral"] = 10] = "StringLiteral";
        SyntaxKind2[SyntaxKind2["NumericLiteral"] = 11] = "NumericLiteral";
        SyntaxKind2[SyntaxKind2["LineCommentTrivia"] = 12] = "LineCommentTrivia";
        SyntaxKind2[SyntaxKind2["BlockCommentTrivia"] = 13] = "BlockCommentTrivia";
        SyntaxKind2[SyntaxKind2["LineBreakTrivia"] = 14] = "LineBreakTrivia";
        SyntaxKind2[SyntaxKind2["Trivia"] = 15] = "Trivia";
        SyntaxKind2[SyntaxKind2["Unknown"] = 16] = "Unknown";
        SyntaxKind2[SyntaxKind2["EOF"] = 17] = "EOF";
      })(SyntaxKind || (SyntaxKind = {}));
      var parse2 = parse;
      var parseTree2 = parseTree;
      var ParseErrorCode;
      (function(ParseErrorCode2) {
        ParseErrorCode2[ParseErrorCode2["InvalidSymbol"] = 1] = "InvalidSymbol";
        ParseErrorCode2[ParseErrorCode2["InvalidNumberFormat"] = 2] = "InvalidNumberFormat";
        ParseErrorCode2[ParseErrorCode2["PropertyNameExpected"] = 3] = "PropertyNameExpected";
        ParseErrorCode2[ParseErrorCode2["ValueExpected"] = 4] = "ValueExpected";
        ParseErrorCode2[ParseErrorCode2["ColonExpected"] = 5] = "ColonExpected";
        ParseErrorCode2[ParseErrorCode2["CommaExpected"] = 6] = "CommaExpected";
        ParseErrorCode2[ParseErrorCode2["CloseBraceExpected"] = 7] = "CloseBraceExpected";
        ParseErrorCode2[ParseErrorCode2["CloseBracketExpected"] = 8] = "CloseBracketExpected";
        ParseErrorCode2[ParseErrorCode2["EndOfFileExpected"] = 9] = "EndOfFileExpected";
        ParseErrorCode2[ParseErrorCode2["InvalidCommentToken"] = 10] = "InvalidCommentToken";
        ParseErrorCode2[ParseErrorCode2["UnexpectedEndOfComment"] = 11] = "UnexpectedEndOfComment";
        ParseErrorCode2[ParseErrorCode2["UnexpectedEndOfString"] = 12] = "UnexpectedEndOfString";
        ParseErrorCode2[ParseErrorCode2["UnexpectedEndOfNumber"] = 13] = "UnexpectedEndOfNumber";
        ParseErrorCode2[ParseErrorCode2["InvalidUnicode"] = 14] = "InvalidUnicode";
        ParseErrorCode2[ParseErrorCode2["InvalidEscapeCharacter"] = 15] = "InvalidEscapeCharacter";
        ParseErrorCode2[ParseErrorCode2["InvalidCharacter"] = 16] = "InvalidCharacter";
      })(ParseErrorCode || (ParseErrorCode = {}));
      function printParseErrorCode(code) {
        switch (code) {
          case 1:
            return "InvalidSymbol";
          case 2:
            return "InvalidNumberFormat";
          case 3:
            return "PropertyNameExpected";
          case 4:
            return "ValueExpected";
          case 5:
            return "ColonExpected";
          case 6:
            return "CommaExpected";
          case 7:
            return "CloseBraceExpected";
          case 8:
            return "CloseBracketExpected";
          case 9:
            return "EndOfFileExpected";
          case 10:
            return "InvalidCommentToken";
          case 11:
            return "UnexpectedEndOfComment";
          case 12:
            return "UnexpectedEndOfString";
          case 13:
            return "UnexpectedEndOfNumber";
          case 14:
            return "InvalidUnicode";
          case 15:
            return "InvalidEscapeCharacter";
          case 16:
            return "InvalidCharacter";
        }
        return "<unknown ParseErrorCode>";
      }

      // src/tree-model.js
      function decodeContent(content) {
        if (!content) return null;
        if (content.kind === "text") return content.text;
        if (content.kind === "bytes") {
          try {
            return new TextDecoder("utf-8").decode(content.data);
          } catch (error) {
            return null;
          }
        }
        return null;
      }
      function locate(text, position) {
        let line = 1;
        let column = 1;
        const stop = Math.min(position, text.length);
        for (let i = 0; i < stop; i++) {
          if (text[i] === "\n") {
            line++;
            column = 1;
          } else column++;
        }
        return { line, column };
      }
      var JSONC_READ_OPTIONS = { allowTrailingComma: true, disallowComments: false, allowEmptyContent: false };
      var JSONC_STRICT_OPTIONS = { allowTrailingComma: false, disallowComments: true, allowEmptyContent: false };
      var SAFE_KEY = /^[A-Za-z_$][\w$]*$/;
      var JSONC_ERROR_MESSAGES = {
        InvalidSymbol: "Unexpected symbol",
        InvalidNumberFormat: "Invalid number format",
        PropertyNameExpected: "Property name expected",
        ValueExpected: "Value expected",
        ColonExpected: "Colon expected",
        CommaExpected: "Comma expected",
        CloseBraceExpected: "Closing brace expected",
        CloseBracketExpected: "Closing bracket expected",
        EndOfFileExpected: "Unexpected content after JSON value",
        InvalidCommentToken: "Invalid comment",
        UnexpectedEndOfComment: "Unterminated comment",
        UnexpectedEndOfString: "Unterminated string",
        UnexpectedEndOfNumber: "Unexpected end of number",
        InvalidUnicode: "Invalid unicode escape",
        InvalidEscapeCharacter: "Invalid escape character",
        InvalidCharacter: "Invalid character"
      };
      function friendlyJsoncError(error) {
        const name = printParseErrorCode(error && error.error);
        return JSONC_ERROR_MESSAGES[name] || name || "Invalid JSON";
      }
      function positionOfLineColumn(text, line, column) {
        if (!(line >= 1) || !(column >= 1)) return -1;
        let currentLine = 1;
        let i = 0;
        while (currentLine < line && i < text.length) {
          if (text[i] === "\n") currentLine++;
          i++;
        }
        if (currentLine !== line) return -1;
        return Math.min(text.length, i + column - 1);
      }
      function buildSourceMap(text) {
        const map = /* @__PURE__ */ new Map();
        let root;
        try {
          root = parseTree2(text, [], JSONC_READ_OPTIONS);
        } catch (error) {
          return map;
        }
        if (!root) return map;
        const pathForKey = (path, key) => {
          const keyText = String(key);
          return SAFE_KEY.test(keyText) ? path ? path + "." + keyText : keyText : path + "[" + JSON.stringify(keyText) + "]";
        };
        const visit2 = (node, path, at) => {
          if (!node) return;
          map.set(path === "" ? "$" : path, at == null ? node.offset : at);
          if (node.type === "object" && Array.isArray(node.children)) {
            for (let i = 0; i < node.children.length; i++) {
              const prop = node.children[i];
              const pair = prop && prop.children;
              if (!pair || pair.length < 2) continue;
              const keyNode = pair[0];
              const key = keyNode && typeof keyNode.value === "string" ? keyNode.value : "";
              visit2(pair[1], pathForKey(path, key), prop.offset);
            }
          } else if (node.type === "array" && Array.isArray(node.children)) {
            for (let i = 0; i < node.children.length; i++) {
              visit2(node.children[i], path + "[" + i + "]");
            }
          }
        };
        visit2(root, "");
        return map;
      }
      function parseDocument(text, tolerant) {
        const attempt = (source) => {
          try {
            return { ok: true, value: JSON.parse(source) };
          } catch (error) {
            return { ok: false, error };
          }
        };
        let result = attempt(text);
        if (result.ok) return result;
        if (tolerant) {
          const errors = [];
          const value = parse2(text, errors, JSONC_READ_OPTIONS);
          if (errors.length === 0) return { ok: true, value };
          let json5Error = null;
          let json5Position = -1;
          try {
            return { ok: true, value: import_json5.default.parse(text) };
          } catch (error) {
            json5Error = error;
            if (error && typeof error.lineNumber === "number" && typeof error.columnNumber === "number") {
              json5Position = positionOfLineColumn(text, error.lineNumber, error.columnNumber);
            }
          }
          const jsoncError = errors[0] || null;
          const jsoncPosition = jsoncError && typeof jsoncError.offset === "number" ? jsoncError.offset : -1;
          if (json5Error && json5Position > jsoncPosition) {
            const raw2 = String(json5Error && json5Error.message || json5Error);
            const message2 = raw2.replace(/^JSON5:\s*/, "").replace(/\s+at \d+:\d+\s*$/, "").replace(/\s+/g, " ").trim();
            const at3 = json5Error && typeof json5Error.lineNumber === "number" && typeof json5Error.columnNumber === "number" ? { line: json5Error.lineNumber, column: json5Error.columnNumber } : json5Position >= 0 ? locate(text, json5Position) : null;
            return { ok: false, message: message2, at: at3, position: json5Position };
          }
          const at2 = jsoncPosition >= 0 ? locate(text, jsoncPosition) : null;
          return { ok: false, message: friendlyJsoncError(jsoncError), at: at2, position: jsoncPosition };
        }
        const raw = String(result.error && result.error.message || result.error);
        let position = -1;
        const named = /position (\d+)/.exec(raw);
        if (named) position = Number(named[1]);
        if (position < 0) {
          const errors = [];
          parse2(text, errors, JSONC_STRICT_OPTIONS);
          if (errors.length > 0 && typeof errors[0].offset === "number") position = errors[0].offset;
        }
        const at = position >= 0 ? locate(text, position) : null;
        const message = raw.replace(/,\s*"[\s\S]*is not valid JSON"?\s*$/i, "").replace(/\s*in JSON at position \d+.*$/i, "").replace(/^JSON\.parse:\s*/, "").replace(/\s+/g, " ").trim();
        return { ok: false, message, at, position };
      }
      function isContainer(node) {
        return node.kind === "object" || node.kind === "array";
      }
      function shortPrimitive(value) {
        if (value === null) return "null";
        if (Array.isArray(value)) return "[… " + value.length + "]";
        if (typeof value === "object") return "{… " + Object.keys(value).length + "}";
        if (typeof value === "string") {
          return JSON.stringify(value.length > 16 ? value.slice(0, 16) + "…" : value);
        }
        return String(value);
      }
      function containerPreview(value, kind) {
        const parts = [];
        if (kind === "array") {
          for (let i = 0; i < value.length && parts.length < 4; i++) parts.push(shortPrimitive(value[i]));
          if (value.length > 4) parts.push("…");
        } else {
          const keys = Object.keys(value);
          for (let i = 0; i < keys.length && parts.length < 3; i++) {
            parts.push(keys[i] + ": " + shortPrimitive(value[keys[i]]));
          }
          if (keys.length > 3) parts.push("…");
        }
        return parts.join(", ");
      }
      function buildTree(rootValue) {
        const nodes = [];
        const visit2 = (key, value, depth, parentId, inArray) => {
          const id = nodes.length;
          const kind = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
          const node = {
            id,
            key,
            depth,
            parentId,
            inArray,
            kind,
            value,
            childIds: null,
            childCount: 0,
            preview: ""
          };
          nodes.push(node);
          if (kind === "array" || kind === "object") {
            const childIds = [];
            if (kind === "array") {
              for (let i = 0; i < value.length; i++) childIds.push(visit2(i, value[i], depth + 1, id, true));
            } else {
              const keys = Object.keys(value);
              for (let i = 0; i < keys.length; i++) {
                childIds.push(visit2(keys[i], value[keys[i]], depth + 1, id, false));
              }
            }
            node.childIds = childIds;
            node.childCount = childIds.length;
            node.preview = containerPreview(value, kind);
          }
          return id;
        };
        const rootId = visit2("", rootValue, 0, -1, false);
        return { nodes, rootId };
      }
      function computeRows(tree, expanded, openSet) {
        const rows = [];
        const walk = (id) => {
          const node = tree.nodes[id];
          rows.push(node);
          if (!isContainer(node)) return;
          const open = openSet ? openSet.has(id) : expanded.has(id);
          if (!open) return;
          const children = node.childIds;
          for (let i = 0; i < children.length; i++) walk(children[i]);
          if (children.length > 0) {
            const parent = node.parentId >= 0 ? tree.nodes[node.parentId] : null;
            const comma = !!parent && parent.childIds[parent.childIds.length - 1] !== node.id;
            rows.push({ id: "close:" + node.id, isClose: true, closeOf: node, depth: node.depth, comma });
          }
        };
        walk(tree.rootId);
        return rows;
      }
      function defaultExpanded(tree) {
        if (!tree) return /* @__PURE__ */ new Set();
        const next = /* @__PURE__ */ new Set([tree.rootId]);
        if (tree.nodes.length <= 400) {
          for (let i = 0; i < tree.nodes.length; i++) {
            const node = tree.nodes[i];
            if (node.depth <= 1 && isContainer(node)) next.add(node.id);
          }
        }
        return next;
      }
      function primitiveText(node) {
        if (node.kind === "string") return JSON.stringify(node.value);
        if (node.kind === "null") return "null";
        return String(node.value);
      }
      var PATH_INDEX = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : /* @__PURE__ */ new Map();
      function pathIndexOf(tree) {
        let index = PATH_INDEX.get(tree);
        if (!index) {
          index = /* @__PURE__ */ new Map();
          for (let i = 0; i < tree.nodes.length; i++) {
            const node = tree.nodes[i];
            if (!node) continue;
            const key = nodePath(tree, node);
            if (!index.has(key)) index.set(key, i);
          }
          PATH_INDEX.set(tree, index);
        }
        return index;
      }
      function nodePath(tree, node) {
        const chain = [];
        let current = node;
        while (current && current.parentId >= 0) {
          chain.push(current);
          current = tree.nodes[current.parentId];
        }
        chain.reverse();
        let out = "";
        for (let i = 0; i < chain.length; i++) {
          const item = chain[i];
          if (item.inArray) {
            out += "[" + item.key + "]";
          } else {
            const key = String(item.key);
            if (/^[A-Za-z_$][\w$]*$/.test(key)) out += (out ? "." : "") + key;
            else out += "[" + JSON.stringify(key) + "]";
          }
        }
        return out || "$";
      }
      function findNodeByPath(tree, path) {
        if (!tree || typeof path !== "string" || !path) return -1;
        if (path === "$") return tree.rootId;
        const id = pathIndexOf(tree).get(path);
        return id == null ? -1 : id;
      }
      function decodeStoredExpansion(raw) {
        try {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            return new Set(parsed.filter((id) => typeof id === "number" && Number.isFinite(id)));
          }
          if (parsed && typeof parsed === "object" && Array.isArray(parsed.expanded)) {
            return new Set(parsed.expanded.filter((id) => typeof id === "number" && Number.isFinite(id)));
          }
        } catch (error) {
        }
        return null;
      }
      function intersectSets(sets) {
        const list = Array.isArray(sets) ? sets.filter((set) => set && typeof set.has === "function") : [];
        if (list.length === 0) return null;
        const result = new Set(list[0]);
        for (let i = 1; i < list.length && result.size > 0; i++) {
          const other = list[i];
          for (const id of Array.from(result)) {
            if (!other.has(id)) result.delete(id);
          }
        }
        return result;
      }

      // src/expansion-state.js
      function createExpansionState(userExpanded) {
        const expanded = userExpanded instanceof Set ? new Set(userExpanded) : new Set(Array.isArray(userExpanded) ? userExpanded.filter((id) => typeof id === "number") : []);
        return { userExpanded: expanded, filterAdded: /* @__PURE__ */ new Set(), filterClosed: /* @__PURE__ */ new Set() };
      }
      function resetFilterOverrides(state) {
        return { userExpanded: state.userExpanded, filterAdded: /* @__PURE__ */ new Set(), filterClosed: /* @__PURE__ */ new Set() };
      }
      function effectiveOpenSet(state, filterOpen) {
        if (!filterOpen) return state.userExpanded;
        const next = new Set(filterOpen);
        state.filterAdded.forEach((id) => {
          if (!state.filterClosed.has(id)) next.add(id);
        });
        state.filterClosed.forEach((id) => next.delete(id));
        return next;
      }
      function toggleExpansion(state, id, filterActive, wasOpen) {
        if (typeof id !== "number") return state;
        if (!filterActive) {
          const next = new Set(state.userExpanded);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          return { userExpanded: next, filterAdded: state.filterAdded, filterClosed: state.filterClosed };
        }
        const added = new Set(state.filterAdded);
        const closed = new Set(state.filterClosed);
        if (wasOpen) {
          added.delete(id);
          closed.add(id);
        } else {
          closed.delete(id);
          added.add(id);
        }
        return { userExpanded: state.userExpanded, filterAdded: added, filterClosed: closed };
      }
      function collectContainerIds(tree) {
        const ids = [];
        if (!tree || !tree.nodes) return ids;
        for (let i = 0; i < tree.nodes.length; i++) {
          const node = tree.nodes[i];
          if (isContainer(node)) ids.push(node.id);
        }
        return ids;
      }
      function expandAllExpansion(state, tree, filterActive) {
        const all = collectContainerIds(tree);
        if (filterActive) return { userExpanded: state.userExpanded, filterAdded: new Set(all), filterClosed: /* @__PURE__ */ new Set() };
        return { userExpanded: new Set(all), filterAdded: state.filterAdded, filterClosed: state.filterClosed };
      }
      function collapseAllExpansion(state, tree, filterActive) {
        const all = collectContainerIds(tree);
        if (filterActive) return { userExpanded: state.userExpanded, filterAdded: /* @__PURE__ */ new Set(), filterClosed: new Set(all) };
        return { userExpanded: /* @__PURE__ */ new Set(), filterAdded: state.filterAdded, filterClosed: state.filterClosed };
      }
      function expandToLevelExpansion(state, tree, level, filterActive) {
        const low = [];
        const high = [];
        const containers = collectContainerIds(tree);
        if (tree && tree.nodes) {
          for (let i = 0; i < containers.length; i++) {
            const node = tree.nodes[containers[i]];
            if (node.depth < level) low.push(node.id);
            else high.push(node.id);
          }
        }
        if (filterActive) return { userExpanded: state.userExpanded, filterAdded: new Set(low), filterClosed: new Set(high) };
        return { userExpanded: new Set(low), filterAdded: state.filterAdded, filterClosed: state.filterClosed };
      }
      function revealExpansion(state, tree, id, filterActive, openSelf) {
        if (!tree || !tree.nodes || !tree.nodes[id]) return state;
        const target = tree.nodes[id];
        const openable = isContainer(target) && target.childCount > 0;
        if (!filterActive) {
          const next = new Set(state.userExpanded);
          let current2 = target;
          while (current2 && current2.parentId >= 0) {
            next.add(current2.parentId);
            current2 = tree.nodes[current2.parentId];
          }
          if (openSelf && openable) next.add(id);
          return { userExpanded: next, filterAdded: state.filterAdded, filterClosed: state.filterClosed };
        }
        const added = new Set(state.filterAdded);
        const closed = new Set(state.filterClosed);
        let current = target;
        while (current && current.parentId >= 0) {
          closed.delete(current.parentId);
          current = tree.nodes[current.parentId];
        }
        if (openSelf && openable) {
          closed.delete(id);
          added.add(id);
        }
        return { userExpanded: state.userExpanded, filterAdded: added, filterClosed: closed };
      }

      // src/table-model.js
      var TABLE_MAX_DEPTH = 4;
      var TABLE_MAX_COLUMNS = 100;
      function isObjectArray(tree, node) {
        if (!tree || !node || node.kind !== "array") return false;
        const ids = node.childIds;
        if (!ids || ids.length === 0) return false;
        for (let i = 0; i < ids.length; i++) {
          const child = tree.nodes[ids[i]];
          if (!child || child.kind !== "object") return false;
        }
        return true;
      }
      function isContainer2(node) {
        return !!node && (node.kind === "object" || node.kind === "array");
      }
      function nodePath2(tree, node) {
        const chain = [];
        let current = node;
        while (current && current.parentId >= 0) {
          chain.push(current);
          current = tree.nodes[current.parentId];
        }
        chain.reverse();
        let out = "";
        for (let i = 0; i < chain.length; i++) {
          const item = chain[i];
          if (item.inArray) {
            out += "[" + item.key + "]";
          } else {
            const key = String(item.key);
            if (/^[A-Za-z_$][\w$]*$/.test(key)) out += (out ? "." : "") + key;
            else out += "[" + JSON.stringify(key) + "]";
          }
        }
        return out || "$";
      }
      function columnId(path) {
        return "p:" + JSON.stringify(path);
      }
      function columnLabel(path) {
        let out = "";
        for (let i = 0; i < path.length; i++) {
          const key = path[i];
          const simple = /^[A-Za-z_$][\w$]*$/.test(key);
          if (simple) out += (out ? "." : "") + key;
          else out += "[" + JSON.stringify(key) + "]";
        }
        return out;
      }
      function buildColumn(path) {
        return {
          id: columnId(path),
          path: path.slice(),
          label: columnLabel(path),
          depth: path.length,
          parentPath: path.length > 1 ? path.slice(0, -1) : null,
          sortable: true
        };
      }
      function buildTableModel(tree, arrayNode, options) {
        const maxDepth = options && Number.isInteger(options.maxDepth) && options.maxDepth > 0 ? options.maxDepth : TABLE_MAX_DEPTH;
        const maxColumns = options && Number.isInteger(options.maxColumns) && options.maxColumns > 0 ? options.maxColumns : TABLE_MAX_COLUMNS;
        const rowIds = arrayNode && arrayNode.childIds || [];
        const root = { path: [], children: /* @__PURE__ */ new Map() };
        function addFields(rowIndex, objectNode, parent, depth) {
          const ids = objectNode && objectNode.childIds || [];
          for (let i = 0; i < ids.length; i++) {
            const field = tree.nodes[ids[i]];
            if (!field) continue;
            const key = String(field.key);
            let child = parent.children.get(key);
            if (!child) {
              child = {
                key,
                path: parent.path.concat(key),
                children: /* @__PURE__ */ new Map(),
                values: /* @__PURE__ */ new Map(),
                objectRows: 0,
                nonObjectRows: 0
              };
              parent.children.set(key, child);
            }
            child.values.set(rowIndex, field);
            if (field.kind === "object") {
              child.objectRows++;
              if (depth < maxDepth) addFields(rowIndex, field, child, depth + 1);
            } else {
              child.nonObjectRows++;
            }
          }
        }
        for (let rowIndex = 0; rowIndex < rowIds.length; rowIndex++) {
          const rowNode = tree.nodes[rowIds[rowIndex]];
          if (rowNode && rowNode.kind === "object") {
            addFields(rowIndex, rowNode, root, 1);
          }
        }
        const entries = [];
        let truncated = false;
        function emit(columnNode) {
          if (entries.length >= maxColumns) {
            truncated = true;
            return false;
          }
          entries.push({
            column: buildColumn(columnNode.path),
            values: columnNode.values
          });
          return true;
        }
        function walk(columnNode) {
          if (entries.length >= maxColumns) {
            truncated = true;
            return;
          }
          const hasChildren = columnNode.children.size > 0;
          const hasObject = columnNode.objectRows > 0;
          const hasNonObject = columnNode.nonObjectRows > 0;
          const pureObject = hasObject && !hasNonObject && hasChildren;
          const mixedObject = hasObject && hasNonObject && hasChildren;
          if (pureObject) {
            for (const child of columnNode.children.values()) walk(child);
            return;
          }
          if (!emit(columnNode)) return;
          if (mixedObject) {
            for (const child of columnNode.children.values()) walk(child);
          }
        }
        for (const child of root.children.values()) walk(child);
        const columns = entries.map((entry) => entry.column);
        const rows = rowIds.map((id, index) => {
          const rowNode = tree.nodes[id];
          const cells = /* @__PURE__ */ new Map();
          for (let i = 0; i < entries.length; i++) {
            const value = entries[i].values.get(index);
            if (value) cells.set(entries[i].column.id, value);
          }
          return {
            index,
            id: rowNode ? rowNode.id : id,
            value: rowNode ? rowNode.value : void 0,
            cells
          };
        });
        return { columns, rows, truncated };
      }
      function tableSortValue(node) {
        if (!node) return { missing: true, type: 0, value: "" };
        if (node.kind === "number") return { missing: false, type: 1, value: node.value };
        if (node.kind === "boolean") return { missing: false, type: 2, value: node.value ? 1 : 0 };
        if (node.kind === "null") return { missing: false, type: 3, value: "" };
        if (node.kind === "array" || node.kind === "object") {
          const count = node.kind === "array" ? Array.isArray(node.value) ? node.value.length : 0 : node.value && typeof node.value === "object" ? Object.keys(node.value).length : 0;
          return { missing: false, type: node.kind === "array" ? 5 : 6, value: count };
        }
        const text = node.kind === "string" ? JSON.stringify(node.value) : String(node.value);
        return { missing: false, type: 4, value: text.toLowerCase() };
      }
      function compareTableRows(a, b, sortKey) {
        const av = tableSortValue(a.cells.get(sortKey));
        const bv = tableSortValue(b.cells.get(sortKey));
        if (av.missing && bv.missing) return 0;
        if (av.missing) return 1;
        if (bv.missing) return -1;
        if (av.type !== bv.type) return av.type - bv.type;
        if (av.type === 4) {
          return String(av.value).localeCompare(String(bv.value), void 0, { numeric: true, sensitivity: "base" });
        }
        if (av.value < bv.value) return -1;
        if (av.value > bv.value) return 1;
        return 0;
      }
      function sortTableRows(rows, sortKey, dir) {
        if (!sortKey) return rows.slice();
        const direction = dir === -1 ? -1 : 1;
        const list = rows.slice();
        list.sort((a, b) => {
          const aMissing = !a.cells.get(sortKey);
          const bMissing = !b.cells.get(sortKey);
          if (aMissing !== bMissing) return aMissing ? 1 : -1;
          const result = compareTableRows(a, b, sortKey);
          if (result !== 0) return result * direction;
          return a.index - b.index;
        });
        return list;
      }
      function reconcileColumnOrder(columns, order) {
        const natural = (columns || []).map((column) => typeof column === "string" ? column : column.id);
        const available = new Set(natural);
        const seen = /* @__PURE__ */ new Set();
        const out = [];
        const ids = order || [];
        for (let i = 0; i < ids.length; i++) {
          const id = ids[i];
          if (available.has(id) && !seen.has(id)) {
            seen.add(id);
            out.push(id);
          }
        }
        for (let i = 0; i < natural.length; i++) {
          const id = natural[i];
          if (!seen.has(id)) {
            seen.add(id);
            out.push(id);
          }
        }
        return out;
      }
      function toggleColumnPinned(order, pinned, id) {
        const nextOrder = (order || []).slice();
        const nextPinned = new Set(pinned || []);
        const index = nextOrder.indexOf(id);
        if (index < 0) return { order: nextOrder, pinned: nextPinned };
        nextOrder.splice(index, 1);
        const wasPinned = nextPinned.has(id);
        if (wasPinned) nextPinned.delete(id);
        else nextPinned.add(id);
        let boundary = 0;
        for (let i = 0; i < nextOrder.length; i++) {
          if (nextPinned.has(nextOrder[i])) boundary++;
          else break;
        }
        nextOrder.splice(boundary, 0, id);
        return { order: nextOrder, pinned: nextPinned };
      }
      function moveColumn(order, id, targetId, before) {
        const next = (order || []).slice();
        const from = next.indexOf(id);
        if (from < 0 || id === targetId || next.indexOf(targetId) < 0) return next;
        next.splice(from, 1);
        const at = next.indexOf(targetId);
        next.splice(before ? at : at + 1, 0, id);
        return next;
      }
      function moveColumnWithinGroup(order, pinned, id, step) {
        const next = (order || []).slice();
        const pinnedSet = pinned instanceof Set ? pinned : new Set(pinned || []);
        const from = next.indexOf(id);
        if (from < 0) return next;
        const isPinned = pinnedSet.has(id);
        const group = [];
        for (let i = 0; i < next.length; i++) {
          if (pinnedSet.has(next[i]) === isPinned) group.push(i);
        }
        const position = group.indexOf(from);
        if (position < 0) return next;
        const targetPosition = position + (step < 0 ? -1 : 1);
        if (targetPosition < 0 || targetPosition >= group.length) return next;
        const targetIndex = group[targetPosition];
        const temp = next[from];
        next[from] = next[targetIndex];
        next[targetIndex] = temp;
        return next;
      }

      // plugins/table-view.js
      var table_view_default = {
        id: "table-view",
        title: { zh: "表格视图", en: "Table view" },
        description: { zh: "把 JSON 对象或数组按表格展示，支持对象扩列、嵌套子表格、固定列、拖拽调整列顺序、单元格详情、定位与复制；数组对象节点旁也有表格图标可直接打开", en: "Show JSON objects or arrays as a table with object column expansion, nested subtables, pinned columns, drag-reordering, cell details, locate and copy; object-array nodes also show a table icon to open it directly" },
        activate(core) {
          const h2 = core.h;
          const C2 = core.prefix;
          const { useState, useEffect, useMemo, useRef, useLayoutEffect } = core.React;
          function primitiveText2(node) {
            if (node.kind === "string") return JSON.stringify(node.value);
            if (node.kind === "null") return "null";
            return String(node.value);
          }
          function tableCellText(node) {
            if (!node) return "";
            if (isContainer2(node)) {
              try {
                const compact = JSON.stringify(node.value);
                return compact == null ? String(node.value) : compact;
              } catch (error) {
                return "";
              }
            }
            return primitiveText2(node);
          }
          function tableCellTitle(node) {
            if (!node) return "";
            if (isContainer2(node)) {
              try {
                const pretty = JSON.stringify(node.value, null, 2);
                return pretty == null ? String(node.value) : pretty;
              } catch (error) {
                return "";
              }
            }
            return node.kind === "string" ? node.value : primitiveText2(node);
          }
          function shortPrimitive2(value) {
            if (value === null) return "null";
            if (Array.isArray(value)) return "[… " + value.length + "]";
            if (typeof value === "object") return "{… " + Object.keys(value).length + "}";
            if (typeof value === "string") {
              return JSON.stringify(value.length > 16 ? value.slice(0, 16) + "…" : value);
            }
            return String(value);
          }
          function containerPreview2(value, kind) {
            const parts = [];
            if (kind === "array") {
              for (let i = 0; i < value.length && parts.length < 4; i++) parts.push(shortPrimitive2(value[i]));
              if (value.length > 4) parts.push("…");
            } else {
              const keys = Object.keys(value);
              for (let i = 0; i < keys.length && parts.length < 3; i++) {
                parts.push(keys[i] + ": " + shortPrimitive2(value[keys[i]]));
              }
              if (keys.length > 3) parts.push("…");
            }
            return parts.join(", ");
          }
          function tableGlyph() {
            return h2(
              "svg",
              { width: 12, height: 12, viewBox: "0 0 12 12", fill: "none", "aria-hidden": true },
              h2("rect", { x: 1.5, y: 2, width: 9, height: 8, rx: 1, stroke: "currentColor", strokeWidth: 1.2 }),
              h2("path", { d: "M1.5 4.7h9M4.6 4.7v5.3", stroke: "currentColor", strokeWidth: 1.2 })
            );
          }
          function tablePinGlyph() {
            return h2(
              "svg",
              { width: 10, height: 10, viewBox: "0 0 10 10", fill: "none", "aria-hidden": true },
              h2("path", {
                d: "M3 1.5h4M4 1.5v3L2.8 6.5h4.4L6 4.5v-3M5 6.5v2",
                stroke: "currentColor",
                strokeWidth: 1.1,
                strokeLinecap: "round"
              })
            );
          }
          function tableHeadButton(column, sort, pinned, state, t, handlers) {
            const id = column.id;
            const active = sort.key === id;
            const arrow = active ? sort.dir === 1 ? "▲" : "▼" : "";
            const classes = [C2 + "-th"];
            if (pinned) classes.push(C2 + "-th-pin");
            if (state.pinEdge) classes.push(C2 + "-pin-edge");
            if (state.dragging) classes.push(C2 + "-th-dragging");
            if (state.drop) classes.push(C2 + "-th-drop-" + state.drop);
            return h2("th", {
              key: id,
              ref: (el) => handlers.setRef(id, el),
              className: classes.join(" "),
              scope: "col",
              "data-col-id": id,
              "aria-sort": active ? sort.dir === 1 ? "ascending" : "descending" : "none",
              style: state.offset == null ? void 0 : { left: state.offset + "px" }
            }, h2(
              "div",
              { className: C2 + "-th-inner" },
              h2(
                "button",
                {
                  type: "button",
                  className: C2 + "-th-btn",
                  title: column.label,
                  onClick: () => handlers.toggleSort(id)
                },
                h2("span", { className: C2 + "-th-label" }, column.label),
                arrow ? h2("span", { className: C2 + "-sort" }, arrow) : null
              ),
              h2(
                "div",
                { className: C2 + "-th-tools" },
                h2("button", {
                  type: "button",
                  className: C2 + "-th-pin-btn",
                  title: pinned ? t("tableUnpin") : t("tablePin"),
                  "aria-label": pinned ? t("tableUnpin") : t("tablePin"),
                  "aria-pressed": pinned ? "true" : "false",
                  onClick: (event) => {
                    if (event && typeof event.stopPropagation === "function") event.stopPropagation();
                    handlers.togglePin(id);
                  }
                }, tablePinGlyph()),
                h2("button", {
                  type: "button",
                  className: C2 + "-th-grip",
                  title: t("tableMoveColumn"),
                  "aria-label": t("tableMoveColumn") + ": " + column.label,
                  draggable: false,
                  onPointerDown: (event) => handlers.dragStart(event, id),
                  onKeyDown: (event) => handlers.moveKey(event, id)
                }, "⋮⋮")
              )
            ));
          }
          function highlightJson(pretty) {
            const out = [];
            const re = /("(?:\\.|[^"\\])*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false)\b|\b(null)\b|([{}\[\],:])/g;
            let last = 0;
            let match;
            let index = 0;
            let bracketDepth = 0;
            while (match = re.exec(pretty)) {
              if (match.index > last) out.push(pretty.slice(last, match.index));
              if (match[1] != null) {
                if (match[2]) {
                  out.push(h2("span", { key: index++, className: C2 + "-key" }, match[1]));
                  out.push(h2("span", { key: index++, className: C2 + "-punct" }, match[2]));
                } else {
                  out.push(h2("span", { key: index++, className: C2 + "-prim", "data-kind": "string" }, match[1]));
                }
              } else if (match[3] != null) {
                out.push(h2("span", { key: index++, className: C2 + "-prim", "data-kind": "number" }, match[3]));
              } else if (match[4] != null) {
                out.push(h2("span", { key: index++, className: C2 + "-prim", "data-kind": "boolean" }, match[4]));
              } else if (match[5] != null) {
                out.push(h2("span", { key: index++, className: C2 + "-prim", "data-kind": "null" }, match[5]));
              } else {
                const token = match[6];
                let depth;
                if (token === "{" || token === "[") {
                  depth = bracketDepth;
                  bracketDepth += 1;
                } else if (token === "}" || token === "]") {
                  bracketDepth = Math.max(0, bracketDepth - 1);
                  depth = bracketDepth;
                }
                const props = { key: index++, className: C2 + "-punct" };
                if (depth !== void 0) props["data-bracket-depth"] = depth;
                out.push(h2("span", props, token));
              }
              last = re.lastIndex;
            }
            if (last < pretty.length) out.push(pretty.slice(last));
            return out;
          }
          function sameWidths(a, b) {
            if (!a || !b) return false;
            if (Math.abs((a.index || 0) - (b.index || 0)) > 0.5) return false;
            const bColumns = b.columns || {};
            const aIds = Object.keys(a.columns || {});
            if (aIds.length !== Object.keys(bColumns).length) return false;
            for (let i = 0; i < aIds.length; i++) {
              const id = aIds[i];
              if (bColumns[id] == null || Math.abs(a.columns[id] - bColumns[id]) > 0.5) return false;
            }
            return true;
          }
          function TableView(props) {
            const { tree, node, t, onBack, onReveal, onOpenChild, nested } = props;
            const info = useMemo(() => buildTableModel(tree, node), [tree, node]);
            const columnIds = useMemo(() => info.columns.map((column) => column.id), [info]);
            const columnById = useMemo(() => {
              const map = /* @__PURE__ */ new Map();
              for (let i = 0; i < info.columns.length; i++) map.set(info.columns[i].id, info.columns[i]);
              return map;
            }, [info]);
            const [sort, setSort] = useState({ key: null, dir: 1 });
            const [limit, setLimit] = useState(200);
            const [copiedRow, setCopiedRow] = useState(-1);
            const [detail, setDetail] = useState(null);
            const [copiedDetail, setCopiedDetail] = useState(false);
            const [order, setOrder] = useState(() => columnIds);
            const [pinned, setPinned] = useState(() => /* @__PURE__ */ new Set());
            const [dragId, setDragId] = useState(null);
            const [dropHint, setDropHint] = useState(null);
            const [widths, setWidths] = useState(() => ({ index: 44, columns: {} }));
            const headRefs = useRef(/* @__PURE__ */ new Map());
            const dragRef = useRef(null);
            const tableWrapRef = useRef(null);
            const orderRef = useRef(columnIds);
            const pinnedRef = useRef(pinned);
            const effectiveOrder = useMemo(
              () => reconcileColumnOrder(info.columns, order),
              [info, order]
            );
            const displayColumns = useMemo(() => {
              const out = [];
              for (let i = 0; i < effectiveOrder.length; i++) {
                const column = columnById.get(effectiveOrder[i]);
                if (column) out.push(column);
              }
              return out;
            }, [effectiveOrder, columnById]);
            orderRef.current = effectiveOrder;
            pinnedRef.current = pinned;
            useEffect(() => {
              setSort({ key: null, dir: 1 });
              setLimit(200);
              setCopiedRow(-1);
              setDetail(null);
              setOrder(columnIds);
              setPinned(/* @__PURE__ */ new Set());
              setDragId(null);
              setDropHint(null);
              dragRef.current = null;
            }, [node.id]);
            useEffect(() => {
              setOrder((previous) => {
                const next = reconcileColumnOrder(info.columns, previous);
                if (next.length === previous.length && next.every((id, index) => id === previous[index])) return previous;
                return next;
              });
              setPinned((previous) => {
                const next = /* @__PURE__ */ new Set();
                for (const id of previous) {
                  if (columnById.has(id)) next.add(id);
                }
                return next.size === previous.size ? previous : next;
              });
            }, [info, columnById]);
            useEffect(() => {
              if (!detail) return void 0;
              const onKey = (event) => {
                if (event && event.key === "Escape") setDetail(null);
              };
              if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
                window.addEventListener("keydown", onKey);
                return () => window.removeEventListener("keydown", onKey);
              }
              return void 0;
            }, [detail]);
            useEffect(() => {
              if (copiedRow < 0) return void 0;
              const timer = setTimeout(() => setCopiedRow(-1), 1200);
              return () => clearTimeout(timer);
            }, [copiedRow]);
            useEffect(() => {
              if (!copiedDetail) return void 0;
              const timer = setTimeout(() => setCopiedDetail(false), 1400);
              return () => clearTimeout(timer);
            }, [copiedDetail]);
            const toggleSort = (key) => {
              setSort((previous) => {
                if (previous.key !== key) return { key, dir: 1 };
                if (previous.dir === 1) return { key, dir: -1 };
                return { key: null, dir: 1 };
              });
            };
            const togglePin = (id) => {
              const next = toggleColumnPinned(effectiveOrder, pinned, id);
              setOrder(next.order);
              setPinned(next.pinned);
            };
            const startColumnDrag = (event, id) => {
              if (event && event.button != null && event.button !== 0) return;
              if (event && typeof event.preventDefault === "function") event.preventDefault();
              if (event && typeof event.stopPropagation === "function") event.stopPropagation();
              dragRef.current = { id, targetId: null, before: true };
              setDragId(id);
              setDropHint(null);
            };
            const moveColumnByKey = (event, id) => {
              if (!event || !event.altKey || event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              if (typeof event.preventDefault === "function") event.preventDefault();
              if (typeof event.stopPropagation === "function") event.stopPropagation();
              const step = event.key === "ArrowLeft" ? -1 : 1;
              setOrder((previous) => moveColumnWithinGroup(reconcileColumnOrder(info.columns, previous), pinned, id, step));
            };
            const setHeadRef = (id, el) => {
              if (el) headRefs.current.set(id, el);
              else headRefs.current.delete(id);
            };
            const sortedRows = useMemo(
              () => sortTableRows(info.rows, sort.key, sort.dir),
              [info, sort]
            );
            const visible = sortedRows.slice(0, limit);
            useEffect(() => {
              if (!dragId) return void 0;
              const clearHint = () => {
                const drag = dragRef.current;
                if (drag && drag.targetId !== null) {
                  drag.targetId = null;
                  setDropHint(null);
                }
              };
              const onMove = (event) => {
                const drag = dragRef.current;
                if (!drag || typeof document === "undefined" || typeof document.elementFromPoint !== "function") return;
                const element = document.elementFromPoint(event.clientX, event.clientY);
                const th = element && typeof element.closest === "function" ? element.closest("[data-col-id]") : null;
                const targetId = th ? th.getAttribute("data-col-id") : null;
                if (!targetId || targetId === drag.id || orderRef.current.indexOf(targetId) < 0 || pinnedRef.current.has(targetId) !== pinnedRef.current.has(drag.id)) {
                  clearHint();
                  return;
                }
                const rect = th.getBoundingClientRect();
                const before = event.clientX < rect.left + rect.width / 2;
                if (drag.targetId !== targetId || drag.before !== before) {
                  drag.targetId = targetId;
                  drag.before = before;
                  setDropHint({ targetId, before });
                }
              };
              const stop = (commit) => {
                const drag = dragRef.current;
                dragRef.current = null;
                setDragId(null);
                setDropHint(null);
                if (commit && drag && drag.targetId) {
                  setOrder((previous) => moveColumn(
                    reconcileColumnOrder(info.columns, previous),
                    drag.id,
                    drag.targetId,
                    drag.before
                  ));
                }
              };
              const onUp = () => stop(true);
              const onCancel = () => stop(false);
              const onKey = (event) => {
                if (event && event.key === "Escape") stop(false);
              };
              if (typeof window === "undefined" || typeof window.addEventListener !== "function") return void 0;
              window.addEventListener("pointermove", onMove);
              window.addEventListener("pointerup", onUp);
              window.addEventListener("pointercancel", onCancel);
              window.addEventListener("keydown", onKey);
              return () => {
                window.removeEventListener("pointermove", onMove);
                window.removeEventListener("pointerup", onUp);
                window.removeEventListener("pointercancel", onCancel);
                window.removeEventListener("keydown", onKey);
              };
            }, [dragId, info]);
            useLayoutEffect(() => {
              const measure = () => {
                const next = { index: 44, columns: {} };
                const indexEl = headRefs.current.get("#");
                if (indexEl) {
                  const width = indexEl.getBoundingClientRect().width;
                  if (width > 0) next.index = width;
                }
                let measured = 0;
                for (let i = 0; i < effectiveOrder.length; i++) {
                  const id = effectiveOrder[i];
                  const el = headRefs.current.get(id);
                  if (!el) continue;
                  const width = el.getBoundingClientRect().width;
                  if (width > 0) {
                    next.columns[id] = width;
                    measured++;
                  }
                }
                if (!measured) return;
                setWidths((previous) => sameWidths(previous, next) ? previous : next);
              };
              measure();
              let observer = null;
              if (typeof ResizeObserver !== "undefined" && tableWrapRef.current) {
                observer = new ResizeObserver(measure);
                observer.observe(tableWrapRef.current);
              } else if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
                window.addEventListener("resize", measure);
              }
              return () => {
                if (observer) observer.disconnect();
                else if (typeof window !== "undefined" && typeof window.removeEventListener === "function") {
                  window.removeEventListener("resize", measure);
                }
              };
            }, [info, effectiveOrder, pinned]);
            const pinnedIds = [];
            for (let i = 0; i < effectiveOrder.length; i++) {
              if (pinned.has(effectiveOrder[i])) pinnedIds.push(effectiveOrder[i]);
            }
            const offsets = /* @__PURE__ */ new Map();
            let stickyLeft = widths.index || 44;
            for (let i = 0; i < pinnedIds.length; i++) {
              offsets.set(pinnedIds[i], stickyLeft);
              stickyLeft += widths.columns[pinnedIds[i]] || 0;
            }
            const lastPinnedId = pinnedIds.length ? pinnedIds[pinnedIds.length - 1] : null;
            const path = nodePath2(tree, node);
            const handlers = {
              setRef: setHeadRef,
              toggleSort,
              togglePin,
              dragStart: startColumnDrag,
              moveKey: moveColumnByKey
            };
            const head = h2(
              "div",
              { className: C2 + "-table-head" },
              h2("button", {
                type: "button",
                className: C2 + "-btn",
                onClick: onBack
              }, "← " + (nested ? t("tableBackLevel") : t("tableBack"))),
              h2("span", { className: C2 + "-table-path", title: path }, path),
              h2(
                "span",
                { className: C2 + "-table-meta" },
                info.rows.length + " " + t("tableRows") + " · " + info.columns.length + " " + t("tableCols")
              )
            );
            const headRow = h2("tr", null, [
              h2("th", {
                key: "#",
                ref: (el) => setHeadRef("#", el),
                className: C2 + "-th " + C2 + "-th-idx" + (lastPinnedId === null ? " " + C2 + "-pin-edge" : ""),
                scope: "col"
              }, "#"),
              ...displayColumns.map((column) => tableHeadButton(
                column,
                sort,
                pinned.has(column.id),
                {
                  offset: pinned.has(column.id) ? offsets.get(column.id) : null,
                  pinEdge: column.id === lastPinnedId,
                  dragging: dragId === column.id,
                  drop: dropHint && dropHint.targetId === column.id ? dropHint.before ? "before" : "after" : null
                },
                t,
                handlers
              ))
            ]);
            const bodyRows = visible.map((row) => h2("tr", {
              key: row.id,
              className: C2 + "-tr",
              "data-row": "true"
            }, [
              h2(
                "td",
                {
                  key: "#",
                  className: C2 + "-td " + C2 + "-td-idx" + (lastPinnedId === null ? " " + C2 + "-pin-edge" : "")
                },
                h2("button", {
                  type: "button",
                  className: C2 + "-row-btn",
                  title: t("copyRow"),
                  "data-copied": copiedRow === row.id ? "true" : "false",
                  onClick: () => {
                    if (core.copy(JSON.stringify(row.value, null, 2))) setCopiedRow(row.id);
                  }
                }, copiedRow === row.id ? "✓" : String(row.index))
              ),
              ...displayColumns.map((column) => {
                const cell = row.cells.get(column.id);
                const cellPinned = pinned.has(column.id);
                const cellClass = C2 + "-td" + (cellPinned ? " " + C2 + "-td-pin" : "") + (column.id === lastPinnedId ? " " + C2 + "-pin-edge" : "");
                const cellStyle = cellPinned ? { left: offsets.get(column.id) + "px" } : void 0;
                if (!cell) {
                  return h2(
                    "td",
                    { key: column.id, className: cellClass, style: cellStyle },
                    h2("span", { className: C2 + "-table-empty" }, "—")
                  );
                }
                const container = isContainer2(cell);
                if (container) {
                  const count = cell.kind === "array" ? cell.value.length : Object.keys(cell.value).length;
                  const preview = containerPreview2(cell.value, cell.kind);
                  const subtable = typeof onOpenChild === "function" && isObjectArray(tree, cell);
                  return h2("td", {
                    key: column.id,
                    className: cellClass,
                    style: cellStyle
                  }, h2(
                    "button",
                    {
                      type: "button",
                      className: C2 + "-table-cell",
                      title: (subtable ? t("tableOpenSubtable") : t("tableCellDetails")) + " · " + tableCellTitle(cell),
                      "data-cell-container": cell.kind,
                      "data-subtable": subtable ? "true" : "false",
                      onClick: (event) => {
                        if (event && typeof event.stopPropagation === "function") event.stopPropagation();
                        if (subtable) {
                          onOpenChild(cell.id);
                          return;
                        }
                        setCopiedDetail(false);
                        setDetail({ node: cell, column: column.label, rowId: row.id });
                      }
                    },
                    h2("span", { className: C2 + "-table-cell-kind" }, subtable ? "▦" : cell.kind === "array" ? "[…]" : "{…}"),
                    h2("span", { className: C2 + "-table-cell-count" }, count + " " + t(cell.kind === "array" ? "tableItems" : "tableFields")),
                    preview ? h2("span", { className: C2 + "-table-cell-preview" }, preview) : null
                  ));
                }
                return h2("td", {
                  key: column.id,
                  className: cellClass,
                  style: cellStyle,
                  title: tableCellTitle(cell)
                }, h2("span", {
                  className: C2 + "-prim" + (container ? " " + C2 + "-table-container" : ""),
                  "data-kind": cell.kind
                }, tableCellText(cell)));
              })
            ]));
            const table = h2(
              "div",
              { className: C2 + "-table-wrap", ref: tableWrapRef },
              h2(
                "table",
                { className: C2 + "-table" },
                h2("thead", null, headRow),
                h2("tbody", null, bodyRows)
              )
            );
            const foot = h2(
              "div",
              { className: C2 + "-table-foot" },
              h2("span", null, visible.length + " / " + info.rows.length + " " + t("tableRows")),
              info.truncated ? h2("span", { className: C2 + "-table-truncated", title: t("tableColumnsTruncated") }, t("tableColumnsTruncated")) : null,
              sortedRows.length > visible.length ? h2("button", {
                type: "button",
                className: C2 + "-btn",
                onClick: () => setLimit((value) => value + 200)
              }, t("tableMore")) : null
            );
            const detailPath = detail ? nodePath2(tree, detail.node) : "";
            const detailPretty = detail ? JSON.stringify(detail.node.value, null, 2) : "";
            const detailView = detail ? h2("div", {
              className: C2 + "-table-detail",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": t("tableCellDetails"),
              "data-table-detail": "true",
              onClick: () => setDetail(null)
            }, h2(
              "div",
              {
                className: C2 + "-detail-panel",
                onClick: (event) => {
                  if (event && typeof event.stopPropagation === "function") event.stopPropagation();
                }
              },
              h2(
                "div",
                { className: C2 + "-detail-head" },
                h2(
                  "div",
                  { className: C2 + "-detail-title" },
                  h2("span", null, t("tableCellDetails") + " · " + detail.column),
                  h2("span", { className: C2 + "-detail-path", title: detailPath }, detailPath)
                ),
                h2(
                  "div",
                  { className: C2 + "-detail-actions" },
                  h2("button", {
                    type: "button",
                    className: C2 + "-copy",
                    title: t("copyJson"),
                    "data-detail-copy": "true",
                    onClick: () => {
                      if (core.copy(detailPretty)) setCopiedDetail(true);
                    }
                  }, copiedDetail ? t("copied") : t("copyJson")),
                  onReveal ? h2("button", {
                    type: "button",
                    className: C2 + "-copy",
                    title: t("locateTree"),
                    "data-detail-reveal": "true",
                    onClick: () => {
                      const id = detail.node.id;
                      setDetail(null);
                      onReveal(id);
                    }
                  }, t("locateTree")) : null,
                  h2("button", {
                    type: "button",
                    className: C2 + "-copy",
                    title: t("close"),
                    "aria-label": t("close"),
                    "data-detail-close": "true",
                    onClick: () => setDetail(null)
                  }, "×")
                )
              ),
              h2("pre", { className: C2 + "-detail-json" }, highlightJson(detailPretty))
            )) : null;
            return h2(
              "div",
              { className: C2 + "-table-panel", "data-table": "true" },
              head,
              table,
              foot,
              detailView
            );
          }
          function pluginTableCandidate(core2) {
            const tree = core2.getTree();
            if (!tree) return null;
            const selected = core2.getSelectedNode();
            if (selected && isObjectArray(tree, selected)) return selected;
            const root = tree.nodes[tree.rootId];
            return root && isObjectArray(tree, root) ? root : null;
          }
          function TableRowButton({ core: core2, node, t }) {
            const label = (t || core2.translate)("viewTable");
            return h2("button", {
              type: "button",
              className: C2 + "-table-rowbtn",
              title: label,
              "aria-label": label,
              tabIndex: -1,
              onClick: (event) => {
                if (event && typeof event.stopPropagation === "function") event.stopPropagation();
                if (typeof core2.enterView === "function") core2.enterView("table", node.id);
              }
            }, tableGlyph());
          }
          function TableViewMode(props) {
            const { tree, core: core2, t, onExit } = props;
            const [rootId] = useState(() => {
              const candidate = pluginTableCandidate(core2);
              return candidate ? candidate.id : -1;
            });
            const [stack, setStack] = useState(() => rootId >= 0 ? [rootId] : []);
            const rootNode = rootId >= 0 && tree && tree.nodes[rootId] && isObjectArray(tree, tree.nodes[rootId]) ? tree.nodes[rootId] : null;
            useEffect(() => {
              if (!rootNode) onExit();
            }, [rootNode, onExit]);
            if (!rootNode) return null;
            const valid = stack.filter((id) => tree && tree.nodes[id] && isObjectArray(tree, tree.nodes[id]));
            const chain = valid.length ? valid : [rootId];
            const reveal = (id) => {
              const target = tree.nodes[id];
              const path = target ? nodePath2(tree, target) : "";
              onExit();
              if (path) core2.selectPath(path);
            };
            return h2("div", { className: C2 + "-table-stack" }, chain.map((id, index) => {
              const node = tree.nodes[id];
              if (!node || !isObjectArray(tree, node)) return null;
              const active = index === chain.length - 1;
              return h2("div", {
                key: id + ":" + index,
                className: C2 + "-table-pane",
                "data-active": active ? "true" : "false",
                "aria-hidden": active ? void 0 : "true"
              }, h2(TableView, {
                tree,
                node,
                t,
                nested: index > 0,
                onBack: () => {
                  if (index === 0) onExit();
                  else setStack((previous) => previous.slice(0, -1));
                },
                onReveal: reveal,
                onOpenChild: (childId) => {
                  if (!tree.nodes[childId] || !isObjectArray(tree, tree.nodes[childId])) return;
                  setStack((previous) => [...previous.slice(0, index + 1), childId]);
                }
              }));
            }));
          }
          function featureCss(prefix) {
            return `
      .${C2}-table-stack{flex:1 1 auto;min-height:0;min-width:0;display:flex;flex-direction:column}
      .${C2}-table-rowbtn{flex:none;align-self:flex-start;margin-top:1px;display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;margin-left:2px;padding:0;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-brand-primary);cursor:pointer;opacity:.55;transition:opacity .12s ease,background-color .12s ease,color .12s ease}
      .${C2}-row:hover .${C2}-table-rowbtn,.${C2}-row:focus-within .${C2}-table-rowbtn{opacity:1}
      .${C2}-table-rowbtn:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
      .${C2}-table-rowbtn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-1px}
      .${C2}-table-pane{flex:1 1 auto;min-height:0;min-width:0;display:flex;flex-direction:column}
      .${C2}-table-pane[data-active="false"]{display:none}
      .${C2}-table-panel{position:relative;flex:1 1 auto;min-height:0;min-width:0;display:flex;flex-direction:column}
      .${C2}-table-head{flex:none;display:flex;align-items:center;gap:8px;padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);min-width:0}
      .${C2}-table-path{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:11px}
      .${C2}-table-meta{flex:none;color:var(--dsw-alias-label-tertiary);font-size:10.5px;font-variant-numeric:tabular-nums;white-space:nowrap}
      .${C2}-table-wrap{flex:1 1 auto;min-height:0;overflow:auto}
      .${C2}-table{border-collapse:separate;border-spacing:0;width:max-content;min-width:100%;font-size:12px}
      .${C2}-th{position:sticky;top:0;z-index:2;background:var(--dsw-alias-bg-layer-1);border-bottom:1px solid var(--dsw-alias-border-l1);padding:0;white-space:nowrap}
      .${C2}-th-pin{position:sticky;z-index:4}
      .${C2}-th-idx{position:sticky;left:0;z-index:3;width:44px;min-width:44px;color:var(--dsw-alias-label-tertiary);font-size:10px;font-weight:500;text-align:center;padding:6px 4px}
      .${C2}-th-inner{display:flex;align-items:center;min-width:0}
      .${C2}-th-btn{display:flex;align-items:center;gap:4px;flex:1 1 auto;min-width:0;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;font-weight:600;padding:6px 4px 6px 10px;cursor:pointer;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .${C2}-th-label{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}
      .${C2}-th-btn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
      .${C2}-sort{color:var(--dsw-alias-brand-primary);font-size:9px}
      .${C2}-th-tools{flex:none;display:flex;align-items:center;padding-right:4px;opacity:.55}
      .${C2}-th:hover .${C2}-th-tools,.${C2}-th:focus-within .${C2}-th-tools{opacity:1}
      .${C2}-th-pin-btn,.${C2}-th-grip{display:inline-flex;align-items:center;justify-content:center;width:20px;height:22px;padding:0;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:10px;line-height:1;cursor:pointer}
      .${C2}-th-pin-btn:hover,.${C2}-th-grip:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
      .${C2}-th-pin-btn:focus-visible,.${C2}-th-grip:focus-visible{outline:1px solid var(--dsw-alias-brand-primary);outline-offset:-1px}
      .${C2}-th-pin .${C2}-th-pin-btn{color:var(--dsw-alias-brand-primary);opacity:1}
      .${C2}-th-grip{cursor:grab;touch-action:none;letter-spacing:-1px}
      .${C2}-th-grip:active{cursor:grabbing}
      .${C2}-th-dragging{opacity:.45}
      .${C2}-th-drop-before::before,.${C2}-th-drop-after::before{content:'';position:absolute;top:2px;bottom:2px;width:2px;z-index:5;background:var(--dsw-alias-brand-primary);pointer-events:none}
      .${C2}-th-drop-before::before{left:-1px}
      .${C2}-th-drop-after::before{right:-1px}
      .${C2}-th.${C2}-pin-edge::after{content:'';position:absolute;top:0;right:-1px;bottom:0;width:1px;background:var(--dsw-alias-border-l1);box-shadow:0 0 6px rgba(0,0,0,.12);pointer-events:none;z-index:2}
      .${C2}-td.${C2}-pin-edge{box-shadow:inset -1px 0 0 var(--dsw-alias-border-l1),7px 0 7px -7px rgba(0,0,0,.16)}
      .${C2}-tr:hover .${C2}-td{background:var(--dsw-alias-bg-layer-1)}
      .${C2}-td{padding:5px 10px;border-bottom:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 55%,transparent);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:middle}
      .${C2}-td-pin{position:sticky;z-index:1;background:var(--dsw-alias-bg-base)}
      .${C2}-tr:hover .${C2}-td-pin{background:var(--dsw-alias-bg-layer-1)}
      .${C2}-td-idx{position:sticky;left:0;z-index:1;width:44px;min-width:44px;padding:2px 4px;background:var(--dsw-alias-bg-base);text-align:center}
      .${C2}-tr:hover .${C2}-td-idx{background:var(--dsw-alias-bg-layer-1)}
      .${C2}-row-btn{display:inline-flex;align-items:center;justify-content:center;min-width:32px;height:20px;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:10.5px;font-variant-numeric:tabular-nums;cursor:pointer;padding:0 4px}
      .${C2}-row-btn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
      .${C2}-row-btn[data-copied="true"]{color:var(--dsw-alias-state-success-primary)}
      .${C2}-td .${C2}-prim{display:inline-block;max-width:100%;overflow:hidden;text-overflow:ellipsis;vertical-align:bottom}
      .${C2}-table-container{color:var(--dsw-alias-label-secondary);font-size:11px}
      .${C2}-table-cell{display:flex;align-items:center;gap:5px;width:100%;min-width:0;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;text-align:left;cursor:pointer}
      .${C2}-table-cell:hover{color:var(--dsw-alias-label-primary)}
      .${C2}-table-cell-kind{flex:none;color:var(--dsw-alias-brand-primary);font-weight:600}
      .${C2}-table-cell-count{flex:none;color:var(--dsw-alias-label-secondary)}
      .${C2}-table-cell-preview{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.72}
      .${C2}-table-detail{position:absolute;inset:0;z-index:6;display:flex;justify-content:flex-end;background:color-mix(in srgb,var(--dsw-alias-bg-base) 35%,transparent)}
      .${C2}-detail-panel{display:flex;flex-direction:column;width:min(520px,94%);height:100%;min-height:0;background:var(--dsw-alias-bg-base);border-left:1px solid var(--dsw-alias-border-l1);box-shadow:-8px 0 24px rgba(0,0,0,.16)}
      .${C2}-detail-head{flex:none;display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);min-width:0}
      .${C2}-detail-title{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px;font-size:12px;font-weight:600}
      .${C2}-detail-path{font-weight:400;font-size:10.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .${C2}-detail-actions{flex:none;display:flex;align-items:center;gap:4px}
      .${C2}-detail-json{flex:1 1 auto;min-height:0;margin:0;padding:12px 14px;overflow:auto;font-family:inherit;font-size:12px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;tab-size:2}
      .${C2}-table-empty{color:var(--dsw-alias-label-tertiary)}
      .${C2}-table-foot{flex:none;display:flex;align-items:center;gap:8px;padding:5px 10px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);font-size:11px;color:var(--dsw-alias-label-secondary)}
      .${C2}-table-truncated{color:var(--dsw-alias-label-tertiary);font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      `;
          }
          core.styles.add(featureCss(C2));
          const stopMode = core.viewModes.add({
            id: "table",
            label: (context) => context.t("viewTable"),
            title: (context) => context.t("viewTable"),
            icon: () => tableGlyph(),
            available: () => !!pluginTableCandidate(core),
            enter: () => {
              const candidate = pluginTableCandidate(core);
              if (!candidate) return;
              const selected = core.getSelectedNode();
              if (!selected || selected.id !== candidate.id) {
                const tree = core.getTree();
                if (tree) core.selectPath(nodePath2(tree, candidate));
              }
            },
            render: (context) => h2(TableViewMode, {
              tree: context.tree,
              core,
              t: context.t,
              onExit: context.exit
            })
          });
          const stopRowAction = core.rowActions.add({
            id: "table-view-row",
            when: (currentCore, node) => {
              const tree = currentCore.getTree();
              return !!tree && !!node && isObjectArray(tree, node);
            },
            render: (context) => h2(TableRowButton, {
              core,
              node: context.node,
              t: context.t
            })
          });
          return () => {
            try {
              stopRowAction();
            } catch (error) {
            }
            try {
              stopMode();
            } catch (error) {
            }
          };
        }
      };

      // plugins/search.js
      var search_default = {
        id: "search",
        title: { zh: "搜索筛选", en: "Search & filter" },
        description: { zh: "按关键词搜索键、值或路径，并在树中高亮、定位匹配结果", en: "Search keys, values or paths and highlight or jump to matches in the tree" },
        activate(core) {
          const h2 = core.h;
          const C2 = core.prefix;
          const { useState, useEffect, useRef } = core.React;
          function isContainer3(node) {
            return node.kind === "object" || node.kind === "array";
          }
          function nodePath3(tree, node) {
            const chain = [];
            let current = node;
            while (current && current.parentId >= 0) {
              chain.push(current);
              current = tree.nodes[current.parentId];
            }
            chain.reverse();
            let out = "";
            for (let i = 0; i < chain.length; i++) {
              const item = chain[i];
              if (item.inArray) {
                out += "[" + item.key + "]";
              } else {
                const key = String(item.key);
                if (/^[A-Za-z_$][\w$]*$/.test(key)) out += (out ? "." : "") + key;
                else out += "[" + JSON.stringify(key) + "]";
              }
            }
            return out || "$";
          }
          function primitiveText2(node) {
            if (node.kind === "string") return JSON.stringify(node.value);
            if (node.kind === "null") return "null";
            return String(node.value);
          }
          function usePluginStore(controller2) {
            const [, force] = useState(0);
            useEffect(() => {
              let active = true;
              const unsubscribe = controller2.subscribe(() => {
                if (active) force((value) => value + 1);
              });
              return () => {
                active = false;
                if (typeof unsubscribe === "function") unsubscribe();
              };
            }, [controller2]);
            return controller2.getState();
          }
          function pluginSearchRun(tree, options) {
            const needle = options.query.trim();
            if (!tree || !needle) return { needle, matches: null, error: false, matchIds: [], resultRows: [] };
            let re = null;
            if (options.useRegex) {
              try {
                re = new RegExp(needle, options.caseSensitive ? "" : "i");
              } catch (error) {
                return { needle, matches: /* @__PURE__ */ new Set(), error: true, matchIds: [], resultRows: [] };
              }
            }
            const lowerNeedle = options.caseSensitive ? needle : needle.toLowerCase();
            const test = (value) => {
              if (re) {
                re.lastIndex = 0;
                return re.test(value);
              }
              return (options.caseSensitive ? value : value.toLowerCase()).indexOf(lowerNeedle) >= 0;
            };
            const found = /* @__PURE__ */ new Set();
            for (let i = 0; i < tree.nodes.length; i++) {
              const node = tree.nodes[i];
              if (node.parentId < 0) continue;
              const keyText = String(node.key);
              const valueText = isContainer3(node) ? null : String(node.value);
              let hit = false;
              if (options.scope === "keys") hit = test(keyText);
              else if (options.scope === "values") hit = valueText !== null ? test(valueText) : false;
              else if (options.scope === "path") hit = test(nodePath3(tree, node));
              else hit = test(keyText) || valueText !== null && test(valueText);
              if (hit) found.add(node.id);
            }
            const matchIds = [];
            const resultRows = [];
            for (let i = 0; i < tree.nodes.length; i++) {
              const node = tree.nodes[i];
              if (!found.has(node.id)) continue;
              matchIds.push(node.id);
              if (resultRows.length < 200) {
                resultRows.push({
                  id: node.id,
                  path: nodePath3(tree, node),
                  value: isContainer3(node) ? node.preview || (node.kind === "array" ? "[]" : "{}") : primitiveText2(node)
                });
              }
            }
            return { needle, matches: found, error: false, matchIds, resultRows };
          }
          function createPluginSearch(core2) {
            const listeners = /* @__PURE__ */ new Set();
            let envTree = core2.getTree();
            let envKey = core2.getStorageKey();
            const initial = envKey ? core2.getSavedState() : null;
            const state = {
              query: initial && typeof initial.query === "string" ? initial.query : "",
              scope: initial && (initial.scope === "keys" || initial.scope === "values" || initial.scope === "path") ? initial.scope : "all",
              caseSensitive: !!(initial && initial.caseSensitive),
              useRegex: !!(initial && initial.useRegex),
              activeIndex: initial && typeof initial.activeMatch === "number" && initial.activeMatch >= 0 ? initial.activeMatch : 0,
              needle: "",
              matches: null,
              error: false,
              matchIds: [],
              resultRows: [],
              activeId: null
            };
            let focused = null;
            let destroyed = false;
            let controller2 = null;
            let filterDisposer = null;
            const activeIdOf = (matchIds, index) => matchIds.length ? matchIds[Math.min(Math.max(index, 0), matchIds.length - 1)] : null;
            const emit = () => {
              if (destroyed) return;
              for (const listener of Array.from(listeners)) {
                try {
                  listener();
                } catch (error) {
                }
              }
            };
            const pushFilter = () => {
              if (destroyed) return;
              if (filterDisposer) {
                filterDisposer();
                filterDisposer = null;
              }
              if (state.matches == null) {
                return;
              }
              filterDisposer = core2.filters.add({
                matches: state.matches,
                activeId: state.activeId,
                emptyText: state.error ? core2.translate("regexInvalid") : "",
                onReveal: (id) => {
                  if (controller2) controller2.setActiveId(id);
                }
              });
            };
            const recompute = (persist) => {
              const result = pluginSearchRun(envTree, state);
              state.needle = result.needle;
              state.matches = result.matches;
              state.error = result.error;
              state.matchIds = result.matchIds;
              state.resultRows = result.resultRows;
              state.activeId = result.matches ? activeIdOf(result.matchIds, state.activeIndex) : null;
              if (envTree) pushFilter();
              if (persist) {
                core2.patchState({
                  query: state.query,
                  scope: state.scope,
                  caseSensitive: state.caseSensitive,
                  useRegex: state.useRegex,
                  activeMatch: state.activeIndex
                });
              }
              emit();
            };
            const loadSaved = () => {
              const saved = core2.getSavedState();
              state.query = saved && typeof saved.query === "string" ? saved.query : "";
              state.scope = saved && (saved.scope === "keys" || saved.scope === "values" || saved.scope === "path") ? saved.scope : "all";
              state.caseSensitive = !!(saved && saved.caseSensitive);
              state.useRegex = !!(saved && saved.useRegex);
              state.activeIndex = saved && typeof saved.activeMatch === "number" && saved.activeMatch >= 0 ? saved.activeMatch : 0;
              recompute(false);
            };
            if (envTree) recompute(false);
            controller2 = {
              getState: () => state,
              subscribe: (listener) => {
                listeners.add(listener);
                return () => listeners.delete(listener);
              },
              setEnvironment: (nextTree, nextKey) => {
                if (destroyed) return;
                if (nextTree === envTree && nextKey === envKey) return;
                envTree = nextTree;
                envKey = nextKey;
                loadSaved();
              },
              update: (patch) => {
                if (destroyed || !patch) return;
                const previousNeedle = state.query.trim();
                if (typeof patch.query === "string") state.query = patch.query;
                if (patch.scope === "all" || patch.scope === "keys" || patch.scope === "values" || patch.scope === "path") state.scope = patch.scope;
                if (typeof patch.caseSensitive === "boolean") state.caseSensitive = patch.caseSensitive;
                if (typeof patch.useRegex === "boolean") state.useRegex = patch.useRegex;
                const nextNeedle = state.query.trim();
                if (nextNeedle !== previousNeedle) {
                  state.activeIndex = 0;
                  core2.filters.resetOpen();
                }
                recompute(true);
              },
              step: (delta) => {
                if (destroyed || state.matchIds.length === 0) return;
                const total = state.matchIds.length;
                state.activeIndex = (state.activeIndex + delta + total) % total;
                recompute(true);
              },
              setActiveId: (id) => {
                if (destroyed) return;
                const index = state.matchIds.indexOf(id);
                if (index < 0 || index === state.activeIndex) return;
                state.activeIndex = index;
                recompute(true);
              },
              focus: () => {
                if (typeof focused === "function") focused();
              },
              setFocus: (handler) => {
                focused = typeof handler === "function" ? handler : null;
              },
              destroy: () => {
                destroyed = true;
                focused = null;
                listeners.clear();
                if (envTree) {
                  if (filterDisposer) {
                    try {
                      filterDisposer();
                    } catch (error) {
                    }
                    filterDisposer = null;
                  }
                }
              }
            };
            return controller2;
          }
          function SearchToolbar({ core: core2, controller: controller2 }) {
            const state = usePluginStore(controller2);
            const inputRef = useRef(null);
            const envTree = core2.getTree();
            const envKey = core2.getStorageKey();
            useEffect(() => {
              controller2.setEnvironment(envTree, envKey);
            }, [controller2, envTree, envKey]);
            useEffect(() => {
              controller2.setFocus(() => {
                const el = inputRef.current;
                if (el && typeof el.focus === "function") el.focus();
              });
              return () => controller2.setFocus(null);
            }, [controller2]);
            const change = (value) => {
              controller2.update({ query: value });
              core2.scrollToTop();
            };
            return h2(
              "div",
              { className: C2 + "-search" },
              h2("input", {
                ref: inputRef,
                "data-json-tree-search": "true",
                value: state.query,
                spellCheck: false,
                placeholder: core2.translate("filter"),
                "aria-label": core2.translate("filter"),
                onChange: (event) => change(event.target.value),
                onKeyDown: (event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    controller2.step(event.shiftKey ? -1 : 1);
                  } else if (event.key === "Escape") {
                    event.preventDefault();
                    change("");
                  }
                }
              }),
              h2("button", {
                type: "button",
                className: C2 + "-toggle",
                title: core2.translate("matchCase"),
                "aria-label": core2.translate("matchCase"),
                "aria-pressed": state.caseSensitive ? "true" : "false",
                "data-active": state.caseSensitive ? "true" : "false",
                onClick: () => controller2.update({ caseSensitive: !state.caseSensitive })
              }, "Aa"),
              h2("button", {
                type: "button",
                className: C2 + "-toggle",
                title: core2.translate("useRegex"),
                "aria-label": core2.translate("useRegex"),
                "aria-pressed": state.useRegex ? "true" : "false",
                "data-active": state.useRegex ? "true" : "false",
                onClick: () => controller2.update({ useRegex: !state.useRegex })
              }, ".*"),
              h2(
                "select",
                {
                  className: C2 + "-scope",
                  value: state.scope,
                  title: core2.translate("scope"),
                  "aria-label": core2.translate("scope"),
                  onChange: (event) => controller2.update({ scope: event.target.value })
                },
                h2("option", { value: "all" }, core2.translate("scopeAll")),
                h2("option", { value: "keys" }, core2.translate("scopeKeys")),
                h2("option", { value: "values" }, core2.translate("scopeValues")),
                h2("option", { value: "path" }, core2.translate("scopePath"))
              ),
              state.matchIds.length > 0 ? h2("span", { className: C2 + "-count" }, Math.min(state.activeIndex, state.matchIds.length - 1) + 1 + "/" + state.matchIds.length) : null,
              state.query ? h2("button", {
                type: "button",
                className: C2 + "-clear",
                "aria-label": "clear",
                onClick: () => change("")
              }, "×") : null
            );
          }
          function SearchResultsPanel({ core: core2, controller: controller2 }) {
            const state = usePluginStore(controller2);
            if (!state.needle) return null;
            if (!state.error && state.resultRows.length === 0) return null;
            return h2(
              "div",
              { className: C2 + "-results" },
              state.error ? h2("div", { className: C2 + "-empty" }, core2.translate("regexInvalid")) : [
                h2(
                  "div",
                  { key: "head", className: C2 + "-results-head" },
                  (state.matches ? state.matches.size : state.resultRows.length) + " " + core2.translate("results")
                ),
                state.resultRows.map((item) => h2(
                  "button",
                  {
                    key: item.id,
                    type: "button",
                    className: C2 + "-result",
                    "data-active": item.id === state.activeId ? "true" : "false",
                    onClick: () => {
                      controller2.setActiveId(item.id);
                      core2.selectPath(item.path);
                    }
                  },
                  h2("span", { className: C2 + "-result-path" }, item.path),
                  h2("span", { className: C2 + "-result-val" }, item.value)
                ))
              ]
            );
          }
          function featureCss(prefix) {
            return `
      .${C2}-search{display:flex;align-items:center;gap:4px;flex:1 1 140px;min-width:120px;max-width:260px;height:24px;padding:0 6px 0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--dsw-alias-bg-base)}
      .${C2}-search:focus-within{border-color:var(--dsw-alias-brand-primary)}
      .${C2}-search input{flex:1 1 auto;min-width:0;border:0;outline:0;background:transparent;color:inherit;font:inherit;font-size:12px}
      .${C2}-search input::placeholder{color:var(--dsw-alias-state-idle-primary)}
      .${C2}-scope{flex:none;height:24px;max-width:76px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;padding:0 4px;outline:none}
      .${C2}-toggle{flex:none;height:20px;min-width:22px;padding:0 4px;border:1px solid transparent;border-radius:4px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10px;line-height:1;cursor:pointer}
      .${C2}-toggle:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
      .${C2}-toggle[data-active="true"]{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-active);border-color:var(--dsw-alias-border-l1)}
      .${C2}-clear{flex:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;padding:0 2px;font-size:14px;line-height:1;border-radius:4px}
      .${C2}-clear:hover{color:var(--dsw-alias-label-primary)}
      .${C2}-results{flex:none;max-height:180px;overflow:auto;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:4px 6px}
      .${C2}-results-head{position:sticky;top:-4px;display:flex;align-items:center;gap:6px;padding:3px 6px;margin:0 -2px 2px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:10.5px}
      .${C2}-result{display:flex;align-items:baseline;gap:8px;width:100%;border:0;background:transparent;color:inherit;font:inherit;font-size:11px;padding:2px 6px;border-radius:4px;cursor:pointer;text-align:left}
      .${C2}-result:hover{background:var(--dsw-alias-bg-layer-2)}
      .${C2}-result[data-active="true"]{background:var(--dsw-alias-interactive-bg-active)}
      .${C2}-result-path{flex:none;max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-brand-primary)}
      .${C2}-result-val{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
      .${C2}-count{flex:none;padding:0 4px;color:var(--dsw-alias-label-secondary);font-size:11px;font-variant-numeric:tabular-nums}
      `;
          }
          core.styles.add(featureCss(C2));
          const controller = createPluginSearch(core);
          const stopSearchFocus = core.keybindings.add({
            id: "search-focus",
            key: "f",
            ctrl: true,
            handler: (coreApi, event) => {
              const root = event && event.currentTarget;
              if (!root || typeof root.querySelector !== "function") return false;
              const input = root.querySelector('[data-json-tree-search="true"]');
              if (!input || typeof input.focus !== "function") return false;
              input.focus();
              if (typeof input.select === "function") input.select();
              return true;
            }
          });
          const stopToolbar = core.toolbar.add({
            id: "search-box",
            render: () => h2(SearchToolbar, { core, controller })
          });
          const stopPanel = core.panels.add({
            id: "search-results",
            render: () => h2(SearchResultsPanel, { core, controller })
          });
          return () => {
            try {
              stopSearchFocus();
            } catch (error) {
            }
            try {
              stopToolbar();
            } catch (error) {
            }
            try {
              stopPanel();
            } catch (error) {
            }
            controller.destroy();
          };
        }
      };

      // plugins/copy-value.js
      var copy_value_default = {
        id: "copy-value",
        title: { zh: "复制值", en: "Copy value" },
        description: { zh: "复制选中节点对应的 JSON 值", en: "Copy the JSON value of the selected node" },
        activate(core) {
          const h2 = core.h;
          const C2 = core.prefix;
          const { useState, useEffect, useRef } = core.React;
          function isContainer3(node) {
            return node.kind === "object" || node.kind === "array";
          }
          function copyGlyph() {
            return h2(
              "svg",
              { width: 12, height: 12, viewBox: "0 0 12 12", fill: "none", "aria-hidden": true },
              h2("rect", {
                x: 4.2,
                y: 4.2,
                width: 6,
                height: 6,
                rx: 1.2,
                stroke: "currentColor",
                strokeWidth: 1.2
              }),
              h2("path", {
                d: "M7.8 4.2V3.4A1.4 1.4 0 0 0 6.4 2H3.4A1.4 1.4 0 0 0 2 3.4v3A1.4 1.4 0 0 0 3.4 7.8h.8",
                stroke: "currentColor",
                strokeWidth: 1.2,
                strokeLinecap: "round"
              })
            );
          }
          function checkGlyph() {
            return h2(
              "svg",
              { width: 12, height: 12, viewBox: "0 0 12 12", fill: "none", "aria-hidden": true },
              h2("path", {
                d: "M2.5 6.4 5 8.9 9.5 3.4",
                stroke: "currentColor",
                strokeWidth: 1.5,
                strokeLinecap: "round",
                strokeLinejoin: "round"
              })
            );
          }
          function CopyRowValueButton({ core: core2, node, t }) {
            const [copied, setCopied] = useState(false);
            const timerRef = useRef(null);
            useEffect(() => () => {
              if (timerRef.current) clearTimeout(timerRef.current);
            }, []);
            const label = (t || core2.translate)("copyValue");
            return h2("button", {
              type: "button",
              className: C2 + "-copyv",
              title: label,
              "aria-label": label,
              tabIndex: -1,
              onClick: (event) => {
                if (event && typeof event.stopPropagation === "function") event.stopPropagation();
                const branch = isContainer3(node);
                const payload = branch ? JSON.stringify(node.value, null, 2) : node.kind === "string" ? node.value : String(node.value);
                if (!core2.copy(payload)) return;
                setCopied(true);
                if (timerRef.current) clearTimeout(timerRef.current);
                timerRef.current = setTimeout(() => setCopied(false), 1200);
              }
            }, copied ? checkGlyph() : copyGlyph());
          }
          function featureCss(prefix) {
            return `
      .${C2}-copyv{flex:none;align-self:flex-start;margin-top:1px;display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;margin-left:2px;padding:0;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;opacity:0;transition:opacity .12s ease,background-color .12s ease,color .12s ease}
      .${C2}-row:hover .${C2}-copyv,.${C2}-row:focus-within .${C2}-copyv,.${C2}-row[data-copied="true"] .${C2}-copyv{opacity:1}
      .${C2}-copyv:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
      .${C2}-copyv:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-1px}
      `;
          }
          core.styles.add(featureCss(C2));
          const stopRow = core.rowActions.add({
            id: "copy-value",
            render: (context) => h2(CopyRowValueButton, { core, node: context.node, t: context.t })
          });
          return () => {
            try {
              stopRow();
            } catch (error) {
            }
          };
        }
      };

      // plugins/copy-path.js
      var copy_path_default = {
        id: "copy-path",
        title: { zh: "复制路径", en: "Copy path" },
        description: { zh: "复制选中节点的 JSON 路径", en: "Copy the JSON path of the selected node" },
        activate(core) {
          const h2 = core.h;
          const C2 = core.prefix;
          const { useState, useEffect } = core.React;
          function CopyPathButton({ core: core2 }) {
            const [copied, setCopied] = useState(false);
            useEffect(() => {
              if (!copied) return void 0;
              const timer = setTimeout(() => setCopied(false), 1400);
              return () => clearTimeout(timer);
            }, [copied]);
            return h2("button", {
              type: "button",
              className: C2 + "-copy",
              onClick: () => {
                if (core2.copy(core2.getSelectedPath())) setCopied(true);
              }
            }, copied ? core2.translate("copied") : core2.translate("copy"));
          }
          return core.footer.add({
            id: "copy-path",
            when: () => !!core.getSelectedNode(),
            render: () => h2(CopyPathButton, { core })
          });
        }
      };

      // plugins/locate-source.js
      var locate_source_default = {
        id: "locate-source",
        title: { zh: "定位源码", en: "Locate in source" },
        description: { zh: "在源码编辑器中跳转到选中节点所在的行和列", en: "Jump to the selected node line and column in the source editor" },
        activate(core) {
          const h2 = core.h;
          const C2 = core.prefix;
          function LocateSourceButton({ core: core2 }) {
            return h2("button", {
              type: "button",
              className: C2 + "-copy",
              title: core2.translate("locateSource"),
              onClick: () => {
                core2.locateSource();
              }
            }, core2.translate("locateSource"));
          }
          return core.footer.add({
            id: "locate-source",
            when: () => !!core.getSelectedNode() && core.canLocateSource(),
            render: () => h2(LocateSourceButton, { core })
          });
        }
      };

      // plugins/source-editor.js
      var source_editor_default = {
        id: "source-editor",
        title: { zh: "源码编辑", en: "Source editor" },
        description: { zh: "在查看器中打开源码编辑器，可直接修改并保存 JSON 文件", en: "Open a source editor in the viewer to edit and save the JSON file directly" },
        activate(core) {
          const h2 = core.h;
          const C2 = core.prefix;
          const { useState, useEffect, useRef } = core.React;
          let hostEditorPromise = null;
          function baseDirectory() {
            try {
              const raw = typeof document !== "undefined" && document.baseURI ? document.baseURI : "http://localhost/";
              const url = new URL(raw, "http://localhost/");
              url.search = "";
              url.hash = "";
              if (!url.pathname.endsWith("/")) url.pathname = url.pathname.replace(/[^/]*$/, "");
              return url.href;
            } catch (error) {
              return "http://localhost/";
            }
          }
          async function readFileText(scope, path) {
            if (typeof fetch !== "function") return { ok: false, code: "no-fetch", message: "fetch unavailable" };
            const payload = { sessionId: scope.sessionId, path };
            if (scope.cwd) payload.cwd = scope.cwd;
            if (scope.repoRoot) payload.repoRoot = scope.repoRoot;
            let response;
            try {
              response = await fetch(new URL("sidebar/api/fs.read", baseDirectory()).href, {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify(payload)
              });
            } catch (error) {
              return { ok: false, code: "network", message: String(error && error.message || error) };
            }
            const parsed = await response.json().catch(() => null);
            if (!response.ok || !parsed || parsed.ok !== true) {
              return {
                ok: false,
                code: parsed && parsed.error && parsed.error.code || "http-" + response.status,
                message: parsed && parsed.error && parsed.error.message || "HTTP " + response.status
              };
            }
            return { ok: true, value: parsed.value };
          }
          async function loadHostEditor(ctx) {
            if (hostEditorPromise) return hostEditorPromise;
            hostEditorPromise = (async () => {
              const g = typeof globalThis !== "undefined" ? globalThis : {};
              const cachedEditor = g.__dshJsonTreeEditorExports__;
              if (cachedEditor && typeof cachedEditor.TextEditor === "function") return cachedEditor.TextEditor;
              const registry = g.__dshChunks__ || (g.__dshChunks__ = {});
              if (typeof registry.editor !== "function") {
                const url = new URL("sidebar/bundle/editor.js", baseDirectory()).href;
                await new Promise((resolve, reject) => {
                  if (typeof document === "undefined" || !document.head) {
                    reject(new Error("no document available"));
                    return;
                  }
                  const el = document.createElement("script");
                  el.async = true;
                  el.src = url;
                  el.addEventListener("load", () => {
                    el.remove();
                    resolve();
                  }, { once: true });
                  el.addEventListener("error", () => {
                    el.remove();
                    reject(new Error("failed to load editor chunk"));
                  }, { once: true });
                  document.head.append(el);
                });
              }
              const factory = registry.editor;
              if (typeof factory !== "function") throw new Error("editor chunk not registered");
              let modules = ctx && ctx.modules;
              if (!modules && ctx && typeof ctx.get === "function") {
                try {
                  modules = ctx.get("modules");
                } catch (error) {
                }
              }
              if (!modules && g.__dshSidebarModuleSystem__) modules = g.__dshSidebarModuleSystem__;
              if (!modules || typeof modules.import !== "function") throw new Error("module system unavailable");
              const specs = ["react", "react/jsx-runtime", "react-dom", "react-dom/client", "cordis", "@deepseek-ai/dsh-client-ui-slots/client", "@deepseek-ai/dsh-client-ui-primitives/client"];
              const table = /* @__PURE__ */ new Map();
              await Promise.all(specs.map(async (spec) => {
                try {
                  table.set(spec, await modules.import(spec));
                } catch (error) {
                }
              }));
              const externals = (spec) => {
                if (!table.has(spec)) throw new Error("missing host module: " + spec);
                return table.get(spec);
              };
              const loaded = factory(externals);
              if (!loaded || typeof loaded.TextEditor !== "function") throw new Error("editor chunk has no TextEditor");
              g.__dshJsonTreeEditorExports__ = loaded;
              return loaded.TextEditor;
            })();
            try {
              return await hostEditorPromise;
            } catch (error) {
              hostEditorPromise = null;
              throw error;
            }
          }
          function editorCapabilities() {
            const g = typeof globalThis !== "undefined" ? globalThis : {};
            if (g.__dshJsonTreeEditorExports__ && typeof g.__dshJsonTreeEditorExports__.TextEditor === "function") {
              return { ok: true, reason: "" };
            }
            if (typeof document === "undefined" || !document.head || typeof document.createElement !== "function") {
              return { ok: false, reason: "no document available" };
            }
            const chunks = g.__dshChunks__;
            const modules = g.__dshSidebarModuleSystem__;
            const hasChunkFactory = !!(chunks && typeof chunks.editor === "function");
            const hasModuleLoader = !!(modules && typeof modules.import === "function");
            if (!hasChunkFactory && !hasModuleLoader) {
              return { ok: false, reason: "host editor loader not exposed" };
            }
            return { ok: true, reason: "" };
          }
          function SourceEditorPane(props) {
            const t = props.t;
            const ctx = props.ctx;
            const [state, setState] = useState({ status: "loading" });
            const lastSaveState = useRef(null);
            useEffect(() => {
              let cancelled = false;
              const capabilities = editorCapabilities();
              if (!capabilities.ok) {
                setState({ status: "unavailable", message: capabilities.reason });
                return () => {
                  cancelled = true;
                };
              }
              setState({ status: "loading" });
              loadHostEditor(ctx).then((Editor2) => {
                if (!cancelled) setState({ status: "ready", Editor: Editor2 });
              }).catch((error) => {
                if (!cancelled) setState({ status: "error", message: String(error && error.message || error) });
              });
              return () => {
                cancelled = true;
              };
            }, [ctx]);
            useEffect(() => () => {
              if (typeof props.onToolbarState === "function") {
                try {
                  props.onToolbarState(null);
                } catch (error) {
                }
              }
            }, []);
            if (state.status === "loading") {
              return h2("div", { className: C2 + "-editor-state" }, h2("div", null, t("loadingEditor")));
            }
            if (state.status === "unavailable") {
              return h2(
                "div",
                { className: C2 + "-editor-state", role: "status" },
                h2("div", null, t("editorUnavailable"))
              );
            }
            if (state.status === "error") {
              return h2(
                "div",
                { className: C2 + "-editor-state" },
                h2("div", { className: C2 + "-editor-state-title" }, t("editorFailed")),
                h2("div", null, state.message)
              );
            }
            const Editor = state.Editor;
            const editorProps = Object.assign({}, props, {
              viewerId: "code",
              onToolbarState: (next) => {
                if (typeof props.onToolbarState === "function") props.onToolbarState(next);
                const saveState = next && next.saveState;
                const previous = lastSaveState.current;
                lastSaveState.current = saveState;
                if (saveState === "saved" && previous !== "saved" && typeof props.onSourceSaved === "function") {
                  readFileText(props.scope, props.path).then((result) => {
                    if (result.ok && result.value && typeof result.value.content === "string") {
                      try {
                        props.onSourceSaved(result.value.content, result.value.mtimeMs);
                      } catch (error) {
                      }
                    }
                  }).catch(() => {
                  });
                }
              }
            });
            delete editorProps.t;
            return h2("div", { className: C2 + "-source" }, h2(Editor, editorProps));
          }
          function featureCss(prefix) {
            return `
      .${C2}-source{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
      .${C2}-editor-state{flex:1 1 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:16px;color:var(--dsw-alias-label-tertiary);font-size:12px;text-align:center}
      .${C2}-editor-state-title{color:var(--dsw-alias-state-error-primary)}
      `;
          }
          core.styles.add(featureCss(C2));
          const stopMode = core.modes.add({
            id: "source",
            label: (context) => context.t("viewSource"),
            available: () => editorCapabilities().ok,
            onSelect: (context) => {
              if (typeof context.clearSourceLine === "function") context.clearSourceLine();
            },
            render: (context) => h2(SourceEditorPane, Object.assign({}, context.sidebarProps, {
              t: context.t,
              onSourceSaved: context.onSourceSaved,
              content: context.text,
              mtimeMs: context.mtimeMs,
              line: context.line,
              onLineConsumed: context.onLineConsumed
            }))
          });
          return () => {
            try {
              stopMode();
            } catch (error) {
            }
          };
        }
      };

      // plugins/shortcuts.js
      var shortcuts_default = {
        id: "shortcuts",
        title: { zh: "快捷键导航", en: "Keyboard navigation" },
        description: { zh: "用方向键、Home/End、Enter 和空格在树中移动、展开或折叠节点", en: "Use arrow keys, Home/End, Enter and Space to move, expand or collapse nodes in the tree" },
        activate(core) {
          const isTextInput = (event) => {
            const target = event && event.target;
            const tag = target && typeof target.tagName === "string" ? target.tagName.toUpperCase() : "";
            if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || target && target.isContentEditable) return true;
            return !!(target && typeof target.closest === "function" && target.closest("button"));
          };
          const visibleIds = (coreApi) => {
            const ids = typeof coreApi.getVisibleNodeIds === "function" ? coreApi.getVisibleNodeIds() : [];
            return Array.isArray(ids) ? ids : [];
          };
          const isContainer3 = (node) => !!node && (node.kind === "object" || node.kind === "array");
          const currentOf = (coreApi) => {
            const node = coreApi.getSelectedNode ? coreApi.getSelectedNode() : null;
            const tree = coreApi.getTree ? coreApi.getTree() : null;
            if (!node || !tree || !tree.nodes) return null;
            return tree.nodes[node.id] || null;
          };
          const move = (direction) => (coreApi, event) => {
            if (isTextInput(event)) return false;
            if (!coreApi.getTree || !coreApi.getTree()) return false;
            const ids = visibleIds(coreApi);
            if (ids.length === 0) return false;
            const current = currentOf(coreApi);
            const index = current ? ids.indexOf(current.id) : -1;
            let next;
            if (direction === "first") next = 0;
            else if (direction === "last") next = ids.length - 1;
            else if (direction === "down") next = index < 0 ? 0 : Math.min(ids.length - 1, index + 1);
            else next = index < 0 ? ids.length - 1 : Math.max(0, index - 1);
            return coreApi.selectNode(ids[next], true) !== false;
          };
          const expandOrEnter = (coreApi, event) => {
            if (isTextInput(event)) return false;
            const current = currentOf(coreApi);
            if (!isContainer3(current) || current.childCount === 0) return false;
            if (!coreApi.isNodeOpen(current.id)) {
              coreApi.toggleNode(current.id);
              return true;
            }
            const child = current.childIds && current.childIds[0];
            if (child == null) return false;
            return coreApi.selectNode(child, true) !== false;
          };
          const collapseOrParent = (coreApi, event) => {
            if (isTextInput(event)) return false;
            const current = currentOf(coreApi);
            if (!current) return false;
            if (isContainer3(current) && current.childCount > 0 && coreApi.isNodeOpen(current.id)) {
              coreApi.toggleNode(current.id);
              return true;
            }
            if (current.parentId >= 0) return coreApi.selectNode(current.parentId, true) !== false;
            return false;
          };
          const toggleCurrent = (coreApi, event) => {
            if (isTextInput(event)) return false;
            const current = currentOf(coreApi);
            if (!isContainer3(current) || current.childCount === 0) return false;
            coreApi.toggleNode(current.id);
            return true;
          };
          const bindings = [
            ["tree-nav-down", "ArrowDown", move("down")],
            ["tree-nav-up", "ArrowUp", move("up")],
            ["tree-nav-first", "Home", move("first")],
            ["tree-nav-last", "End", move("last")],
            ["tree-nav-expand", "ArrowRight", expandOrEnter],
            ["tree-nav-collapse", "ArrowLeft", collapseOrParent],
            ["tree-nav-toggle-enter", "Enter", toggleCurrent],
            ["tree-nav-toggle-space", " ", toggleCurrent]
          ];
          const stops = bindings.map(([id, key, handler]) => core.keybindings.add({ id, key, handler }));
          return () => {
            for (const stop of stops) {
              try {
                stop();
              } catch (error) {
              }
            }
          };
        }
      };

      // plugins/expand-controls.js
      var expand_controls_default = {
        id: "expand-controls",
        title: { zh: "展开控制", en: "Expand controls" },
        description: { zh: "在一个工具栏菜单中提供全部展开、全部折叠和展开到指定层级", en: "Provides expand all, collapse all and expand-to-level in one toolbar menu" },
        activate(core) {
          const h2 = core.h;
          const C2 = core.prefix;
          const React3 = core.React;
          const stopStyles = core.styles.add(`
      .${C2}-expandmenu{position:relative;display:inline-flex}
      .${C2}-expandpopover{position:absolute;top:calc(100% + 4px);left:0;z-index:40;min-width:150px;padding:4px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 8px 24px rgba(0,0,0,.18);display:flex;flex-direction:column;gap:2px}
      .${C2}-expanditem{display:flex;align-items:center;gap:6px;width:100%;padding:6px 8px;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:1.2;text-align:left;white-space:nowrap;cursor:pointer}
      .${C2}-expanditem:hover,.${C2}-expanditem:focus-visible{background:var(--dsw-alias-bg-layer-2);outline:none}
      .${C2}-expanditem:focus-visible{box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}
      .${C2}-expandsep{height:1px;margin:3px 4px;background:var(--dsw-alias-border-l1)}
      .${C2}-expandhead{padding:5px 8px 2px;color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:1.2;white-space:nowrap}
      .${C2}-expandlevels{display:flex;gap:4px;padding:2px 4px 4px}
      .${C2}-expandlevels .${C2}-expanditem{flex:1 1 auto;justify-content:center;padding:4px 6px;font-variant-numeric:tabular-nums}
      `);
          function ExpandMenu() {
            const [open, setOpen] = React3.useState(false);
            const rootRef = React3.useRef(null);
            React3.useEffect(() => {
              if (!open) return void 0;
              const onPointer = (event) => {
                if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
              };
              const onKey = (event) => {
                if (event.key === "Escape") setOpen(false);
              };
              document.addEventListener("mousedown", onPointer);
              document.addEventListener("keydown", onKey);
              return () => {
                document.removeEventListener("mousedown", onPointer);
                document.removeEventListener("keydown", onKey);
              };
            }, [open]);
            const run = (action) => {
              setOpen(false);
              action();
            };
            const label = core.translate("expandControls");
            const levelLabel = (level) => core.translate("expandTo") + " " + level + " " + core.translate("levelUnit");
            const caret = h2(
              "svg",
              { width: 10, height: 10, viewBox: "0 0 12 12", fill: "none", "aria-hidden": true },
              h2("path", {
                d: "M2.5 4.5 6 8l3.5-3.5",
                stroke: "currentColor",
                strokeWidth: 1.4,
                strokeLinecap: "round",
                strokeLinejoin: "round"
              })
            );
            return h2(
              "div",
              { className: C2 + "-expandmenu", ref: rootRef },
              h2("button", {
                type: "button",
                className: C2 + "-btn",
                title: label,
                "aria-label": label,
                "aria-haspopup": "menu",
                "aria-expanded": open ? "true" : "false",
                "data-active": open ? "true" : "false",
                onClick: () => setOpen((value) => !value)
              }, h2("span", { className: C2 + "-btn-label" }, label), caret),
              open ? h2(
                "div",
                { className: C2 + "-expandpopover", role: "menu", "aria-label": label },
                h2("button", {
                  type: "button",
                  role: "menuitem",
                  className: C2 + "-expanditem",
                  onClick: () => run(() => core.expandAll())
                }, core.translate("expandAll")),
                h2("button", {
                  type: "button",
                  role: "menuitem",
                  className: C2 + "-expanditem",
                  onClick: () => run(() => core.collapseAll())
                }, core.translate("collapseAll")),
                h2("div", { className: C2 + "-expandsep", role: "separator" }),
                h2("div", { className: C2 + "-expandhead" }, core.translate("expandTo")),
                h2(
                  "div",
                  { className: C2 + "-expandlevels", role: "group", "aria-label": core.translate("expandTo") },
                  [1, 2, 3, 4].map((level) => h2("button", {
                    key: level,
                    type: "button",
                    role: "menuitem",
                    className: C2 + "-expanditem",
                    title: levelLabel(level),
                    "aria-label": levelLabel(level),
                    onClick: () => run(() => core.expandToLevel(level))
                  }, String(level)))
                )
              ) : null
            );
          }
          const stopToolbar = core.toolbar.add({
            id: "expand-controls",
            render: () => h2(ExpandMenu)
          });
          return () => {
            try {
              stopToolbar();
            } catch (error) {
            }
            try {
              stopStyles();
            } catch (error) {
            }
          };
        }
      };

      // plugins/sort-keys.js
      var sort_keys_default = {
        id: "sort-keys",
        title: { zh: "键名排序", en: "Sort keys" },
        description: { zh: "按字母顺序对对象的键排序，可切换升序、降序和原始顺序", en: "Sort object keys alphabetically, cycling ascending, descending and original order" },
        activate(core) {
          const h2 = core.h;
          const C2 = core.prefix;
          const React3 = core.React;
          const state = { mode: 0 };
          function compareKeys(a, b) {
            return a.localeCompare(b, void 0, { sensitivity: "base", numeric: true });
          }
          function sortTree(tree) {
            if (!tree || !Array.isArray(tree.nodes)) return tree;
            const nodes = tree.nodes.slice();
            for (let i = 0; i < nodes.length; i++) {
              const node = nodes[i];
              if (!node || node.kind === "array" || !Array.isArray(node.childIds) || node.childIds.length < 2) continue;
              const sorted = node.childIds.slice().sort((a, b) => {
                const ka = String(nodes[a] ? nodes[a].key : "");
                const kb = String(nodes[b] ? nodes[b].key : "");
                const order = compareKeys(ka, kb);
                return state.mode === 2 ? -order : order;
              });
              nodes[i] = Object.assign({}, node, { childIds: sorted });
            }
            return Object.assign({}, tree, { nodes });
          }
          function sortGlyph() {
            return h2(
              "svg",
              { width: 12, height: 12, viewBox: "0 0 12 12", fill: "none", "aria-hidden": true },
              h2("path", {
                d: "M3 2v8M3 2 1.6 3.4M3 2l1.4 1.4M7 3h3M7 6h2M7 9h1",
                stroke: "currentColor",
                strokeWidth: 1.2,
                strokeLinecap: "round",
                strokeLinejoin: "round"
              })
            );
          }
          const labels = () => [core.translate("sortOff"), core.translate("sortAsc"), core.translate("sortDesc")];
          function SortKeysButton() {
            const [mode, setMode] = React3.useState(state.mode);
            const title = (mode === 0 ? core.translate("sortKeys") : labels()[mode]) + " · " + labels()[mode];
            return h2("button", {
              type: "button",
              className: C2 + "-btn",
              title,
              "aria-label": title,
              "aria-pressed": mode !== 0 ? "true" : "false",
              "data-active": mode !== 0 ? "true" : "false",
              onClick: () => {
                const next = (mode + 1) % 3;
                state.mode = next;
                setMode(next);
                core.refreshTree();
              }
            }, sortGlyph(), h2("span", { className: C2 + "-btn-label" }, mode === 0 ? core.translate("sortKeys") : labels()[mode]));
          }
          const transform = (tree) => state.mode === 0 ? tree : sortTree(tree);
          const stopTransform = core.treeTransforms.add(transform);
          const stopToolbar = core.toolbar.add({
            id: "sort-keys",
            render: () => h2(SortKeysButton)
          });
          return () => {
            try {
              stopTransform();
            } catch (error) {
            }
            try {
              stopToolbar();
            } catch (error) {
            }
          };
        }
      };

      // plugins/rainbow-brackets.js
      var rainbow_brackets_default = {
        id: "rainbow-brackets",
        title: { zh: "彩虹括号", en: "Rainbow brackets" },
        description: { zh: "按嵌套层级给树视图和表格详情中的花括号、方括号着色，成对开闭的括号颜色相同", en: "Colours curly and square brackets by nesting depth in the tree view and table details, so matching open/close pairs share a colour" },
        activate(core) {
          const C2 = core.prefix;
          const LIGHT = ["#e45649", "#b76b00", "#2f8f3f", "#0b72b5", "#9c3fb0", "#00838f"];
          const DARK = ["#e06c75", "#d19a66", "#e5c07b", "#98c379", "#61afef", "#c678dd"];
          const MAX_DEPTH = 60;
          const rules = [];
          for (let colorIndex = 0; colorIndex < LIGHT.length; colorIndex++) {
            const rowSelectors = [];
            const detailSelectors = [];
            for (let depth = colorIndex; depth < MAX_DEPTH; depth += LIGHT.length) {
              rowSelectors.push("." + C2 + '-row[data-depth="' + depth + '"]');
              detailSelectors.push("." + C2 + '-punct[data-bracket-depth="' + depth + '"]');
            }
            const darkPrefix = "body[data-ds-dark-theme] ";
            rules.push(rowSelectors.join(",") + "{--jt-rainbow:" + LIGHT[colorIndex] + "}");
            rules.push(detailSelectors.join(",") + "{--jt-rainbow:" + LIGHT[colorIndex] + "}");
            rules.push(darkPrefix + rowSelectors.join("," + darkPrefix) + "{--jt-rainbow:" + DARK[colorIndex] + "}");
            rules.push(darkPrefix + detailSelectors.join("," + darkPrefix) + "{--jt-rainbow:" + DARK[colorIndex] + "}");
          }
          rules.push("." + C2 + "-row ." + C2 + "-brace{color:var(--jt-rainbow,var(--jt-punct))}");
          rules.push("." + C2 + "-punct[data-bracket-depth]{color:var(--jt-rainbow,var(--jt-punct))}");
          const stopStyles = core.styles.add(rules.join("\n"));
          return () => {
            try {
              stopStyles();
            } catch (error) {
            }
          };
        }
      };

      // src/client/bundled-plugins.js
      var BUNDLED_PLUGINS = Object.freeze([
        table_view_default,
        search_default,
        copy_value_default,
        copy_path_default,
        locate_source_default,
        source_editor_default,
        shortcuts_default,
        expand_controls_default,
        sort_keys_default,
        rainbow_brackets_default
      ]);

      // src/client/plugin-kernel.js
      var DEFAULT_VERSION = "1.6.1";
      var DEFAULT_API_VERSION = 3;
      var PLUGIN_STORE = "dsh-json-tree:plugins:v1";
      var PLUGIN_TOGGLE_STORE = "dsh-json-tree:bundled-plugins:v1";
      var PLUGIN_NAMES = Object.freeze([
        "toolbar",
        "rowActions",
        "footer",
        "panels",
        "viewModes",
        "modes",
        "keybindings",
        "styles",
        "treeTransforms"
      ]);
      function errorMessage(error) {
        if (error && typeof error.message === "string" && error.message) return error.message;
        return String(error == null ? "Unknown error" : error);
      }
      function warnHost(stage, error) {
        try {
          if (typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn("[dsh-json-tree-preview] " + stage + ":", error);
          }
        } catch (ignored) {
        }
      }
      function createPluginStore({
        bundledPlugins = [],
        win,
        addLocale = addLocaleMessages,
        now = () => Date.now(),
        version = DEFAULT_VERSION,
        apiVersion = DEFAULT_API_VERSION
      } = {}) {
        const host = win !== void 0 ? win : typeof window !== "undefined" ? window : void 0;
        const pluginState = {
          storeLoaded: false,
          loaded: false,
          records: [],
          features: [],
          executed: /* @__PURE__ */ new Set(),
          errors: /* @__PURE__ */ Object.create(null),
          storageError: "",
          listeners: /* @__PURE__ */ new Set(),
          revision: 0,
          loadingOwner: null,
          batchDepth: 0,
          seq: 0
        };
        function readPluginRecords() {
          try {
            pluginState.storageError = "";
            if (!host || !host.localStorage) {
              pluginState.storageError = "localStorage unavailable";
              return [];
            }
            const raw = host.localStorage.getItem(PLUGIN_STORE);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) {
              pluginState.storageError = "invalid plugin data in localStorage";
              return [];
            }
            return parsed.filter((item) => item && typeof item.id === "string" && typeof item.code === "string").map((item) => ({
              id: item.id,
              name: typeof item.name === "string" && item.name ? item.name : item.id,
              code: item.code,
              enabled: item.enabled !== false,
              updatedAt: typeof item.updatedAt === "number" ? item.updatedAt : 0
            }));
          } catch (error) {
            pluginState.storageError = errorMessage(error);
            return [];
          }
        }
        function writePluginRecords() {
          try {
            if (!host || !host.localStorage) {
              pluginState.storageError = "localStorage unavailable";
              return false;
            }
            const local = pluginState.records.filter((item) => !item.bundled);
            host.localStorage.setItem(PLUGIN_STORE, JSON.stringify(local));
            const toggles = {};
            for (const item of pluginState.records) {
              if (item.bundled) toggles[item.id] = item.enabled;
            }
            host.localStorage.setItem(PLUGIN_TOGGLE_STORE, JSON.stringify(toggles));
            pluginState.storageError = "";
            return true;
          } catch (error) {
            pluginState.storageError = errorMessage(error);
            return false;
          }
        }
        function readBundledPluginToggles() {
          try {
            if (!host || !host.localStorage) return {};
            const raw = host.localStorage.getItem(PLUGIN_TOGGLE_STORE);
            if (!raw) return {};
            const parsed = JSON.parse(raw);
            return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
          } catch (error) {
            pluginState.storageError = errorMessage(error);
            return {};
          }
        }
        function setRecordText(record, field, value) {
          const keyField = field + "Key";
          if (typeof value === "string" && value) {
            record[field] = value;
            record[keyField] = "";
            return;
          }
          if (!value || typeof value !== "object") return;
          const en = typeof value.en === "string" && value.en ? value.en : typeof value.zh === "string" ? value.zh : "";
          const zh = typeof value.zh === "string" && value.zh ? value.zh : en;
          if (!en && !zh) return;
          const key = "plugin." + record.id + "." + field;
          record.metaDisposers = record.metaDisposers || {};
          if (record.metaDisposers[field]) record.metaDisposers[field]();
          record.metaDisposers[field] = addLocale({ en: { [key]: en || zh }, zh: { [key]: zh } });
          record[field] = "";
          record[keyField] = key;
        }
        function ensurePluginStore() {
          if (pluginState.storeLoaded) return;
          pluginState.storeLoaded = true;
          const local = readPluginRecords();
          const toggles = readBundledPluginToggles();
          const bundled = bundledPlugins.filter((plugin) => plugin && typeof plugin.id === "string" && typeof plugin.activate === "function").map((plugin) => {
            const record = {
              id: plugin.id,
              name: plugin.name || plugin.file || plugin.id,
              enabled: toggles[plugin.id] !== false,
              bundled: true,
              titleKey: "",
              descriptionKey: "",
              title: "",
              titleEn: "",
              description: "",
              descriptionEn: "",
              updatedAt: 0
            };
            setRecordText(record, "title", plugin.title);
            setRecordText(record, "description", plugin.description);
            return record;
          });
          pluginState.records = bundled.concat(local);
        }
        function notifyPluginChange(kind) {
          pluginState.revision += 1;
          const event = { kind: kind || "features", revision: pluginState.revision };
          const listeners = Array.from(pluginState.listeners);
          for (const listener of listeners) {
            try {
              listener(event);
            } catch (error) {
              warnHost("plugin state subscriber failed", error);
            }
          }
        }
        function subscribe(listener) {
          if (typeof listener !== "function") return () => {
          };
          pluginState.listeners.add(listener);
          return () => {
            pluginState.listeners.delete(listener);
          };
        }
        function registerPluginFeature(feature) {
          if (typeof feature === "function") {
            feature = { id: "feature-" + ++pluginState.seq, activate: feature };
          }
          if (!feature || typeof feature !== "object" || typeof feature.activate !== "function") {
            throw new Error("DshJsonTree.register(feature) requires an object with activate(core) or a function");
          }
          const owner = feature.owner || pluginState.loadingOwner || "page";
          const id = typeof feature.id === "string" && feature.id ? feature.id : "feature-" + ++pluginState.seq;
          if (pluginState.features.some((existing) => existing.owner === owner && existing.id === id)) {
            pluginState.errors[owner] = 'Duplicate plugin feature id "' + id + '"';
            if (pluginState.batchDepth <= 0) notifyPluginChange("errors");
            return () => {
            };
          }
          const entry = { id, owner, feature };
          pluginState.features.push(entry);
          if (owner !== "page") {
            const record = pluginState.records.find((item) => item.id === owner);
            if (record) {
              setRecordText(record, "title", feature.title);
              if (typeof feature.titleEn === "string" && feature.titleEn) record.titleEn = feature.titleEn;
              setRecordText(record, "description", feature.description);
              if (typeof feature.descriptionEn === "string" && feature.descriptionEn) record.descriptionEn = feature.descriptionEn;
            }
          }
          if (pluginState.batchDepth <= 0) notifyPluginChange("features");
          return () => {
            const index = pluginState.features.indexOf(entry);
            if (index === -1) return;
            pluginState.features.splice(index, 1);
            if (pluginState.batchDepth <= 0) notifyPluginChange("features");
          };
        }
        function reportPluginError(owner, error) {
          pluginState.errors[owner] = errorMessage(error);
        }
        function clearPluginError(owner) {
          if (!owner || !Object.prototype.hasOwnProperty.call(pluginState.errors, owner)) return;
          delete pluginState.errors[owner];
          notifyPluginChange("errors");
        }
        function removePluginFeatures(owner) {
          let removed = false;
          const remaining = [];
          for (const entry of pluginState.features) {
            if (entry.owner === owner) removed = true;
            else remaining.push(entry);
          }
          if (removed) pluginState.features = remaining;
          return removed;
        }
        function isFeatureActive(entry) {
          if (!entry || !entry.owner || entry.owner === "page") return true;
          const record = pluginState.records.find((item) => item.id === entry.owner);
          return record ? !!record.enabled : true;
        }
        function installGlobalPluginApi() {
          if (!host) return null;
          const api = host.DshJsonTree && typeof host.DshJsonTree === "object" ? host.DshJsonTree : {};
          api.version = version;
          api.apiVersion = apiVersion;
          api.register = registerPluginFeature;
          api.__reportError = reportPluginError;
          host.DshJsonTree = api;
          return api;
        }
        function injectPluginScript(record) {
          if (!record || record.bundled || typeof record.code !== "string") return false;
          const doc = host && host.document;
          if (!doc || !doc.head && !doc.documentElement) {
            pluginState.errors[record.id] = "document unavailable";
            return false;
          }
          delete pluginState.errors[record.id];
          removePluginFeatures(record.id);
          pluginState.loadingOwner = record.id;
          pluginState.batchDepth += 1;
          let syntaxError = null;
          const onError = (event) => {
            if (syntaxError) return;
            syntaxError = event && (event.message || event.error && event.error.message) || "Script error";
          };
          try {
            if (host && typeof host.addEventListener === "function") {
              host.addEventListener("error", onError);
            }
            const el = doc.createElement("script");
            el.setAttribute("data-dsh-json-tree-plugin", record.id);
            el.textContent = "(function(){\ntry {\n" + record.code + '\n} catch (__dshPluginError) {\n  if (window.DshJsonTree && typeof window.DshJsonTree.__reportError === "function") {\n  window.DshJsonTree.__reportError(' + JSON.stringify(record.id) + ", __dshPluginError);\n  }\n}\n})();";
            const parent = doc.head || doc.documentElement;
            parent.appendChild(el);
            if (typeof el.remove === "function") el.remove();
            if (syntaxError) pluginState.errors[record.id] = syntaxError;
            return !syntaxError;
          } catch (error) {
            pluginState.errors[record.id] = errorMessage(error);
            return false;
          } finally {
            if (host && typeof host.removeEventListener === "function") {
              host.removeEventListener("error", onError);
            }
            pluginState.loadingOwner = null;
            pluginState.batchDepth -= 1;
            if (!syntaxError) pluginState.executed.add(record.id);
            if (pluginState.batchDepth <= 0) {
              pluginState.batchDepth = 0;
              notifyPluginChange("features");
            }
          }
        }
        function ensurePluginsLoaded() {
          ensurePluginStore();
          if (pluginState.loaded) return;
          pluginState.loaded = true;
          const bundledById = /* @__PURE__ */ new Map();
          for (const plugin of bundledPlugins) {
            if (plugin && typeof plugin.id === "string" && typeof plugin.activate === "function") {
              bundledById.set(plugin.id, plugin);
            }
          }
          pluginState.batchDepth += 1;
          for (const record of pluginState.records) {
            if (!record.bundled) continue;
            const plugin = bundledById.get(record.id);
            if (!plugin) continue;
            pluginState.loadingOwner = record.id;
            try {
              registerPluginFeature(plugin);
            } catch (error) {
              pluginState.errors[record.id] = errorMessage(error);
            } finally {
              pluginState.loadingOwner = null;
            }
          }
          pluginState.batchDepth -= 1;
          if (pluginState.batchDepth <= 0) {
            pluginState.batchDepth = 0;
            notifyPluginChange("features");
          }
          const locals = pluginState.records.filter((record) => !record.bundled);
          for (const record of locals) {
            if (record.enabled) injectPluginScript(record);
          }
        }
        function addPluginFromFile(fileName, code) {
          ensurePluginStore();
          const name = String(fileName || "plugin.js");
          const stamp = now();
          let record = pluginState.records.find((item) => !item.bundled && item.name === name);
          if (record) {
            record.code = code;
            record.updatedAt = stamp;
          } else {
            record = {
              id: "plugin-" + stamp.toString(36) + "-" + Math.random().toString(36).slice(2, 8),
              name,
              code,
              enabled: true,
              updatedAt: stamp
            };
            pluginState.records.push(record);
          }
          writePluginRecords();
          if (record.enabled) injectPluginScript(record);
          else {
            removePluginFeatures(record.id);
            pluginState.executed.delete(record.id);
            delete pluginState.errors[record.id];
            notifyPluginChange("features");
          }
          return record;
        }
        function setPluginEnabled(id, enabled) {
          ensurePluginStore();
          const record = pluginState.records.find((item) => item.id === id);
          if (!record) return;
          record.enabled = !!enabled;
          writePluginRecords();
          delete pluginState.errors[id];
          if (record.enabled) {
            if (!record.bundled && !pluginState.executed.has(id)) injectPluginScript(record);
            else notifyPluginChange("features");
          } else {
            notifyPluginChange("features");
          }
        }
        function removePlugin(id) {
          ensurePluginStore();
          const record = pluginState.records.find((item) => item.id === id);
          if (!record || record.bundled) return;
          if (record.metaDisposers) {
            for (const key of Object.keys(record.metaDisposers)) {
              try {
                record.metaDisposers[key]();
              } catch (error) {
                warnHost("plugin meta disposer failed", error);
              }
            }
          }
          removePluginFeatures(id);
          pluginState.executed.delete(id);
          pluginState.records = pluginState.records.filter((item) => item.id !== id);
          delete pluginState.errors[id];
          writePluginRecords();
          notifyPluginChange("features");
        }
        return {
          state: pluginState,
          subscribe,
          ensurePluginStore,
          ensurePluginsLoaded,
          addPluginFromFile,
          setPluginEnabled,
          removePlugin,
          registerPluginFeature,
          reportPluginError,
          clearPluginError,
          removePluginFeatures,
          isFeatureActive,
          installGlobalPluginApi,
          notifyPluginChange
        };
      }
      function createViewSession({
        store,
        live,
        isAlive,
        onUiChange,
        onErrorsChange,
        react,
        h: h2,
        classPrefix,
        copyText: copyText2,
        readState,
        writeState,
        schedule = (fn) => setTimeout(fn, 0),
        addLocale = addLocaleMessages,
        version = DEFAULT_VERSION,
        apiVersion = DEFAULT_API_VERSION
      }) {
        const session = { active: /* @__PURE__ */ new Map(), lists: {}, seq: 0, filters: [] };
        for (const name of PLUGIN_NAMES) session.lists[name] = [];
        const errors = {};
        let flushScheduled = false;
        let selectionHandlers = [];
        const commitErrors = () => {
          if (!isAlive()) return;
          onErrorsChange(Object.assign({}, errors));
        };
        const reportError = (owner, error) => {
          const key = owner || "page";
          const message = errorMessage(error);
          if (errors[key] === message) return;
          errors[key] = message;
          if (flushScheduled) return;
          flushScheduled = true;
          const flush = () => {
            flushScheduled = false;
            commitErrors();
          };
          if (typeof schedule === "function") schedule(flush);
          else flush();
        };
        const clearError = (owner) => {
          const key = owner || "page";
          if (!Object.prototype.hasOwnProperty.call(errors, key)) return;
          delete errors[key];
          commitErrors();
        };
        const commitUi = () => {
          if (!isAlive()) return;
          const next = {};
          for (const name of PLUGIN_NAMES) next[name] = session.lists[name].slice();
          onUiChange(next);
        };
        const syncSelectionHandlers = () => {
          const handlers = [];
          for (const activation of session.active.values()) {
            for (const subscription of activation.selectionHandlers) handlers.push(subscription);
          }
          selectionHandlers = handlers;
        };
        const normalizeFilter = (filter) => {
          if (!filter || typeof filter !== "object") return null;
          let matches;
          if (filter.matches instanceof Set) matches = filter.matches;
          else if (Array.isArray(filter.matches)) matches = new Set(filter.matches);
          else return null;
          return {
            matches,
            activeId: typeof filter.activeId === "number" ? filter.activeId : null,
            emptyText: typeof filter.emptyText === "string" ? filter.emptyText : "",
            onReveal: typeof filter.onReveal === "function" ? filter.onReveal : null
          };
        };
        const recomputeFilters = () => {
          if (!isAlive()) return;
          const current = live();
          if (!current || typeof current.setFilter !== "function") return;
          const entries = session.filters.filter((entry) => entry.filter && entry.filter.matches instanceof Set);
          if (entries.length === 0) {
            current.setFilter(null);
            return;
          }
          const matches = intersectSets(entries.map((entry) => entry.filter.matches));
          let activeId = null;
          for (let i = entries.length - 1; i >= 0; i--) {
            if (entries[i].filter.activeId != null) {
              activeId = entries[i].filter.activeId;
              break;
            }
          }
          let emptyText = "";
          for (const entry of entries) {
            if (entry.filter.emptyText) {
              emptyText = entry.filter.emptyText;
              break;
            }
          }
          const revealers = entries.filter((entry) => typeof entry.filter.onReveal === "function");
          const onReveal = revealers.length === 0 ? null : (id) => {
            for (const entry of revealers) {
              try {
                entry.filter.onReveal(id);
              } catch (error) {
                reportError(entry.owner, error);
              }
            }
          };
          current.setFilter({ matches, activeId, emptyText, onReveal });
        };
        const deactivateEntry = (entry, activation) => {
          if (!activation || activation.disposed) return;
          activation.disposed = true;
          activation.silent = true;
          for (let i = activation.cleanups.length - 1; i >= 0; i--) {
            try {
              activation.cleanups[i]();
            } catch (error) {
              warnHost("plugin cleanup failed", error);
            }
          }
          for (const remove of activation.removers) {
            try {
              remove();
            } catch (error) {
              warnHost("plugin registration remover failed", error);
            }
          }
          for (const registration of activation.registrations) {
            const list = session.lists[registration.name];
            const index = list.indexOf(registration.entry);
            if (index !== -1) list.splice(index, 1);
          }
          activation.registrations.length = 0;
          for (const filterEntry of activation.filters.slice()) {
            const index = session.filters.indexOf(filterEntry);
            if (index !== -1) session.filters.splice(index, 1);
          }
          activation.filters.length = 0;
          recomputeFilters();
          clearError(entry.owner || "page");
        };
        const makeCore = (owner, activation) => {
          const registerEntry = (name, item) => {
            if (!item || typeof item !== "object") return () => {
            };
            const rawId = typeof item.id === "string" && item.id ? item.id : "item";
            const entry = Object.assign({}, item, {
              __reactKey: rawId + ":" + ++session.seq,
              owner,
              core
            });
            session.lists[name].push(entry);
            activation.registrations.push({ name, entry });
            let removed = false;
            const remove = () => {
              if (removed) return;
              removed = true;
              const list = session.lists[name];
              const index = list.indexOf(entry);
              if (index !== -1) list.splice(index, 1);
              const regIndex = activation.registrations.findIndex((item2) => item2.entry === entry);
              if (regIndex !== -1) activation.registrations.splice(regIndex, 1);
              if (!activation.silent) commitUi();
            };
            activation.removers.push(remove);
            commitUi();
            return remove;
          };
          const core = {
            apiVersion,
            version,
            owner,
            React: react,
            h: h2,
            prefix: classPrefix,
            classOf: (name) => classPrefix + "-" + String(name == null ? "" : name),
            translate: (key) => {
              const current = live();
              return current && typeof current.t === "function" ? current.t(key) : EN[key] || key;
            },
            getText: () => {
              const current = live();
              return current ? current.text : null;
            },
            getTree: () => {
              const current = live();
              return current ? current.tree : null;
            },
            getSelectedNode: () => {
              const current = live();
              return current ? current.selectedNode : null;
            },
            getSelectedPath: () => {
              const current = live();
              return current ? current.selectedPath : "";
            },
            selectPath: (path) => {
              const current = live();
              return current && typeof current.selectPath === "function" ? current.selectPath(path) : false;
            },
            copy: (value) => copyText2(String(value == null ? "" : value)),
            scrollToTop: () => {
              const current = live();
              if (current && typeof current.scrollToTop === "function") current.scrollToTop();
            },
            getStorageKey: () => {
              const current = live();
              return current && typeof current.storageKey === "string" ? current.storageKey : "";
            },
            getSavedState: () => {
              const current = live();
              return current ? readState(current.storageKey) : null;
            },
            patchState: (patch) => {
              const current = live();
              if (current && current.storageKey && patch) writeState(current.storageKey, patch);
            },
            canLocateSource: () => {
              const current = live();
              return !!(current && typeof current.canLocateSource === "function" && current.canLocateSource());
            },
            locateSource: () => {
              const current = live();
              return current && typeof current.locateSource === "function" ? !!current.locateSource() : false;
            },
            getVisibleNodeIds: () => {
              const current = live();
              return current && typeof current.getVisibleNodeIds === "function" ? current.getVisibleNodeIds() : [];
            },
            isNodeOpen: (id) => {
              const current = live();
              return !!(current && typeof current.isNodeOpen === "function" && current.isNodeOpen(id));
            },
            selectNode: (id, focus) => {
              const current = live();
              return !!(current && typeof current.selectNode === "function" && current.selectNode(id, focus));
            },
            toggleNode: (id) => {
              const current = live();
              if (current && typeof current.toggleNode === "function") current.toggleNode(id);
            },
            enterView: (viewId, targetNodeId) => {
              const current = live();
              return !!(current && typeof current.enterView === "function" && current.enterView(viewId, targetNodeId));
            },
            expandAll: () => {
              const current = live();
              if (current && typeof current.expandAll === "function") current.expandAll();
            },
            collapseAll: () => {
              const current = live();
              if (current && typeof current.collapseAll === "function") current.collapseAll();
            },
            expandToLevel: (level) => {
              const current = live();
              if (current && typeof current.expandToLevel === "function") current.expandToLevel(level);
            },
            refreshTree: () => {
              const current = live();
              if (current && typeof current.refreshTree === "function") current.refreshTree();
            },
            onSelection: (handler) => {
              if (typeof handler !== "function") return () => {
              };
              const subscription = { owner, handler };
              activation.selectionHandlers.push(subscription);
              return () => {
                const index = activation.selectionHandlers.indexOf(subscription);
                if (index !== -1) activation.selectionHandlers.splice(index, 1);
              };
            },
            reportError: (error) => {
              reportError(owner, error);
            }
          };
          for (const name of PLUGIN_NAMES) {
            core[name] = { add: (item) => registerEntry(name, item) };
          }
          core.styles = {
            add: (css) => {
              if (typeof css !== "string" || !css) return () => {
              };
              return registerEntry("styles", { id: "style", css });
            }
          };
          core.locale = {
            add: (dict) => {
              const dispose2 = addLocale(dict);
              activation.removers.push(dispose2);
              return dispose2;
            }
          };
          core.treeTransforms = {
            add: (transform) => {
              if (typeof transform !== "function") return () => {
              };
              return registerEntry("treeTransforms", { transform });
            }
          };
          const clearLegacyFilter = () => {
            for (const entry of activation.filters.slice()) {
              if (entry.kind !== "legacy") continue;
              const index = session.filters.indexOf(entry);
              if (index !== -1) session.filters.splice(index, 1);
              const local = activation.filters.indexOf(entry);
              if (local !== -1) activation.filters.splice(local, 1);
            }
          };
          core.filters = {
            add: (input) => {
              const filter = normalizeFilter(input);
              if (!filter) {
                reportError(owner, new Error("core.filters.add requires a filter with matches as a Set or array"));
                return () => {
                };
              }
              const entry = { kind: "add", owner, activation, filter };
              session.filters.push(entry);
              activation.filters.push(entry);
              recomputeFilters();
              let active = true;
              return () => {
                if (!active) return;
                active = false;
                const index = session.filters.indexOf(entry);
                if (index !== -1) session.filters.splice(index, 1);
                const local = activation.filters.indexOf(entry);
                if (local !== -1) activation.filters.splice(local, 1);
                recomputeFilters();
              };
            },
            resetOpen: () => {
              const current = live();
              if (current && typeof current.resetFilterOpen === "function") current.resetFilterOpen();
            }
          };
          core.filter = {
            set: (input) => {
              if (!live()) return;
              if (input == null) {
                clearLegacyFilter();
                recomputeFilters();
                return;
              }
              const filter = normalizeFilter(input);
              if (!filter) {
                reportError(owner, new Error("core.filter.set requires a filter with matches as a Set or array"));
                return;
              }
              const occupied = session.filters.find((entry2) => entry2.kind === "legacy" && entry2.activation !== activation);
              if (occupied) {
                reportError(owner, new Error('filter slot is already used by plugin "' + occupied.owner + '"'));
                return;
              }
              clearLegacyFilter();
              const entry = { kind: "legacy", owner, activation, filter };
              session.filters.push(entry);
              activation.filters.push(entry);
              recomputeFilters();
            },
            clear: () => {
              clearLegacyFilter();
              recomputeFilters();
            },
            resetOpen: () => {
              const current = live();
              if (current && typeof current.resetFilterOpen === "function") current.resetFilterOpen();
            }
          };
          return core;
        };
        const activateEntry = (entry) => {
          const owner = entry.owner || "page";
          const activation = {
            cleanups: [],
            removers: [],
            registrations: [],
            selectionHandlers: [],
            filters: [],
            disposed: false,
            silent: false
          };
          try {
            const core = makeCore(owner, activation);
            const dispose2 = entry.feature.activate(core);
            if (typeof dispose2 === "function") activation.cleanups.push(dispose2);
            else if (dispose2 && typeof dispose2.dispose === "function") activation.cleanups.push(() => dispose2.dispose());
            session.active.set(entry, activation);
            clearError(owner);
            recomputeFilters();
            return true;
          } catch (error) {
            activation.disposed = true;
            activation.silent = true;
            for (let i = activation.cleanups.length - 1; i >= 0; i--) {
              try {
                activation.cleanups[i]();
              } catch (cleanupError) {
                warnHost("plugin cleanup failed during rollback", cleanupError);
              }
            }
            for (const remove of activation.removers) {
              try {
                remove();
              } catch (removeError) {
                warnHost("plugin registration remover failed during rollback", removeError);
              }
            }
            for (const registration of activation.registrations) {
              const list = session.lists[registration.name];
              const index = list.indexOf(registration.entry);
              if (index !== -1) list.splice(index, 1);
            }
            for (const filterEntry of activation.filters) {
              const index = session.filters.indexOf(filterEntry);
              if (index !== -1) session.filters.splice(index, 1);
            }
            activation.filters.length = 0;
            commitUi();
            reportError(owner, error);
            return false;
          }
        };
        const syncFeatures = () => {
          const desired = store.state.features.filter((entry) => store.isFeatureActive(entry));
          const desiredSet = new Set(desired);
          let changed = false;
          for (const [entry, activation] of Array.from(session.active.entries())) {
            if (desiredSet.has(entry)) continue;
            session.active.delete(entry);
            deactivateEntry(entry, activation);
            changed = true;
          }
          for (const entry of desired) {
            if (session.active.has(entry)) continue;
            if (activateEntry(entry)) changed = true;
          }
          syncSelectionHandlers();
          if (changed) commitUi();
        };
        const dispose = () => {
          for (const [entry, activation] of Array.from(session.active.entries())) {
            session.active.delete(entry);
            deactivateEntry(entry, activation);
          }
          for (const name of PLUGIN_NAMES) session.lists[name].length = 0;
          selectionHandlers = [];
        };
        const dispatchSelection = (snapshot) => {
          if (selectionHandlers.length === 0) return;
          for (const subscription of selectionHandlers.slice()) {
            try {
              subscription.handler(snapshot);
              clearError(subscription.owner || "page");
            } catch (error) {
              reportError(subscription.owner || "page", error);
            }
          }
        };
        return {
          reportError,
          clearError,
          syncFeatures,
          dispose,
          dispatchSelection,
          getUi: () => {
            const next = {};
            for (const name of PLUGIN_NAMES) next[name] = session.lists[name].slice();
            return next;
          },
          getErrors: () => Object.assign({}, errors),
          getSession: () => session
        };
      }

      // src/client/utils.js
      var import_react = __toESM(require("react"), 1);
      var h = import_react.default.createElement;
      function chevron() {
        return h(
          "svg",
          { width: 12, height: 12, viewBox: "0 0 12 12", fill: "none", "aria-hidden": true },
          h("path", {
            d: "M4.5 2.5 8 6l-3.5 3.5",
            stroke: "currentColor",
            strokeWidth: 1.4,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          })
        );
      }
      var STORE_PREFIX = "dsh-json-tree:";
      var TREE_STATE = /* @__PURE__ */ new Map();
      function readTreeState(key) {
        try {
          return TREE_STATE.get(key) || null;
        } catch (error) {
          return null;
        }
      }
      function writeTreeState(key, patch) {
        if (!key) return;
        const previous = TREE_STATE.get(key) || {};
        TREE_STATE.set(key, Object.assign({}, previous, patch));
        while (TREE_STATE.size > 64) {
          const first = TREE_STATE.keys().next().value;
          TREE_STATE.delete(first);
        }
      }
      function readStored(key) {
        try {
          if (typeof window === "undefined" || !window.localStorage) return null;
          const raw = window.localStorage.getItem(key);
          if (!raw) return null;
          return decodeStoredExpansion(raw);
        } catch (error) {
          return null;
        }
      }
      function writeStored(key, openIds) {
        try {
          if (typeof window === "undefined" || !window.localStorage) return;
          window.localStorage.setItem(key, encodeStoredExpansion(openIds, 5e3));
        } catch (error) {
        }
      }
      function copyText(text) {
        try {
          if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text);
            return true;
          }
        } catch (error) {
        }
        try {
          if (typeof document === "undefined" || !document.body) return false;
          const area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "readonly");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          const ok = document.execCommand("copy");
          document.body.removeChild(area);
          return ok;
        } catch (error) {
          return false;
        }
      }
      function errorMessage2(error) {
        if (error && typeof error.message === "string" && error.message) return error.message;
        return String(error == null ? "Unknown error" : error);
      }

      // src/client/app.js
      function reportHostError(stage, error) {
        try {
          if (typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn("[dsh-json-tree-preview] " + stage + ":", error);
          }
        } catch (ignored) {
        }
      }
      function createApp() {
        const h2 = import_react2.default.createElement;
        const { useCallback, useEffect, useMemo, useRef, useState } = import_react2.default;
        const useLayoutEffect = typeof import_react2.default.useLayoutEffect === "function" ? import_react2.default.useLayoutEffect : useEffect;
        const pluginStore = createPluginStore({
          bundledPlugins: BUNDLED_PLUGINS,
          win: typeof window !== "undefined" ? window : void 0,
          version: VERSION,
          apiVersion: API_VERSION
        });
        const pluginState = pluginStore.state;
        const {
          registerPluginFeature,
          reportPluginError,
          clearPluginError,
          removePluginFeatures,
          ensurePluginsLoaded,
          addPluginFromFile,
          setPluginEnabled,
          removePlugin,
          notifyPluginChange
        } = pluginStore;
        pluginStore.installGlobalPluginApi();
        function usePluginHost(liveRef) {
          const emptyUi = () => {
            const next = {};
            for (const name of PLUGIN_NAMES) next[name] = [];
            return next;
          };
          const [ui, setUi] = useState(emptyUi);
          const [errors, setErrors] = useState({});
          const [revision, setRevision] = useState(0);
          const [ready, setReady] = useState(false);
          const aliveRef = useRef(false);
          const sessionRef = useRef(null);
          if (!sessionRef.current) {
            sessionRef.current = createViewSession({
              store: pluginStore,
              live: () => liveRef ? liveRef.current : null,
              isAlive: () => aliveRef.current,
              onUiChange: setUi,
              onErrorsChange: setErrors,
              react: import_react2.default,
              h: h2,
              classPrefix: C,
              copyText,
              readState: readTreeState,
              writeState: writeTreeState,
              version: VERSION,
              apiVersion: API_VERSION
            });
          }
          const session = sessionRef.current;
          useEffect(() => {
            aliveRef.current = true;
            const unsubscribe = pluginStore.subscribe((event) => {
              if (event && event.kind === "errors") return;
              setRevision((value) => value + 1);
            });
            ensurePluginsLoaded();
            session.syncFeatures();
            setReady(true);
            return () => {
              unsubscribe();
              aliveRef.current = false;
              session.dispose();
            };
          }, []);
          useEffect(() => {
            session.syncFeatures();
          }, [revision]);
          const dispatchSelection = useCallback((snapshot) => {
            session.dispatchSelection(snapshot);
          }, [session]);
          const { reportError, clearError } = session;
          return useMemo(
            () => ({ ui, ready, dispatchSelection, errors, reportError, clearError }),
            [ui, ready, dispatchSelection, errors, reportError, clearError]
          );
        }
        const Row = import_react2.default.memo(function JsonTreeRow({
          node,
          open,
          matched,
          activeMatch,
          selected,
          onToggle,
          onSelect,
          comma,
          rowActions,
          t,
          onError,
          onClearError
        }) {
          const branch = isContainer(node);
          const expandable = branch && node.childCount > 0;
          const guides = node.depth > 0 ? h2("span", {
            className: C + "-guides",
            style: { left: "10px", width: node.depth * 14 + "px" }
          }) : null;
          const marker = h2("span", { className: C + "-chev", "aria-hidden": true }, expandable ? chevron() : null);
          const select = (event) => {
            if (event && typeof event.stopPropagation === "function") event.stopPropagation();
            const target = event && event.currentTarget;
            const rowEl = target && typeof target.closest === "function" ? target.closest("[data-rid]") : null;
            if (rowEl && typeof rowEl.focus === "function") rowEl.focus();
            if (typeof onSelect === "function") onSelect(node.id);
          };
          const actionButtons = rowActions && rowActions.length ? rowActions.map((action) => renderPluginAction(action, C + "-rowact", {
            node,
            rowAction: true,
            t,
            onError,
            onClearError
          })) : null;
          let label;
          if (node.parentId < 0) {
            label = null;
          } else if (node.inArray) {
            label = [
              h2("span", { key: "k", className: C + "-index", onClick: select }, String(node.key)),
              h2("span", { key: "c", className: C + "-colon" }, ":")
            ];
          } else {
            label = [
              h2("span", { key: "k", className: C + "-key", onClick: select }, JSON.stringify(node.key)),
              h2("span", { key: "c", className: C + "-colon" }, ":")
            ];
          }
          let body;
          const commaSpan = comma ? h2("span", { key: "m", className: C + "-punct" }, ",") : null;
          if (branch) {
            const bracket = node.kind === "array" ? ["[", "]"] : ["{", "}"];
            if (!expandable) {
              body = [
                h2("span", { key: "b", className: C + "-punct " + C + "-brace" }, bracket[0]),
                h2("span", { key: "e", className: C + "-punct " + C + "-brace" }, bracket[1]),
                commaSpan
              ];
            } else if (open) {
              body = [h2("span", { key: "b", className: C + "-punct " + C + "-brace" }, bracket[0])];
            } else {
              body = [
                h2("span", { key: "b", className: C + "-punct " + C + "-brace" }, bracket[0]),
                h2("span", { key: "d", className: C + "-punct" }, "…"),
                h2("span", { key: "e", className: C + "-punct " + C + "-brace" }, bracket[1]),
                commaSpan,
                h2("span", { key: "n", className: C + "-count" }, String(node.childCount)),
                node.childCount > 0 ? h2("span", { key: "p", className: C + "-preview" }, node.preview) : null
              ];
            }
          } else {
            body = [
              h2("span", {
                key: "v",
                className: C + "-prim",
                "data-kind": node.kind,
                title: node.kind === "string" ? node.value : void 0
              }, primitiveText(node)),
              commaSpan
            ];
          }
          return h2("div", {
            className: C + "-row",
            "data-depth": node.depth,
            "data-branch": expandable ? "true" : "false",
            "data-open": expandable && open ? "true" : "false",
            "data-match": matched ? "true" : "false",
            "data-active": activeMatch ? "true" : "false",
            "data-selected": selected ? "true" : "false",
            "data-rid": node.id,
            role: "treeitem",
            "aria-level": node.depth + 1,
            "aria-expanded": expandable ? open ? "true" : "false" : void 0,
            tabIndex: selected ? 0 : -1,
            style: { paddingLeft: 10 + node.depth * 14 + "px" },
            onFocus: () => {
              if (typeof onSelect === "function") onSelect(node.id);
            },
            onClick: (event) => {
              const target = event && event.currentTarget;
              if (target && typeof target.focus === "function") target.focus();
              if (expandable) {
                if (typeof onToggle === "function") onToggle(node.id);
              } else if (typeof onSelect === "function") onSelect(node.id);
            }
          }, guides, marker, label, h2("span", { className: C + "-value", onClick: select }, body), actionButtons, h2("span", { className: C + "-fill" }));
        });
        const CloseRow = import_react2.default.memo(function JsonTreeClose({ node }) {
          const guides = node.depth > 0 ? h2("span", {
            className: C + "-guides",
            style: { left: "10px", width: node.depth * 14 + "px" }
          }) : null;
          const bracket = (node.closeOf.kind === "array" ? "]" : "}") + (node.comma ? "," : "");
          return h2("div", {
            className: C + "-row",
            "data-depth": node.depth,
            "data-branch": "false",
            "data-close": "true",
            "data-rid": node.id,
            "aria-hidden": "true",
            role: "presentation",
            style: { paddingLeft: 10 + node.depth * 14 + 18 + "px" }
          }, guides, h2("span", { className: C + "-punct " + C + "-brace" }, bracket));
        });
        function PluginManagerPanel(props) {
          const t = props.t;
          const [, setTick] = useState(0);
          const inputRef = useRef(null);
          useEffect(() => {
            ensurePluginsLoaded();
            const onChange = () => setTick((value) => value + 1);
            pluginState.listeners.add(onChange);
            return () => {
              pluginState.listeners.delete(onChange);
            };
          }, []);
          const onPick = (event) => {
            const input = event.currentTarget;
            const file = input && input.files && input.files[0];
            if (input) input.value = "";
            if (!file) return;
            const store = (code) => {
              if (typeof window !== "undefined" && typeof window.confirm === "function") {
                const message = t("pluginTrustConfirm").replace("{name}", file.name);
                if (!window.confirm(message)) return;
              }
              try {
                addPluginFromFile(file.name, code);
              } catch (error) {
                pluginState.errors["__file__"] = errorMessage2(error);
                notifyPluginChange("errors");
              }
            };
            if (typeof file.text === "function") {
              file.text().then(store).catch((error) => {
                pluginState.errors["__file__"] = errorMessage2(error);
                notifyPluginChange("errors");
              });
            } else {
              const reader = new FileReader();
              reader.onload = () => store(String(reader.result || ""));
              reader.onerror = () => {
                pluginState.errors["__file__"] = errorMessage2(reader.error || "File read failed");
                notifyPluginChange("errors");
              };
              reader.readAsText(file);
            }
          };
          const errors = Object.assign({}, pluginState.errors, props.errors || {});
          const isZh = isChineseLocale();
          const rows = pluginState.records.map((record) => {
            const error = errors[record.id];
            const status = error || (record.enabled ? t("pluginActive") : t("pluginDisabled"));
            const semanticTitle = record.titleKey ? t(record.titleKey) : (isZh ? record.title : record.titleEn || record.title) || record.name;
            const semanticDesc = record.descriptionKey ? t(record.descriptionKey) : isZh ? record.description || "" : record.descriptionEn || record.description || "";
            return h2(
              "div",
              {
                key: record.id,
                className: C + "-plugin-row",
                "data-enabled": record.enabled ? "true" : "false"
              },
              h2("input", {
                type: "checkbox",
                checked: record.enabled,
                title: t("pluginEnabled") + ": " + record.name,
                "aria-label": t("pluginEnabled") + ": " + record.name,
                onChange: (event) => setPluginEnabled(record.id, event.currentTarget.checked)
              }),
              h2("span", { className: C + "-plugin-name", title: semanticTitle + " (" + record.name + ")" }, semanticTitle),
              semanticDesc ? h2("span", { className: C + "-plugin-desc", title: semanticDesc }, semanticDesc) : null,
              h2("span", {
                className: C + "-plugin-status",
                "data-error": error ? "true" : "false",
                role: error ? "alert" : "status",
                "aria-live": "polite",
                title: status
              }, status),
              record.bundled ? h2("span", { className: C + "-plugin-tag", title: t("pluginBundled") }, t("pluginBundled")) : h2("button", {
                type: "button",
                className: C + "-plugin-remove",
                title: t("pluginRemove") + ": " + record.name,
                "aria-label": t("pluginRemove") + ": " + record.name,
                onClick: () => removePlugin(record.id)
              }, "×")
            );
          });
          const fileError = errors["__file__"];
          const hostError = errors["__host__"] || errors["page"];
          const storageError = pluginState.storageError;
          return h2(
            "div",
            { className: C + "-pluginpanel", "data-json-tree-plugins": "true" },
            h2(
              "div",
              { className: C + "-plugin-head" },
              h2("span", { className: C + "-plugin-title" }, t("plugins")),
              h2("span", { className: C + "-plugin-hint", title: t("pluginsHint") }, t("pluginsHint")),
              h2("button", {
                type: "button",
                className: C + "-btn",
                onClick: () => {
                  ensurePluginsLoaded();
                  delete pluginState.errors["__file__"];
                  if (inputRef.current) inputRef.current.click();
                }
              }, t("addPlugin")),
              h2("button", {
                type: "button",
                className: C + "-copy",
                title: t("close"),
                "aria-label": t("close"),
                onClick: () => {
                  if (typeof props.onClose === "function") props.onClose();
                }
              }, "×")
            ),
            h2("input", {
              ref: inputRef,
              type: "file",
              accept: ".js,text/javascript,application/javascript",
              style: { display: "none" },
              onChange: onPick
            }),
            rows.length > 0 ? h2("div", { className: C + "-plugin-list" }, rows) : h2("div", { className: C + "-plugin-empty" }, t("pluginsEmpty")),
            fileError ? h2("div", { className: C + "-plugin-status", "data-error": "true", role: "alert" }, fileError) : null,
            hostError ? h2("div", { className: C + "-plugin-status", "data-error": "true", role: "alert" }, hostError) : null,
            storageError ? h2(
              "div",
              { className: C + "-plugin-status", "data-error": "true", role: "alert" },
              t("pluginsStorageError") + ": " + storageError
            ) : null
          );
        }
        function resolvePluginValue(value, context, fallback) {
          if (typeof value === "function") {
            try {
              const result = value(context);
              return result == null ? fallback : result;
            } catch (error) {
              const owner = context && context.core ? context.core.owner : "page";
              reportPluginError(owner || "page", error);
              return fallback;
            }
          }
          return value == null ? fallback : value;
        }
        function PluginItemHost(props) {
          const item = props.item;
          const context = props.context || {};
          const className = props.className || "";
          const core = item.core;
          const report = (error) => {
            if (typeof context.onError === "function") {
              context.onError(item.owner || "page", error);
            } else {
              reportPluginError(item.owner || "page", error);
              if (typeof setTimeout === "function") setTimeout(() => notifyPluginChange("errors"), 0);
            }
          };
          const clear = () => {
            if (typeof context.onClearError === "function") context.onClearError(item.owner || "page");
            else clearPluginError(item.owner);
          };
          if (typeof item.when === "function") {
            let available = false;
            try {
              available = !!item.when(core, context.node);
            } catch (error) {
              report(error);
            }
            if (!available) return null;
          }
          if (typeof item.render === "function") {
            try {
              return item.render(Object.assign({}, context, { core, item }));
            } catch (error) {
              report(error);
              return null;
            }
          }
          if (context.panel) return null;
          const label = item.label != null ? item.label : null;
          const title = item.title || (typeof label === "string" ? label : "") || item.id || "";
          const children = [];
          if (item.icon != null) {
            children.push(typeof item.icon === "function" ? item.icon(context.node != null ? context.node : core) : item.icon);
          }
          if (label != null) {
            children.push(context.rowAction ? label : h2("span", { className: C + "-btn-label" }, label));
          }
          if (children.length === 0) children.push(item.id || "…");
          return h2("button", {
            type: "button",
            className,
            title,
            "aria-label": title || void 0,
            onClick: (event) => {
              if (context.rowAction && event && typeof event.stopPropagation === "function") event.stopPropagation();
              if (typeof item.onClick !== "function") return;
              try {
                if (context.rowAction) item.onClick(context.node, core, event);
                else item.onClick(core, event);
                clear();
              } catch (error) {
                report(error);
              }
            }
          }, children);
        }
        function renderPluginAction(item, className, context) {
          if (!item) return null;
          return h2(PluginItemHost, { key: item.__reactKey || item.key || item.id || "item", item, className, context });
        }
        function renderPluginPanel(item, context) {
          if (!item) return null;
          return h2(PluginItemHost, {
            key: item.__reactKey || item.key || item.id || "panel",
            item,
            className: "",
            context: Object.assign({}, context, { panel: true })
          });
        }
        function pluginViewModeAvailable(entry, onError) {
          if (!entry) return false;
          if (typeof entry.available !== "function") return true;
          try {
            return !!entry.available(entry.core);
          } catch (error) {
            if (typeof onError === "function") onError(entry.owner || "page", error);
            else reportPluginError(entry.owner || "page", error);
            return false;
          }
        }
        function JsonTreeBodyCore(props) {
          const { resourceAddress, content, scrollportRef } = props;
          const pluginHost = props.pluginHost;
          const pluginLiveRef = props.pluginLiveRef;
          const pluginUi = pluginHost ? pluginHost.ui : {
            toolbar: [],
            rowActions: [],
            footer: [],
            panels: [],
            viewModes: [],
            modes: [],
            keybindings: [],
            styles: [],
            treeTransforms: []
          };
          const direct = props.text;
          const rawT = props.t;
          const t = useCallback((key) => resolveText(rawT, key), [rawT]);
          const hostReportError = useCallback((owner, error) => {
            if (pluginHost && typeof pluginHost.reportError === "function") {
              pluginHost.reportError(owner || "page", error);
            } else {
              reportPluginError(owner || "page", error);
              if (typeof setTimeout === "function") setTimeout(() => notifyPluginChange("errors"), 0);
            }
          }, [pluginHost]);
          const hostClearError = useCallback((owner) => {
            if (pluginHost && typeof pluginHost.clearError === "function") pluginHost.clearError(owner || "page");
            else clearPluginError(owner);
          }, [pluginHost]);
          const sourceText = useMemo(
            () => typeof direct === "string" ? direct : decodeContent(content),
            [direct, content]
          );
          const text = sourceText;
          const size = content && content.kind === "bytes" ? content.data.byteLength : typeof props.size === "number" ? props.size : null;
          const tolerant = /\.(jsonc|json5)(?:[?#]|$)/i.test(typeof resourceAddress === "string" ? resourceAddress : "") || /\.(jsonc|json5)$/i.test(typeof props.path === "string" ? props.path : "");
          const parsed = useMemo(() => text == null ? null : parseDocument(text, tolerant), [text, tolerant]);
          const baseTree = useMemo(() => parsed && parsed.ok ? buildTree(parsed.value) : null, [parsed]);
          const [treeVersion, setTreeVersion] = useState(0);
          const treeTransformsRef = useRef([]);
          const tree = useMemo(() => {
            if (!baseTree) return null;
            let current = baseTree;
            const transforms = pluginHost && pluginUi.treeTransforms ? pluginUi.treeTransforms : treeTransformsRef.current;
            for (const item of transforms) {
              try {
                const transform = item && typeof item.transform === "function" ? item.transform : item;
                const next = typeof transform === "function" ? transform(current) : null;
                if (next) current = next;
              } catch (error) {
                hostReportError(item && item.owner ? item.owner : "page", error);
              }
            }
            return current;
          }, [baseTree, treeVersion, pluginUi.treeTransforms]);
          const storageKey = STORE_PREFIX + (typeof props.path === "string" && props.path ? props.path : typeof resourceAddress === "string" ? resourceAddress : "untitled");
          const [expansion, setExpansion] = useState(() => createExpansionState(defaultExpanded(tree)));
          const [selected, setSelected] = useState(-1);
          const [pluginFilter, setPluginFilter] = useState(null);
          const [activeViewId, setActiveViewId] = useState(null);
          const [range, setRange] = useState({ start: 0, end: FALLBACK_ROWS });
          const [heightsTick, setHeightsTick] = useState(0);
          const scrollEl = useRef(null);
          const rowsRef = useRef([]);
          const offsetsRef = useRef([0]);
          const heightsRef = useRef(/* @__PURE__ */ new Map());
          const roRef = useRef(null);
          const frameRef = useRef(0);
          const restoreScrollRef = useRef(null);
          const focusSelectedRef = useRef(false);
          const pendingRevealRef = useRef(null);
          const sourceMapRef = useRef({ text: null, map: null });
          const filterOpenRef = useRef(null);
          const effectiveOpenRef = useRef(null);
          const pluginFilterRef = useRef(null);
          pluginFilterRef.current = pluginFilter;
          const bodyTokenRef = useRef({});
          useEffect(() => {
            setExpansion(createExpansionState(readStored(storageKey) || defaultExpanded(tree)));
            const state = readTreeState(storageKey);
            const restored = tree && state && state.selectedPath ? findNodeByPath(tree, state.selectedPath) : -1;
            setSelected(restored);
            heightsRef.current = /* @__PURE__ */ new Map();
            setHeightsTick((current) => current + 1);
            restoreScrollRef.current = state && typeof state.scrollTop === "number" ? state.scrollTop : 0;
          }, [baseTree, storageKey]);
          useEffect(() => {
            if (!tree || selected < 0 || !tree.nodes[selected]) return;
            writeTreeState(storageKey, { selectedPath: nodePath(tree, tree.nodes[selected]) });
          }, [selected, tree, storageKey]);
          const pendingWrite = useRef(null);
          useEffect(() => {
            if (!tree) return void 0;
            pendingWrite.current = { key: storageKey, ids: expansion.userExpanded };
            const timer = setTimeout(() => {
              if (pendingWrite.current) {
                writeStored(pendingWrite.current.key, pendingWrite.current.ids);
                pendingWrite.current = null;
              }
            }, 250);
            return () => clearTimeout(timer);
          }, [tree, expansion.userExpanded, storageKey]);
          useEffect(() => () => {
            if (pendingWrite.current) {
              writeStored(pendingWrite.current.key, pendingWrite.current.ids);
              pendingWrite.current = null;
            }
          }, []);
          useEffect(() => () => {
            if (scrollEl.current) {
              writeTreeState(storageKey, { scrollTop: scrollEl.current.scrollTop });
            }
          }, [storageKey]);
          const toggle = useCallback((id) => {
            setExpansion((previous) => toggleExpansion(
              previous,
              id,
              !!filterOpenRef.current,
              !!(effectiveOpenRef.current && effectiveOpenRef.current.has(id))
            ));
          }, []);
          const expandAll = useCallback(() => {
            if (!tree) return;
            setExpansion((previous) => expandAllExpansion(previous, tree, !!filterOpenRef.current));
          }, [tree]);
          const collapseAll = useCallback(() => {
            if (!tree) return;
            setExpansion((previous) => collapseAllExpansion(previous, tree, !!filterOpenRef.current));
          }, [tree]);
          const expandToLevel = useCallback((level) => {
            if (!tree) return;
            setExpansion((previous) => expandToLevelExpansion(previous, tree, level, !!filterOpenRef.current));
          }, [tree]);
          const matches = pluginFilter ? pluginFilter.matches : null;
          const filterActiveId = pluginFilter ? pluginFilter.activeId : null;
          const filterOpen = useMemo(() => {
            if (!tree || !matches) return null;
            const open = /* @__PURE__ */ new Set();
            matches.forEach((id) => {
              const node = tree.nodes[id];
              if (!node) return;
              let parent = node.parentId;
              while (parent >= 0 && !open.has(parent)) {
                open.add(parent);
                parent = tree.nodes[parent].parentId;
              }
            });
            return open;
          }, [tree, matches]);
          filterOpenRef.current = filterOpen;
          const effectiveOpen = useMemo(
            () => effectiveOpenSet(expansion, filterOpen),
            [expansion, filterOpen]
          );
          effectiveOpenRef.current = effectiveOpen;
          const rows = useMemo(
            () => tree ? computeRows(tree, expansion.userExpanded, effectiveOpen) : [],
            [tree, expansion.userExpanded, effectiveOpen]
          );
          const offsets = useMemo(() => {
            const list = [0];
            let total = 0;
            const heights = heightsRef.current;
            for (let i = 0; i < rows.length; i++) {
              total += heights.get(rows[i].id) || ROW_H;
              list.push(total);
            }
            return list;
          }, [rows, heightsTick]);
          offsetsRef.current = offsets;
          const noMatch = matches !== null && matches.size === 0;
          const computeRange = useCallback(() => {
            const el = scrollEl.current;
            const list = rowsRef.current;
            const total = list.length;
            if (total === 0) {
              setRange((previous) => previous.start === 0 && previous.end === 0 ? previous : { start: 0, end: 0 });
              return;
            }
            const offs = offsetsRef.current;
            const height = el && el.clientHeight ? el.clientHeight : FALLBACK_ROWS * ROW_H;
            const top = el ? el.scrollTop : 0;
            const findIndex = (y) => {
              let lo = 0;
              let hi = total - 1;
              while (lo < hi) {
                const mid = lo + hi >> 1;
                if (offs[mid + 1] <= y) lo = mid + 1;
                else hi = mid;
              }
              return lo;
            };
            const first = findIndex(top);
            const last = findIndex(top + height);
            const start = Math.max(0, first - OVERSCAN);
            const end = Math.min(total, last + 1 + OVERSCAN);
            setRange((previous) => previous.start === start && previous.end === end ? previous : { start, end });
          }, []);
          rowsRef.current = rows;
          const rememberScroll = useCallback(() => {
            if (scrollEl.current) {
              writeTreeState(storageKey, { scrollTop: scrollEl.current.scrollTop });
            }
          }, [storageKey]);
          const centerRenderedRow = useCallback((id) => {
            const el = scrollEl.current;
            if (!el || typeof el.querySelector !== "function") return false;
            const rowEl = el.querySelector('[data-rid="' + id + '"]');
            if (!rowEl || typeof rowEl.getBoundingClientRect !== "function" || typeof el.getBoundingClientRect !== "function") {
              return !!rowEl;
            }
            const viewRect = el.getBoundingClientRect();
            const rect = rowEl.getBoundingClientRect();
            const delta = rect.top - viewRect.top - (el.clientHeight - rect.height) / 2;
            if (Math.abs(delta) > 2) {
              el.scrollTop = Math.max(0, el.scrollTop + delta);
              computeRange();
            }
            return true;
          }, [computeRange]);
          const scrollToRowId = useCallback((id) => {
            const index = rowsRef.current.findIndex((row) => row.id === id);
            if (index < 0) return false;
            const el = scrollEl.current;
            if (el) {
              const offs = offsetsRef.current;
              const height = el.clientHeight || FALLBACK_ROWS * ROW_H;
              const rowTop = offs[index] != null ? offs[index] : index * ROW_H;
              el.scrollTop = Math.max(0, rowTop - height / 2);
              computeRange();
            }
            return true;
          }, [computeRange]);
          const selectRow = useCallback((id, focus) => {
            if (id == null || id < 0) return;
            if (focus) focusSelectedRef.current = true;
            setSelected(id);
            scrollToRowId(id);
          }, [scrollToRowId]);
          const revealNode = useCallback((id, focus, openSelf) => {
            if (!tree || !tree.nodes[id]) return;
            setExpansion((previous) => revealExpansion(previous, tree, id, !!filterOpen, openSelf));
            const currentFilter = pluginFilterRef.current;
            if (currentFilter && currentFilter.matches && currentFilter.matches.has(id) && typeof currentFilter.onReveal === "function") {
              try {
                currentFilter.onReveal(id);
              } catch (error) {
                reportHostError("filter reveal callback failed", error);
              }
            }
            if (focus) focusSelectedRef.current = true;
            setSelected(id);
            pendingRevealRef.current = id;
            scrollToRowId(id);
          }, [tree, filterOpen, scrollToRowId]);
          useEffect(() => {
            const id = pendingRevealRef.current;
            if (id == null) return;
            if (!rows.some((row) => row.id === id)) return;
            if (centerRenderedRow(id)) {
              pendingRevealRef.current = null;
            } else {
              scrollToRowId(id);
            }
          }, [rows, range.start, range.end, centerRenderedRow, scrollToRowId]);
          useEffect(() => {
            if (restoreScrollRef.current == null) return void 0;
            const top = restoreScrollRef.current;
            const timer = setTimeout(() => {
              restoreScrollRef.current = null;
              const el = scrollEl.current;
              if (el) {
                el.scrollTop = top;
                computeRange();
              }
            }, 0);
            return () => clearTimeout(timer);
          }, [tree, storageKey, computeRange]);
          useEffect(() => {
            if (!focusSelectedRef.current || selected < 0) return;
            const el = scrollEl.current;
            if (!el || typeof el.querySelector !== "function") return;
            const row = el.querySelector('[data-rid="' + selected + '"]');
            if (row && typeof row.focus === "function") {
              focusSelectedRef.current = false;
              row.focus();
            }
          }, [selected, rows, range.start, range.end]);
          const measureRendered = useCallback(() => {
            const el = scrollEl.current;
            if (!el || typeof el.querySelectorAll !== "function") return;
            const heights = heightsRef.current;
            let changed = false;
            const nodes = el.querySelectorAll("[data-rid]");
            for (let i = 0; i < nodes.length; i++) {
              const nodeEl = nodes[i];
              const raw = typeof nodeEl.getAttribute === "function" ? nodeEl.getAttribute("data-rid") : null;
              if (raw == null) continue;
              const id = raw.indexOf("close:") === 0 ? raw : Number(raw);
              const measured = typeof nodeEl.getBoundingClientRect === "function" ? nodeEl.getBoundingClientRect().height : nodeEl.offsetHeight;
              if (!(measured > 0)) continue;
              const previous = heights.get(id);
              if (previous === void 0 || Math.abs(previous - measured) > 0.5) {
                heights.set(id, measured);
                changed = true;
              }
            }
            if (changed) setHeightsTick((current) => current + 1);
          }, []);
          const attachScroll = useCallback((el) => {
            scrollEl.current = el;
            if (roRef.current) {
              roRef.current.disconnect();
              roRef.current = null;
            }
            if (el && typeof ResizeObserver === "function") {
              roRef.current = new ResizeObserver(() => {
                measureRendered();
                computeRange();
              });
              roRef.current.observe(el);
            }
            if (typeof scrollportRef === "function") scrollportRef(el);
          }, [scrollportRef, measureRendered, computeRange]);
          const scheduleScroll = useCallback(() => {
            if (typeof requestAnimationFrame !== "function") {
              computeRange();
              rememberScroll();
              return;
            }
            if (frameRef.current) return;
            frameRef.current = requestAnimationFrame(() => {
              frameRef.current = 0;
              computeRange();
              rememberScroll();
            });
          }, [computeRange, rememberScroll]);
          useEffect(() => () => {
            if (frameRef.current && typeof cancelAnimationFrame === "function") {
              cancelAnimationFrame(frameRef.current);
            }
            if (roRef.current) {
              roRef.current.disconnect();
              roRef.current = null;
            }
          }, []);
          useLayoutEffect(() => {
            computeRange();
            measureRendered();
          }, [rows, range.start, range.end, computeRange, measureRendered]);
          useLayoutEffect(() => {
            computeRange();
          }, [offsets, computeRange]);
          useEffect(() => {
            if (!matches || filterActiveId == null || !matches.has(filterActiveId)) return;
            const id = filterActiveId;
            const currentRows = rowsRef.current;
            const index = currentRows.findIndex((node) => node.id === id);
            if (index < 0) return;
            const el = scrollEl.current;
            if (el) {
              const height = el.clientHeight || FALLBACK_ROWS * ROW_H;
              const offs = offsetsRef.current;
              const rowTop = offs[index] != null ? offs[index] : index * ROW_H;
              el.scrollTop = Math.max(0, rowTop - height / 2);
              computeRange();
              pendingRevealRef.current = id;
            } else {
              setRange({ start: Math.max(0, index - OVERSCAN), end: index + FALLBACK_ROWS });
            }
          }, [matches, filterActiveId, computeRange]);
          const chosen = tree && selected >= 0 && selected < tree.nodes.length ? tree.nodes[selected] : null;
          const chosenPath = chosen ? nodePath(tree, chosen) : "";
          const chain = useMemo(() => {
            if (!tree || !chosen) return [];
            const out = [];
            let current = chosen;
            while (current) {
              out.push(current);
              if (current.parentId < 0) break;
              current = tree.nodes[current.parentId];
            }
            return out.reverse();
          }, [tree, chosen]);
          const locateChosenSource = useCallback(() => {
            if (!tree || !chosen || text == null || typeof props.onLocateSource !== "function") return false;
            let cache = sourceMapRef.current;
            if (cache.text !== text) {
              cache = { text, map: buildSourceMap(text) };
              sourceMapRef.current = cache;
            }
            const offset = cache.map.get(chosenPath);
            if (offset == null) return false;
            const at = locate(text, offset);
            try {
              props.onLocateSource(at.line, at.column);
              return true;
            } catch (error) {
              reportHostError("locate-source callback failed", error);
              return false;
            }
          }, [tree, chosen, chosenPath, text, props.onLocateSource]);
          const [pluginsOpen, setPluginsOpen] = useState(false);
          const applyPluginFilter = useCallback((filter) => {
            if (!filter || !filter.matches) {
              setPluginFilter(null);
              setExpansion((previous) => resetFilterOverrides(previous));
              return;
            }
            let matchesSet;
            if (filter.matches instanceof Set) matchesSet = filter.matches;
            else if (Array.isArray(filter.matches)) matchesSet = new Set(filter.matches);
            else matchesSet = /* @__PURE__ */ new Set();
            setPluginFilter({
              matches: matchesSet,
              activeId: typeof filter.activeId === "number" ? filter.activeId : null,
              emptyText: typeof filter.emptyText === "string" ? filter.emptyText : "",
              onReveal: typeof filter.onReveal === "function" ? filter.onReveal : null
            });
            setExpansion((previous) => resetFilterOverrides(previous));
          }, []);
          const resetFilterOpen = useCallback(() => {
            setExpansion((previous) => resetFilterOverrides(previous));
          }, []);
          const scrollToTop = useCallback(() => {
            const el = scrollEl.current;
            if (!el) return;
            el.scrollTop = 0;
            computeRange();
          }, [computeRange]);
          const liveObject = {
            _token: bodyTokenRef.current,
            t,
            storageKey,
            tree,
            text,
            selected,
            selectedNode: chosen,
            selectedPath: chosenPath,
            revealNode,
            selectPath(path) {
              const live = pluginLiveRef.current;
              if (!live || !live.tree || typeof path !== "string") return false;
              let normalized = path;
              if (normalized === "$") {
                const id2 = live.tree.rootId;
                live.revealNode(id2, true, true);
                return true;
              }
              if (normalized.startsWith("$.")) normalized = normalized.slice(2);
              else if (normalized.startsWith("$[")) normalized = normalized.slice(1);
              const id = findNodeByPath(live.tree, normalized);
              if (id < 0) return false;
              live.revealNode(id, true, true);
              return true;
            },
            scrollToTop,
            setFilter: applyPluginFilter,
            resetFilterOpen,
            expandAll,
            collapseAll,
            expandToLevel,
            refreshTree() {
              setTreeVersion((value) => value + 1);
            },
            addTreeTransform(owner, transform) {
              if (typeof transform !== "function") return () => {
              };
              const item = { owner, transform };
              treeTransformsRef.current.push(item);
              setTreeVersion((value) => value + 1);
              return () => {
                const list = treeTransformsRef.current;
                const index = list.indexOf(item);
                if (index === -1) return;
                list.splice(index, 1);
                setTreeVersion((value) => value + 1);
              };
            },
            getVisibleNodeIds() {
              return rowsRef.current.filter((row) => !row.isClose).map((row) => row.id);
            },
            isNodeOpen(id) {
              return effectiveOpenRef.current ? effectiveOpenRef.current.has(id) : expansion.userExpanded.has(id);
            },
            selectNode(id, focus) {
              if (id == null || id < 0) return false;
              selectRow(id, focus !== false);
              return true;
            },
            toggleNode(id) {
              if (id == null || id < 0) return;
              toggle(id);
            },
            enterView(viewId, targetNodeId) {
              if (typeof viewId !== "string" || !viewId) return false;
              if (!pluginUi.viewModes.some((entry) => entry.id === viewId)) return false;
              if (targetNodeId != null && targetNodeId >= 0) selectRow(targetNodeId, false);
              setActiveViewId(viewId);
              return true;
            },
            canLocateSource: () => !!(tree && chosen && text != null && typeof props.onLocateSource === "function"),
            locateSource: locateChosenSource
          };
          if (pluginLiveRef) pluginLiveRef.current = liveObject;
          useEffect(() => () => {
            if (pluginLiveRef && pluginLiveRef.current && pluginLiveRef.current._token === bodyTokenRef.current) {
              pluginLiveRef.current = null;
            }
          }, [pluginLiveRef]);
          const activeViewEntry = activeViewId ? pluginUi.viewModes.find((entry) => entry.id === activeViewId && pluginViewModeAvailable(entry, hostReportError)) || null : null;
          useEffect(() => {
            if (activeViewId && !activeViewEntry) setActiveViewId(null);
          }, [activeViewId, activeViewEntry]);
          useEffect(() => {
            if (!pluginHost || typeof pluginHost.dispatchSelection !== "function") return;
            pluginHost.dispatchSelection({ tree, node: chosen, path: chosenPath, selected, text });
          }, [selected, tree, text, chosen, chosenPath, pluginUi, pluginHost]);
          const viewActive = !!activeViewEntry;
          const itemContext = {
            t,
            tree,
            text,
            storageKey,
            selected,
            selectedNode: chosen,
            selectedPath: chosenPath,
            onError: hostReportError,
            onClearError: hostClearError
          };
          const viewContext = activeViewEntry ? Object.assign({}, itemContext, {
            core: activeViewEntry.core,
            exit: () => setActiveViewId(null)
          }) : null;
          const pluginPanels = viewActive ? null : pluginUi.panels.map((item) => renderPluginPanel(item, itemContext));
          const crumbs = viewActive ? null : h2(
            "div",
            { className: C + "-crumbs" },
            h2(
              "div",
              { className: C + "-path", title: chosenPath },
              chain.length === 0 ? h2("span", null, t("pick")) : chain.map((node, index) => {
                const label = node.parentId < 0 ? "$" : node.inArray ? "[" + node.key + "]" : String(node.key);
                return h2(
                  import_react2.default.Fragment,
                  { key: node.id },
                  index > 0 ? h2("span", { className: C + "-sep" }, "›") : null,
                  h2("button", {
                    type: "button",
                    className: C + "-crumb",
                    onClick: (event) => {
                      if (event && typeof event.stopPropagation === "function") event.stopPropagation();
                      revealNode(node.id, true);
                    }
                  }, label)
                );
              })
            ),
            pluginUi.footer.map((item) => renderPluginAction(item, C + "-copy", itemContext)),
            h2("span", { className: C + "-version", title: "dsh-json-tree-preview" }, "v" + VERSION)
          );
          const viewModeButtons = pluginUi.viewModes.map((item) => {
            if (!pluginViewModeAvailable(item, hostReportError)) return null;
            const context = Object.assign({}, itemContext, { core: item.core });
            const active = activeViewId === item.id;
            const title = typeof item.title === "function" ? item.title(context) : item.title || (typeof item.label === "function" ? item.label(context) : item.label) || item.id;
            const label = typeof item.label === "function" ? item.label(context) : item.label || item.id;
            const icon = typeof item.icon === "function" ? item.icon(context) : item.icon;
            return h2("button", {
              key: item.__reactKey || item.key || item.id,
              type: "button",
              className: C + "-btn",
              title,
              "aria-label": title,
              "aria-pressed": active ? "true" : "false",
              "data-active": active ? "true" : "false",
              onClick: () => {
                if (active) {
                  setActiveViewId(null);
                  return;
                }
                try {
                  if (typeof item.enter === "function") item.enter(context);
                  hostClearError(item.owner || "page");
                  setActiveViewId(item.id);
                } catch (error) {
                  hostReportError(item.owner || "page", error);
                }
              }
            }, icon != null ? icon : null, h2("span", { className: C + "-btn-label" }, label));
          });
          const toolbar = viewActive ? null : h2(
            "div",
            { className: C + "-toolbar" },
            viewModeButtons,
            pluginUi.toolbar.map((item) => renderPluginAction(item, C + "-btn", itemContext)),
            props.hidePluginUi ? null : h2("button", {
              type: "button",
              className: C + "-btn",
              title: t("plugins"),
              "aria-label": t("plugins"),
              "aria-expanded": pluginsOpen ? "true" : "false",
              "data-active": pluginsOpen ? "true" : "false",
              onClick: () => setPluginsOpen((value) => !value)
            }, t("plugins")),
            tree ? h2(
              "span",
              { className: C + "-stat" },
              tree.nodes.length + " " + t("nodes") + (size == null ? "" : " · " + (size / 1024).toFixed(1) + " KB")
            ) : null
          );
          let panel;
          if (text == null || !text.trim()) {
            panel = h2("div", { className: C + "-empty" }, t("empty"));
          } else if (parsed && !parsed.ok) {
            let excerpt = null;
            if (parsed.at) {
              const lines = text.split("\n");
              const lineText = lines[parsed.at.line - 1] || "";
              const indent = Math.max(0, parsed.at.column - 1);
              const shown = lineText.length > 160 ? lineText.slice(0, 160) + "…" : lineText;
              excerpt = h2("pre", { className: C + "-state-code" }, shown + "\n" + " ".repeat(Math.min(indent, shown.length)) + "^");
            }
            panel = h2(
              "div",
              { className: C + "-state" },
              h2("div", { className: C + "-state-title" }, t("invalid")),
              h2("div", { className: C + "-state-msg" }, parsed.message),
              parsed.at ? h2(
                "div",
                { className: C + "-state-at" },
                t("line") + " " + parsed.at.line + " · " + t("column") + " " + parsed.at.column
              ) : null,
              excerpt,
              h2("div", { className: C + "-state-hint" }, t("hint"))
            );
          } else if (!tree) {
            panel = h2("div", { className: C + "-empty" }, t("empty"));
          } else if (activeViewEntry) {
            try {
              panel = typeof activeViewEntry.render === "function" ? activeViewEntry.render(viewContext) : null;
            } catch (error) {
              hostReportError(activeViewEntry.owner || "page", error);
              panel = h2("div", { className: C + "-empty" }, error && error.message ? String(error.message) : "plugin error");
            }
          } else {
            const total = rows.length;
            const start = Math.max(0, Math.min(range.start, Math.max(0, total - 1)));
            const end = Math.max(start, Math.min(range.end, total));
            const shown = rows.slice(start, end);
            const children = shown.map((node) => node.isClose ? h2(CloseRow, { key: node.id, node }) : h2(Row, {
              key: node.id,
              node,
              open: effectiveOpen ? effectiveOpen.has(node.id) : expansion.userExpanded.has(node.id),
              matched: matches ? matches.has(node.id) : false,
              activeMatch: filterActiveId !== null && node.id === filterActiveId,
              selected: node.id === selected,
              onToggle: toggle,
              onSelect: setSelected,
              rowActions: pluginUi.rowActions,
              t,
              onError: hostReportError,
              onClearError: hostClearError,
              comma: node.parentId >= 0 && tree.nodes[node.parentId] ? tree.nodes[node.parentId].childIds[tree.nodes[node.parentId].childIds.length - 1] !== node.id : false
            }));
            panel = h2("div", {
              className: C + "-scroll",
              ref: attachScroll,
              role: "tree",
              "aria-label": t("title"),
              tabIndex: 0,
              onScroll: scheduleScroll
            }, noMatch ? h2("div", { className: C + "-empty" }, pluginFilter && pluginFilter.emptyText || t("noMatch")) : [
              start > 0 ? h2("div", { key: "pad-top", className: C + "-pad", style: { height: offsets[start] + "px" } }) : null,
              children,
              end < total ? h2("div", { key: "pad-bottom", className: C + "-pad", style: { height: offsets[total] - offsets[end] + "px" } }) : null
            ]);
          }
          const pluginPanel = !props.hidePluginUi && pluginsOpen ? h2(PluginManagerPanel, { t, errors: pluginHost ? pluginHost.errors : null, onClose: () => setPluginsOpen(false) }) : null;
          const pluginFallbackBar = viewActive && !props.hidePluginUi ? h2(
            "div",
            { className: C + "-pluginbar" },
            h2("button", {
              type: "button",
              className: C + "-btn",
              title: t("plugins"),
              "aria-label": t("plugins"),
              "aria-expanded": pluginsOpen ? "true" : "false",
              "data-active": pluginsOpen ? "true" : "false",
              onClick: () => setPluginsOpen((value) => !value)
            }, t("plugins"))
          ) : null;
          return h2(
            "div",
            {
              className: C,
              "data-json-tree": "true",
              onKeyDown: (event) => {
                if (!event || event.defaultPrevented) return;
                const key = String(event.key || "").toLowerCase();
                for (const item of viewActive ? [] : pluginUi.keybindings) {
                  if (!item || String(item.key || "").toLowerCase() !== key) continue;
                  if (!!item.ctrl !== !!(event.ctrlKey || event.metaKey)) continue;
                  if (!!item.alt !== !!event.altKey) continue;
                  if (!!item.shift !== !!event.shiftKey) continue;
                  try {
                    const result = typeof item.handler === "function" ? item.handler(item.core, event) : void 0;
                    hostClearError(item.owner || "page");
                    if (result !== false && typeof event.preventDefault === "function") event.preventDefault();
                  } catch (error) {
                    hostReportError(item.owner || "page", error);
                  }
                  break;
                }
              }
            },
            props.styleOwnedByParent ? null : h2(
              "style",
              null,
              CSS + (pluginUi.styles && pluginUi.styles.length ? "\n" + pluginUi.styles.map((item) => item.css || "").join("\n") : "")
            ),
            pluginPanel,
            pluginFallbackBar,
            toolbar,
            pluginPanels,
            panel,
            crumbs
          );
        }
        function JsonTreeBodyStandalone(props) {
          const liveRef = useRef(null);
          const host = usePluginHost(liveRef);
          return h2(JsonTreeBodyCore, Object.assign({}, props, {
            pluginHost: host,
            pluginLiveRef: liveRef
          }));
        }
        function JsonTreeBody(props) {
          return props && props.pluginHost ? h2(JsonTreeBodyCore, props) : h2(JsonTreeBodyStandalone, props);
        }
        let translate = null;
        const titleText = () => {
          if (typeof translate === "function") {
            const value = translate("title");
            if (typeof value === "string" && value !== "title") return value;
          }
          return EN.title;
        };
        const MODE_STORE = /* @__PURE__ */ new Map();
        const modeKeyOf = (props) => {
          const scope = props && props.scope ? props.scope : {};
          return String(scope.sessionId || "") + "\0" + String(props && props.path || "");
        };
        function SidebarJsonViewer(props) {
          const t = useCallback((key) => resolveText(translate, key), []);
          const modeKey = modeKeyOf(props);
          const liveRef = useRef(null);
          const pluginHost = usePluginHost(liveRef);
          const pluginUi = pluginHost.ui;
          const hostReportError = useCallback((owner, error) => {
            if (pluginHost && typeof pluginHost.reportError === "function") {
              pluginHost.reportError(owner || "page", error);
            } else {
              reportPluginError(owner || "page", error);
              if (typeof setTimeout === "function") setTimeout(() => notifyPluginChange("errors"), 0);
            }
          }, [pluginHost]);
          const hostClearError = useCallback((owner) => {
            if (pluginHost && typeof pluginHost.clearError === "function") pluginHost.clearError(owner || "page");
            else clearPluginError(owner);
          }, [pluginHost]);
          const [mode, setModeState] = useState(() => MODE_STORE.get(modeKey) || "tree");
          const [sourceLine, setSourceLine] = useState(void 0);
          const setMode = useCallback((next) => {
            if (next !== "tree") {
              const entry = pluginUi.modes.find((item) => item.id === next);
              if (!entry || !pluginViewModeAvailable(entry, hostReportError)) return;
            }
            MODE_STORE.set(modeKey, next);
            setModeState(next);
          }, [modeKey, pluginUi.modes, hostReportError]);
          useEffect(() => {
            const stored = MODE_STORE.get(modeKey);
            setModeState(typeof stored === "string" && stored ? stored : "tree");
            setSourceLine(void 0);
          }, [modeKey]);
          const activeModeEntry = mode !== "tree" ? pluginUi.modes.find((entry) => entry.id === mode && pluginViewModeAvailable(entry, hostReportError)) || null : null;
          useEffect(() => {
            if (mode === "tree" || activeModeEntry) return;
            if (pluginHost.ready) setModeState("tree");
          }, [mode, activeModeEntry, pluginHost.ready]);
          const [saved, setSaved] = useState({ key: null, text: null, mtime: void 0 });
          const prevContent = useRef(props.content);
          useEffect(() => {
            if (prevContent.current !== props.content) {
              prevContent.current = props.content;
              setSaved((current) => current.key === modeKey && current.text === props.content ? current : { key: null, text: null, mtime: void 0 });
            }
          }, [props.content, modeKey]);
          const hasSaved = saved.key === modeKey && typeof saved.text === "string";
          const onSourceSaved = useCallback((text, mtimeMs) => {
            setSaved({ key: modeKey, text, mtime: mtimeMs });
          }, [modeKey]);
          const effectiveText = hasSaved ? saved.text : typeof props.content === "string" ? props.content : null;
          const effectiveMtime = hasSaved && saved.mtime !== void 0 ? saved.mtime : props.mtimeMs;
          const sourceModeAvailable = pluginUi.modes.some((entry) => entry.id === "source" && pluginViewModeAvailable(entry, hostReportError));
          const onLocateSource = useCallback((line, column) => {
            setSourceLine({ line, column });
            if (sourceModeAvailable) setMode("source");
          }, [setMode, sourceModeAvailable]);
          const [pluginsOpen, setPluginsOpen] = useState(false);
          const treeView = h2(JsonTreeBodyCore, {
            text: effectiveText,
            path: props.path,
            size: props.size,
            scope: props.scope,
            mtimeMs: effectiveMtime,
            onReload: props.onReload,
            onLocateSource: sourceModeAvailable ? onLocateSource : void 0,
            hidePluginUi: true,
            styleOwnedByParent: true,
            t,
            pluginHost,
            pluginLiveRef: liveRef
          });
          const modeContextFor = (entry) => ({
            t,
            core: entry.core,
            sidebarProps: props,
            text: effectiveText,
            mtimeMs: effectiveMtime,
            onSourceSaved,
            line: sourceLine ? sourceLine.line : void 0,
            onLineConsumed: () => setSourceLine(void 0),
            clearSourceLine: () => setSourceLine(void 0),
            exit: () => setMode("tree"),
            onError: hostReportError,
            onClearError: hostClearError
          });
          let modeContent = treeView;
          if (activeModeEntry) {
            try {
              const rendered = typeof activeModeEntry.render === "function" ? activeModeEntry.render(modeContextFor(activeModeEntry)) : null;
              if (rendered != null) modeContent = rendered;
            } catch (error) {
              hostReportError(activeModeEntry.owner || "page", error);
              modeContent = treeView;
            }
          }
          return h2(
            "div",
            { className: C + "-root", "data-json-tree-root": "true" },
            h2(
              "style",
              null,
              CSS + (pluginUi.styles && pluginUi.styles.length ? "\n" + pluginUi.styles.map((item) => item.css || "").join("\n") : "")
            ),
            h2(
              "div",
              { className: C + "-modebar" },
              h2("button", {
                type: "button",
                className: C + "-modebtn",
                "data-mode": "tree",
                "data-active": mode === "tree" ? "true" : "false",
                onClick: () => setMode("tree")
              }, t("viewTree")),
              pluginUi.modes.filter((entry) => pluginViewModeAvailable(entry, hostReportError)).map((entry) => {
                const context = modeContextFor(entry);
                const label = typeof entry.label === "function" ? entry.label(context) : entry.label || entry.id;
                const title = typeof entry.title === "function" ? entry.title(context) : entry.title || label;
                const active = mode === entry.id;
                return h2("button", {
                  key: entry.__reactKey || entry.key || entry.id,
                  type: "button",
                  className: C + "-modebtn",
                  "data-mode": entry.id,
                  title,
                  "aria-label": title,
                  "data-active": active ? "true" : "false",
                  onClick: () => {
                    try {
                      if (typeof entry.onSelect === "function") entry.onSelect(context);
                      hostClearError(entry.owner || "page");
                      setMode(entry.id);
                    } catch (error) {
                      hostReportError(entry.owner || "page", error);
                    }
                  }
                }, label);
              }),
              h2("span", { className: C + "-modebar-spacer" }),
              h2("button", {
                type: "button",
                className: C + "-modebtn",
                title: t("plugins"),
                "aria-expanded": pluginsOpen ? "true" : "false",
                "data-active": pluginsOpen ? "true" : "false",
                onClick: () => setPluginsOpen((value) => !value)
              }, t("plugins"))
            ),
            pluginsOpen ? h2(PluginManagerPanel, { t, errors: pluginHost.errors, onClose: () => setPluginsOpen(false) }) : null,
            modeContent
          );
        }
        return {
          inject: ["slots", "locale"],
          apply(ctx) {
            try {
              ctx.effect(() => ctx.locale.register(NS, "en", EN));
              ctx.effect(() => ctx.locale.register(NS, "zh", ZH));
            } catch (error) {
              reportHostError("locale registration failed", error);
            }
            try {
              translate = ctx.locale.bind(NS);
            } catch (error) {
              reportHostError("locale binding failed", error);
            }
            try {
              setLocaleService(ctx.locale);
            } catch (error) {
              reportHostError("locale service setup failed", error);
            }
            const registerPreviews = (service) => {
              const disposers = [];
              try {
                const dispose = service.register({
                  id: DEF_ID,
                  extensions: EXTENSIONS,
                  priority: "extension",
                  title: titleText,
                  loading: "bytes-complete"
                });
                if (typeof dispose === "function") disposers.push(dispose);
              } catch (error) {
                reportHostError("document preview registration skipped", error);
              }
              try {
                const dispose = ctx.slots.inject("sidebar.right.tab.document", () => ctx.slots.register({
                  name: "sidebar.right.tab.document",
                  key: DEF_ID,
                  locale: NS
                }, JsonTreeBody));
                if (typeof dispose === "function") disposers.push(dispose);
              } catch (error) {
                reportHostError("sidebar slot registration skipped", error);
              }
              return () => {
                for (let i = disposers.length - 1; i >= 0; i--) {
                  try {
                    disposers[i]();
                  } catch (error) {
                    reportHostError("document preview disposer failed", error);
                  }
                }
              };
            };
            const registerSidebar = (service) => {
              try {
                const list = service.getFileViewers ? service.getFileViewers() : [];
                if (Array.isArray(list) && list.some((viewer) => viewer && viewer.id === DEF_ID)) {
                  return () => {
                  };
                }
              } catch (error) {
                reportHostError("file viewer listing failed", error);
              }
              try {
                const dispose = service.registerFileViewer({
                  id: DEF_ID,
                  title: titleText,
                  exts: EXTENSIONS,
                  priority: 50,
                  fetchStrategy: "fsRead",
                  component: SidebarJsonViewer
                });
                return typeof dispose === "function" ? dispose : () => {
                };
              } catch (error) {
                reportHostError("file viewer registration failed", error);
                return () => {
                };
              }
            };
            if (typeof ctx.inject === "function") {
              ctx.inject(["documentPreviews"], (scope) => {
                const service = scope && scope.documentPreviews || scope && scope.get && scope.get("documentPreviews");
                if (!service || typeof service.register !== "function") return;
                scope.effect(() => registerPreviews(service));
              });
              ctx.inject(["betterSidebar"], (scope) => {
                const service = scope && scope.betterSidebar || scope && scope.get && scope.get("betterSidebar");
                if (!service || typeof service.registerFileViewer !== "function") return;
                scope.effect(() => registerSidebar(service));
              });
            }
          }
        };
      }

      // src/client/index.js
      function createClient() {
        return createApp();
      }
      return module.exports.createClient();
    },
  });
})();
