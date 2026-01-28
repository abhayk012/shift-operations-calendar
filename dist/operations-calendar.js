import * as l from "react";
import be, { useLayoutEffect as Ai, useState as nr } from "react";
import { ChevronDownIcon as An, CheckIcon as Oi, ChevronUpIcon as Ti, ChevronLeft as Ni, ChevronRight as Ii, Users as ji } from "lucide-react";
import * as Nt from "react-dom";
import ki from "react-dom";
var or = { exports: {} }, ct = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Br;
function Di() {
  if (Br) return ct;
  Br = 1;
  var e = be, t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), n = Object.prototype.hasOwnProperty, o = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, i = { key: !0, ref: !0, __self: !0, __source: !0 };
  function a(s, c, u) {
    var p, d = {}, h = null, g = null;
    u !== void 0 && (h = "" + u), c.key !== void 0 && (h = "" + c.key), c.ref !== void 0 && (g = c.ref);
    for (p in c) n.call(c, p) && !i.hasOwnProperty(p) && (d[p] = c[p]);
    if (s && s.defaultProps) for (p in c = s.defaultProps, c) d[p] === void 0 && (d[p] = c[p]);
    return { $$typeof: t, type: s, key: h, ref: g, props: d, _owner: o.current };
  }
  return ct.Fragment = r, ct.jsx = a, ct.jsxs = a, ct;
}
var ut = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zr;
function Li() {
  return zr || (zr = 1, process.env.NODE_ENV !== "production" && function() {
    var e = be, t = Symbol.for("react.element"), r = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), i = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), u = Symbol.for("react.suspense"), p = Symbol.for("react.suspense_list"), d = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), g = Symbol.for("react.offscreen"), x = Symbol.iterator, f = "@@iterator";
    function y(m) {
      if (m === null || typeof m != "object")
        return null;
      var E = x && m[x] || m[f];
      return typeof E == "function" ? E : null;
    }
    var w = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function v(m) {
      {
        for (var E = arguments.length, A = new Array(E > 1 ? E - 1 : 0), j = 1; j < E; j++)
          A[j - 1] = arguments[j];
        S("error", m, A);
      }
    }
    function S(m, E, A) {
      {
        var j = w.ReactDebugCurrentFrame, q = j.getStackAddendum();
        q !== "" && (E += "%s", A = A.concat([q]));
        var Z = A.map(function(H) {
          return String(H);
        });
        Z.unshift("Warning: " + E), Function.prototype.apply.call(console[m], console, Z);
      }
    }
    var C = !1, P = !1, _ = !1, R = !1, I = !1, $;
    $ = Symbol.for("react.module.reference");
    function k(m) {
      return !!(typeof m == "string" || typeof m == "function" || m === n || m === i || I || m === o || m === u || m === p || R || m === g || C || P || _ || typeof m == "object" && m !== null && (m.$$typeof === h || m.$$typeof === d || m.$$typeof === a || m.$$typeof === s || m.$$typeof === c || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      m.$$typeof === $ || m.getModuleId !== void 0));
    }
    function F(m, E, A) {
      var j = m.displayName;
      if (j)
        return j;
      var q = E.displayName || E.name || "";
      return q !== "" ? A + "(" + q + ")" : A;
    }
    function O(m) {
      return m.displayName || "Context";
    }
    function W(m) {
      if (m == null)
        return null;
      if (typeof m.tag == "number" && v("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof m == "function")
        return m.displayName || m.name || null;
      if (typeof m == "string")
        return m;
      switch (m) {
        case n:
          return "Fragment";
        case r:
          return "Portal";
        case i:
          return "Profiler";
        case o:
          return "StrictMode";
        case u:
          return "Suspense";
        case p:
          return "SuspenseList";
      }
      if (typeof m == "object")
        switch (m.$$typeof) {
          case s:
            var E = m;
            return O(E) + ".Consumer";
          case a:
            var A = m;
            return O(A._context) + ".Provider";
          case c:
            return F(m, m.render, "ForwardRef");
          case d:
            var j = m.displayName || null;
            return j !== null ? j : W(m.type) || "Memo";
          case h: {
            var q = m, Z = q._payload, H = q._init;
            try {
              return W(H(Z));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var D = Object.assign, U = 0, L, V, T, z, te, Q, ke;
    function De() {
    }
    De.__reactDisabledLog = !0;
    function Se() {
      {
        if (U === 0) {
          L = console.log, V = console.info, T = console.warn, z = console.error, te = console.group, Q = console.groupCollapsed, ke = console.groupEnd;
          var m = {
            configurable: !0,
            enumerable: !0,
            value: De,
            writable: !0
          };
          Object.defineProperties(console, {
            info: m,
            log: m,
            warn: m,
            error: m,
            group: m,
            groupCollapsed: m,
            groupEnd: m
          });
        }
        U++;
      }
    }
    function Le() {
      {
        if (U--, U === 0) {
          var m = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: D({}, m, {
              value: L
            }),
            info: D({}, m, {
              value: V
            }),
            warn: D({}, m, {
              value: T
            }),
            error: D({}, m, {
              value: z
            }),
            group: D({}, m, {
              value: te
            }),
            groupCollapsed: D({}, m, {
              value: Q
            }),
            groupEnd: D({}, m, {
              value: ke
            })
          });
        }
        U < 0 && v("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var ve = w.ReactCurrentDispatcher, N;
    function K(m, E, A) {
      {
        if (N === void 0)
          try {
            throw Error();
          } catch (q) {
            var j = q.stack.trim().match(/\n( *(at )?)/);
            N = j && j[1] || "";
          }
        return `
` + N + m;
      }
    }
    var re = !1, G;
    {
      var X = typeof WeakMap == "function" ? WeakMap : Map;
      G = new X();
    }
    function Y(m, E) {
      if (!m || re)
        return "";
      {
        var A = G.get(m);
        if (A !== void 0)
          return A;
      }
      var j;
      re = !0;
      var q = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var Z;
      Z = ve.current, ve.current = null, Se();
      try {
        if (E) {
          var H = function() {
            throw Error();
          };
          if (Object.defineProperty(H.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(H, []);
            } catch (ce) {
              j = ce;
            }
            Reflect.construct(m, [], H);
          } else {
            try {
              H.call();
            } catch (ce) {
              j = ce;
            }
            m.call(H.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (ce) {
            j = ce;
          }
          m();
        }
      } catch (ce) {
        if (ce && j && typeof ce.stack == "string") {
          for (var B = ce.stack.split(`
`), le = j.stack.split(`
`), ee = B.length - 1, ne = le.length - 1; ee >= 1 && ne >= 0 && B[ee] !== le[ne]; )
            ne--;
          for (; ee >= 1 && ne >= 0; ee--, ne--)
            if (B[ee] !== le[ne]) {
              if (ee !== 1 || ne !== 1)
                do
                  if (ee--, ne--, ne < 0 || B[ee] !== le[ne]) {
                    var me = `
` + B[ee].replace(" at new ", " at ");
                    return m.displayName && me.includes("<anonymous>") && (me = me.replace("<anonymous>", m.displayName)), typeof m == "function" && G.set(m, me), me;
                  }
                while (ee >= 1 && ne >= 0);
              break;
            }
        }
      } finally {
        re = !1, ve.current = Z, Le(), Error.prepareStackTrace = q;
      }
      var Ze = m ? m.displayName || m.name : "", Ge = Ze ? K(Ze) : "";
      return typeof m == "function" && G.set(m, Ge), Ge;
    }
    function ae(m, E, A) {
      return Y(m, !1);
    }
    function pe(m) {
      var E = m.prototype;
      return !!(E && E.isReactComponent);
    }
    function Ce(m, E, A) {
      if (m == null)
        return "";
      if (typeof m == "function")
        return Y(m, pe(m));
      if (typeof m == "string")
        return K(m);
      switch (m) {
        case u:
          return K("Suspense");
        case p:
          return K("SuspenseList");
      }
      if (typeof m == "object")
        switch (m.$$typeof) {
          case c:
            return ae(m.render);
          case d:
            return Ce(m.type, E, A);
          case h: {
            var j = m, q = j._payload, Z = j._init;
            try {
              return Ce(Z(q), E, A);
            } catch {
            }
          }
        }
      return "";
    }
    var ge = Object.prototype.hasOwnProperty, Me = {}, vt = w.ReactDebugCurrentFrame;
    function Te(m) {
      if (m) {
        var E = m._owner, A = Ce(m.type, m._source, E ? E.type : null);
        vt.setExtraStackFrame(A);
      } else
        vt.setExtraStackFrame(null);
    }
    function si(m, E, A, j, q) {
      {
        var Z = Function.call.bind(ge);
        for (var H in m)
          if (Z(m, H)) {
            var B = void 0;
            try {
              if (typeof m[H] != "function") {
                var le = Error((j || "React class") + ": " + A + " type `" + H + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof m[H] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw le.name = "Invariant Violation", le;
              }
              B = m[H](E, H, j, A, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (ee) {
              B = ee;
            }
            B && !(B instanceof Error) && (Te(q), v("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", j || "React class", A, H, typeof B), Te(null)), B instanceof Error && !(B.message in Me) && (Me[B.message] = !0, Te(q), v("Failed %s type: %s", A, B.message), Te(null));
          }
      }
    }
    var ai = Array.isArray;
    function Wt(m) {
      return ai(m);
    }
    function li(m) {
      {
        var E = typeof Symbol == "function" && Symbol.toStringTag, A = E && m[Symbol.toStringTag] || m.constructor.name || "Object";
        return A;
      }
    }
    function ci(m) {
      try {
        return Tr(m), !1;
      } catch {
        return !0;
      }
    }
    function Tr(m) {
      return "" + m;
    }
    function Nr(m) {
      if (ci(m))
        return v("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", li(m)), Tr(m);
    }
    var Ir = w.ReactCurrentOwner, ui = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, jr, kr;
    function di(m) {
      if (ge.call(m, "ref")) {
        var E = Object.getOwnPropertyDescriptor(m, "ref").get;
        if (E && E.isReactWarning)
          return !1;
      }
      return m.ref !== void 0;
    }
    function fi(m) {
      if (ge.call(m, "key")) {
        var E = Object.getOwnPropertyDescriptor(m, "key").get;
        if (E && E.isReactWarning)
          return !1;
      }
      return m.key !== void 0;
    }
    function pi(m, E) {
      typeof m.ref == "string" && Ir.current;
    }
    function mi(m, E) {
      {
        var A = function() {
          jr || (jr = !0, v("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", E));
        };
        A.isReactWarning = !0, Object.defineProperty(m, "key", {
          get: A,
          configurable: !0
        });
      }
    }
    function hi(m, E) {
      {
        var A = function() {
          kr || (kr = !0, v("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", E));
        };
        A.isReactWarning = !0, Object.defineProperty(m, "ref", {
          get: A,
          configurable: !0
        });
      }
    }
    var vi = function(m, E, A, j, q, Z, H) {
      var B = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: t,
        // Built-in properties that belong on the element
        type: m,
        key: E,
        ref: A,
        props: H,
        // Record the component responsible for creating this element.
        _owner: Z
      };
      return B._store = {}, Object.defineProperty(B._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(B, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: j
      }), Object.defineProperty(B, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: q
      }), Object.freeze && (Object.freeze(B.props), Object.freeze(B)), B;
    };
    function gi(m, E, A, j, q) {
      {
        var Z, H = {}, B = null, le = null;
        A !== void 0 && (Nr(A), B = "" + A), fi(E) && (Nr(E.key), B = "" + E.key), di(E) && (le = E.ref, pi(E, q));
        for (Z in E)
          ge.call(E, Z) && !ui.hasOwnProperty(Z) && (H[Z] = E[Z]);
        if (m && m.defaultProps) {
          var ee = m.defaultProps;
          for (Z in ee)
            H[Z] === void 0 && (H[Z] = ee[Z]);
        }
        if (B || le) {
          var ne = typeof m == "function" ? m.displayName || m.name || "Unknown" : m;
          B && mi(H, ne), le && hi(H, ne);
        }
        return vi(m, B, le, q, j, Ir.current, H);
      }
    }
    var Vt = w.ReactCurrentOwner, Dr = w.ReactDebugCurrentFrame;
    function qe(m) {
      if (m) {
        var E = m._owner, A = Ce(m.type, m._source, E ? E.type : null);
        Dr.setExtraStackFrame(A);
      } else
        Dr.setExtraStackFrame(null);
    }
    var Bt;
    Bt = !1;
    function zt(m) {
      return typeof m == "object" && m !== null && m.$$typeof === t;
    }
    function Lr() {
      {
        if (Vt.current) {
          var m = W(Vt.current.type);
          if (m)
            return `

Check the render method of \`` + m + "`.";
        }
        return "";
      }
    }
    function yi(m) {
      return "";
    }
    var Mr = {};
    function bi(m) {
      {
        var E = Lr();
        if (!E) {
          var A = typeof m == "string" ? m : m.displayName || m.name;
          A && (E = `

Check the top-level render call using <` + A + ">.");
        }
        return E;
      }
    }
    function $r(m, E) {
      {
        if (!m._store || m._store.validated || m.key != null)
          return;
        m._store.validated = !0;
        var A = bi(E);
        if (Mr[A])
          return;
        Mr[A] = !0;
        var j = "";
        m && m._owner && m._owner !== Vt.current && (j = " It was passed a child from " + W(m._owner.type) + "."), qe(m), v('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', A, j), qe(null);
      }
    }
    function Fr(m, E) {
      {
        if (typeof m != "object")
          return;
        if (Wt(m))
          for (var A = 0; A < m.length; A++) {
            var j = m[A];
            zt(j) && $r(j, E);
          }
        else if (zt(m))
          m._store && (m._store.validated = !0);
        else if (m) {
          var q = y(m);
          if (typeof q == "function" && q !== m.entries)
            for (var Z = q.call(m), H; !(H = Z.next()).done; )
              zt(H.value) && $r(H.value, E);
        }
      }
    }
    function xi(m) {
      {
        var E = m.type;
        if (E == null || typeof E == "string")
          return;
        var A;
        if (typeof E == "function")
          A = E.propTypes;
        else if (typeof E == "object" && (E.$$typeof === c || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        E.$$typeof === d))
          A = E.propTypes;
        else
          return;
        if (A) {
          var j = W(E);
          si(A, m.props, "prop", j, m);
        } else if (E.PropTypes !== void 0 && !Bt) {
          Bt = !0;
          var q = W(E);
          v("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", q || "Unknown");
        }
        typeof E.getDefaultProps == "function" && !E.getDefaultProps.isReactClassApproved && v("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function wi(m) {
      {
        for (var E = Object.keys(m.props), A = 0; A < E.length; A++) {
          var j = E[A];
          if (j !== "children" && j !== "key") {
            qe(m), v("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", j), qe(null);
            break;
          }
        }
        m.ref !== null && (qe(m), v("Invalid attribute `ref` supplied to `React.Fragment`."), qe(null));
      }
    }
    var Wr = {};
    function Vr(m, E, A, j, q, Z) {
      {
        var H = k(m);
        if (!H) {
          var B = "";
          (m === void 0 || typeof m == "object" && m !== null && Object.keys(m).length === 0) && (B += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var le = yi();
          le ? B += le : B += Lr();
          var ee;
          m === null ? ee = "null" : Wt(m) ? ee = "array" : m !== void 0 && m.$$typeof === t ? (ee = "<" + (W(m.type) || "Unknown") + " />", B = " Did you accidentally export a JSX literal instead of a component?") : ee = typeof m, v("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", ee, B);
        }
        var ne = gi(m, E, A, q, Z);
        if (ne == null)
          return ne;
        if (H) {
          var me = E.children;
          if (me !== void 0)
            if (j)
              if (Wt(me)) {
                for (var Ze = 0; Ze < me.length; Ze++)
                  Fr(me[Ze], m);
                Object.freeze && Object.freeze(me);
              } else
                v("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              Fr(me, m);
        }
        if (ge.call(E, "key")) {
          var Ge = W(m), ce = Object.keys(E).filter(function(_i) {
            return _i !== "key";
          }), Ht = ce.length > 0 ? "{key: someKey, " + ce.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!Wr[Ge + Ht]) {
            var Pi = ce.length > 0 ? "{" + ce.join(": ..., ") + ": ...}" : "{}";
            v(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, Ht, Ge, Pi, Ge), Wr[Ge + Ht] = !0;
          }
        }
        return m === n ? wi(ne) : xi(ne), ne;
      }
    }
    function Si(m, E, A) {
      return Vr(m, E, A, !0);
    }
    function Ci(m, E, A) {
      return Vr(m, E, A, !1);
    }
    var Ei = Ci, Ri = Si;
    ut.Fragment = n, ut.jsx = Ei, ut.jsxs = Ri;
  }()), ut;
}
process.env.NODE_ENV === "production" ? or.exports = Di() : or.exports = Li();
var b = or.exports;
function Hr(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
function Ae(...e) {
  return (t) => {
    let r = !1;
    const n = e.map((o) => {
      const i = Hr(o, t);
      return !r && typeof i == "function" && (r = !0), i;
    });
    if (r)
      return () => {
        for (let o = 0; o < n.length; o++) {
          const i = n[o];
          typeof i == "function" ? i() : Hr(e[o], null);
        }
      };
  };
}
function ie(...e) {
  return l.useCallback(Ae(...e), e);
}
var Mi = Symbol.for("react.lazy"), Rt = l[" use ".trim().toString()];
function $i(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
function On(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === Mi && "_payload" in e && $i(e._payload);
}
// @__NO_SIDE_EFFECTS__
function Tn(e) {
  const t = /* @__PURE__ */ Fi(e), r = l.forwardRef((n, o) => {
    let { children: i, ...a } = n;
    On(i) && typeof Rt == "function" && (i = Rt(i._payload));
    const s = l.Children.toArray(i), c = s.find(Vi);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
var Nn = /* @__PURE__ */ Tn("Slot");
// @__NO_SIDE_EFFECTS__
function Fi(e) {
  const t = l.forwardRef((r, n) => {
    let { children: o, ...i } = r;
    if (On(o) && typeof Rt == "function" && (o = Rt(o._payload)), l.isValidElement(o)) {
      const a = zi(o), s = Bi(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ae(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Wi = Symbol("radix.slottable");
function Vi(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Wi;
}
function Bi(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function zi(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
function In(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = In(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function jn() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = In(e)) && (n && (n += " "), n += t);
  return n;
}
const Ur = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Gr = jn, kn = (e, t) => (r) => {
  var n;
  if ((t == null ? void 0 : t.variants) == null) return Gr(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: o, defaultVariants: i } = t, a = Object.keys(o).map((u) => {
    const p = r == null ? void 0 : r[u], d = i == null ? void 0 : i[u];
    if (p === null) return null;
    const h = Ur(p) || Ur(d);
    return o[u][h];
  }), s = r && Object.entries(r).reduce((u, p) => {
    let [d, h] = p;
    return h === void 0 || (u[d] = h), u;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((u, p) => {
    let { class: d, className: h, ...g } = p;
    return Object.entries(g).every((x) => {
      let [f, y] = x;
      return Array.isArray(y) ? y.includes({
        ...i,
        ...s
      }[f]) : {
        ...i,
        ...s
      }[f] === y;
    }) ? [
      ...u,
      d,
      h
    ] : u;
  }, []);
  return Gr(e, a, c, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
}, gr = "-", Hi = (e) => {
  const t = Gi(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = e;
  return {
    getClassGroupId: (a) => {
      const s = a.split(gr);
      return s[0] === "" && s.length !== 1 && s.shift(), Dn(s, t) || Ui(a);
    },
    getConflictingClassGroupIds: (a, s) => {
      const c = r[a] || [];
      return s && n[a] ? [...c, ...n[a]] : c;
    }
  };
}, Dn = (e, t) => {
  var a;
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], n = t.nextPart.get(r), o = n ? Dn(e.slice(1), n) : void 0;
  if (o)
    return o;
  if (t.validators.length === 0)
    return;
  const i = e.join(gr);
  return (a = t.validators.find(({
    validator: s
  }) => s(i))) == null ? void 0 : a.classGroupId;
}, Yr = /^\[(.+)\]$/, Ui = (e) => {
  if (Yr.test(e)) {
    const t = Yr.exec(e)[1], r = t == null ? void 0 : t.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, Gi = (e) => {
  const {
    theme: t,
    prefix: r
  } = e, n = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return Ki(Object.entries(e.classGroups), r).forEach(([i, a]) => {
    ir(a, n, i, t);
  }), n;
}, ir = (e, t, r, n) => {
  e.forEach((o) => {
    if (typeof o == "string") {
      const i = o === "" ? t : Kr(t, o);
      i.classGroupId = r;
      return;
    }
    if (typeof o == "function") {
      if (Yi(o)) {
        ir(o(n), t, r, n);
        return;
      }
      t.validators.push({
        validator: o,
        classGroupId: r
      });
      return;
    }
    Object.entries(o).forEach(([i, a]) => {
      ir(a, Kr(t, i), r, n);
    });
  });
}, Kr = (e, t) => {
  let r = e;
  return t.split(gr).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, Yi = (e) => e.isThemeGetter, Ki = (e, t) => t ? e.map(([r, n]) => {
  const o = n.map((i) => typeof i == "string" ? t + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map(([a, s]) => [t + a, s])) : i);
  return [r, o];
}) : e, Xi = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  const o = (i, a) => {
    r.set(i, a), t++, t > e && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(i) {
      let a = r.get(i);
      if (a !== void 0)
        return a;
      if ((a = n.get(i)) !== void 0)
        return o(i, a), a;
    },
    set(i, a) {
      r.has(i) ? r.set(i, a) : o(i, a);
    }
  };
}, Ln = "!", qi = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, n = t.length === 1, o = t[0], i = t.length, a = (s) => {
    const c = [];
    let u = 0, p = 0, d;
    for (let y = 0; y < s.length; y++) {
      let w = s[y];
      if (u === 0) {
        if (w === o && (n || s.slice(y, y + i) === t)) {
          c.push(s.slice(p, y)), p = y + i;
          continue;
        }
        if (w === "/") {
          d = y;
          continue;
        }
      }
      w === "[" ? u++ : w === "]" && u--;
    }
    const h = c.length === 0 ? s : s.substring(p), g = h.startsWith(Ln), x = g ? h.substring(1) : h, f = d && d > p ? d - p : void 0;
    return {
      modifiers: c,
      hasImportantModifier: g,
      baseClassName: x,
      maybePostfixModifierPosition: f
    };
  };
  return r ? (s) => r({
    className: s,
    parseClassName: a
  }) : a;
}, Zi = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let r = [];
  return e.forEach((n) => {
    n[0] === "[" ? (t.push(...r.sort(), n), r = []) : r.push(n);
  }), t.push(...r.sort()), t;
}, Ji = (e) => ({
  cache: Xi(e.cacheSize),
  parseClassName: qi(e),
  ...Hi(e)
}), Qi = /\s+/, es = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: n,
    getConflictingClassGroupIds: o
  } = t, i = [], a = e.trim().split(Qi);
  let s = "";
  for (let c = a.length - 1; c >= 0; c -= 1) {
    const u = a[c], {
      modifiers: p,
      hasImportantModifier: d,
      baseClassName: h,
      maybePostfixModifierPosition: g
    } = r(u);
    let x = !!g, f = n(x ? h.substring(0, g) : h);
    if (!f) {
      if (!x) {
        s = u + (s.length > 0 ? " " + s : s);
        continue;
      }
      if (f = n(h), !f) {
        s = u + (s.length > 0 ? " " + s : s);
        continue;
      }
      x = !1;
    }
    const y = Zi(p).join(":"), w = d ? y + Ln : y, v = w + f;
    if (i.includes(v))
      continue;
    i.push(v);
    const S = o(f, x);
    for (let C = 0; C < S.length; ++C) {
      const P = S[C];
      i.push(w + P);
    }
    s = u + (s.length > 0 ? " " + s : s);
  }
  return s;
};
function ts() {
  let e = 0, t, r, n = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = Mn(t)) && (n && (n += " "), n += r);
  return n;
}
const Mn = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let n = 0; n < e.length; n++)
    e[n] && (t = Mn(e[n])) && (r && (r += " "), r += t);
  return r;
};
function rs(e, ...t) {
  let r, n, o, i = a;
  function a(c) {
    const u = t.reduce((p, d) => d(p), e());
    return r = Ji(u), n = r.cache.get, o = r.cache.set, i = s, s(c);
  }
  function s(c) {
    const u = n(c);
    if (u)
      return u;
    const p = es(c, r);
    return o(c, p), p;
  }
  return function() {
    return i(ts.apply(null, arguments));
  };
}
const J = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, $n = /^\[(?:([a-z-]+):)?(.+)\]$/i, ns = /^\d+\/\d+$/, os = /* @__PURE__ */ new Set(["px", "full", "screen"]), is = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ss = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, as = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/, ls = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, cs = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Ne = (e) => tt(e) || os.has(e) || ns.test(e), $e = (e) => it(e, "length", gs), tt = (e) => !!e && !Number.isNaN(Number(e)), Ut = (e) => it(e, "number", tt), dt = (e) => !!e && Number.isInteger(Number(e)), us = (e) => e.endsWith("%") && tt(e.slice(0, -1)), M = (e) => $n.test(e), Fe = (e) => is.test(e), ds = /* @__PURE__ */ new Set(["length", "size", "percentage"]), fs = (e) => it(e, ds, Fn), ps = (e) => it(e, "position", Fn), ms = /* @__PURE__ */ new Set(["image", "url"]), hs = (e) => it(e, ms, bs), vs = (e) => it(e, "", ys), ft = () => !0, it = (e, t, r) => {
  const n = $n.exec(e);
  return n ? n[1] ? typeof t == "string" ? n[1] === t : t.has(n[1]) : r(n[2]) : !1;
}, gs = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  ss.test(e) && !as.test(e)
), Fn = () => !1, ys = (e) => ls.test(e), bs = (e) => cs.test(e), xs = () => {
  const e = J("colors"), t = J("spacing"), r = J("blur"), n = J("brightness"), o = J("borderColor"), i = J("borderRadius"), a = J("borderSpacing"), s = J("borderWidth"), c = J("contrast"), u = J("grayscale"), p = J("hueRotate"), d = J("invert"), h = J("gap"), g = J("gradientColorStops"), x = J("gradientColorStopPositions"), f = J("inset"), y = J("margin"), w = J("opacity"), v = J("padding"), S = J("saturate"), C = J("scale"), P = J("sepia"), _ = J("skew"), R = J("space"), I = J("translate"), $ = () => ["auto", "contain", "none"], k = () => ["auto", "hidden", "clip", "visible", "scroll"], F = () => ["auto", M, t], O = () => [M, t], W = () => ["", Ne, $e], D = () => ["auto", tt, M], U = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], L = () => ["solid", "dashed", "dotted", "double", "none"], V = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], T = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], z = () => ["", "0", M], te = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], Q = () => [tt, M];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [ft],
      spacing: [Ne, $e],
      blur: ["none", "", Fe, M],
      brightness: Q(),
      borderColor: [e],
      borderRadius: ["none", "", "full", Fe, M],
      borderSpacing: O(),
      borderWidth: W(),
      contrast: Q(),
      grayscale: z(),
      hueRotate: Q(),
      invert: z(),
      gap: O(),
      gradientColorStops: [e],
      gradientColorStopPositions: [us, $e],
      inset: F(),
      margin: F(),
      opacity: Q(),
      padding: O(),
      saturate: Q(),
      scale: Q(),
      sepia: z(),
      skew: Q(),
      space: O(),
      translate: O()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", M]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Fe]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": te()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": te()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: [...U(), M]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: k()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": k()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": k()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: $()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": $()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": $()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: [f]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [f]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [f]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [f]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [f]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [f]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [f]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [f]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [f]
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: ["auto", dt, M]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: F()
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["wrap", "wrap-reverse", "nowrap"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: ["1", "auto", "initial", "none", M]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: z()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: z()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", dt, M]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [ft]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", dt, M]
        }, M]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": D()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": D()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [ft]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [dt, M]
        }, M]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": D()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": D()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ["auto", "min", "max", "fr", M]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", M]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [h]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [h]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [h]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ...T()]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": ["start", "end", "center", "stretch"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", "start", "end", "center", "stretch"]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...T(), "baseline"]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", "start", "end", "center", "stretch", "baseline"]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": [...T(), "baseline"]
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", "start", "end", "center", "stretch"]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: [v]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [v]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [v]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [v]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [v]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [v]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [v]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [v]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [v]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [y]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [y]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [y]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [y]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [y]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [y]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [y]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [y]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [y]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [R]
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/space
       */
      "space-y": [{
        "space-y": [R]
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-y-reverse": ["space-y-reverse"],
      // Sizing
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", M, t]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [M, t, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [M, t, "none", "full", "min", "max", "fit", "prose", {
          screen: [Fe]
        }, Fe]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [M, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [M, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [M, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [M, t, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", Fe, $e]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Ut]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [ft]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", M]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", tt, Ut]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Ne, M]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", M]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", M]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: [e]
      }],
      /**
       * Placeholder Opacity
       * @see https://tailwindcss.com/docs/placeholder-opacity
       */
      "placeholder-opacity": [{
        "placeholder-opacity": [w]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: [e]
      }],
      /**
       * Text Opacity
       * @see https://tailwindcss.com/docs/text-opacity
       */
      "text-opacity": [{
        "text-opacity": [w]
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...L(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", Ne, $e]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", Ne, M]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: [e]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: O()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", M]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", M]
      }],
      // Backgrounds
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Opacity
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/background-opacity
       */
      "bg-opacity": [{
        "bg-opacity": [w]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: [...U(), ps]
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ["no-repeat", {
          repeat: ["", "x", "y", "round", "space"]
        }]
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ["auto", "cover", "contain", fs]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, hs]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: [e]
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: [x]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [x]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [x]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [g]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [g]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [g]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [i]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [i]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [i]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [i]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [i]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [i]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [i]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [i]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [i]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [i]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [i]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [i]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [i]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [i]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [i]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [s]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [s]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [s]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [s]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [s]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [s]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [s]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [s]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [s]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [w]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...L(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [s]
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y": [{
        "divide-y": [s]
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Divide Opacity
       * @see https://tailwindcss.com/docs/divide-opacity
       */
      "divide-opacity": [{
        "divide-opacity": [w]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: L()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [o]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [o]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [o]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [o]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [o]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [o]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [o]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [o]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [o]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [o]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...L()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Ne, M]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [Ne, $e]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: [e]
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w": [{
        ring: W()
      }],
      /**
       * Ring Width Inset
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/ring-color
       */
      "ring-color": [{
        ring: [e]
      }],
      /**
       * Ring Opacity
       * @see https://tailwindcss.com/docs/ring-opacity
       */
      "ring-opacity": [{
        "ring-opacity": [w]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [Ne, $e]
      }],
      /**
       * Ring Offset Color
       * @see https://tailwindcss.com/docs/ring-offset-color
       */
      "ring-offset-color": [{
        "ring-offset": [e]
      }],
      // Effects
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: ["", "inner", "none", Fe, vs]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [ft]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [w]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...V(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": V()
      }],
      // Filters
      /**
       * Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: ["", "none"]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: [r]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [n]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [c]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", Fe, M]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [u]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [p]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [d]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [S]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [P]
      }],
      /**
       * Backdrop Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": ["", "none"]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": [r]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [n]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [c]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [u]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [p]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [d]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [w]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [S]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [P]
      }],
      // Tables
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": [a]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [a]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [a]
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // Transitions and Animation
      /**
       * Tranisition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", M]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: Q()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", M]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: Q()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", M]
      }],
      // Transforms
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: ["", "gpu", "none"]
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: [C]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [C]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [C]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [dt, M]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [I]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [I]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [_]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [_]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", M]
      }],
      // Interactivity
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: ["auto", e]
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", M]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: [e]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["none", "auto"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "y", "x", ""]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": O()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": O()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": O()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": O()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": O()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": O()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": O()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": O()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": O()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": O()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": O()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": O()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": O()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": O()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": O()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": O()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": O()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": O()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", M]
      }],
      // SVG
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: [e, "none"]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [Ne, $e, Ut]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: [e, "none"]
      }],
      // Accessibility
      /**
       * Screen Readers
       * @see https://tailwindcss.com/docs/screen-readers
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    }
  };
}, ws = /* @__PURE__ */ rs(xs);
function he(...e) {
  return ws(jn(e));
}
const Ss = kn(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-10 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Xr({
  className: e,
  variant: t,
  size: r,
  asChild: n = !1,
  ...o
}) {
  const i = n ? Nn : "button";
  return /* @__PURE__ */ b.jsx(
    i,
    {
      "data-slot": "button",
      className: he(Ss({ variant: t, size: r, className: e })),
      ...o
    }
  );
}
function Cs({ className: e, ...t }) {
  return /* @__PURE__ */ b.jsx(
    "div",
    {
      "data-slot": "card",
      className: he(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        e
      ),
      ...t
    }
  );
}
function Es(e, t = []) {
  let r = [];
  function n(i, a) {
    const s = l.createContext(a);
    s.displayName = i + "Context";
    const c = r.length;
    r = [...r, a];
    const u = (d) => {
      var w;
      const { scope: h, children: g, ...x } = d, f = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || s, y = l.useMemo(() => x, Object.values(x));
      return /* @__PURE__ */ b.jsx(f.Provider, { value: y, children: g });
    };
    u.displayName = i + "Provider";
    function p(d, h) {
      var f;
      const g = ((f = h == null ? void 0 : h[e]) == null ? void 0 : f[c]) || s, x = l.useContext(g);
      if (x) return x;
      if (a !== void 0) return a;
      throw new Error(`\`${d}\` must be used within \`${i}\``);
    }
    return [u, p];
  }
  const o = () => {
    const i = r.map((a) => l.createContext(a));
    return function(s) {
      const c = (s == null ? void 0 : s[e]) || i;
      return l.useMemo(
        () => ({ [`__scope${e}`]: { ...s, [e]: c } }),
        [s, c]
      );
    };
  };
  return o.scopeName = e, [n, Rs(o, ...t)];
}
function Rs(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = () => {
    const n = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(i) {
      const a = n.reduce((s, { useScope: c, scopeName: u }) => {
        const d = c(i)[`__scope${u}`];
        return { ...s, ...d };
      }, {});
      return l.useMemo(() => ({ [`__scope${t.scopeName}`]: a }), [a]);
    };
  };
  return r.scopeName = t.scopeName, r;
}
function Ve(e) {
  const t = l.useRef(e);
  return l.useEffect(() => {
    t.current = e;
  }), l.useMemo(() => (...r) => {
    var n;
    return (n = t.current) == null ? void 0 : n.call(t, ...r);
  }, []);
}
var se = globalThis != null && globalThis.document ? l.useLayoutEffect : () => {
}, Ps = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], yr = Ps.reduce((e, t) => {
  const r = /* @__PURE__ */ Tn(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), sr = { exports: {} }, Gt = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qr;
function _s() {
  if (qr) return Gt;
  qr = 1;
  var e = be;
  function t(d, h) {
    return d === h && (d !== 0 || 1 / d === 1 / h) || d !== d && h !== h;
  }
  var r = typeof Object.is == "function" ? Object.is : t, n = e.useState, o = e.useEffect, i = e.useLayoutEffect, a = e.useDebugValue;
  function s(d, h) {
    var g = h(), x = n({ inst: { value: g, getSnapshot: h } }), f = x[0].inst, y = x[1];
    return i(
      function() {
        f.value = g, f.getSnapshot = h, c(f) && y({ inst: f });
      },
      [d, g, h]
    ), o(
      function() {
        return c(f) && y({ inst: f }), d(function() {
          c(f) && y({ inst: f });
        });
      },
      [d]
    ), a(g), g;
  }
  function c(d) {
    var h = d.getSnapshot;
    d = d.value;
    try {
      var g = h();
      return !r(d, g);
    } catch {
      return !0;
    }
  }
  function u(d, h) {
    return h();
  }
  var p = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? u : s;
  return Gt.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : p, Gt;
}
var Yt = {};
/**
 * @license React
 * use-sync-external-store-shim.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zr;
function As() {
  return Zr || (Zr = 1, process.env.NODE_ENV !== "production" && function() {
    function e(g, x) {
      return g === x && (g !== 0 || 1 / g === 1 / x) || g !== g && x !== x;
    }
    function t(g, x) {
      p || o.startTransition === void 0 || (p = !0, console.error(
        "You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."
      ));
      var f = x();
      if (!d) {
        var y = x();
        i(f, y) || (console.error(
          "The result of getSnapshot should be cached to avoid an infinite loop"
        ), d = !0);
      }
      y = a({
        inst: { value: f, getSnapshot: x }
      });
      var w = y[0].inst, v = y[1];
      return c(
        function() {
          w.value = f, w.getSnapshot = x, r(w) && v({ inst: w });
        },
        [g, f, x]
      ), s(
        function() {
          return r(w) && v({ inst: w }), g(function() {
            r(w) && v({ inst: w });
          });
        },
        [g]
      ), u(f), f;
    }
    function r(g) {
      var x = g.getSnapshot;
      g = g.value;
      try {
        var f = x();
        return !i(g, f);
      } catch {
        return !0;
      }
    }
    function n(g, x) {
      return x();
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var o = be, i = typeof Object.is == "function" ? Object.is : e, a = o.useState, s = o.useEffect, c = o.useLayoutEffect, u = o.useDebugValue, p = !1, d = !1, h = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? n : t;
    Yt.useSyncExternalStore = o.useSyncExternalStore !== void 0 ? o.useSyncExternalStore : h, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  }()), Yt;
}
process.env.NODE_ENV === "production" ? sr.exports = _s() : sr.exports = As();
var Os = sr.exports;
function Ts() {
  return Os.useSyncExternalStore(
    Ns,
    () => !0,
    () => !1
  );
}
function Ns() {
  return () => {
  };
}
var br = "Avatar", [Is] = Es(br), [js, Wn] = Is(br), Vn = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: r, ...n } = e, [o, i] = l.useState("idle");
    return /* @__PURE__ */ b.jsx(
      js,
      {
        scope: r,
        imageLoadingStatus: o,
        onImageLoadingStatusChange: i,
        children: /* @__PURE__ */ b.jsx(yr.span, { ...n, ref: t })
      }
    );
  }
);
Vn.displayName = br;
var Bn = "AvatarImage", zn = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: r, src: n, onLoadingStatusChange: o = () => {
    }, ...i } = e, a = Wn(Bn, r), s = ks(n, i), c = Ve((u) => {
      o(u), a.onImageLoadingStatusChange(u);
    });
    return se(() => {
      s !== "idle" && c(s);
    }, [s, c]), s === "loaded" ? /* @__PURE__ */ b.jsx(yr.img, { ...i, ref: t, src: n }) : null;
  }
);
zn.displayName = Bn;
var Hn = "AvatarFallback", Un = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: r, delayMs: n, ...o } = e, i = Wn(Hn, r), [a, s] = l.useState(n === void 0);
    return l.useEffect(() => {
      if (n !== void 0) {
        const c = window.setTimeout(() => s(!0), n);
        return () => window.clearTimeout(c);
      }
    }, [n]), a && i.imageLoadingStatus !== "loaded" ? /* @__PURE__ */ b.jsx(yr.span, { ...o, ref: t }) : null;
  }
);
Un.displayName = Hn;
function Jr(e, t) {
  return e ? t ? (e.src !== t && (e.src = t), e.complete && e.naturalWidth > 0 ? "loaded" : "loading") : "error" : "idle";
}
function ks(e, { referrerPolicy: t, crossOrigin: r }) {
  const n = Ts(), o = l.useRef(null), i = n ? (o.current || (o.current = new window.Image()), o.current) : null, [a, s] = l.useState(
    () => Jr(i, e)
  );
  return se(() => {
    s(Jr(i, e));
  }, [i, e]), se(() => {
    const c = (d) => () => {
      s(d);
    };
    if (!i) return;
    const u = c("loaded"), p = c("error");
    return i.addEventListener("load", u), i.addEventListener("error", p), t && (i.referrerPolicy = t), typeof r == "string" && (i.crossOrigin = r), () => {
      i.removeEventListener("load", u), i.removeEventListener("error", p);
    };
  }, [i, r, t]), a;
}
var Ds = Vn, Ls = zn, Ms = Un;
function $s({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ b.jsx(
    Ds,
    {
      "data-slot": "avatar",
      className: he(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        e
      ),
      ...t
    }
  );
}
function Fs({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ b.jsx(
    Ls,
    {
      "data-slot": "avatar-image",
      className: he("aspect-square size-full", e),
      ...t
    }
  );
}
function Ws({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ b.jsx(
    Ms,
    {
      "data-slot": "avatar-fallback",
      className: he(
        "bg-muted flex size-full items-center justify-center rounded-full",
        e
      ),
      ...t
    }
  );
}
const Vs = kn(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Qr({
  className: e,
  variant: t,
  asChild: r = !1,
  ...n
}) {
  const o = r ? Nn : "span";
  return /* @__PURE__ */ b.jsx(
    o,
    {
      "data-slot": "badge",
      className: he(Vs({ variant: t }), e),
      ...n
    }
  );
}
function en(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
function oe(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return function(o) {
    if (e == null || e(o), r === !1 || !o.defaultPrevented)
      return t == null ? void 0 : t(o);
  };
}
function Bs(e, t = []) {
  let r = [];
  function n(i, a) {
    const s = l.createContext(a), c = r.length;
    r = [...r, a];
    const u = (d) => {
      var w;
      const { scope: h, children: g, ...x } = d, f = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || s, y = l.useMemo(() => x, Object.values(x));
      return /* @__PURE__ */ b.jsx(f.Provider, { value: y, children: g });
    };
    u.displayName = i + "Provider";
    function p(d, h) {
      var f;
      const g = ((f = h == null ? void 0 : h[e]) == null ? void 0 : f[c]) || s, x = l.useContext(g);
      if (x) return x;
      if (a !== void 0) return a;
      throw new Error(`\`${d}\` must be used within \`${i}\``);
    }
    return [u, p];
  }
  const o = () => {
    const i = r.map((a) => l.createContext(a));
    return function(s) {
      const c = (s == null ? void 0 : s[e]) || i;
      return l.useMemo(
        () => ({ [`__scope${e}`]: { ...s, [e]: c } }),
        [s, c]
      );
    };
  };
  return o.scopeName = e, [n, zs(o, ...t)];
}
function zs(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = () => {
    const n = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(i) {
      const a = n.reduce((s, { useScope: c, scopeName: u }) => {
        const d = c(i)[`__scope${u}`];
        return { ...s, ...d };
      }, {});
      return l.useMemo(() => ({ [`__scope${t.scopeName}`]: a }), [a]);
    };
  };
  return r.scopeName = t.scopeName, r;
}
// @__NO_SIDE_EFFECTS__
function tn(e) {
  const t = /* @__PURE__ */ Hs(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(Gs);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Hs(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = Ks(o), s = Ys(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ae(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Us = Symbol("radix.slottable");
function Gs(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Us;
}
function Ys(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function Ks(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
function Xs(e) {
  const t = e + "CollectionProvider", [r, n] = Bs(t), [o, i] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), a = (f) => {
    const { scope: y, children: w } = f, v = be.useRef(null), S = be.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ b.jsx(o, { scope: y, itemMap: S, collectionRef: v, children: w });
  };
  a.displayName = t;
  const s = e + "CollectionSlot", c = /* @__PURE__ */ tn(s), u = be.forwardRef(
    (f, y) => {
      const { scope: w, children: v } = f, S = i(s, w), C = ie(y, S.collectionRef);
      return /* @__PURE__ */ b.jsx(c, { ref: C, children: v });
    }
  );
  u.displayName = s;
  const p = e + "CollectionItemSlot", d = "data-radix-collection-item", h = /* @__PURE__ */ tn(p), g = be.forwardRef(
    (f, y) => {
      const { scope: w, children: v, ...S } = f, C = be.useRef(null), P = ie(y, C), _ = i(p, w);
      return be.useEffect(() => (_.itemMap.set(C, { ref: C, ...S }), () => void _.itemMap.delete(C))), /* @__PURE__ */ b.jsx(h, { [d]: "", ref: P, children: v });
    }
  );
  g.displayName = p;
  function x(f) {
    const y = i(e + "CollectionConsumer", f);
    return be.useCallback(() => {
      const v = y.collectionRef.current;
      if (!v) return [];
      const S = Array.from(v.querySelectorAll(`[${d}]`));
      return Array.from(y.itemMap.values()).sort(
        (_, R) => S.indexOf(_.ref.current) - S.indexOf(R.ref.current)
      );
    }, [y.collectionRef, y.itemMap]);
  }
  return [
    { Provider: a, Slot: u, ItemSlot: g },
    x,
    n
  ];
}
function qs(e, t = []) {
  let r = [];
  function n(i, a) {
    const s = l.createContext(a), c = r.length;
    r = [...r, a];
    const u = (d) => {
      var w;
      const { scope: h, children: g, ...x } = d, f = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || s, y = l.useMemo(() => x, Object.values(x));
      return /* @__PURE__ */ b.jsx(f.Provider, { value: y, children: g });
    };
    u.displayName = i + "Provider";
    function p(d, h) {
      var f;
      const g = ((f = h == null ? void 0 : h[e]) == null ? void 0 : f[c]) || s, x = l.useContext(g);
      if (x) return x;
      if (a !== void 0) return a;
      throw new Error(`\`${d}\` must be used within \`${i}\``);
    }
    return [u, p];
  }
  const o = () => {
    const i = r.map((a) => l.createContext(a));
    return function(s) {
      const c = (s == null ? void 0 : s[e]) || i;
      return l.useMemo(
        () => ({ [`__scope${e}`]: { ...s, [e]: c } }),
        [s, c]
      );
    };
  };
  return o.scopeName = e, [n, Zs(o, ...t)];
}
function Zs(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = () => {
    const n = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(i) {
      const a = n.reduce((s, { useScope: c, scopeName: u }) => {
        const d = c(i)[`__scope${u}`];
        return { ...s, ...d };
      }, {});
      return l.useMemo(() => ({ [`__scope${t.scopeName}`]: a }), [a]);
    };
  };
  return r.scopeName = t.scopeName, r;
}
var Js = l.createContext(void 0);
function Qs(e) {
  const t = l.useContext(Js);
  return e || t || "ltr";
}
// @__NO_SIDE_EFFECTS__
function ea(e) {
  const t = /* @__PURE__ */ ta(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(na);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function ta(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = ia(o), s = oa(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ae(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var ra = Symbol("radix.slottable");
function na(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === ra;
}
function oa(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function ia(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var sa = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Gn = sa.reduce((e, t) => {
  const r = /* @__PURE__ */ ea(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {});
function aa(e, t) {
  e && Nt.flushSync(() => e.dispatchEvent(t));
}
function la(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Ve(e);
  l.useEffect(() => {
    const n = (o) => {
      o.key === "Escape" && r(o);
    };
    return t.addEventListener("keydown", n, { capture: !0 }), () => t.removeEventListener("keydown", n, { capture: !0 });
  }, [r, t]);
}
var ca = "DismissableLayer", ar = "dismissableLayer.update", ua = "dismissableLayer.pointerDownOutside", da = "dismissableLayer.focusOutside", rn, Yn = l.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), Kn = l.forwardRef(
  (e, t) => {
    const {
      disableOutsidePointerEvents: r = !1,
      onEscapeKeyDown: n,
      onPointerDownOutside: o,
      onFocusOutside: i,
      onInteractOutside: a,
      onDismiss: s,
      ...c
    } = e, u = l.useContext(Yn), [p, d] = l.useState(null), h = (p == null ? void 0 : p.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, g] = l.useState({}), x = ie(t, (R) => d(R)), f = Array.from(u.layers), [y] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1), w = f.indexOf(y), v = p ? f.indexOf(p) : -1, S = u.layersWithOutsidePointerEventsDisabled.size > 0, C = v >= w, P = ma((R) => {
      const I = R.target, $ = [...u.branches].some((k) => k.contains(I));
      !C || $ || (o == null || o(R), a == null || a(R), R.defaultPrevented || s == null || s());
    }, h), _ = ha((R) => {
      const I = R.target;
      [...u.branches].some((k) => k.contains(I)) || (i == null || i(R), a == null || a(R), R.defaultPrevented || s == null || s());
    }, h);
    return la((R) => {
      v === u.layers.size - 1 && (n == null || n(R), !R.defaultPrevented && s && (R.preventDefault(), s()));
    }, h), l.useEffect(() => {
      if (p)
        return r && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (rn = h.body.style.pointerEvents, h.body.style.pointerEvents = "none"), u.layersWithOutsidePointerEventsDisabled.add(p)), u.layers.add(p), nn(), () => {
          r && u.layersWithOutsidePointerEventsDisabled.size === 1 && (h.body.style.pointerEvents = rn);
        };
    }, [p, h, r, u]), l.useEffect(() => () => {
      p && (u.layers.delete(p), u.layersWithOutsidePointerEventsDisabled.delete(p), nn());
    }, [p, u]), l.useEffect(() => {
      const R = () => g({});
      return document.addEventListener(ar, R), () => document.removeEventListener(ar, R);
    }, []), /* @__PURE__ */ b.jsx(
      Gn.div,
      {
        ...c,
        ref: x,
        style: {
          pointerEvents: S ? C ? "auto" : "none" : void 0,
          ...e.style
        },
        onFocusCapture: oe(e.onFocusCapture, _.onFocusCapture),
        onBlurCapture: oe(e.onBlurCapture, _.onBlurCapture),
        onPointerDownCapture: oe(
          e.onPointerDownCapture,
          P.onPointerDownCapture
        )
      }
    );
  }
);
Kn.displayName = ca;
var fa = "DismissableLayerBranch", pa = l.forwardRef((e, t) => {
  const r = l.useContext(Yn), n = l.useRef(null), o = ie(t, n);
  return l.useEffect(() => {
    const i = n.current;
    if (i)
      return r.branches.add(i), () => {
        r.branches.delete(i);
      };
  }, [r.branches]), /* @__PURE__ */ b.jsx(Gn.div, { ...e, ref: o });
});
pa.displayName = fa;
function ma(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Ve(e), n = l.useRef(!1), o = l.useRef(() => {
  });
  return l.useEffect(() => {
    const i = (s) => {
      if (s.target && !n.current) {
        let c = function() {
          Xn(
            ua,
            r,
            u,
            { discrete: !0 }
          );
        };
        const u = { originalEvent: s };
        s.pointerType === "touch" ? (t.removeEventListener("click", o.current), o.current = c, t.addEventListener("click", o.current, { once: !0 })) : c();
      } else
        t.removeEventListener("click", o.current);
      n.current = !1;
    }, a = window.setTimeout(() => {
      t.addEventListener("pointerdown", i);
    }, 0);
    return () => {
      window.clearTimeout(a), t.removeEventListener("pointerdown", i), t.removeEventListener("click", o.current);
    };
  }, [t, r]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => n.current = !0
  };
}
function ha(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Ve(e), n = l.useRef(!1);
  return l.useEffect(() => {
    const o = (i) => {
      i.target && !n.current && Xn(da, r, { originalEvent: i }, {
        discrete: !1
      });
    };
    return t.addEventListener("focusin", o), () => t.removeEventListener("focusin", o);
  }, [t, r]), {
    onFocusCapture: () => n.current = !0,
    onBlurCapture: () => n.current = !1
  };
}
function nn() {
  const e = new CustomEvent(ar);
  document.dispatchEvent(e);
}
function Xn(e, t, r, { discrete: n }) {
  const o = r.originalEvent.target, i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && o.addEventListener(e, t, { once: !0 }), n ? aa(o, i) : o.dispatchEvent(i);
}
var Kt = 0;
function va() {
  l.useEffect(() => {
    const e = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", e[0] ?? on()), document.body.insertAdjacentElement("beforeend", e[1] ?? on()), Kt++, () => {
      Kt === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((t) => t.remove()), Kt--;
    };
  }, []);
}
function on() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
// @__NO_SIDE_EFFECTS__
function ga(e) {
  const t = /* @__PURE__ */ ya(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(xa);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function ya(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = Sa(o), s = wa(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ae(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var ba = Symbol("radix.slottable");
function xa(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === ba;
}
function wa(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function Sa(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var Ca = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Ea = Ca.reduce((e, t) => {
  const r = /* @__PURE__ */ ga(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), Xt = "focusScope.autoFocusOnMount", qt = "focusScope.autoFocusOnUnmount", sn = { bubbles: !1, cancelable: !0 }, Ra = "FocusScope", qn = l.forwardRef((e, t) => {
  const {
    loop: r = !1,
    trapped: n = !1,
    onMountAutoFocus: o,
    onUnmountAutoFocus: i,
    ...a
  } = e, [s, c] = l.useState(null), u = Ve(o), p = Ve(i), d = l.useRef(null), h = ie(t, (f) => c(f)), g = l.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  l.useEffect(() => {
    if (n) {
      let f = function(S) {
        if (g.paused || !s) return;
        const C = S.target;
        s.contains(C) ? d.current = C : We(d.current, { select: !0 });
      }, y = function(S) {
        if (g.paused || !s) return;
        const C = S.relatedTarget;
        C !== null && (s.contains(C) || We(d.current, { select: !0 }));
      }, w = function(S) {
        if (document.activeElement === document.body)
          for (const P of S)
            P.removedNodes.length > 0 && We(s);
      };
      document.addEventListener("focusin", f), document.addEventListener("focusout", y);
      const v = new MutationObserver(w);
      return s && v.observe(s, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", f), document.removeEventListener("focusout", y), v.disconnect();
      };
    }
  }, [n, s, g.paused]), l.useEffect(() => {
    if (s) {
      ln.add(g);
      const f = document.activeElement;
      if (!s.contains(f)) {
        const w = new CustomEvent(Xt, sn);
        s.addEventListener(Xt, u), s.dispatchEvent(w), w.defaultPrevented || (Pa(Na(Zn(s)), { select: !0 }), document.activeElement === f && We(s));
      }
      return () => {
        s.removeEventListener(Xt, u), setTimeout(() => {
          const w = new CustomEvent(qt, sn);
          s.addEventListener(qt, p), s.dispatchEvent(w), w.defaultPrevented || We(f ?? document.body, { select: !0 }), s.removeEventListener(qt, p), ln.remove(g);
        }, 0);
      };
    }
  }, [s, u, p, g]);
  const x = l.useCallback(
    (f) => {
      if (!r && !n || g.paused) return;
      const y = f.key === "Tab" && !f.altKey && !f.ctrlKey && !f.metaKey, w = document.activeElement;
      if (y && w) {
        const v = f.currentTarget, [S, C] = _a(v);
        S && C ? !f.shiftKey && w === C ? (f.preventDefault(), r && We(S, { select: !0 })) : f.shiftKey && w === S && (f.preventDefault(), r && We(C, { select: !0 })) : w === v && f.preventDefault();
      }
    },
    [r, n, g.paused]
  );
  return /* @__PURE__ */ b.jsx(Ea.div, { tabIndex: -1, ...a, ref: h, onKeyDown: x });
});
qn.displayName = Ra;
function Pa(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const n of e)
    if (We(n, { select: t }), document.activeElement !== r) return;
}
function _a(e) {
  const t = Zn(e), r = an(t, e), n = an(t.reverse(), e);
  return [r, n];
}
function Zn(e) {
  const t = [], r = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (n) => {
      const o = n.tagName === "INPUT" && n.type === "hidden";
      return n.disabled || n.hidden || o ? NodeFilter.FILTER_SKIP : n.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; r.nextNode(); ) t.push(r.currentNode);
  return t;
}
function an(e, t) {
  for (const r of e)
    if (!Aa(r, { upTo: t })) return r;
}
function Aa(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Oa(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function We(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const r = document.activeElement;
    e.focus({ preventScroll: !0 }), e !== r && Oa(e) && t && e.select();
  }
}
var ln = Ta();
function Ta() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), e = cn(e, t), e.unshift(t);
    },
    remove(t) {
      var r;
      e = cn(e, t), (r = e[0]) == null || r.resume();
    }
  };
}
function cn(e, t) {
  const r = [...e], n = r.indexOf(t);
  return n !== -1 && r.splice(n, 1), r;
}
function Na(e) {
  return e.filter((t) => t.tagName !== "A");
}
var Ia = l[" useId ".trim().toString()] || (() => {
}), ja = 0;
function xr(e) {
  const [t, r] = l.useState(Ia());
  return se(() => {
    r((n) => n ?? String(ja++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
const ka = ["top", "right", "bottom", "left"], Be = Math.min, ue = Math.max, Pt = Math.round, gt = Math.floor, Pe = (e) => ({
  x: e,
  y: e
}), Da = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
}, La = {
  start: "end",
  end: "start"
};
function lr(e, t, r) {
  return ue(e, Be(t, r));
}
function Ie(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function je(e) {
  return e.split("-")[0];
}
function st(e) {
  return e.split("-")[1];
}
function wr(e) {
  return e === "x" ? "y" : "x";
}
function Sr(e) {
  return e === "y" ? "height" : "width";
}
const Ma = /* @__PURE__ */ new Set(["top", "bottom"]);
function Re(e) {
  return Ma.has(je(e)) ? "y" : "x";
}
function Cr(e) {
  return wr(Re(e));
}
function $a(e, t, r) {
  r === void 0 && (r = !1);
  const n = st(e), o = Cr(e), i = Sr(o);
  let a = o === "x" ? n === (r ? "end" : "start") ? "right" : "left" : n === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (a = _t(a)), [a, _t(a)];
}
function Fa(e) {
  const t = _t(e);
  return [cr(e), t, cr(t)];
}
function cr(e) {
  return e.replace(/start|end/g, (t) => La[t]);
}
const un = ["left", "right"], dn = ["right", "left"], Wa = ["top", "bottom"], Va = ["bottom", "top"];
function Ba(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? dn : un : t ? un : dn;
    case "left":
    case "right":
      return t ? Wa : Va;
    default:
      return [];
  }
}
function za(e, t, r, n) {
  const o = st(e);
  let i = Ba(je(e), r === "start", n);
  return o && (i = i.map((a) => a + "-" + o), t && (i = i.concat(i.map(cr)))), i;
}
function _t(e) {
  return e.replace(/left|right|bottom|top/g, (t) => Da[t]);
}
function Ha(e) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...e
  };
}
function Jn(e) {
  return typeof e != "number" ? Ha(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function At(e) {
  const {
    x: t,
    y: r,
    width: n,
    height: o
  } = e;
  return {
    width: n,
    height: o,
    top: r,
    left: t,
    right: t + n,
    bottom: r + o,
    x: t,
    y: r
  };
}
function fn(e, t, r) {
  let {
    reference: n,
    floating: o
  } = e;
  const i = Re(t), a = Cr(t), s = Sr(a), c = je(t), u = i === "y", p = n.x + n.width / 2 - o.width / 2, d = n.y + n.height / 2 - o.height / 2, h = n[s] / 2 - o[s] / 2;
  let g;
  switch (c) {
    case "top":
      g = {
        x: p,
        y: n.y - o.height
      };
      break;
    case "bottom":
      g = {
        x: p,
        y: n.y + n.height
      };
      break;
    case "right":
      g = {
        x: n.x + n.width,
        y: d
      };
      break;
    case "left":
      g = {
        x: n.x - o.width,
        y: d
      };
      break;
    default:
      g = {
        x: n.x,
        y: n.y
      };
  }
  switch (st(t)) {
    case "start":
      g[a] -= h * (r && u ? -1 : 1);
      break;
    case "end":
      g[a] += h * (r && u ? -1 : 1);
      break;
  }
  return g;
}
async function Ua(e, t) {
  var r;
  t === void 0 && (t = {});
  const {
    x: n,
    y: o,
    platform: i,
    rects: a,
    elements: s,
    strategy: c
  } = e, {
    boundary: u = "clippingAncestors",
    rootBoundary: p = "viewport",
    elementContext: d = "floating",
    altBoundary: h = !1,
    padding: g = 0
  } = Ie(t, e), x = Jn(g), y = s[h ? d === "floating" ? "reference" : "floating" : d], w = At(await i.getClippingRect({
    element: (r = await (i.isElement == null ? void 0 : i.isElement(y))) == null || r ? y : y.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(s.floating)),
    boundary: u,
    rootBoundary: p,
    strategy: c
  })), v = d === "floating" ? {
    x: n,
    y: o,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, S = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(s.floating)), C = await (i.isElement == null ? void 0 : i.isElement(S)) ? await (i.getScale == null ? void 0 : i.getScale(S)) || {
    x: 1,
    y: 1
  } : {
    x: 1,
    y: 1
  }, P = At(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: s,
    rect: v,
    offsetParent: S,
    strategy: c
  }) : v);
  return {
    top: (w.top - P.top + x.top) / C.y,
    bottom: (P.bottom - w.bottom + x.bottom) / C.y,
    left: (w.left - P.left + x.left) / C.x,
    right: (P.right - w.right + x.right) / C.x
  };
}
const Ga = async (e, t, r) => {
  const {
    placement: n = "bottom",
    strategy: o = "absolute",
    middleware: i = [],
    platform: a
  } = r, s = i.filter(Boolean), c = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: p,
    y: d
  } = fn(u, n, c), h = n, g = {}, x = 0;
  for (let y = 0; y < s.length; y++) {
    var f;
    const {
      name: w,
      fn: v
    } = s[y], {
      x: S,
      y: C,
      data: P,
      reset: _
    } = await v({
      x: p,
      y: d,
      initialPlacement: n,
      placement: h,
      strategy: o,
      middlewareData: g,
      rects: u,
      platform: {
        ...a,
        detectOverflow: (f = a.detectOverflow) != null ? f : Ua
      },
      elements: {
        reference: e,
        floating: t
      }
    });
    p = S ?? p, d = C ?? d, g = {
      ...g,
      [w]: {
        ...g[w],
        ...P
      }
    }, _ && x <= 50 && (x++, typeof _ == "object" && (_.placement && (h = _.placement), _.rects && (u = _.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : _.rects), {
      x: p,
      y: d
    } = fn(u, h, c)), y = -1);
  }
  return {
    x: p,
    y: d,
    placement: h,
    strategy: o,
    middlewareData: g
  };
}, Ya = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: r,
      y: n,
      placement: o,
      rects: i,
      platform: a,
      elements: s,
      middlewareData: c
    } = t, {
      element: u,
      padding: p = 0
    } = Ie(e, t) || {};
    if (u == null)
      return {};
    const d = Jn(p), h = {
      x: r,
      y: n
    }, g = Cr(o), x = Sr(g), f = await a.getDimensions(u), y = g === "y", w = y ? "top" : "left", v = y ? "bottom" : "right", S = y ? "clientHeight" : "clientWidth", C = i.reference[x] + i.reference[g] - h[g] - i.floating[x], P = h[g] - i.reference[g], _ = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let R = _ ? _[S] : 0;
    (!R || !await (a.isElement == null ? void 0 : a.isElement(_))) && (R = s.floating[S] || i.floating[x]);
    const I = C / 2 - P / 2, $ = R / 2 - f[x] / 2 - 1, k = Be(d[w], $), F = Be(d[v], $), O = k, W = R - f[x] - F, D = R / 2 - f[x] / 2 + I, U = lr(O, D, W), L = !c.arrow && st(o) != null && D !== U && i.reference[x] / 2 - (D < O ? k : F) - f[x] / 2 < 0, V = L ? D < O ? D - O : D - W : 0;
    return {
      [g]: h[g] + V,
      data: {
        [g]: U,
        centerOffset: D - U - V,
        ...L && {
          alignmentOffset: V
        }
      },
      reset: L
    };
  }
}), Ka = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var r, n;
      const {
        placement: o,
        middlewareData: i,
        rects: a,
        initialPlacement: s,
        platform: c,
        elements: u
      } = t, {
        mainAxis: p = !0,
        crossAxis: d = !0,
        fallbackPlacements: h,
        fallbackStrategy: g = "bestFit",
        fallbackAxisSideDirection: x = "none",
        flipAlignment: f = !0,
        ...y
      } = Ie(e, t);
      if ((r = i.arrow) != null && r.alignmentOffset)
        return {};
      const w = je(o), v = Re(s), S = je(s) === s, C = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), P = h || (S || !f ? [_t(s)] : Fa(s)), _ = x !== "none";
      !h && _ && P.push(...za(s, f, x, C));
      const R = [s, ...P], I = await c.detectOverflow(t, y), $ = [];
      let k = ((n = i.flip) == null ? void 0 : n.overflows) || [];
      if (p && $.push(I[w]), d) {
        const D = $a(o, a, C);
        $.push(I[D[0]], I[D[1]]);
      }
      if (k = [...k, {
        placement: o,
        overflows: $
      }], !$.every((D) => D <= 0)) {
        var F, O;
        const D = (((F = i.flip) == null ? void 0 : F.index) || 0) + 1, U = R[D];
        if (U && (!(d === "alignment" ? v !== Re(U) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        k.every((T) => Re(T.placement) === v ? T.overflows[0] > 0 : !0)))
          return {
            data: {
              index: D,
              overflows: k
            },
            reset: {
              placement: U
            }
          };
        let L = (O = k.filter((V) => V.overflows[0] <= 0).sort((V, T) => V.overflows[1] - T.overflows[1])[0]) == null ? void 0 : O.placement;
        if (!L)
          switch (g) {
            case "bestFit": {
              var W;
              const V = (W = k.filter((T) => {
                if (_) {
                  const z = Re(T.placement);
                  return z === v || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  z === "y";
                }
                return !0;
              }).map((T) => [T.placement, T.overflows.filter((z) => z > 0).reduce((z, te) => z + te, 0)]).sort((T, z) => T[1] - z[1])[0]) == null ? void 0 : W[0];
              V && (L = V);
              break;
            }
            case "initialPlacement":
              L = s;
              break;
          }
        if (o !== L)
          return {
            reset: {
              placement: L
            }
          };
      }
      return {};
    }
  };
};
function pn(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function mn(e) {
  return ka.some((t) => e[t] >= 0);
}
const Xa = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: r,
        platform: n
      } = t, {
        strategy: o = "referenceHidden",
        ...i
      } = Ie(e, t);
      switch (o) {
        case "referenceHidden": {
          const a = await n.detectOverflow(t, {
            ...i,
            elementContext: "reference"
          }), s = pn(a, r.reference);
          return {
            data: {
              referenceHiddenOffsets: s,
              referenceHidden: mn(s)
            }
          };
        }
        case "escaped": {
          const a = await n.detectOverflow(t, {
            ...i,
            altBoundary: !0
          }), s = pn(a, r.floating);
          return {
            data: {
              escapedOffsets: s,
              escaped: mn(s)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Qn = /* @__PURE__ */ new Set(["left", "top"]);
async function qa(e, t) {
  const {
    placement: r,
    platform: n,
    elements: o
  } = e, i = await (n.isRTL == null ? void 0 : n.isRTL(o.floating)), a = je(r), s = st(r), c = Re(r) === "y", u = Qn.has(a) ? -1 : 1, p = i && c ? -1 : 1, d = Ie(t, e);
  let {
    mainAxis: h,
    crossAxis: g,
    alignmentAxis: x
  } = typeof d == "number" ? {
    mainAxis: d,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: d.mainAxis || 0,
    crossAxis: d.crossAxis || 0,
    alignmentAxis: d.alignmentAxis
  };
  return s && typeof x == "number" && (g = s === "end" ? x * -1 : x), c ? {
    x: g * p,
    y: h * u
  } : {
    x: h * u,
    y: g * p
  };
}
const Za = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var r, n;
      const {
        x: o,
        y: i,
        placement: a,
        middlewareData: s
      } = t, c = await qa(t, e);
      return a === ((r = s.offset) == null ? void 0 : r.placement) && (n = s.arrow) != null && n.alignmentOffset ? {} : {
        x: o + c.x,
        y: i + c.y,
        data: {
          ...c,
          placement: a
        }
      };
    }
  };
}, Ja = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: r,
        y: n,
        placement: o,
        platform: i
      } = t, {
        mainAxis: a = !0,
        crossAxis: s = !1,
        limiter: c = {
          fn: (w) => {
            let {
              x: v,
              y: S
            } = w;
            return {
              x: v,
              y: S
            };
          }
        },
        ...u
      } = Ie(e, t), p = {
        x: r,
        y: n
      }, d = await i.detectOverflow(t, u), h = Re(je(o)), g = wr(h);
      let x = p[g], f = p[h];
      if (a) {
        const w = g === "y" ? "top" : "left", v = g === "y" ? "bottom" : "right", S = x + d[w], C = x - d[v];
        x = lr(S, x, C);
      }
      if (s) {
        const w = h === "y" ? "top" : "left", v = h === "y" ? "bottom" : "right", S = f + d[w], C = f - d[v];
        f = lr(S, f, C);
      }
      const y = c.fn({
        ...t,
        [g]: x,
        [h]: f
      });
      return {
        ...y,
        data: {
          x: y.x - r,
          y: y.y - n,
          enabled: {
            [g]: a,
            [h]: s
          }
        }
      };
    }
  };
}, Qa = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        x: r,
        y: n,
        placement: o,
        rects: i,
        middlewareData: a
      } = t, {
        offset: s = 0,
        mainAxis: c = !0,
        crossAxis: u = !0
      } = Ie(e, t), p = {
        x: r,
        y: n
      }, d = Re(o), h = wr(d);
      let g = p[h], x = p[d];
      const f = Ie(s, t), y = typeof f == "number" ? {
        mainAxis: f,
        crossAxis: 0
      } : {
        mainAxis: 0,
        crossAxis: 0,
        ...f
      };
      if (c) {
        const S = h === "y" ? "height" : "width", C = i.reference[h] - i.floating[S] + y.mainAxis, P = i.reference[h] + i.reference[S] - y.mainAxis;
        g < C ? g = C : g > P && (g = P);
      }
      if (u) {
        var w, v;
        const S = h === "y" ? "width" : "height", C = Qn.has(je(o)), P = i.reference[d] - i.floating[S] + (C && ((w = a.offset) == null ? void 0 : w[d]) || 0) + (C ? 0 : y.crossAxis), _ = i.reference[d] + i.reference[S] + (C ? 0 : ((v = a.offset) == null ? void 0 : v[d]) || 0) - (C ? y.crossAxis : 0);
        x < P ? x = P : x > _ && (x = _);
      }
      return {
        [h]: g,
        [d]: x
      };
    }
  };
}, el = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      var r, n;
      const {
        placement: o,
        rects: i,
        platform: a,
        elements: s
      } = t, {
        apply: c = () => {
        },
        ...u
      } = Ie(e, t), p = await a.detectOverflow(t, u), d = je(o), h = st(o), g = Re(o) === "y", {
        width: x,
        height: f
      } = i.floating;
      let y, w;
      d === "top" || d === "bottom" ? (y = d, w = h === (await (a.isRTL == null ? void 0 : a.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (w = d, y = h === "end" ? "top" : "bottom");
      const v = f - p.top - p.bottom, S = x - p.left - p.right, C = Be(f - p[y], v), P = Be(x - p[w], S), _ = !t.middlewareData.shift;
      let R = C, I = P;
      if ((r = t.middlewareData.shift) != null && r.enabled.x && (I = S), (n = t.middlewareData.shift) != null && n.enabled.y && (R = v), _ && !h) {
        const k = ue(p.left, 0), F = ue(p.right, 0), O = ue(p.top, 0), W = ue(p.bottom, 0);
        g ? I = x - 2 * (k !== 0 || F !== 0 ? k + F : ue(p.left, p.right)) : R = f - 2 * (O !== 0 || W !== 0 ? O + W : ue(p.top, p.bottom));
      }
      await c({
        ...t,
        availableWidth: I,
        availableHeight: R
      });
      const $ = await a.getDimensions(s.floating);
      return x !== $.width || f !== $.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function It() {
  return typeof window < "u";
}
function at(e) {
  return eo(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function de(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Oe(e) {
  var t;
  return (t = (eo(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function eo(e) {
  return It() ? e instanceof Node || e instanceof de(e).Node : !1;
}
function xe(e) {
  return It() ? e instanceof Element || e instanceof de(e).Element : !1;
}
function _e(e) {
  return It() ? e instanceof HTMLElement || e instanceof de(e).HTMLElement : !1;
}
function hn(e) {
  return !It() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof de(e).ShadowRoot;
}
const tl = /* @__PURE__ */ new Set(["inline", "contents"]);
function ht(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: n,
    display: o
  } = we(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + n + r) && !tl.has(o);
}
const rl = /* @__PURE__ */ new Set(["table", "td", "th"]);
function nl(e) {
  return rl.has(at(e));
}
const ol = [":popover-open", ":modal"];
function jt(e) {
  return ol.some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
const il = ["transform", "translate", "scale", "rotate", "perspective"], sl = ["transform", "translate", "scale", "rotate", "perspective", "filter"], al = ["paint", "layout", "strict", "content"];
function Er(e) {
  const t = Rr(), r = xe(e) ? we(e) : e;
  return il.some((n) => r[n] ? r[n] !== "none" : !1) || (r.containerType ? r.containerType !== "normal" : !1) || !t && (r.backdropFilter ? r.backdropFilter !== "none" : !1) || !t && (r.filter ? r.filter !== "none" : !1) || sl.some((n) => (r.willChange || "").includes(n)) || al.some((n) => (r.contain || "").includes(n));
}
function ll(e) {
  let t = ze(e);
  for (; _e(t) && !ot(t); ) {
    if (Er(t))
      return t;
    if (jt(t))
      return null;
    t = ze(t);
  }
  return null;
}
function Rr() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none");
}
const cl = /* @__PURE__ */ new Set(["html", "body", "#document"]);
function ot(e) {
  return cl.has(at(e));
}
function we(e) {
  return de(e).getComputedStyle(e);
}
function kt(e) {
  return xe(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function ze(e) {
  if (at(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    hn(e) && e.host || // Fallback.
    Oe(e)
  );
  return hn(t) ? t.host : t;
}
function to(e) {
  const t = ze(e);
  return ot(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : _e(t) && ht(t) ? t : to(t);
}
function mt(e, t, r) {
  var n;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const o = to(e), i = o === ((n = e.ownerDocument) == null ? void 0 : n.body), a = de(o);
  if (i) {
    const s = ur(a);
    return t.concat(a, a.visualViewport || [], ht(o) ? o : [], s && r ? mt(s) : []);
  }
  return t.concat(o, mt(o, [], r));
}
function ur(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function ro(e) {
  const t = we(e);
  let r = parseFloat(t.width) || 0, n = parseFloat(t.height) || 0;
  const o = _e(e), i = o ? e.offsetWidth : r, a = o ? e.offsetHeight : n, s = Pt(r) !== i || Pt(n) !== a;
  return s && (r = i, n = a), {
    width: r,
    height: n,
    $: s
  };
}
function Pr(e) {
  return xe(e) ? e : e.contextElement;
}
function rt(e) {
  const t = Pr(e);
  if (!_e(t))
    return Pe(1);
  const r = t.getBoundingClientRect(), {
    width: n,
    height: o,
    $: i
  } = ro(t);
  let a = (i ? Pt(r.width) : r.width) / n, s = (i ? Pt(r.height) : r.height) / o;
  return (!a || !Number.isFinite(a)) && (a = 1), (!s || !Number.isFinite(s)) && (s = 1), {
    x: a,
    y: s
  };
}
const ul = /* @__PURE__ */ Pe(0);
function no(e) {
  const t = de(e);
  return !Rr() || !t.visualViewport ? ul : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function dl(e, t, r) {
  return t === void 0 && (t = !1), !r || t && r !== de(e) ? !1 : t;
}
function Ye(e, t, r, n) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const o = e.getBoundingClientRect(), i = Pr(e);
  let a = Pe(1);
  t && (n ? xe(n) && (a = rt(n)) : a = rt(e));
  const s = dl(i, r, n) ? no(i) : Pe(0);
  let c = (o.left + s.x) / a.x, u = (o.top + s.y) / a.y, p = o.width / a.x, d = o.height / a.y;
  if (i) {
    const h = de(i), g = n && xe(n) ? de(n) : n;
    let x = h, f = ur(x);
    for (; f && n && g !== x; ) {
      const y = rt(f), w = f.getBoundingClientRect(), v = we(f), S = w.left + (f.clientLeft + parseFloat(v.paddingLeft)) * y.x, C = w.top + (f.clientTop + parseFloat(v.paddingTop)) * y.y;
      c *= y.x, u *= y.y, p *= y.x, d *= y.y, c += S, u += C, x = de(f), f = ur(x);
    }
  }
  return At({
    width: p,
    height: d,
    x: c,
    y: u
  });
}
function Dt(e, t) {
  const r = kt(e).scrollLeft;
  return t ? t.left + r : Ye(Oe(e)).left + r;
}
function oo(e, t) {
  const r = e.getBoundingClientRect(), n = r.left + t.scrollLeft - Dt(e, r), o = r.top + t.scrollTop;
  return {
    x: n,
    y: o
  };
}
function fl(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: n,
    strategy: o
  } = e;
  const i = o === "fixed", a = Oe(n), s = t ? jt(t.floating) : !1;
  if (n === a || s && i)
    return r;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Pe(1);
  const p = Pe(0), d = _e(n);
  if ((d || !d && !i) && ((at(n) !== "body" || ht(a)) && (c = kt(n)), _e(n))) {
    const g = Ye(n);
    u = rt(n), p.x = g.x + n.clientLeft, p.y = g.y + n.clientTop;
  }
  const h = a && !d && !i ? oo(a, c) : Pe(0);
  return {
    width: r.width * u.x,
    height: r.height * u.y,
    x: r.x * u.x - c.scrollLeft * u.x + p.x + h.x,
    y: r.y * u.y - c.scrollTop * u.y + p.y + h.y
  };
}
function pl(e) {
  return Array.from(e.getClientRects());
}
function ml(e) {
  const t = Oe(e), r = kt(e), n = e.ownerDocument.body, o = ue(t.scrollWidth, t.clientWidth, n.scrollWidth, n.clientWidth), i = ue(t.scrollHeight, t.clientHeight, n.scrollHeight, n.clientHeight);
  let a = -r.scrollLeft + Dt(e);
  const s = -r.scrollTop;
  return we(n).direction === "rtl" && (a += ue(t.clientWidth, n.clientWidth) - o), {
    width: o,
    height: i,
    x: a,
    y: s
  };
}
const vn = 25;
function hl(e, t) {
  const r = de(e), n = Oe(e), o = r.visualViewport;
  let i = n.clientWidth, a = n.clientHeight, s = 0, c = 0;
  if (o) {
    i = o.width, a = o.height;
    const p = Rr();
    (!p || p && t === "fixed") && (s = o.offsetLeft, c = o.offsetTop);
  }
  const u = Dt(n);
  if (u <= 0) {
    const p = n.ownerDocument, d = p.body, h = getComputedStyle(d), g = p.compatMode === "CSS1Compat" && parseFloat(h.marginLeft) + parseFloat(h.marginRight) || 0, x = Math.abs(n.clientWidth - d.clientWidth - g);
    x <= vn && (i -= x);
  } else u <= vn && (i += u);
  return {
    width: i,
    height: a,
    x: s,
    y: c
  };
}
const vl = /* @__PURE__ */ new Set(["absolute", "fixed"]);
function gl(e, t) {
  const r = Ye(e, !0, t === "fixed"), n = r.top + e.clientTop, o = r.left + e.clientLeft, i = _e(e) ? rt(e) : Pe(1), a = e.clientWidth * i.x, s = e.clientHeight * i.y, c = o * i.x, u = n * i.y;
  return {
    width: a,
    height: s,
    x: c,
    y: u
  };
}
function gn(e, t, r) {
  let n;
  if (t === "viewport")
    n = hl(e, r);
  else if (t === "document")
    n = ml(Oe(e));
  else if (xe(t))
    n = gl(t, r);
  else {
    const o = no(e);
    n = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return At(n);
}
function io(e, t) {
  const r = ze(e);
  return r === t || !xe(r) || ot(r) ? !1 : we(r).position === "fixed" || io(r, t);
}
function yl(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let n = mt(e, [], !1).filter((s) => xe(s) && at(s) !== "body"), o = null;
  const i = we(e).position === "fixed";
  let a = i ? ze(e) : e;
  for (; xe(a) && !ot(a); ) {
    const s = we(a), c = Er(a);
    !c && s.position === "fixed" && (o = null), (i ? !c && !o : !c && s.position === "static" && !!o && vl.has(o.position) || ht(a) && !c && io(e, a)) ? n = n.filter((p) => p !== a) : o = s, a = ze(a);
  }
  return t.set(e, n), n;
}
function bl(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: n,
    strategy: o
  } = e;
  const a = [...r === "clippingAncestors" ? jt(t) ? [] : yl(t, this._c) : [].concat(r), n], s = a[0], c = a.reduce((u, p) => {
    const d = gn(t, p, o);
    return u.top = ue(d.top, u.top), u.right = Be(d.right, u.right), u.bottom = Be(d.bottom, u.bottom), u.left = ue(d.left, u.left), u;
  }, gn(t, s, o));
  return {
    width: c.right - c.left,
    height: c.bottom - c.top,
    x: c.left,
    y: c.top
  };
}
function xl(e) {
  const {
    width: t,
    height: r
  } = ro(e);
  return {
    width: t,
    height: r
  };
}
function wl(e, t, r) {
  const n = _e(t), o = Oe(t), i = r === "fixed", a = Ye(e, !0, i, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = Pe(0);
  function u() {
    c.x = Dt(o);
  }
  if (n || !n && !i)
    if ((at(t) !== "body" || ht(o)) && (s = kt(t)), n) {
      const g = Ye(t, !0, i, t);
      c.x = g.x + t.clientLeft, c.y = g.y + t.clientTop;
    } else o && u();
  i && !n && o && u();
  const p = o && !n && !i ? oo(o, s) : Pe(0), d = a.left + s.scrollLeft - c.x - p.x, h = a.top + s.scrollTop - c.y - p.y;
  return {
    x: d,
    y: h,
    width: a.width,
    height: a.height
  };
}
function Zt(e) {
  return we(e).position === "static";
}
function yn(e, t) {
  if (!_e(e) || we(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return Oe(e) === r && (r = r.ownerDocument.body), r;
}
function so(e, t) {
  const r = de(e);
  if (jt(e))
    return r;
  if (!_e(e)) {
    let o = ze(e);
    for (; o && !ot(o); ) {
      if (xe(o) && !Zt(o))
        return o;
      o = ze(o);
    }
    return r;
  }
  let n = yn(e, t);
  for (; n && nl(n) && Zt(n); )
    n = yn(n, t);
  return n && ot(n) && Zt(n) && !Er(n) ? r : n || ll(e) || r;
}
const Sl = async function(e) {
  const t = this.getOffsetParent || so, r = this.getDimensions, n = await r(e.floating);
  return {
    reference: wl(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: n.width,
      height: n.height
    }
  };
};
function Cl(e) {
  return we(e).direction === "rtl";
}
const El = {
  convertOffsetParentRelativeRectToViewportRelativeRect: fl,
  getDocumentElement: Oe,
  getClippingRect: bl,
  getOffsetParent: so,
  getElementRects: Sl,
  getClientRects: pl,
  getDimensions: xl,
  getScale: rt,
  isElement: xe,
  isRTL: Cl
};
function ao(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Rl(e, t) {
  let r = null, n;
  const o = Oe(e);
  function i() {
    var s;
    clearTimeout(n), (s = r) == null || s.disconnect(), r = null;
  }
  function a(s, c) {
    s === void 0 && (s = !1), c === void 0 && (c = 1), i();
    const u = e.getBoundingClientRect(), {
      left: p,
      top: d,
      width: h,
      height: g
    } = u;
    if (s || t(), !h || !g)
      return;
    const x = gt(d), f = gt(o.clientWidth - (p + h)), y = gt(o.clientHeight - (d + g)), w = gt(p), S = {
      rootMargin: -x + "px " + -f + "px " + -y + "px " + -w + "px",
      threshold: ue(0, Be(1, c)) || 1
    };
    let C = !0;
    function P(_) {
      const R = _[0].intersectionRatio;
      if (R !== c) {
        if (!C)
          return a();
        R ? a(!1, R) : n = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      R === 1 && !ao(u, e.getBoundingClientRect()) && a(), C = !1;
    }
    try {
      r = new IntersectionObserver(P, {
        ...S,
        // Handle <iframe>s
        root: o.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(P, S);
    }
    r.observe(e);
  }
  return a(!0), i;
}
function Pl(e, t, r, n) {
  n === void 0 && (n = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: i = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: s = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = n, u = Pr(e), p = o || i ? [...u ? mt(u) : [], ...mt(t)] : [];
  p.forEach((w) => {
    o && w.addEventListener("scroll", r, {
      passive: !0
    }), i && w.addEventListener("resize", r);
  });
  const d = u && s ? Rl(u, r) : null;
  let h = -1, g = null;
  a && (g = new ResizeObserver((w) => {
    let [v] = w;
    v && v.target === u && g && (g.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var S;
      (S = g) == null || S.observe(t);
    })), r();
  }), u && !c && g.observe(u), g.observe(t));
  let x, f = c ? Ye(e) : null;
  c && y();
  function y() {
    const w = Ye(e);
    f && !ao(f, w) && r(), f = w, x = requestAnimationFrame(y);
  }
  return r(), () => {
    var w;
    p.forEach((v) => {
      o && v.removeEventListener("scroll", r), i && v.removeEventListener("resize", r);
    }), d == null || d(), (w = g) == null || w.disconnect(), g = null, c && cancelAnimationFrame(x);
  };
}
const _l = Za, Al = Ja, Ol = Ka, Tl = el, Nl = Xa, bn = Ya, Il = Qa, jl = (e, t, r) => {
  const n = /* @__PURE__ */ new Map(), o = {
    platform: El,
    ...r
  }, i = {
    ...o.platform,
    _c: n
  };
  return Ga(e, t, {
    ...o,
    platform: i
  });
};
var kl = typeof document < "u", Dl = function() {
}, St = kl ? Ai : Dl;
function Ot(e, t) {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && e.toString() === t.toString())
    return !0;
  let r, n, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (r = e.length, r !== t.length) return !1;
      for (n = r; n-- !== 0; )
        if (!Ot(e[n], t[n]))
          return !1;
      return !0;
    }
    if (o = Object.keys(e), r = o.length, r !== Object.keys(t).length)
      return !1;
    for (n = r; n-- !== 0; )
      if (!{}.hasOwnProperty.call(t, o[n]))
        return !1;
    for (n = r; n-- !== 0; ) {
      const i = o[n];
      if (!(i === "_owner" && e.$$typeof) && !Ot(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function lo(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function xn(e, t) {
  const r = lo(e);
  return Math.round(t * r) / r;
}
function Jt(e) {
  const t = l.useRef(e);
  return St(() => {
    t.current = e;
  }), t;
}
function Ll(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: r = "absolute",
    middleware: n = [],
    platform: o,
    elements: {
      reference: i,
      floating: a
    } = {},
    transform: s = !0,
    whileElementsMounted: c,
    open: u
  } = e, [p, d] = l.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [h, g] = l.useState(n);
  Ot(h, n) || g(n);
  const [x, f] = l.useState(null), [y, w] = l.useState(null), v = l.useCallback((T) => {
    T !== _.current && (_.current = T, f(T));
  }, []), S = l.useCallback((T) => {
    T !== R.current && (R.current = T, w(T));
  }, []), C = i || x, P = a || y, _ = l.useRef(null), R = l.useRef(null), I = l.useRef(p), $ = c != null, k = Jt(c), F = Jt(o), O = Jt(u), W = l.useCallback(() => {
    if (!_.current || !R.current)
      return;
    const T = {
      placement: t,
      strategy: r,
      middleware: h
    };
    F.current && (T.platform = F.current), jl(_.current, R.current, T).then((z) => {
      const te = {
        ...z,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: O.current !== !1
      };
      D.current && !Ot(I.current, te) && (I.current = te, Nt.flushSync(() => {
        d(te);
      }));
    });
  }, [h, t, r, F, O]);
  St(() => {
    u === !1 && I.current.isPositioned && (I.current.isPositioned = !1, d((T) => ({
      ...T,
      isPositioned: !1
    })));
  }, [u]);
  const D = l.useRef(!1);
  St(() => (D.current = !0, () => {
    D.current = !1;
  }), []), St(() => {
    if (C && (_.current = C), P && (R.current = P), C && P) {
      if (k.current)
        return k.current(C, P, W);
      W();
    }
  }, [C, P, W, k, $]);
  const U = l.useMemo(() => ({
    reference: _,
    floating: R,
    setReference: v,
    setFloating: S
  }), [v, S]), L = l.useMemo(() => ({
    reference: C,
    floating: P
  }), [C, P]), V = l.useMemo(() => {
    const T = {
      position: r,
      left: 0,
      top: 0
    };
    if (!L.floating)
      return T;
    const z = xn(L.floating, p.x), te = xn(L.floating, p.y);
    return s ? {
      ...T,
      transform: "translate(" + z + "px, " + te + "px)",
      ...lo(L.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: z,
      top: te
    };
  }, [r, s, L.floating, p.x, p.y]);
  return l.useMemo(() => ({
    ...p,
    update: W,
    refs: U,
    elements: L,
    floatingStyles: V
  }), [p, W, U, L, V]);
}
const Ml = (e) => {
  function t(r) {
    return {}.hasOwnProperty.call(r, "current");
  }
  return {
    name: "arrow",
    options: e,
    fn(r) {
      const {
        element: n,
        padding: o
      } = typeof e == "function" ? e(r) : e;
      return n && t(n) ? n.current != null ? bn({
        element: n.current,
        padding: o
      }).fn(r) : {} : n ? bn({
        element: n,
        padding: o
      }).fn(r) : {};
    }
  };
}, $l = (e, t) => ({
  ..._l(e),
  options: [e, t]
}), Fl = (e, t) => ({
  ...Al(e),
  options: [e, t]
}), Wl = (e, t) => ({
  ...Il(e),
  options: [e, t]
}), Vl = (e, t) => ({
  ...Ol(e),
  options: [e, t]
}), Bl = (e, t) => ({
  ...Tl(e),
  options: [e, t]
}), zl = (e, t) => ({
  ...Nl(e),
  options: [e, t]
}), Hl = (e, t) => ({
  ...Ml(e),
  options: [e, t]
});
// @__NO_SIDE_EFFECTS__
function Ul(e) {
  const t = /* @__PURE__ */ Gl(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(Kl);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Gl(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = ql(o), s = Xl(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ae(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Yl = Symbol("radix.slottable");
function Kl(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Yl;
}
function Xl(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function ql(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var Zl = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Jl = Zl.reduce((e, t) => {
  const r = /* @__PURE__ */ Ul(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), Ql = "Arrow", co = l.forwardRef((e, t) => {
  const { children: r, width: n = 10, height: o = 5, ...i } = e;
  return /* @__PURE__ */ b.jsx(
    Jl.svg,
    {
      ...i,
      ref: t,
      width: n,
      height: o,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? r : /* @__PURE__ */ b.jsx("polygon", { points: "0,0 30,0 15,10" })
    }
  );
});
co.displayName = Ql;
var ec = co;
function tc(e, t = []) {
  let r = [];
  function n(i, a) {
    const s = l.createContext(a), c = r.length;
    r = [...r, a];
    const u = (d) => {
      var w;
      const { scope: h, children: g, ...x } = d, f = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || s, y = l.useMemo(() => x, Object.values(x));
      return /* @__PURE__ */ b.jsx(f.Provider, { value: y, children: g });
    };
    u.displayName = i + "Provider";
    function p(d, h) {
      var f;
      const g = ((f = h == null ? void 0 : h[e]) == null ? void 0 : f[c]) || s, x = l.useContext(g);
      if (x) return x;
      if (a !== void 0) return a;
      throw new Error(`\`${d}\` must be used within \`${i}\``);
    }
    return [u, p];
  }
  const o = () => {
    const i = r.map((a) => l.createContext(a));
    return function(s) {
      const c = (s == null ? void 0 : s[e]) || i;
      return l.useMemo(
        () => ({ [`__scope${e}`]: { ...s, [e]: c } }),
        [s, c]
      );
    };
  };
  return o.scopeName = e, [n, rc(o, ...t)];
}
function rc(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = () => {
    const n = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(i) {
      const a = n.reduce((s, { useScope: c, scopeName: u }) => {
        const d = c(i)[`__scope${u}`];
        return { ...s, ...d };
      }, {});
      return l.useMemo(() => ({ [`__scope${t.scopeName}`]: a }), [a]);
    };
  };
  return r.scopeName = t.scopeName, r;
}
// @__NO_SIDE_EFFECTS__
function nc(e) {
  const t = /* @__PURE__ */ oc(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(sc);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function oc(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = lc(o), s = ac(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ae(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var ic = Symbol("radix.slottable");
function sc(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === ic;
}
function ac(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function lc(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var cc = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], uo = cc.reduce((e, t) => {
  const r = /* @__PURE__ */ nc(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {});
function uc(e) {
  const [t, r] = l.useState(void 0);
  return se(() => {
    if (e) {
      r({ width: e.offsetWidth, height: e.offsetHeight });
      const n = new ResizeObserver((o) => {
        if (!Array.isArray(o) || !o.length)
          return;
        const i = o[0];
        let a, s;
        if ("borderBoxSize" in i) {
          const c = i.borderBoxSize, u = Array.isArray(c) ? c[0] : c;
          a = u.inlineSize, s = u.blockSize;
        } else
          a = e.offsetWidth, s = e.offsetHeight;
        r({ width: a, height: s });
      });
      return n.observe(e, { box: "border-box" }), () => n.unobserve(e);
    } else
      r(void 0);
  }, [e]), t;
}
var _r = "Popper", [fo, po] = tc(_r), [dc, mo] = fo(_r), ho = (e) => {
  const { __scopePopper: t, children: r } = e, [n, o] = l.useState(null);
  return /* @__PURE__ */ b.jsx(dc, { scope: t, anchor: n, onAnchorChange: o, children: r });
};
ho.displayName = _r;
var vo = "PopperAnchor", go = l.forwardRef(
  (e, t) => {
    const { __scopePopper: r, virtualRef: n, ...o } = e, i = mo(vo, r), a = l.useRef(null), s = ie(t, a), c = l.useRef(null);
    return l.useEffect(() => {
      const u = c.current;
      c.current = (n == null ? void 0 : n.current) || a.current, u !== c.current && i.onAnchorChange(c.current);
    }), n ? null : /* @__PURE__ */ b.jsx(uo.div, { ...o, ref: s });
  }
);
go.displayName = vo;
var Ar = "PopperContent", [fc, pc] = fo(Ar), yo = l.forwardRef(
  (e, t) => {
    var N, K, re, G, X, Y;
    const {
      __scopePopper: r,
      side: n = "bottom",
      sideOffset: o = 0,
      align: i = "center",
      alignOffset: a = 0,
      arrowPadding: s = 0,
      avoidCollisions: c = !0,
      collisionBoundary: u = [],
      collisionPadding: p = 0,
      sticky: d = "partial",
      hideWhenDetached: h = !1,
      updatePositionStrategy: g = "optimized",
      onPlaced: x,
      ...f
    } = e, y = mo(Ar, r), [w, v] = l.useState(null), S = ie(t, (ae) => v(ae)), [C, P] = l.useState(null), _ = uc(C), R = (_ == null ? void 0 : _.width) ?? 0, I = (_ == null ? void 0 : _.height) ?? 0, $ = n + (i !== "center" ? "-" + i : ""), k = typeof p == "number" ? p : { top: 0, right: 0, bottom: 0, left: 0, ...p }, F = Array.isArray(u) ? u : [u], O = F.length > 0, W = {
      padding: k,
      boundary: F.filter(hc),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: O
    }, { refs: D, floatingStyles: U, placement: L, isPositioned: V, middlewareData: T } = Ll({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: $,
      whileElementsMounted: (...ae) => Pl(...ae, {
        animationFrame: g === "always"
      }),
      elements: {
        reference: y.anchor
      },
      middleware: [
        $l({ mainAxis: o + I, alignmentAxis: a }),
        c && Fl({
          mainAxis: !0,
          crossAxis: !1,
          limiter: d === "partial" ? Wl() : void 0,
          ...W
        }),
        c && Vl({ ...W }),
        Bl({
          ...W,
          apply: ({ elements: ae, rects: pe, availableWidth: Ce, availableHeight: ge }) => {
            const { width: Me, height: vt } = pe.reference, Te = ae.floating.style;
            Te.setProperty("--radix-popper-available-width", `${Ce}px`), Te.setProperty("--radix-popper-available-height", `${ge}px`), Te.setProperty("--radix-popper-anchor-width", `${Me}px`), Te.setProperty("--radix-popper-anchor-height", `${vt}px`);
          }
        }),
        C && Hl({ element: C, padding: s }),
        vc({ arrowWidth: R, arrowHeight: I }),
        h && zl({ strategy: "referenceHidden", ...W })
      ]
    }), [z, te] = wo(L), Q = Ve(x);
    se(() => {
      V && (Q == null || Q());
    }, [V, Q]);
    const ke = (N = T.arrow) == null ? void 0 : N.x, De = (K = T.arrow) == null ? void 0 : K.y, Se = ((re = T.arrow) == null ? void 0 : re.centerOffset) !== 0, [Le, ve] = l.useState();
    return se(() => {
      w && ve(window.getComputedStyle(w).zIndex);
    }, [w]), /* @__PURE__ */ b.jsx(
      "div",
      {
        ref: D.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...U,
          transform: V ? U.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: Le,
          "--radix-popper-transform-origin": [
            (G = T.transformOrigin) == null ? void 0 : G.x,
            (X = T.transformOrigin) == null ? void 0 : X.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Y = T.hide) == null ? void 0 : Y.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: e.dir,
        children: /* @__PURE__ */ b.jsx(
          fc,
          {
            scope: r,
            placedSide: z,
            onArrowChange: P,
            arrowX: ke,
            arrowY: De,
            shouldHideArrow: Se,
            children: /* @__PURE__ */ b.jsx(
              uo.div,
              {
                "data-side": z,
                "data-align": te,
                ...f,
                ref: S,
                style: {
                  ...f.style,
                  // if the PopperContent hasn't been placed yet (not all measurements done)
                  // we prevent animations so that users's animation don't kick in too early referring wrong sides
                  animation: V ? void 0 : "none"
                }
              }
            )
          }
        )
      }
    );
  }
);
yo.displayName = Ar;
var bo = "PopperArrow", mc = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right"
}, xo = l.forwardRef(function(t, r) {
  const { __scopePopper: n, ...o } = t, i = pc(bo, n), a = mc[i.placedSide];
  return (
    // we have to use an extra wrapper because `ResizeObserver` (used by `useSize`)
    // doesn't report size as we'd expect on SVG elements.
    // it reports their bounding box which is effectively the largest path inside the SVG.
    /* @__PURE__ */ b.jsx(
      "span",
      {
        ref: i.onArrowChange,
        style: {
          position: "absolute",
          left: i.arrowX,
          top: i.arrowY,
          [a]: 0,
          transformOrigin: {
            top: "",
            right: "0 0",
            bottom: "center 0",
            left: "100% 0"
          }[i.placedSide],
          transform: {
            top: "translateY(100%)",
            right: "translateY(50%) rotate(90deg) translateX(-50%)",
            bottom: "rotate(180deg)",
            left: "translateY(50%) rotate(-90deg) translateX(50%)"
          }[i.placedSide],
          visibility: i.shouldHideArrow ? "hidden" : void 0
        },
        children: /* @__PURE__ */ b.jsx(
          ec,
          {
            ...o,
            ref: r,
            style: {
              ...o.style,
              // ensures the element can be measured correctly (mostly for if SVG)
              display: "block"
            }
          }
        )
      }
    )
  );
});
xo.displayName = bo;
function hc(e) {
  return e !== null;
}
var vc = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var y, w, v;
    const { placement: r, rects: n, middlewareData: o } = t, a = ((y = o.arrow) == null ? void 0 : y.centerOffset) !== 0, s = a ? 0 : e.arrowWidth, c = a ? 0 : e.arrowHeight, [u, p] = wo(r), d = { start: "0%", center: "50%", end: "100%" }[p], h = (((w = o.arrow) == null ? void 0 : w.x) ?? 0) + s / 2, g = (((v = o.arrow) == null ? void 0 : v.y) ?? 0) + c / 2;
    let x = "", f = "";
    return u === "bottom" ? (x = a ? d : `${h}px`, f = `${-c}px`) : u === "top" ? (x = a ? d : `${h}px`, f = `${n.floating.height + c}px`) : u === "right" ? (x = `${-c}px`, f = a ? d : `${g}px`) : u === "left" && (x = `${n.floating.width + c}px`, f = a ? d : `${g}px`), { data: { x, y: f } };
  }
});
function wo(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
var gc = ho, yc = go, bc = yo, xc = xo;
// @__NO_SIDE_EFFECTS__
function wc(e) {
  const t = /* @__PURE__ */ Sc(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(Ec);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Sc(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = Pc(o), s = Rc(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ae(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Cc = Symbol("radix.slottable");
function Ec(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Cc;
}
function Rc(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function Pc(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var _c = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Ac = _c.reduce((e, t) => {
  const r = /* @__PURE__ */ wc(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), Oc = "Portal", So = l.forwardRef((e, t) => {
  var s;
  const { container: r, ...n } = e, [o, i] = l.useState(!1);
  se(() => i(!0), []);
  const a = r || o && ((s = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : s.body);
  return a ? ki.createPortal(/* @__PURE__ */ b.jsx(Ac.div, { ...n, ref: t }), a) : null;
});
So.displayName = Oc;
// @__NO_SIDE_EFFECTS__
function Co(e) {
  const t = /* @__PURE__ */ Tc(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(Ic);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Tc(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = kc(o), s = jc(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ae(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Nc = Symbol("radix.slottable");
function Ic(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Nc;
}
function jc(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function kc(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var Dc = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], fe = Dc.reduce((e, t) => {
  const r = /* @__PURE__ */ Co(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), Lc = l[" useInsertionEffect ".trim().toString()] || se;
function wn({
  prop: e,
  defaultProp: t,
  onChange: r = () => {
  },
  caller: n
}) {
  const [o, i, a] = Mc({
    defaultProp: t,
    onChange: r
  }), s = e !== void 0, c = s ? e : o;
  {
    const p = l.useRef(e !== void 0);
    l.useEffect(() => {
      const d = p.current;
      d !== s && console.warn(
        `${n} is changing from ${d ? "controlled" : "uncontrolled"} to ${s ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
      ), p.current = s;
    }, [s, n]);
  }
  const u = l.useCallback(
    (p) => {
      var d;
      if (s) {
        const h = $c(p) ? p(e) : p;
        h !== e && ((d = a.current) == null || d.call(a, h));
      } else
        i(p);
    },
    [s, e, i, a]
  );
  return [c, u];
}
function Mc({
  defaultProp: e,
  onChange: t
}) {
  const [r, n] = l.useState(e), o = l.useRef(r), i = l.useRef(t);
  return Lc(() => {
    i.current = t;
  }, [t]), l.useEffect(() => {
    var a;
    o.current !== r && ((a = i.current) == null || a.call(i, r), o.current = r);
  }, [r, o]), [r, n, i];
}
function $c(e) {
  return typeof e == "function";
}
function Fc(e) {
  const t = l.useRef({ value: e, previous: e });
  return l.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e]);
}
// @__NO_SIDE_EFFECTS__
function Wc(e) {
  const t = /* @__PURE__ */ Vc(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(zc);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Vc(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = Uc(o), s = Hc(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ae(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Bc = Symbol("radix.slottable");
function zc(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Bc;
}
function Hc(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function Uc(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var Gc = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Yc = Gc.reduce((e, t) => {
  const r = /* @__PURE__ */ Wc(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), Eo = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), Kc = "VisuallyHidden", Xc = l.forwardRef(
  (e, t) => /* @__PURE__ */ b.jsx(
    Yc.span,
    {
      ...e,
      ref: t,
      style: { ...Eo, ...e.style }
    }
  )
);
Xc.displayName = Kc;
var qc = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Je = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ new WeakMap(), bt = {}, Qt = 0, Ro = function(e) {
  return e && (e.host || Ro(e.parentNode));
}, Zc = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var n = Ro(r);
    return n && e.contains(n) ? n : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, Jc = function(e, t, r, n) {
  var o = Zc(t, Array.isArray(e) ? e : [e]);
  bt[r] || (bt[r] = /* @__PURE__ */ new WeakMap());
  var i = bt[r], a = [], s = /* @__PURE__ */ new Set(), c = new Set(o), u = function(d) {
    !d || s.has(d) || (s.add(d), u(d.parentNode));
  };
  o.forEach(u);
  var p = function(d) {
    !d || c.has(d) || Array.prototype.forEach.call(d.children, function(h) {
      if (s.has(h))
        p(h);
      else
        try {
          var g = h.getAttribute(n), x = g !== null && g !== "false", f = (Je.get(h) || 0) + 1, y = (i.get(h) || 0) + 1;
          Je.set(h, f), i.set(h, y), a.push(h), f === 1 && x && yt.set(h, !0), y === 1 && h.setAttribute(r, "true"), x || h.setAttribute(n, "true");
        } catch (w) {
          console.error("aria-hidden: cannot operate on ", h, w);
        }
    });
  };
  return p(t), s.clear(), Qt++, function() {
    a.forEach(function(d) {
      var h = Je.get(d) - 1, g = i.get(d) - 1;
      Je.set(d, h), i.set(d, g), h || (yt.has(d) || d.removeAttribute(n), yt.delete(d)), g || d.removeAttribute(r);
    }), Qt--, Qt || (Je = /* @__PURE__ */ new WeakMap(), Je = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ new WeakMap(), bt = {});
  };
}, Qc = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var n = Array.from(Array.isArray(e) ? e : [e]), o = qc(e);
  return o ? (n.push.apply(n, Array.from(o.querySelectorAll("[aria-live], script"))), Jc(n, o, r, "aria-hidden")) : function() {
    return null;
  };
}, Ee = function() {
  return Ee = Object.assign || function(t) {
    for (var r, n = 1, o = arguments.length; n < o; n++) {
      r = arguments[n];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i]);
    }
    return t;
  }, Ee.apply(this, arguments);
};
function Po(e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
}
function eu(e, t, r) {
  if (r || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return e.concat(i || Array.prototype.slice.call(t));
}
var Ct = "right-scroll-bar-position", Et = "width-before-scroll-bar", tu = "with-scroll-bars-hidden", ru = "--removed-body-scroll-bar-size";
function er(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function nu(e, t) {
  var r = nr(function() {
    return {
      // value
      value: e,
      // last callback
      callback: t,
      // "memoized" public interface
      facade: {
        get current() {
          return r.value;
        },
        set current(n) {
          var o = r.value;
          o !== n && (r.value = n, r.callback(n, o));
        }
      }
    };
  })[0];
  return r.callback = t, r.facade;
}
var ou = typeof window < "u" ? l.useLayoutEffect : l.useEffect, Sn = /* @__PURE__ */ new WeakMap();
function iu(e, t) {
  var r = nu(null, function(n) {
    return e.forEach(function(o) {
      return er(o, n);
    });
  });
  return ou(function() {
    var n = Sn.get(r);
    if (n) {
      var o = new Set(n), i = new Set(e), a = r.current;
      o.forEach(function(s) {
        i.has(s) || er(s, null);
      }), i.forEach(function(s) {
        o.has(s) || er(s, a);
      });
    }
    Sn.set(r, e);
  }, [e]), r;
}
function su(e) {
  return e;
}
function au(e, t) {
  t === void 0 && (t = su);
  var r = [], n = !1, o = {
    read: function() {
      if (n)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return r.length ? r[r.length - 1] : e;
    },
    useMedium: function(i) {
      var a = t(i, n);
      return r.push(a), function() {
        r = r.filter(function(s) {
          return s !== a;
        });
      };
    },
    assignSyncMedium: function(i) {
      for (n = !0; r.length; ) {
        var a = r;
        r = [], a.forEach(i);
      }
      r = {
        push: function(s) {
          return i(s);
        },
        filter: function() {
          return r;
        }
      };
    },
    assignMedium: function(i) {
      n = !0;
      var a = [];
      if (r.length) {
        var s = r;
        r = [], s.forEach(i), a = r;
      }
      var c = function() {
        var p = a;
        a = [], p.forEach(i);
      }, u = function() {
        return Promise.resolve().then(c);
      };
      u(), r = {
        push: function(p) {
          a.push(p), u();
        },
        filter: function(p) {
          return a = a.filter(p), r;
        }
      };
    }
  };
  return o;
}
function lu(e) {
  e === void 0 && (e = {});
  var t = au(null);
  return t.options = Ee({ async: !0, ssr: !1 }, e), t;
}
var _o = function(e) {
  var t = e.sideCar, r = Po(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var n = t.read();
  if (!n)
    throw new Error("Sidecar medium not found");
  return l.createElement(n, Ee({}, r));
};
_o.isSideCarExport = !0;
function cu(e, t) {
  return e.useMedium(t), _o;
}
var Ao = lu(), tr = function() {
}, Lt = l.forwardRef(function(e, t) {
  var r = l.useRef(null), n = l.useState({
    onScrollCapture: tr,
    onWheelCapture: tr,
    onTouchMoveCapture: tr
  }), o = n[0], i = n[1], a = e.forwardProps, s = e.children, c = e.className, u = e.removeScrollBar, p = e.enabled, d = e.shards, h = e.sideCar, g = e.noRelative, x = e.noIsolation, f = e.inert, y = e.allowPinchZoom, w = e.as, v = w === void 0 ? "div" : w, S = e.gapMode, C = Po(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), P = h, _ = iu([r, t]), R = Ee(Ee({}, C), o);
  return l.createElement(
    l.Fragment,
    null,
    p && l.createElement(P, { sideCar: Ao, removeScrollBar: u, shards: d, noRelative: g, noIsolation: x, inert: f, setCallbacks: i, allowPinchZoom: !!y, lockRef: r, gapMode: S }),
    a ? l.cloneElement(l.Children.only(s), Ee(Ee({}, R), { ref: _ })) : l.createElement(v, Ee({}, R, { className: c, ref: _ }), s)
  );
});
Lt.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Lt.classNames = {
  fullWidth: Et,
  zeroRight: Ct
};
var uu = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function du() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = uu();
  return t && e.setAttribute("nonce", t), e;
}
function fu(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function pu(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var mu = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = du()) && (fu(t, r), pu(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, hu = function() {
  var e = mu();
  return function(t, r) {
    l.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, Oo = function() {
  var e = hu(), t = function(r) {
    var n = r.styles, o = r.dynamic;
    return e(n, o), null;
  };
  return t;
}, vu = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, rr = function(e) {
  return parseInt(e || "", 10) || 0;
}, gu = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], n = t[e === "padding" ? "paddingTop" : "marginTop"], o = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [rr(r), rr(n), rr(o)];
}, yu = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return vu;
  var t = gu(e), r = document.documentElement.clientWidth, n = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, n - r + t[2] - t[0])
  };
}, bu = Oo(), nt = "data-scroll-locked", xu = function(e, t, r, n) {
  var o = e.left, i = e.top, a = e.right, s = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(tu, ` {
   overflow: hidden `).concat(n, `;
   padding-right: `).concat(s, "px ").concat(n, `;
  }
  body[`).concat(nt, `] {
    overflow: hidden `).concat(n, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(n, ";"),
    r === "margin" && `
    padding-left: `.concat(o, `px;
    padding-top: `).concat(i, `px;
    padding-right: `).concat(a, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(s, "px ").concat(n, `;
    `),
    r === "padding" && "padding-right: ".concat(s, "px ").concat(n, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Ct, ` {
    right: `).concat(s, "px ").concat(n, `;
  }
  
  .`).concat(Et, ` {
    margin-right: `).concat(s, "px ").concat(n, `;
  }
  
  .`).concat(Ct, " .").concat(Ct, ` {
    right: 0 `).concat(n, `;
  }
  
  .`).concat(Et, " .").concat(Et, ` {
    margin-right: 0 `).concat(n, `;
  }
  
  body[`).concat(nt, `] {
    `).concat(ru, ": ").concat(s, `px;
  }
`);
}, Cn = function() {
  var e = parseInt(document.body.getAttribute(nt) || "0", 10);
  return isFinite(e) ? e : 0;
}, wu = function() {
  l.useEffect(function() {
    return document.body.setAttribute(nt, (Cn() + 1).toString()), function() {
      var e = Cn() - 1;
      e <= 0 ? document.body.removeAttribute(nt) : document.body.setAttribute(nt, e.toString());
    };
  }, []);
}, Su = function(e) {
  var t = e.noRelative, r = e.noImportant, n = e.gapMode, o = n === void 0 ? "margin" : n;
  wu();
  var i = l.useMemo(function() {
    return yu(o);
  }, [o]);
  return l.createElement(bu, { styles: xu(i, !t, o, r ? "" : "!important") });
}, dr = !1;
if (typeof window < "u")
  try {
    var xt = Object.defineProperty({}, "passive", {
      get: function() {
        return dr = !0, !0;
      }
    });
    window.addEventListener("test", xt, xt), window.removeEventListener("test", xt, xt);
  } catch {
    dr = !1;
  }
var Qe = dr ? { passive: !1 } : !1, Cu = function(e) {
  return e.tagName === "TEXTAREA";
}, To = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !Cu(e) && r[t] === "visible")
  );
}, Eu = function(e) {
  return To(e, "overflowY");
}, Ru = function(e) {
  return To(e, "overflowX");
}, En = function(e, t) {
  var r = t.ownerDocument, n = t;
  do {
    typeof ShadowRoot < "u" && n instanceof ShadowRoot && (n = n.host);
    var o = No(e, n);
    if (o) {
      var i = Io(e, n), a = i[1], s = i[2];
      if (a > s)
        return !0;
    }
    n = n.parentNode;
  } while (n && n !== r.body);
  return !1;
}, Pu = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, n = e.clientHeight;
  return [
    t,
    r,
    n
  ];
}, _u = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, n = e.clientWidth;
  return [
    t,
    r,
    n
  ];
}, No = function(e, t) {
  return e === "v" ? Eu(t) : Ru(t);
}, Io = function(e, t) {
  return e === "v" ? Pu(t) : _u(t);
}, Au = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Ou = function(e, t, r, n, o) {
  var i = Au(e, window.getComputedStyle(t).direction), a = i * n, s = r.target, c = t.contains(s), u = !1, p = a > 0, d = 0, h = 0;
  do {
    if (!s)
      break;
    var g = Io(e, s), x = g[0], f = g[1], y = g[2], w = f - y - i * x;
    (x || w) && No(e, s) && (d += w, h += x);
    var v = s.parentNode;
    s = v && v.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? v.host : v;
  } while (
    // portaled content
    !c && s !== document.body || // self content
    c && (t.contains(s) || t === s)
  );
  return (p && Math.abs(d) < 1 || !p && Math.abs(h) < 1) && (u = !0), u;
}, wt = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Rn = function(e) {
  return [e.deltaX, e.deltaY];
}, Pn = function(e) {
  return e && "current" in e ? e.current : e;
}, Tu = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Nu = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Iu = 0, et = [];
function ju(e) {
  var t = l.useRef([]), r = l.useRef([0, 0]), n = l.useRef(), o = l.useState(Iu++)[0], i = l.useState(Oo)[0], a = l.useRef(e);
  l.useEffect(function() {
    a.current = e;
  }, [e]), l.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(o));
      var f = eu([e.lockRef.current], (e.shards || []).map(Pn), !0).filter(Boolean);
      return f.forEach(function(y) {
        return y.classList.add("allow-interactivity-".concat(o));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(o)), f.forEach(function(y) {
          return y.classList.remove("allow-interactivity-".concat(o));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var s = l.useCallback(function(f, y) {
    if ("touches" in f && f.touches.length === 2 || f.type === "wheel" && f.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = wt(f), v = r.current, S = "deltaX" in f ? f.deltaX : v[0] - w[0], C = "deltaY" in f ? f.deltaY : v[1] - w[1], P, _ = f.target, R = Math.abs(S) > Math.abs(C) ? "h" : "v";
    if ("touches" in f && R === "h" && _.type === "range")
      return !1;
    var I = window.getSelection(), $ = I && I.anchorNode, k = $ ? $ === _ || $.contains(_) : !1;
    if (k)
      return !1;
    var F = En(R, _);
    if (!F)
      return !0;
    if (F ? P = R : (P = R === "v" ? "h" : "v", F = En(R, _)), !F)
      return !1;
    if (!n.current && "changedTouches" in f && (S || C) && (n.current = P), !P)
      return !0;
    var O = n.current || P;
    return Ou(O, y, f, O === "h" ? S : C);
  }, []), c = l.useCallback(function(f) {
    var y = f;
    if (!(!et.length || et[et.length - 1] !== i)) {
      var w = "deltaY" in y ? Rn(y) : wt(y), v = t.current.filter(function(P) {
        return P.name === y.type && (P.target === y.target || y.target === P.shadowParent) && Tu(P.delta, w);
      })[0];
      if (v && v.should) {
        y.cancelable && y.preventDefault();
        return;
      }
      if (!v) {
        var S = (a.current.shards || []).map(Pn).filter(Boolean).filter(function(P) {
          return P.contains(y.target);
        }), C = S.length > 0 ? s(y, S[0]) : !a.current.noIsolation;
        C && y.cancelable && y.preventDefault();
      }
    }
  }, []), u = l.useCallback(function(f, y, w, v) {
    var S = { name: f, delta: y, target: w, should: v, shadowParent: ku(w) };
    t.current.push(S), setTimeout(function() {
      t.current = t.current.filter(function(C) {
        return C !== S;
      });
    }, 1);
  }, []), p = l.useCallback(function(f) {
    r.current = wt(f), n.current = void 0;
  }, []), d = l.useCallback(function(f) {
    u(f.type, Rn(f), f.target, s(f, e.lockRef.current));
  }, []), h = l.useCallback(function(f) {
    u(f.type, wt(f), f.target, s(f, e.lockRef.current));
  }, []);
  l.useEffect(function() {
    return et.push(i), e.setCallbacks({
      onScrollCapture: d,
      onWheelCapture: d,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, Qe), document.addEventListener("touchmove", c, Qe), document.addEventListener("touchstart", p, Qe), function() {
      et = et.filter(function(f) {
        return f !== i;
      }), document.removeEventListener("wheel", c, Qe), document.removeEventListener("touchmove", c, Qe), document.removeEventListener("touchstart", p, Qe);
    };
  }, []);
  var g = e.removeScrollBar, x = e.inert;
  return l.createElement(
    l.Fragment,
    null,
    x ? l.createElement(i, { styles: Nu(o) }) : null,
    g ? l.createElement(Su, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function ku(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Du = cu(Ao, ju);
var jo = l.forwardRef(function(e, t) {
  return l.createElement(Lt, Ee({}, e, { ref: t, sideCar: Du }));
});
jo.classNames = Lt.classNames;
var Lu = [" ", "Enter", "ArrowUp", "ArrowDown"], Mu = [" ", "Enter"], Ke = "Select", [Mt, $t, $u] = Xs(Ke), [lt] = qs(Ke, [
  $u,
  po
]), Ft = po(), [Fu, He] = lt(Ke), [Wu, Vu] = lt(Ke), ko = (e) => {
  const {
    __scopeSelect: t,
    children: r,
    open: n,
    defaultOpen: o,
    onOpenChange: i,
    value: a,
    defaultValue: s,
    onValueChange: c,
    dir: u,
    name: p,
    autoComplete: d,
    disabled: h,
    required: g,
    form: x
  } = e, f = Ft(t), [y, w] = l.useState(null), [v, S] = l.useState(null), [C, P] = l.useState(!1), _ = Qs(u), [R, I] = wn({
    prop: n,
    defaultProp: o ?? !1,
    onChange: i,
    caller: Ke
  }), [$, k] = wn({
    prop: a,
    defaultProp: s,
    onChange: c,
    caller: Ke
  }), F = l.useRef(null), O = y ? x || !!y.closest("form") : !0, [W, D] = l.useState(/* @__PURE__ */ new Set()), U = Array.from(W).map((L) => L.props.value).join(";");
  return /* @__PURE__ */ b.jsx(gc, { ...f, children: /* @__PURE__ */ b.jsxs(
    Fu,
    {
      required: g,
      scope: t,
      trigger: y,
      onTriggerChange: w,
      valueNode: v,
      onValueNodeChange: S,
      valueNodeHasChildren: C,
      onValueNodeHasChildrenChange: P,
      contentId: xr(),
      value: $,
      onValueChange: k,
      open: R,
      onOpenChange: I,
      dir: _,
      triggerPointerDownPosRef: F,
      disabled: h,
      children: [
        /* @__PURE__ */ b.jsx(Mt.Provider, { scope: t, children: /* @__PURE__ */ b.jsx(
          Wu,
          {
            scope: e.__scopeSelect,
            onNativeOptionAdd: l.useCallback((L) => {
              D((V) => new Set(V).add(L));
            }, []),
            onNativeOptionRemove: l.useCallback((L) => {
              D((V) => {
                const T = new Set(V);
                return T.delete(L), T;
              });
            }, []),
            children: r
          }
        ) }),
        O ? /* @__PURE__ */ b.jsxs(
          ri,
          {
            "aria-hidden": !0,
            required: g,
            tabIndex: -1,
            name: p,
            autoComplete: d,
            value: $,
            onChange: (L) => k(L.target.value),
            disabled: h,
            form: x,
            children: [
              $ === void 0 ? /* @__PURE__ */ b.jsx("option", { value: "" }) : null,
              Array.from(W)
            ]
          },
          U
        ) : null
      ]
    }
  ) });
};
ko.displayName = Ke;
var Do = "SelectTrigger", Lo = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, disabled: n = !1, ...o } = e, i = Ft(r), a = He(Do, r), s = a.disabled || n, c = ie(t, a.onTriggerChange), u = $t(r), p = l.useRef("touch"), [d, h, g] = oi((f) => {
      const y = u().filter((S) => !S.disabled), w = y.find((S) => S.value === a.value), v = ii(y, f, w);
      v !== void 0 && a.onValueChange(v.value);
    }), x = (f) => {
      s || (a.onOpenChange(!0), g()), f && (a.triggerPointerDownPosRef.current = {
        x: Math.round(f.pageX),
        y: Math.round(f.pageY)
      });
    };
    return /* @__PURE__ */ b.jsx(yc, { asChild: !0, ...i, children: /* @__PURE__ */ b.jsx(
      fe.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": a.contentId,
        "aria-expanded": a.open,
        "aria-required": a.required,
        "aria-autocomplete": "none",
        dir: a.dir,
        "data-state": a.open ? "open" : "closed",
        disabled: s,
        "data-disabled": s ? "" : void 0,
        "data-placeholder": ni(a.value) ? "" : void 0,
        ...o,
        ref: c,
        onClick: oe(o.onClick, (f) => {
          f.currentTarget.focus(), p.current !== "mouse" && x(f);
        }),
        onPointerDown: oe(o.onPointerDown, (f) => {
          p.current = f.pointerType;
          const y = f.target;
          y.hasPointerCapture(f.pointerId) && y.releasePointerCapture(f.pointerId), f.button === 0 && f.ctrlKey === !1 && f.pointerType === "mouse" && (x(f), f.preventDefault());
        }),
        onKeyDown: oe(o.onKeyDown, (f) => {
          const y = d.current !== "";
          !(f.ctrlKey || f.altKey || f.metaKey) && f.key.length === 1 && h(f.key), !(y && f.key === " ") && Lu.includes(f.key) && (x(), f.preventDefault());
        })
      }
    ) });
  }
);
Lo.displayName = Do;
var Mo = "SelectValue", $o = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, className: n, style: o, children: i, placeholder: a = "", ...s } = e, c = He(Mo, r), { onValueNodeHasChildrenChange: u } = c, p = i !== void 0, d = ie(t, c.onValueNodeChange);
    return se(() => {
      u(p);
    }, [u, p]), /* @__PURE__ */ b.jsx(
      fe.span,
      {
        ...s,
        ref: d,
        style: { pointerEvents: "none" },
        children: ni(c.value) ? /* @__PURE__ */ b.jsx(b.Fragment, { children: a }) : i
      }
    );
  }
);
$o.displayName = Mo;
var Bu = "SelectIcon", Fo = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, children: n, ...o } = e;
    return /* @__PURE__ */ b.jsx(fe.span, { "aria-hidden": !0, ...o, ref: t, children: n || "▼" });
  }
);
Fo.displayName = Bu;
var zu = "SelectPortal", Wo = (e) => /* @__PURE__ */ b.jsx(So, { asChild: !0, ...e });
Wo.displayName = zu;
var Xe = "SelectContent", Vo = l.forwardRef(
  (e, t) => {
    const r = He(Xe, e.__scopeSelect), [n, o] = l.useState();
    if (se(() => {
      o(new DocumentFragment());
    }, []), !r.open) {
      const i = n;
      return i ? Nt.createPortal(
        /* @__PURE__ */ b.jsx(Bo, { scope: e.__scopeSelect, children: /* @__PURE__ */ b.jsx(Mt.Slot, { scope: e.__scopeSelect, children: /* @__PURE__ */ b.jsx("div", { children: e.children }) }) }),
        i
      ) : null;
    }
    return /* @__PURE__ */ b.jsx(zo, { ...e, ref: t });
  }
);
Vo.displayName = Xe;
var ye = 10, [Bo, Ue] = lt(Xe), Hu = "SelectContentImpl", Uu = /* @__PURE__ */ Co("SelectContent.RemoveScroll"), zo = l.forwardRef(
  (e, t) => {
    const {
      __scopeSelect: r,
      position: n = "item-aligned",
      onCloseAutoFocus: o,
      onEscapeKeyDown: i,
      onPointerDownOutside: a,
      //
      // PopperContent props
      side: s,
      sideOffset: c,
      align: u,
      alignOffset: p,
      arrowPadding: d,
      collisionBoundary: h,
      collisionPadding: g,
      sticky: x,
      hideWhenDetached: f,
      avoidCollisions: y,
      //
      ...w
    } = e, v = He(Xe, r), [S, C] = l.useState(null), [P, _] = l.useState(null), R = ie(t, (N) => C(N)), [I, $] = l.useState(null), [k, F] = l.useState(
      null
    ), O = $t(r), [W, D] = l.useState(!1), U = l.useRef(!1);
    l.useEffect(() => {
      if (S) return Qc(S);
    }, [S]), va();
    const L = l.useCallback(
      (N) => {
        const [K, ...re] = O().map((Y) => Y.ref.current), [G] = re.slice(-1), X = document.activeElement;
        for (const Y of N)
          if (Y === X || (Y == null || Y.scrollIntoView({ block: "nearest" }), Y === K && P && (P.scrollTop = 0), Y === G && P && (P.scrollTop = P.scrollHeight), Y == null || Y.focus(), document.activeElement !== X)) return;
      },
      [O, P]
    ), V = l.useCallback(
      () => L([I, S]),
      [L, I, S]
    );
    l.useEffect(() => {
      W && V();
    }, [W, V]);
    const { onOpenChange: T, triggerPointerDownPosRef: z } = v;
    l.useEffect(() => {
      if (S) {
        let N = { x: 0, y: 0 };
        const K = (G) => {
          var X, Y;
          N = {
            x: Math.abs(Math.round(G.pageX) - (((X = z.current) == null ? void 0 : X.x) ?? 0)),
            y: Math.abs(Math.round(G.pageY) - (((Y = z.current) == null ? void 0 : Y.y) ?? 0))
          };
        }, re = (G) => {
          N.x <= 10 && N.y <= 10 ? G.preventDefault() : S.contains(G.target) || T(!1), document.removeEventListener("pointermove", K), z.current = null;
        };
        return z.current !== null && (document.addEventListener("pointermove", K), document.addEventListener("pointerup", re, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", K), document.removeEventListener("pointerup", re, { capture: !0 });
        };
      }
    }, [S, T, z]), l.useEffect(() => {
      const N = () => T(!1);
      return window.addEventListener("blur", N), window.addEventListener("resize", N), () => {
        window.removeEventListener("blur", N), window.removeEventListener("resize", N);
      };
    }, [T]);
    const [te, Q] = oi((N) => {
      const K = O().filter((X) => !X.disabled), re = K.find((X) => X.ref.current === document.activeElement), G = ii(K, N, re);
      G && setTimeout(() => G.ref.current.focus());
    }), ke = l.useCallback(
      (N, K, re) => {
        const G = !U.current && !re;
        (v.value !== void 0 && v.value === K || G) && ($(N), G && (U.current = !0));
      },
      [v.value]
    ), De = l.useCallback(() => S == null ? void 0 : S.focus(), [S]), Se = l.useCallback(
      (N, K, re) => {
        const G = !U.current && !re;
        (v.value !== void 0 && v.value === K || G) && F(N);
      },
      [v.value]
    ), Le = n === "popper" ? fr : Ho, ve = Le === fr ? {
      side: s,
      sideOffset: c,
      align: u,
      alignOffset: p,
      arrowPadding: d,
      collisionBoundary: h,
      collisionPadding: g,
      sticky: x,
      hideWhenDetached: f,
      avoidCollisions: y
    } : {};
    return /* @__PURE__ */ b.jsx(
      Bo,
      {
        scope: r,
        content: S,
        viewport: P,
        onViewportChange: _,
        itemRefCallback: ke,
        selectedItem: I,
        onItemLeave: De,
        itemTextRefCallback: Se,
        focusSelectedItem: V,
        selectedItemText: k,
        position: n,
        isPositioned: W,
        searchRef: te,
        children: /* @__PURE__ */ b.jsx(jo, { as: Uu, allowPinchZoom: !0, children: /* @__PURE__ */ b.jsx(
          qn,
          {
            asChild: !0,
            trapped: v.open,
            onMountAutoFocus: (N) => {
              N.preventDefault();
            },
            onUnmountAutoFocus: oe(o, (N) => {
              var K;
              (K = v.trigger) == null || K.focus({ preventScroll: !0 }), N.preventDefault();
            }),
            children: /* @__PURE__ */ b.jsx(
              Kn,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: i,
                onPointerDownOutside: a,
                onFocusOutside: (N) => N.preventDefault(),
                onDismiss: () => v.onOpenChange(!1),
                children: /* @__PURE__ */ b.jsx(
                  Le,
                  {
                    role: "listbox",
                    id: v.contentId,
                    "data-state": v.open ? "open" : "closed",
                    dir: v.dir,
                    onContextMenu: (N) => N.preventDefault(),
                    ...w,
                    ...ve,
                    onPlaced: () => D(!0),
                    ref: R,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...w.style
                    },
                    onKeyDown: oe(w.onKeyDown, (N) => {
                      const K = N.ctrlKey || N.altKey || N.metaKey;
                      if (N.key === "Tab" && N.preventDefault(), !K && N.key.length === 1 && Q(N.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(N.key)) {
                        let G = O().filter((X) => !X.disabled).map((X) => X.ref.current);
                        if (["ArrowUp", "End"].includes(N.key) && (G = G.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(N.key)) {
                          const X = N.target, Y = G.indexOf(X);
                          G = G.slice(Y + 1);
                        }
                        setTimeout(() => L(G)), N.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }
);
zo.displayName = Hu;
var Gu = "SelectItemAlignedPosition", Ho = l.forwardRef((e, t) => {
  const { __scopeSelect: r, onPlaced: n, ...o } = e, i = He(Xe, r), a = Ue(Xe, r), [s, c] = l.useState(null), [u, p] = l.useState(null), d = ie(t, (R) => p(R)), h = $t(r), g = l.useRef(!1), x = l.useRef(!0), { viewport: f, selectedItem: y, selectedItemText: w, focusSelectedItem: v } = a, S = l.useCallback(() => {
    if (i.trigger && i.valueNode && s && u && f && y && w) {
      const R = i.trigger.getBoundingClientRect(), I = u.getBoundingClientRect(), $ = i.valueNode.getBoundingClientRect(), k = w.getBoundingClientRect();
      if (i.dir !== "rtl") {
        const X = k.left - I.left, Y = $.left - X, ae = R.left - Y, pe = R.width + ae, Ce = Math.max(pe, I.width), ge = window.innerWidth - ye, Me = en(Y, [
          ye,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(ye, ge - Ce)
        ]);
        s.style.minWidth = pe + "px", s.style.left = Me + "px";
      } else {
        const X = I.right - k.right, Y = window.innerWidth - $.right - X, ae = window.innerWidth - R.right - Y, pe = R.width + ae, Ce = Math.max(pe, I.width), ge = window.innerWidth - ye, Me = en(Y, [
          ye,
          Math.max(ye, ge - Ce)
        ]);
        s.style.minWidth = pe + "px", s.style.right = Me + "px";
      }
      const F = h(), O = window.innerHeight - ye * 2, W = f.scrollHeight, D = window.getComputedStyle(u), U = parseInt(D.borderTopWidth, 10), L = parseInt(D.paddingTop, 10), V = parseInt(D.borderBottomWidth, 10), T = parseInt(D.paddingBottom, 10), z = U + L + W + T + V, te = Math.min(y.offsetHeight * 5, z), Q = window.getComputedStyle(f), ke = parseInt(Q.paddingTop, 10), De = parseInt(Q.paddingBottom, 10), Se = R.top + R.height / 2 - ye, Le = O - Se, ve = y.offsetHeight / 2, N = y.offsetTop + ve, K = U + L + N, re = z - K;
      if (K <= Se) {
        const X = F.length > 0 && y === F[F.length - 1].ref.current;
        s.style.bottom = "0px";
        const Y = u.clientHeight - f.offsetTop - f.offsetHeight, ae = Math.max(
          Le,
          ve + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (X ? De : 0) + Y + V
        ), pe = K + ae;
        s.style.height = pe + "px";
      } else {
        const X = F.length > 0 && y === F[0].ref.current;
        s.style.top = "0px";
        const ae = Math.max(
          Se,
          U + f.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (X ? ke : 0) + ve
        ) + re;
        s.style.height = ae + "px", f.scrollTop = K - Se + f.offsetTop;
      }
      s.style.margin = `${ye}px 0`, s.style.minHeight = te + "px", s.style.maxHeight = O + "px", n == null || n(), requestAnimationFrame(() => g.current = !0);
    }
  }, [
    h,
    i.trigger,
    i.valueNode,
    s,
    u,
    f,
    y,
    w,
    i.dir,
    n
  ]);
  se(() => S(), [S]);
  const [C, P] = l.useState();
  se(() => {
    u && P(window.getComputedStyle(u).zIndex);
  }, [u]);
  const _ = l.useCallback(
    (R) => {
      R && x.current === !0 && (S(), v == null || v(), x.current = !1);
    },
    [S, v]
  );
  return /* @__PURE__ */ b.jsx(
    Ku,
    {
      scope: r,
      contentWrapper: s,
      shouldExpandOnScrollRef: g,
      onScrollButtonChange: _,
      children: /* @__PURE__ */ b.jsx(
        "div",
        {
          ref: c,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: C
          },
          children: /* @__PURE__ */ b.jsx(
            fe.div,
            {
              ...o,
              ref: d,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...o.style
              }
            }
          )
        }
      )
    }
  );
});
Ho.displayName = Gu;
var Yu = "SelectPopperPosition", fr = l.forwardRef((e, t) => {
  const {
    __scopeSelect: r,
    align: n = "start",
    collisionPadding: o = ye,
    ...i
  } = e, a = Ft(r);
  return /* @__PURE__ */ b.jsx(
    bc,
    {
      ...a,
      ...i,
      ref: t,
      align: n,
      collisionPadding: o,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...i.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
});
fr.displayName = Yu;
var [Ku, Or] = lt(Xe, {}), pr = "SelectViewport", Uo = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, nonce: n, ...o } = e, i = Ue(pr, r), a = Or(pr, r), s = ie(t, i.onViewportChange), c = l.useRef(0);
    return /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: n
        }
      ),
      /* @__PURE__ */ b.jsx(Mt.Slot, { scope: r, children: /* @__PURE__ */ b.jsx(
        fe.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...o,
          ref: s,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflow: "hidden auto",
            ...o.style
          },
          onScroll: oe(o.onScroll, (u) => {
            const p = u.currentTarget, { contentWrapper: d, shouldExpandOnScrollRef: h } = a;
            if (h != null && h.current && d) {
              const g = Math.abs(c.current - p.scrollTop);
              if (g > 0) {
                const x = window.innerHeight - ye * 2, f = parseFloat(d.style.minHeight), y = parseFloat(d.style.height), w = Math.max(f, y);
                if (w < x) {
                  const v = w + g, S = Math.min(x, v), C = v - S;
                  d.style.height = S + "px", d.style.bottom === "0px" && (p.scrollTop = C > 0 ? C : 0, d.style.justifyContent = "flex-end");
                }
              }
            }
            c.current = p.scrollTop;
          })
        }
      ) })
    ] });
  }
);
Uo.displayName = pr;
var Go = "SelectGroup", [Xu, qu] = lt(Go), Zu = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, ...n } = e, o = xr();
    return /* @__PURE__ */ b.jsx(Xu, { scope: r, id: o, children: /* @__PURE__ */ b.jsx(fe.div, { role: "group", "aria-labelledby": o, ...n, ref: t }) });
  }
);
Zu.displayName = Go;
var Yo = "SelectLabel", Ju = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, ...n } = e, o = qu(Yo, r);
    return /* @__PURE__ */ b.jsx(fe.div, { id: o.id, ...n, ref: t });
  }
);
Ju.displayName = Yo;
var Tt = "SelectItem", [Qu, Ko] = lt(Tt), Xo = l.forwardRef(
  (e, t) => {
    const {
      __scopeSelect: r,
      value: n,
      disabled: o = !1,
      textValue: i,
      ...a
    } = e, s = He(Tt, r), c = Ue(Tt, r), u = s.value === n, [p, d] = l.useState(i ?? ""), [h, g] = l.useState(!1), x = ie(
      t,
      (v) => {
        var S;
        return (S = c.itemRefCallback) == null ? void 0 : S.call(c, v, n, o);
      }
    ), f = xr(), y = l.useRef("touch"), w = () => {
      o || (s.onValueChange(n), s.onOpenChange(!1));
    };
    if (n === "")
      throw new Error(
        "A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder."
      );
    return /* @__PURE__ */ b.jsx(
      Qu,
      {
        scope: r,
        value: n,
        disabled: o,
        textId: f,
        isSelected: u,
        onItemTextChange: l.useCallback((v) => {
          d((S) => S || ((v == null ? void 0 : v.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ b.jsx(
          Mt.ItemSlot,
          {
            scope: r,
            value: n,
            disabled: o,
            textValue: p,
            children: /* @__PURE__ */ b.jsx(
              fe.div,
              {
                role: "option",
                "aria-labelledby": f,
                "data-highlighted": h ? "" : void 0,
                "aria-selected": u && h,
                "data-state": u ? "checked" : "unchecked",
                "aria-disabled": o || void 0,
                "data-disabled": o ? "" : void 0,
                tabIndex: o ? void 0 : -1,
                ...a,
                ref: x,
                onFocus: oe(a.onFocus, () => g(!0)),
                onBlur: oe(a.onBlur, () => g(!1)),
                onClick: oe(a.onClick, () => {
                  y.current !== "mouse" && w();
                }),
                onPointerUp: oe(a.onPointerUp, () => {
                  y.current === "mouse" && w();
                }),
                onPointerDown: oe(a.onPointerDown, (v) => {
                  y.current = v.pointerType;
                }),
                onPointerMove: oe(a.onPointerMove, (v) => {
                  var S;
                  y.current = v.pointerType, o ? (S = c.onItemLeave) == null || S.call(c) : y.current === "mouse" && v.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: oe(a.onPointerLeave, (v) => {
                  var S;
                  v.currentTarget === document.activeElement && ((S = c.onItemLeave) == null || S.call(c));
                }),
                onKeyDown: oe(a.onKeyDown, (v) => {
                  var C;
                  ((C = c.searchRef) == null ? void 0 : C.current) !== "" && v.key === " " || (Mu.includes(v.key) && w(), v.key === " " && v.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }
);
Xo.displayName = Tt;
var pt = "SelectItemText", qo = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, className: n, style: o, ...i } = e, a = He(pt, r), s = Ue(pt, r), c = Ko(pt, r), u = Vu(pt, r), [p, d] = l.useState(null), h = ie(
      t,
      (w) => d(w),
      c.onItemTextChange,
      (w) => {
        var v;
        return (v = s.itemTextRefCallback) == null ? void 0 : v.call(s, w, c.value, c.disabled);
      }
    ), g = p == null ? void 0 : p.textContent, x = l.useMemo(
      () => /* @__PURE__ */ b.jsx("option", { value: c.value, disabled: c.disabled, children: g }, c.value),
      [c.disabled, c.value, g]
    ), { onNativeOptionAdd: f, onNativeOptionRemove: y } = u;
    return se(() => (f(x), () => y(x)), [f, y, x]), /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(fe.span, { id: c.textId, ...i, ref: h }),
      c.isSelected && a.valueNode && !a.valueNodeHasChildren ? Nt.createPortal(i.children, a.valueNode) : null
    ] });
  }
);
qo.displayName = pt;
var Zo = "SelectItemIndicator", Jo = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, ...n } = e;
    return Ko(Zo, r).isSelected ? /* @__PURE__ */ b.jsx(fe.span, { "aria-hidden": !0, ...n, ref: t }) : null;
  }
);
Jo.displayName = Zo;
var mr = "SelectScrollUpButton", Qo = l.forwardRef((e, t) => {
  const r = Ue(mr, e.__scopeSelect), n = Or(mr, e.__scopeSelect), [o, i] = l.useState(!1), a = ie(t, n.onScrollButtonChange);
  return se(() => {
    if (r.viewport && r.isPositioned) {
      let s = function() {
        const u = c.scrollTop > 0;
        i(u);
      };
      const c = r.viewport;
      return s(), c.addEventListener("scroll", s), () => c.removeEventListener("scroll", s);
    }
  }, [r.viewport, r.isPositioned]), o ? /* @__PURE__ */ b.jsx(
    ti,
    {
      ...e,
      ref: a,
      onAutoScroll: () => {
        const { viewport: s, selectedItem: c } = r;
        s && c && (s.scrollTop = s.scrollTop - c.offsetHeight);
      }
    }
  ) : null;
});
Qo.displayName = mr;
var hr = "SelectScrollDownButton", ei = l.forwardRef((e, t) => {
  const r = Ue(hr, e.__scopeSelect), n = Or(hr, e.__scopeSelect), [o, i] = l.useState(!1), a = ie(t, n.onScrollButtonChange);
  return se(() => {
    if (r.viewport && r.isPositioned) {
      let s = function() {
        const u = c.scrollHeight - c.clientHeight, p = Math.ceil(c.scrollTop) < u;
        i(p);
      };
      const c = r.viewport;
      return s(), c.addEventListener("scroll", s), () => c.removeEventListener("scroll", s);
    }
  }, [r.viewport, r.isPositioned]), o ? /* @__PURE__ */ b.jsx(
    ti,
    {
      ...e,
      ref: a,
      onAutoScroll: () => {
        const { viewport: s, selectedItem: c } = r;
        s && c && (s.scrollTop = s.scrollTop + c.offsetHeight);
      }
    }
  ) : null;
});
ei.displayName = hr;
var ti = l.forwardRef((e, t) => {
  const { __scopeSelect: r, onAutoScroll: n, ...o } = e, i = Ue("SelectScrollButton", r), a = l.useRef(null), s = $t(r), c = l.useCallback(() => {
    a.current !== null && (window.clearInterval(a.current), a.current = null);
  }, []);
  return l.useEffect(() => () => c(), [c]), se(() => {
    var p;
    const u = s().find((d) => d.ref.current === document.activeElement);
    (p = u == null ? void 0 : u.ref.current) == null || p.scrollIntoView({ block: "nearest" });
  }, [s]), /* @__PURE__ */ b.jsx(
    fe.div,
    {
      "aria-hidden": !0,
      ...o,
      ref: t,
      style: { flexShrink: 0, ...o.style },
      onPointerDown: oe(o.onPointerDown, () => {
        a.current === null && (a.current = window.setInterval(n, 50));
      }),
      onPointerMove: oe(o.onPointerMove, () => {
        var u;
        (u = i.onItemLeave) == null || u.call(i), a.current === null && (a.current = window.setInterval(n, 50));
      }),
      onPointerLeave: oe(o.onPointerLeave, () => {
        c();
      })
    }
  );
}), ed = "SelectSeparator", td = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, ...n } = e;
    return /* @__PURE__ */ b.jsx(fe.div, { "aria-hidden": !0, ...n, ref: t });
  }
);
td.displayName = ed;
var vr = "SelectArrow", rd = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, ...n } = e, o = Ft(r), i = He(vr, r), a = Ue(vr, r);
    return i.open && a.position === "popper" ? /* @__PURE__ */ b.jsx(xc, { ...o, ...n, ref: t }) : null;
  }
);
rd.displayName = vr;
var nd = "SelectBubbleInput", ri = l.forwardRef(
  ({ __scopeSelect: e, value: t, ...r }, n) => {
    const o = l.useRef(null), i = ie(n, o), a = Fc(t);
    return l.useEffect(() => {
      const s = o.current;
      if (!s) return;
      const c = window.HTMLSelectElement.prototype, p = Object.getOwnPropertyDescriptor(
        c,
        "value"
      ).set;
      if (a !== t && p) {
        const d = new Event("change", { bubbles: !0 });
        p.call(s, t), s.dispatchEvent(d);
      }
    }, [a, t]), /* @__PURE__ */ b.jsx(
      fe.select,
      {
        ...r,
        style: { ...Eo, ...r.style },
        ref: i,
        defaultValue: t
      }
    );
  }
);
ri.displayName = nd;
function ni(e) {
  return e === "" || e === void 0;
}
function oi(e) {
  const t = Ve(e), r = l.useRef(""), n = l.useRef(0), o = l.useCallback(
    (a) => {
      const s = r.current + a;
      t(s), function c(u) {
        r.current = u, window.clearTimeout(n.current), u !== "" && (n.current = window.setTimeout(() => c(""), 1e3));
      }(s);
    },
    [t]
  ), i = l.useCallback(() => {
    r.current = "", window.clearTimeout(n.current);
  }, []);
  return l.useEffect(() => () => window.clearTimeout(n.current), []), [r, o, i];
}
function ii(e, t, r) {
  const o = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, i = r ? e.indexOf(r) : -1;
  let a = od(e, Math.max(i, 0));
  o.length === 1 && (a = a.filter((u) => u !== r));
  const c = a.find(
    (u) => u.textValue.toLowerCase().startsWith(o.toLowerCase())
  );
  return c !== r ? c : void 0;
}
function od(e, t) {
  return e.map((r, n) => e[(t + n) % e.length]);
}
var id = ko, sd = Lo, ad = $o, ld = Fo, cd = Wo, ud = Vo, dd = Uo, fd = Xo, pd = qo, md = Jo, hd = Qo, vd = ei;
function gd({
  ...e
}) {
  return /* @__PURE__ */ b.jsx(id, { "data-slot": "select", ...e });
}
function yd({
  ...e
}) {
  return /* @__PURE__ */ b.jsx(ad, { "data-slot": "select-value", ...e });
}
function bd({
  className: e,
  size: t = "default",
  children: r,
  ...n
}) {
  return /* @__PURE__ */ b.jsxs(
    sd,
    {
      "data-slot": "select-trigger",
      "data-size": t,
      className: he(
        "border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        e
      ),
      ...n,
      children: [
        r,
        /* @__PURE__ */ b.jsx(ld, { asChild: !0, children: /* @__PURE__ */ b.jsx(An, { className: "size-4 opacity-50" }) })
      ]
    }
  );
}
function xd({
  className: e,
  children: t,
  position: r = "popper",
  ...n
}) {
  return /* @__PURE__ */ b.jsx(cd, { children: /* @__PURE__ */ b.jsxs(
    ud,
    {
      "data-slot": "select-content",
      className: he(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md",
        r === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        e
      ),
      position: r,
      ...n,
      children: [
        /* @__PURE__ */ b.jsx(wd, {}),
        /* @__PURE__ */ b.jsx(
          dd,
          {
            className: he(
              "p-1",
              r === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
            ),
            children: t
          }
        ),
        /* @__PURE__ */ b.jsx(Sd, {})
      ]
    }
  ) });
}
function _n({
  className: e,
  children: t,
  ...r
}) {
  return /* @__PURE__ */ b.jsxs(
    fd,
    {
      "data-slot": "select-item",
      className: he(
        "focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        e
      ),
      ...r,
      children: [
        /* @__PURE__ */ b.jsx("span", { className: "absolute right-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ b.jsx(md, { children: /* @__PURE__ */ b.jsx(Oi, { className: "size-4" }) }) }),
        /* @__PURE__ */ b.jsx(pd, { children: t })
      ]
    }
  );
}
function wd({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ b.jsx(
    hd,
    {
      "data-slot": "select-scroll-up-button",
      className: he(
        "flex cursor-default items-center justify-center py-1",
        e
      ),
      ...t,
      children: /* @__PURE__ */ b.jsx(Ti, { className: "size-4" })
    }
  );
}
function Sd({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ b.jsx(
    vd,
    {
      "data-slot": "select-scroll-down-button",
      className: he(
        "flex cursor-default items-center justify-center py-1",
        e
      ),
      ...t,
      children: /* @__PURE__ */ b.jsx(An, { className: "size-4" })
    }
  );
}
const Pd = ({
  sites: e,
  startDate: t = /* @__PURE__ */ new Date(),
  onSiteChange: r,
  onShiftClick: n,
  onDateCellClick: o
}) => {
  const [i, a] = nr(t), [s, c] = nr("all"), p = ((v) => {
    const S = [], C = new Date(v);
    C.setDate(C.getDate() - C.getDay() + 1);
    for (let P = 0; P < 7; P++) {
      const _ = new Date(C);
      _.setDate(_.getDate() + P), S.push(_);
    }
    return S;
  })(i), d = (v) => v.toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric"
  }), h = (v) => v.toISOString().split("T")[0], g = () => {
    const v = new Date(i);
    v.setDate(v.getDate() - 7), a(v);
  }, x = () => {
    const v = new Date(i);
    v.setDate(v.getDate() + 7), a(v);
  }, f = () => {
    const v = p[0], S = p[6];
    return `${v.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    })} - ${S.toLocaleDateString("en-US", {
      day: "numeric"
    })}, ${S.getFullYear()}`;
  }, y = s === "all" ? e : e.filter((v) => v.siteId === s), w = (v) => {
    c(v), r && r(v);
  };
  return /* @__PURE__ */ b.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ b.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ b.jsxs(gd, { value: s, onValueChange: w, children: [
        /* @__PURE__ */ b.jsx(bd, { className: "w-[200px]", children: /* @__PURE__ */ b.jsx(yd, { placeholder: "Select Site" }) }),
        /* @__PURE__ */ b.jsxs(xd, { children: [
          /* @__PURE__ */ b.jsx(_n, { value: "all", children: "All Sites" }),
          e.map((v) => /* @__PURE__ */ b.jsx(_n, { value: v.siteId, children: v.siteName }, v.siteId))
        ] })
      ] }),
      /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ b.jsx(
          Xr,
          {
            variant: "outline",
            size: "icon",
            onClick: g,
            className: "h-8 w-8",
            children: /* @__PURE__ */ b.jsx(Ni, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ b.jsx("span", { className: "text-sm font-medium min-w-[200px] text-center", children: f() }),
        /* @__PURE__ */ b.jsx(
          Xr,
          {
            variant: "outline",
            size: "icon",
            onClick: x,
            className: "h-8 w-8",
            children: /* @__PURE__ */ b.jsx(Ii, { className: "h-4 w-4" })
          }
        )
      ] }),
      /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ b.jsx("div", { className: "w-3 h-3 bg-[#29CC39] rounded" }),
          /* @__PURE__ */ b.jsx("span", { className: "text-sm", children: "Published" })
        ] }),
        /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ b.jsx("div", { className: "w-3 h-3 bg-[#FFCB33] rounded" }),
          /* @__PURE__ */ b.jsx("span", { className: "text-sm", children: "Un Published" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ b.jsx(Cs, { className: "overflow-hidden", children: /* @__PURE__ */ b.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ b.jsxs("table", { className: "w-full border-collapse", children: [
      /* @__PURE__ */ b.jsx("thead", { children: /* @__PURE__ */ b.jsxs("tr", { className: "border-b border-[#EEEFF2] bg-gray-50", children: [
        /* @__PURE__ */ b.jsx("th", { className: "p-3 text-left font-semibold text-sm min-w-[180px] sticky left-0 bg-gray-50 z-10 border-r border-[#EEEFF2]", children: "Sites" }),
        p.map((v, S) => /* @__PURE__ */ b.jsx(
          "th",
          {
            className: "p-3 text-center font-semibold text-sm min-w-[120px] border-l border-[#EEEFF2]",
            children: d(v)
          },
          S
        ))
      ] }) }),
      /* @__PURE__ */ b.jsx("tbody", { children: y.map((v) => /* @__PURE__ */ b.jsxs("tr", { className: "border-b border-[#EEEFF2]", children: [
        /* @__PURE__ */ b.jsx("td", { className: "p-3 sticky left-0 bg-white z-10 border-r border-[#EEEFF2]", children: /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ b.jsxs($s, { className: "h-8 w-8", children: [
            /* @__PURE__ */ b.jsx(
              Fs,
              {
                src: v.siteAvatar,
                alt: v.siteName
              }
            ),
            /* @__PURE__ */ b.jsx(Ws, { children: v.siteName.charAt(0).toUpperCase() })
          ] }),
          /* @__PURE__ */ b.jsxs("div", { children: [
            /* @__PURE__ */ b.jsx("div", { className: "font-medium text-sm", children: v.siteName }),
            /* @__PURE__ */ b.jsx("div", { className: "text-xs text-gray-500", children: v.location })
          ] })
        ] }) }),
        p.map((S, C) => {
          const P = h(S), _ = v.schedules[P] || [];
          return /* @__PURE__ */ b.jsx(
            "td",
            {
              className: `py-2 align-top border-l border-[#EEEFF2] min-h-[80px] px-0 ${_.length === 0 && o ? "cursor-pointer hover:bg-gray-50" : ""}`,
              onClick: () => _.length === 0 && o && o(P, v),
              children: /* @__PURE__ */ b.jsx("div", { className: "space-y-1", children: _.map((R) => {
                const I = P === R.startDate, $ = P === R.endDate, k = R.startDate !== R.endDate, F = _.length > 1;
                return /* @__PURE__ */ b.jsxs(
                  "div",
                  {
                    onClick: (O) => {
                      O.stopPropagation(), n && n(R, P, v);
                    },
                    className: `cursor-pointer p-1.5 border border-[#EEEFF2] relative z-10 flex flex-col justify-between ${F ? "min-h-[38px]" : "min-h-[64px]"} ${R.status === "published" ? "bg-[#F4FDF5] border-l-[#29CC39]" : "bg-[#FFF9E6] border-l-[#FFCB33]"} ${k ? I ? "ml-2 rounded-l-md border-r-0 border-l-2" : $ ? "mr-2 rounded-r-md border-l-0" : "rounded-none border-x-0" : "mx-2 rounded-md border-l-2"}`,
                    children: [
                      /* @__PURE__ */ b.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ b.jsxs("div", { className: "flex gap-1 items-center flex-wrap", children: [
                          (!k || I) && /* @__PURE__ */ b.jsx(
                            Qr,
                            {
                              className: `text-[10px] px-1.5 py-0 rounded-full font-bold ${R.status === "published" ? "bg-[#29CC39] hover:bg-[#29CC39]/90" : "bg-[#FFCB33] hover:bg-[#FFCB33]/90"} text-white border-0`,
                              children: R.startTime
                            }
                          ),
                          (!k || $) && /* @__PURE__ */ b.jsx(
                            Qr,
                            {
                              className: `text-[10px] px-1.5 py-0 rounded-full font-bold ${R.status === "published" ? "bg-[#29CC39] hover:bg-[#29CC39]/90" : "bg-[#FFCB33] hover:bg-[#FFCB33]/90"} text-white border-0`,
                              children: R.endTime
                            }
                          )
                        ] }),
                        !F && /* @__PURE__ */ b.jsx(
                          "div",
                          {
                            className: `text-[11px] font-bold text-gray-900 truncate ${!I && k ? "invisible" : ""}`,
                            children: R.shiftCode
                          }
                        )
                      ] }),
                      !F && /* @__PURE__ */ b.jsxs(
                        "div",
                        {
                          className: `flex items-center gap-1 text-[10px] font-medium text-gray-500 ${!I && k ? "invisible" : ""}`,
                          children: [
                            /* @__PURE__ */ b.jsx(ji, { className: "h-3 w-3" }),
                            /* @__PURE__ */ b.jsxs("span", { children: [
                              R.assignedCount,
                              "/",
                              R.requiredCount
                            ] })
                          ]
                        }
                      )
                    ]
                  },
                  R.id
                );
              }) })
            },
            C
          );
        })
      ] }, v.siteId)) })
    ] }) }) })
  ] });
};
export {
  Pd as OperationsCalendar
};
