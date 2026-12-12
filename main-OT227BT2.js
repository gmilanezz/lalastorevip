var yv = Object.defineProperty,
  vv = Object.defineProperties;
var Cv = Object.getOwnPropertyDescriptors;
var Mo = Object.getOwnPropertySymbols;
var Nf = Object.prototype.hasOwnProperty,
  kf = Object.prototype.propertyIsEnumerable;
var Pf = (e, n, t) =>
    n in e
      ? yv(e, n, { enumerable: !0, configurable: !0, writable: !0, value: t })
      : (e[n] = t),
  b = (e, n) => {
    for (var t in (n ||= {})) Nf.call(n, t) && Pf(e, t, n[t]);
    if (Mo) for (var t of Mo(n)) kf.call(n, t) && Pf(e, t, n[t]);
    return e;
  },
  z = (e, n) => vv(e, Cv(n));
var Ff = (e, n) => {
  var t = {};
  for (var r in e) Nf.call(e, r) && n.indexOf(r) < 0 && (t[r] = e[r]);
  if (e != null && Mo)
    for (var r of Mo(e)) n.indexOf(r) < 0 && kf.call(e, r) && (t[r] = e[r]);
  return t;
};
function Rf(e, n) {
  return Object.is(e, n);
}
var Se = null,
  Io = !1,
  xo = 1,
  Lt = Symbol("SIGNAL");
function ee(e) {
  let n = Se;
  return ((Se = e), n);
}
function Lf() {
  return Se;
}
var _i = {
  version: 0,
  lastCleanEpoch: 0,
  dirty: !1,
  producerNode: void 0,
  producerLastReadVersion: void 0,
  producerIndexOfThis: void 0,
  nextProducerIndex: 0,
  liveConsumerNode: void 0,
  liveConsumerIndexOfThis: void 0,
  consumerAllowSignalWrites: !1,
  consumerIsAlwaysLive: !1,
  producerMustRecompute: () => !1,
  producerRecomputeValue: () => {},
  consumerMarkedDirty: () => {},
  consumerOnSignalRead: () => {},
};
function pc(e) {
  if (Io) throw new Error("");
  if (Se === null) return;
  Se.consumerOnSignalRead(e);
  let n = Se.nextProducerIndex++;
  if (
    (Po(Se), n < Se.producerNode.length && Se.producerNode[n] !== e && Ci(Se))
  ) {
    let t = Se.producerNode[n];
    Oo(t, Se.producerIndexOfThis[n]);
  }
  (Se.producerNode[n] !== e &&
    ((Se.producerNode[n] = e),
    (Se.producerIndexOfThis[n] = Ci(Se) ? $f(e, Se, n) : 0)),
    (Se.producerLastReadVersion[n] = e.version));
}
function _v() {
  xo++;
}
function Vf(e) {
  if (!(Ci(e) && !e.dirty) && !(!e.dirty && e.lastCleanEpoch === xo)) {
    if (!e.producerMustRecompute(e) && !gc(e)) {
      ((e.dirty = !1), (e.lastCleanEpoch = xo));
      return;
    }
    (e.producerRecomputeValue(e), (e.dirty = !1), (e.lastCleanEpoch = xo));
  }
}
function jf(e) {
  if (e.liveConsumerNode === void 0) return;
  let n = Io;
  Io = !0;
  try {
    for (let t of e.liveConsumerNode) t.dirty || Ev(t);
  } finally {
    Io = n;
  }
}
function Bf() {
  return Se?.consumerAllowSignalWrites !== !1;
}
function Ev(e) {
  ((e.dirty = !0), jf(e), e.consumerMarkedDirty?.(e));
}
function To(e) {
  return (e && (e.nextProducerIndex = 0), ee(e));
}
function mc(e, n) {
  if (
    (ee(n),
    !(
      !e ||
      e.producerNode === void 0 ||
      e.producerIndexOfThis === void 0 ||
      e.producerLastReadVersion === void 0
    ))
  ) {
    if (Ci(e))
      for (let t = e.nextProducerIndex; t < e.producerNode.length; t++)
        Oo(e.producerNode[t], e.producerIndexOfThis[t]);
    for (; e.producerNode.length > e.nextProducerIndex; )
      (e.producerNode.pop(),
        e.producerLastReadVersion.pop(),
        e.producerIndexOfThis.pop());
  }
}
function gc(e) {
  Po(e);
  for (let n = 0; n < e.producerNode.length; n++) {
    let t = e.producerNode[n],
      r = e.producerLastReadVersion[n];
    if (r !== t.version || (Vf(t), r !== t.version)) return !0;
  }
  return !1;
}
function yc(e) {
  if ((Po(e), Ci(e)))
    for (let n = 0; n < e.producerNode.length; n++)
      Oo(e.producerNode[n], e.producerIndexOfThis[n]);
  ((e.producerNode.length =
    e.producerLastReadVersion.length =
    e.producerIndexOfThis.length =
      0),
    e.liveConsumerNode &&
      (e.liveConsumerNode.length = e.liveConsumerIndexOfThis.length = 0));
}
function $f(e, n, t) {
  if ((Hf(e), e.liveConsumerNode.length === 0 && Uf(e)))
    for (let r = 0; r < e.producerNode.length; r++)
      e.producerIndexOfThis[r] = $f(e.producerNode[r], e, r);
  return (e.liveConsumerIndexOfThis.push(t), e.liveConsumerNode.push(n) - 1);
}
function Oo(e, n) {
  if ((Hf(e), e.liveConsumerNode.length === 1 && Uf(e)))
    for (let r = 0; r < e.producerNode.length; r++)
      Oo(e.producerNode[r], e.producerIndexOfThis[r]);
  let t = e.liveConsumerNode.length - 1;
  if (
    ((e.liveConsumerNode[n] = e.liveConsumerNode[t]),
    (e.liveConsumerIndexOfThis[n] = e.liveConsumerIndexOfThis[t]),
    e.liveConsumerNode.length--,
    e.liveConsumerIndexOfThis.length--,
    n < e.liveConsumerNode.length)
  ) {
    let r = e.liveConsumerIndexOfThis[n],
      i = e.liveConsumerNode[n];
    (Po(i), (i.producerIndexOfThis[r] = n));
  }
}
function Ci(e) {
  return e.consumerIsAlwaysLive || (e?.liveConsumerNode?.length ?? 0) > 0;
}
function Po(e) {
  ((e.producerNode ??= []),
    (e.producerIndexOfThis ??= []),
    (e.producerLastReadVersion ??= []));
}
function Hf(e) {
  ((e.liveConsumerNode ??= []), (e.liveConsumerIndexOfThis ??= []));
}
function Uf(e) {
  return e.producerNode !== void 0;
}
function zf(e) {
  let n = Object.create(bv);
  n.computation = e;
  let t = () => {
    if ((Vf(n), pc(n), n.value === Ao)) throw n.error;
    return n.value;
  };
  return ((t[Lt] = n), t);
}
var fc = Symbol("UNSET"),
  hc = Symbol("COMPUTING"),
  Ao = Symbol("ERRORED"),
  bv = z(b({}, _i), {
    value: fc,
    dirty: !0,
    error: null,
    equal: Rf,
    producerMustRecompute(e) {
      return e.value === fc || e.value === hc;
    },
    producerRecomputeValue(e) {
      if (e.value === hc) throw new Error("Detected cycle in computations.");
      let n = e.value;
      e.value = hc;
      let t = To(e),
        r;
      try {
        r = e.computation();
      } catch (i) {
        ((r = Ao), (e.error = i));
      } finally {
        mc(e, t);
      }
      if (n !== fc && n !== Ao && r !== Ao && e.equal(n, r)) {
        e.value = n;
        return;
      }
      ((e.value = r), e.version++);
    },
  });
function Dv() {
  throw new Error();
}
var qf = Dv;
function Gf() {
  qf();
}
function Wf(e) {
  qf = e;
}
var wv = null;
function Kf(e) {
  let n = Object.create(Zf);
  n.value = e;
  let t = () => (pc(n), n.value);
  return ((t[Lt] = n), t);
}
function vc(e, n) {
  (Bf() || Gf(), e.equal(e.value, n) || ((e.value = n), Sv(e)));
}
function Qf(e, n) {
  (Bf() || Gf(), vc(e, n(e.value)));
}
var Zf = z(b({}, _i), { equal: Rf, value: void 0 });
function Sv(e) {
  (e.version++, _v(), jf(e), wv?.());
}
function R(e) {
  return typeof e == "function";
}
function hr(e) {
  let t = e((r) => {
    (Error.call(r), (r.stack = new Error().stack));
  });
  return (
    (t.prototype = Object.create(Error.prototype)),
    (t.prototype.constructor = t),
    t
  );
}
var No = hr(
  (e) =>
    function (t) {
      (e(this),
        (this.message = t
          ? `${t.length} errors occurred during unsubscription:
${t.map((r, i) => `${i + 1}) ${r.toString()}`).join(`
  `)}`
          : ""),
        (this.name = "UnsubscriptionError"),
        (this.errors = t));
    },
);
function Ei(e, n) {
  if (e) {
    let t = e.indexOf(n);
    0 <= t && e.splice(t, 1);
  }
}
var _e = class e {
  constructor(n) {
    ((this.initialTeardown = n),
      (this.closed = !1),
      (this._parentage = null),
      (this._finalizers = null));
  }
  unsubscribe() {
    let n;
    if (!this.closed) {
      this.closed = !0;
      let { _parentage: t } = this;
      if (t)
        if (((this._parentage = null), Array.isArray(t)))
          for (let o of t) o.remove(this);
        else t.remove(this);
      let { initialTeardown: r } = this;
      if (R(r))
        try {
          r();
        } catch (o) {
          n = o instanceof No ? o.errors : [o];
        }
      let { _finalizers: i } = this;
      if (i) {
        this._finalizers = null;
        for (let o of i)
          try {
            Yf(o);
          } catch (s) {
            ((n = n ?? []),
              s instanceof No ? (n = [...n, ...s.errors]) : n.push(s));
          }
      }
      if (n) throw new No(n);
    }
  }
  add(n) {
    var t;
    if (n && n !== this)
      if (this.closed) Yf(n);
      else {
        if (n instanceof e) {
          if (n.closed || n._hasParent(this)) return;
          n._addParent(this);
        }
        (this._finalizers =
          (t = this._finalizers) !== null && t !== void 0 ? t : []).push(n);
      }
  }
  _hasParent(n) {
    let { _parentage: t } = this;
    return t === n || (Array.isArray(t) && t.includes(n));
  }
  _addParent(n) {
    let { _parentage: t } = this;
    this._parentage = Array.isArray(t) ? (t.push(n), t) : t ? [t, n] : n;
  }
  _removeParent(n) {
    let { _parentage: t } = this;
    t === n ? (this._parentage = null) : Array.isArray(t) && Ei(t, n);
  }
  remove(n) {
    let { _finalizers: t } = this;
    (t && Ei(t, n), n instanceof e && n._removeParent(this));
  }
};
_e.EMPTY = (() => {
  let e = new _e();
  return ((e.closed = !0), e);
})();
var Cc = _e.EMPTY;
function ko(e) {
  return (
    e instanceof _e ||
    (e && "closed" in e && R(e.remove) && R(e.add) && R(e.unsubscribe))
  );
}
function Yf(e) {
  R(e) ? e() : e.unsubscribe();
}
var ct = {
  onUnhandledError: null,
  onStoppedNotification: null,
  Promise: void 0,
  useDeprecatedSynchronousErrorHandling: !1,
  useDeprecatedNextContext: !1,
};
var pr = {
  setTimeout(e, n, ...t) {
    let { delegate: r } = pr;
    return r?.setTimeout ? r.setTimeout(e, n, ...t) : setTimeout(e, n, ...t);
  },
  clearTimeout(e) {
    let { delegate: n } = pr;
    return (n?.clearTimeout || clearTimeout)(e);
  },
  delegate: void 0,
};
function Fo(e) {
  pr.setTimeout(() => {
    let { onUnhandledError: n } = ct;
    if (n) n(e);
    else throw e;
  });
}
function bi() {}
var Jf = _c("C", void 0, void 0);
function Xf(e) {
  return _c("E", void 0, e);
}
function eh(e) {
  return _c("N", e, void 0);
}
function _c(e, n, t) {
  return { kind: e, value: n, error: t };
}
var Tn = null;
function mr(e) {
  if (ct.useDeprecatedSynchronousErrorHandling) {
    let n = !Tn;
    if ((n && (Tn = { errorThrown: !1, error: null }), e(), n)) {
      let { errorThrown: t, error: r } = Tn;
      if (((Tn = null), t)) throw r;
    }
  } else e();
}
function th(e) {
  ct.useDeprecatedSynchronousErrorHandling &&
    Tn &&
    ((Tn.errorThrown = !0), (Tn.error = e));
}
var On = class extends _e {
    constructor(n) {
      (super(),
        (this.isStopped = !1),
        n
          ? ((this.destination = n), ko(n) && n.add(this))
          : (this.destination = xv));
    }
    static create(n, t, r) {
      return new gr(n, t, r);
    }
    next(n) {
      this.isStopped ? bc(eh(n), this) : this._next(n);
    }
    error(n) {
      this.isStopped
        ? bc(Xf(n), this)
        : ((this.isStopped = !0), this._error(n));
    }
    complete() {
      this.isStopped ? bc(Jf, this) : ((this.isStopped = !0), this._complete());
    }
    unsubscribe() {
      this.closed ||
        ((this.isStopped = !0), super.unsubscribe(), (this.destination = null));
    }
    _next(n) {
      this.destination.next(n);
    }
    _error(n) {
      try {
        this.destination.error(n);
      } finally {
        this.unsubscribe();
      }
    }
    _complete() {
      try {
        this.destination.complete();
      } finally {
        this.unsubscribe();
      }
    }
  },
  Mv = Function.prototype.bind;
function Ec(e, n) {
  return Mv.call(e, n);
}
var Dc = class {
    constructor(n) {
      this.partialObserver = n;
    }
    next(n) {
      let { partialObserver: t } = this;
      if (t.next)
        try {
          t.next(n);
        } catch (r) {
          Ro(r);
        }
    }
    error(n) {
      let { partialObserver: t } = this;
      if (t.error)
        try {
          t.error(n);
        } catch (r) {
          Ro(r);
        }
      else Ro(n);
    }
    complete() {
      let { partialObserver: n } = this;
      if (n.complete)
        try {
          n.complete();
        } catch (t) {
          Ro(t);
        }
    }
  },
  gr = class extends On {
    constructor(n, t, r) {
      super();
      let i;
      if (R(n) || !n)
        i = { next: n ?? void 0, error: t ?? void 0, complete: r ?? void 0 };
      else {
        let o;
        this && ct.useDeprecatedNextContext
          ? ((o = Object.create(n)),
            (o.unsubscribe = () => this.unsubscribe()),
            (i = {
              next: n.next && Ec(n.next, o),
              error: n.error && Ec(n.error, o),
              complete: n.complete && Ec(n.complete, o),
            }))
          : (i = n);
      }
      this.destination = new Dc(i);
    }
  };
function Ro(e) {
  ct.useDeprecatedSynchronousErrorHandling ? th(e) : Fo(e);
}
function Iv(e) {
  throw e;
}
function bc(e, n) {
  let { onStoppedNotification: t } = ct;
  t && pr.setTimeout(() => t(e, n));
}
var xv = { closed: !0, next: bi, error: Iv, complete: bi };
var yr = (typeof Symbol == "function" && Symbol.observable) || "@@observable";
function Ge(e) {
  return e;
}
function wc(...e) {
  return Sc(e);
}
function Sc(e) {
  return e.length === 0
    ? Ge
    : e.length === 1
      ? e[0]
      : function (t) {
          return e.reduce((r, i) => i(r), t);
        };
}
var oe = (() => {
  class e {
    constructor(t) {
      t && (this._subscribe = t);
    }
    lift(t) {
      let r = new e();
      return ((r.source = this), (r.operator = t), r);
    }
    subscribe(t, r, i) {
      let o = Tv(t) ? t : new gr(t, r, i);
      return (
        mr(() => {
          let { operator: s, source: a } = this;
          o.add(
            s ? s.call(o, a) : a ? this._subscribe(o) : this._trySubscribe(o),
          );
        }),
        o
      );
    }
    _trySubscribe(t) {
      try {
        return this._subscribe(t);
      } catch (r) {
        t.error(r);
      }
    }
    forEach(t, r) {
      return (
        (r = nh(r)),
        new r((i, o) => {
          let s = new gr({
            next: (a) => {
              try {
                t(a);
              } catch (c) {
                (o(c), s.unsubscribe());
              }
            },
            error: o,
            complete: i,
          });
          this.subscribe(s);
        })
      );
    }
    _subscribe(t) {
      var r;
      return (r = this.source) === null || r === void 0
        ? void 0
        : r.subscribe(t);
    }
    [yr]() {
      return this;
    }
    pipe(...t) {
      return Sc(t)(this);
    }
    toPromise(t) {
      return (
        (t = nh(t)),
        new t((r, i) => {
          let o;
          this.subscribe(
            (s) => (o = s),
            (s) => i(s),
            () => r(o),
          );
        })
      );
    }
  }
  return ((e.create = (n) => new e(n)), e);
})();
function nh(e) {
  var n;
  return (n = e ?? ct.Promise) !== null && n !== void 0 ? n : Promise;
}
function Av(e) {
  return e && R(e.next) && R(e.error) && R(e.complete);
}
function Tv(e) {
  return (e && e instanceof On) || (Av(e) && ko(e));
}
function Mc(e) {
  return R(e?.lift);
}
function Z(e) {
  return (n) => {
    if (Mc(n))
      return n.lift(function (t) {
        try {
          return e(t, this);
        } catch (r) {
          this.error(r);
        }
      });
    throw new TypeError("Unable to lift unknown Observable type");
  };
}
function Q(e, n, t, r, i) {
  return new Ic(e, n, t, r, i);
}
var Ic = class extends On {
  constructor(n, t, r, i, o, s) {
    (super(n),
      (this.onFinalize = o),
      (this.shouldUnsubscribe = s),
      (this._next = t
        ? function (a) {
            try {
              t(a);
            } catch (c) {
              n.error(c);
            }
          }
        : super._next),
      (this._error = i
        ? function (a) {
            try {
              i(a);
            } catch (c) {
              n.error(c);
            } finally {
              this.unsubscribe();
            }
          }
        : super._error),
      (this._complete = r
        ? function () {
            try {
              r();
            } catch (a) {
              n.error(a);
            } finally {
              this.unsubscribe();
            }
          }
        : super._complete));
  }
  unsubscribe() {
    var n;
    if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
      let { closed: t } = this;
      (super.unsubscribe(),
        !t && ((n = this.onFinalize) === null || n === void 0 || n.call(this)));
    }
  }
};
function vr() {
  return Z((e, n) => {
    let t = null;
    e._refCount++;
    let r = Q(n, void 0, void 0, void 0, () => {
      if (!e || e._refCount <= 0 || 0 < --e._refCount) {
        t = null;
        return;
      }
      let i = e._connection,
        o = t;
      ((t = null), i && (!o || i === o) && i.unsubscribe(), n.unsubscribe());
    });
    (e.subscribe(r), r.closed || (t = e.connect()));
  });
}
var Cr = class extends oe {
  constructor(n, t) {
    (super(),
      (this.source = n),
      (this.subjectFactory = t),
      (this._subject = null),
      (this._refCount = 0),
      (this._connection = null),
      Mc(n) && (this.lift = n.lift));
  }
  _subscribe(n) {
    return this.getSubject().subscribe(n);
  }
  getSubject() {
    let n = this._subject;
    return (
      (!n || n.isStopped) && (this._subject = this.subjectFactory()),
      this._subject
    );
  }
  _teardown() {
    this._refCount = 0;
    let { _connection: n } = this;
    ((this._subject = this._connection = null), n?.unsubscribe());
  }
  connect() {
    let n = this._connection;
    if (!n) {
      n = this._connection = new _e();
      let t = this.getSubject();
      (n.add(
        this.source.subscribe(
          Q(
            t,
            void 0,
            () => {
              (this._teardown(), t.complete());
            },
            (r) => {
              (this._teardown(), t.error(r));
            },
            () => this._teardown(),
          ),
        ),
      ),
        n.closed && ((this._connection = null), (n = _e.EMPTY)));
    }
    return n;
  }
  refCount() {
    return vr()(this);
  }
};
var rh = hr(
  (e) =>
    function () {
      (e(this),
        (this.name = "ObjectUnsubscribedError"),
        (this.message = "object unsubscribed"));
    },
);
var Te = (() => {
    class e extends oe {
      constructor() {
        (super(),
          (this.closed = !1),
          (this.currentObservers = null),
          (this.observers = []),
          (this.isStopped = !1),
          (this.hasError = !1),
          (this.thrownError = null));
      }
      lift(t) {
        let r = new Lo(this, this);
        return ((r.operator = t), r);
      }
      _throwIfClosed() {
        if (this.closed) throw new rh();
      }
      next(t) {
        mr(() => {
          if ((this._throwIfClosed(), !this.isStopped)) {
            this.currentObservers ||
              (this.currentObservers = Array.from(this.observers));
            for (let r of this.currentObservers) r.next(t);
          }
        });
      }
      error(t) {
        mr(() => {
          if ((this._throwIfClosed(), !this.isStopped)) {
            ((this.hasError = this.isStopped = !0), (this.thrownError = t));
            let { observers: r } = this;
            for (; r.length; ) r.shift().error(t);
          }
        });
      }
      complete() {
        mr(() => {
          if ((this._throwIfClosed(), !this.isStopped)) {
            this.isStopped = !0;
            let { observers: t } = this;
            for (; t.length; ) t.shift().complete();
          }
        });
      }
      unsubscribe() {
        ((this.isStopped = this.closed = !0),
          (this.observers = this.currentObservers = null));
      }
      get observed() {
        var t;
        return (
          ((t = this.observers) === null || t === void 0 ? void 0 : t.length) >
          0
        );
      }
      _trySubscribe(t) {
        return (this._throwIfClosed(), super._trySubscribe(t));
      }
      _subscribe(t) {
        return (
          this._throwIfClosed(),
          this._checkFinalizedStatuses(t),
          this._innerSubscribe(t)
        );
      }
      _innerSubscribe(t) {
        let { hasError: r, isStopped: i, observers: o } = this;
        return r || i
          ? Cc
          : ((this.currentObservers = null),
            o.push(t),
            new _e(() => {
              ((this.currentObservers = null), Ei(o, t));
            }));
      }
      _checkFinalizedStatuses(t) {
        let { hasError: r, thrownError: i, isStopped: o } = this;
        r ? t.error(i) : o && t.complete();
      }
      asObservable() {
        let t = new oe();
        return ((t.source = this), t);
      }
    }
    return ((e.create = (n, t) => new Lo(n, t)), e);
  })(),
  Lo = class extends Te {
    constructor(n, t) {
      (super(), (this.destination = n), (this.source = t));
    }
    next(n) {
      var t, r;
      (r =
        (t = this.destination) === null || t === void 0 ? void 0 : t.next) ===
        null ||
        r === void 0 ||
        r.call(t, n);
    }
    error(n) {
      var t, r;
      (r =
        (t = this.destination) === null || t === void 0 ? void 0 : t.error) ===
        null ||
        r === void 0 ||
        r.call(t, n);
    }
    complete() {
      var n, t;
      (t =
        (n = this.destination) === null || n === void 0
          ? void 0
          : n.complete) === null ||
        t === void 0 ||
        t.call(n);
    }
    _subscribe(n) {
      var t, r;
      return (r =
        (t = this.source) === null || t === void 0
          ? void 0
          : t.subscribe(n)) !== null && r !== void 0
        ? r
        : Cc;
    }
  };
var he = class extends Te {
  constructor(n) {
    (super(), (this._value = n));
  }
  get value() {
    return this.getValue();
  }
  _subscribe(n) {
    let t = super._subscribe(n);
    return (!t.closed && n.next(this._value), t);
  }
  getValue() {
    let { hasError: n, thrownError: t, _value: r } = this;
    if (n) throw t;
    return (this._throwIfClosed(), r);
  }
  next(n) {
    super.next((this._value = n));
  }
};
var We = new oe((e) => e.complete());
function ih(e) {
  return e && R(e.schedule);
}
function oh(e) {
  return e[e.length - 1];
}
function Vo(e) {
  return R(oh(e)) ? e.pop() : void 0;
}
function rn(e) {
  return ih(oh(e)) ? e.pop() : void 0;
}
function ah(e, n, t, r) {
  function i(o) {
    return o instanceof t
      ? o
      : new t(function (s) {
          s(o);
        });
  }
  return new (t || (t = Promise))(function (o, s) {
    function a(u) {
      try {
        l(r.next(u));
      } catch (d) {
        s(d);
      }
    }
    function c(u) {
      try {
        l(r.throw(u));
      } catch (d) {
        s(d);
      }
    }
    function l(u) {
      u.done ? o(u.value) : i(u.value).then(a, c);
    }
    l((r = r.apply(e, n || [])).next());
  });
}
function sh(e) {
  var n = typeof Symbol == "function" && Symbol.iterator,
    t = n && e[n],
    r = 0;
  if (t) return t.call(e);
  if (e && typeof e.length == "number")
    return {
      next: function () {
        return (
          e && r >= e.length && (e = void 0),
          { value: e && e[r++], done: !e }
        );
      },
    };
  throw new TypeError(
    n ? "Object is not iterable." : "Symbol.iterator is not defined.",
  );
}
function Pn(e) {
  return this instanceof Pn ? ((this.v = e), this) : new Pn(e);
}
function ch(e, n, t) {
  if (!Symbol.asyncIterator)
    throw new TypeError("Symbol.asyncIterator is not defined.");
  var r = t.apply(e, n || []),
    i,
    o = [];
  return (
    (i = Object.create(
      (typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype,
    )),
    a("next"),
    a("throw"),
    a("return", s),
    (i[Symbol.asyncIterator] = function () {
      return this;
    }),
    i
  );
  function s(m) {
    return function (y) {
      return Promise.resolve(y).then(m, d);
    };
  }
  function a(m, y) {
    r[m] &&
      ((i[m] = function (C) {
        return new Promise(function (I, A) {
          o.push([m, C, I, A]) > 1 || c(m, C);
        });
      }),
      y && (i[m] = y(i[m])));
  }
  function c(m, y) {
    try {
      l(r[m](y));
    } catch (C) {
      g(o[0][3], C);
    }
  }
  function l(m) {
    m.value instanceof Pn
      ? Promise.resolve(m.value.v).then(u, d)
      : g(o[0][2], m);
  }
  function u(m) {
    c("next", m);
  }
  function d(m) {
    c("throw", m);
  }
  function g(m, y) {
    (m(y), o.shift(), o.length && c(o[0][0], o[0][1]));
  }
}
function lh(e) {
  if (!Symbol.asyncIterator)
    throw new TypeError("Symbol.asyncIterator is not defined.");
  var n = e[Symbol.asyncIterator],
    t;
  return n
    ? n.call(e)
    : ((e = typeof sh == "function" ? sh(e) : e[Symbol.iterator]()),
      (t = {}),
      r("next"),
      r("throw"),
      r("return"),
      (t[Symbol.asyncIterator] = function () {
        return this;
      }),
      t);
  function r(o) {
    t[o] =
      e[o] &&
      function (s) {
        return new Promise(function (a, c) {
          ((s = e[o](s)), i(a, c, s.done, s.value));
        });
      };
  }
  function i(o, s, a, c) {
    Promise.resolve(c).then(function (l) {
      o({ value: l, done: a });
    }, s);
  }
}
var jo = (e) => e && typeof e.length == "number" && typeof e != "function";
function Bo(e) {
  return R(e?.then);
}
function $o(e) {
  return R(e[yr]);
}
function Ho(e) {
  return Symbol.asyncIterator && R(e?.[Symbol.asyncIterator]);
}
function Uo(e) {
  return new TypeError(
    `You provided ${e !== null && typeof e == "object" ? "an invalid object" : `'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`,
  );
}
function Ov() {
  return typeof Symbol != "function" || !Symbol.iterator
    ? "@@iterator"
    : Symbol.iterator;
}
var zo = Ov();
function qo(e) {
  return R(e?.[zo]);
}
function Go(e) {
  return ch(this, arguments, function* () {
    let t = e.getReader();
    try {
      for (;;) {
        let { value: r, done: i } = yield Pn(t.read());
        if (i) return yield Pn(void 0);
        yield yield Pn(r);
      }
    } finally {
      t.releaseLock();
    }
  });
}
function Wo(e) {
  return R(e?.getReader);
}
function Ee(e) {
  if (e instanceof oe) return e;
  if (e != null) {
    if ($o(e)) return Pv(e);
    if (jo(e)) return Nv(e);
    if (Bo(e)) return kv(e);
    if (Ho(e)) return uh(e);
    if (qo(e)) return Fv(e);
    if (Wo(e)) return Rv(e);
  }
  throw Uo(e);
}
function Pv(e) {
  return new oe((n) => {
    let t = e[yr]();
    if (R(t.subscribe)) return t.subscribe(n);
    throw new TypeError(
      "Provided object does not correctly implement Symbol.observable",
    );
  });
}
function Nv(e) {
  return new oe((n) => {
    for (let t = 0; t < e.length && !n.closed; t++) n.next(e[t]);
    n.complete();
  });
}
function kv(e) {
  return new oe((n) => {
    e.then(
      (t) => {
        n.closed || (n.next(t), n.complete());
      },
      (t) => n.error(t),
    ).then(null, Fo);
  });
}
function Fv(e) {
  return new oe((n) => {
    for (let t of e) if ((n.next(t), n.closed)) return;
    n.complete();
  });
}
function uh(e) {
  return new oe((n) => {
    Lv(e, n).catch((t) => n.error(t));
  });
}
function Rv(e) {
  return uh(Go(e));
}
function Lv(e, n) {
  var t, r, i, o;
  return ah(this, void 0, void 0, function* () {
    try {
      for (t = lh(e); (r = yield t.next()), !r.done; ) {
        let s = r.value;
        if ((n.next(s), n.closed)) return;
      }
    } catch (s) {
      i = { error: s };
    } finally {
      try {
        r && !r.done && (o = t.return) && (yield o.call(t));
      } finally {
        if (i) throw i.error;
      }
    }
    n.complete();
  });
}
function He(e, n, t, r = 0, i = !1) {
  let o = n.schedule(function () {
    (t(), i ? e.add(this.schedule(null, r)) : this.unsubscribe());
  }, r);
  if ((e.add(o), !i)) return o;
}
function Ko(e, n = 0) {
  return Z((t, r) => {
    t.subscribe(
      Q(
        r,
        (i) => He(r, e, () => r.next(i), n),
        () => He(r, e, () => r.complete(), n),
        (i) => He(r, e, () => r.error(i), n),
      ),
    );
  });
}
function Qo(e, n = 0) {
  return Z((t, r) => {
    r.add(e.schedule(() => t.subscribe(r), n));
  });
}
function dh(e, n) {
  return Ee(e).pipe(Qo(n), Ko(n));
}
function fh(e, n) {
  return Ee(e).pipe(Qo(n), Ko(n));
}
function hh(e, n) {
  return new oe((t) => {
    let r = 0;
    return n.schedule(function () {
      r === e.length
        ? t.complete()
        : (t.next(e[r++]), t.closed || this.schedule());
    });
  });
}
function ph(e, n) {
  return new oe((t) => {
    let r;
    return (
      He(t, n, () => {
        ((r = e[zo]()),
          He(
            t,
            n,
            () => {
              let i, o;
              try {
                ({ value: i, done: o } = r.next());
              } catch (s) {
                t.error(s);
                return;
              }
              o ? t.complete() : t.next(i);
            },
            0,
            !0,
          ));
      }),
      () => R(r?.return) && r.return()
    );
  });
}
function Zo(e, n) {
  if (!e) throw new Error("Iterable cannot be null");
  return new oe((t) => {
    He(t, n, () => {
      let r = e[Symbol.asyncIterator]();
      He(
        t,
        n,
        () => {
          r.next().then((i) => {
            i.done ? t.complete() : t.next(i.value);
          });
        },
        0,
        !0,
      );
    });
  });
}
function mh(e, n) {
  return Zo(Go(e), n);
}
function gh(e, n) {
  if (e != null) {
    if ($o(e)) return dh(e, n);
    if (jo(e)) return hh(e, n);
    if (Bo(e)) return fh(e, n);
    if (Ho(e)) return Zo(e, n);
    if (qo(e)) return ph(e, n);
    if (Wo(e)) return mh(e, n);
  }
  throw Uo(e);
}
function ge(e, n) {
  return n ? gh(e, n) : Ee(e);
}
function F(...e) {
  let n = rn(e);
  return ge(e, n);
}
function _r(e, n) {
  let t = R(e) ? e : () => e,
    r = (i) => i.error(t());
  return new oe(n ? (i) => n.schedule(r, 0, i) : r);
}
function xc(e) {
  return !!e && (e instanceof oe || (R(e.lift) && R(e.subscribe)));
}
var Vt = hr(
  (e) =>
    function () {
      (e(this),
        (this.name = "EmptyError"),
        (this.message = "no elements in sequence"));
    },
);
function U(e, n) {
  return Z((t, r) => {
    let i = 0;
    t.subscribe(
      Q(r, (o) => {
        r.next(e.call(n, o, i++));
      }),
    );
  });
}
var { isArray: Vv } = Array;
function jv(e, n) {
  return Vv(n) ? e(...n) : e(n);
}
function Yo(e) {
  return U((n) => jv(e, n));
}
var { isArray: Bv } = Array,
  { getPrototypeOf: $v, prototype: Hv, keys: Uv } = Object;
function Jo(e) {
  if (e.length === 1) {
    let n = e[0];
    if (Bv(n)) return { args: n, keys: null };
    if (zv(n)) {
      let t = Uv(n);
      return { args: t.map((r) => n[r]), keys: t };
    }
  }
  return { args: e, keys: null };
}
function zv(e) {
  return e && typeof e == "object" && $v(e) === Hv;
}
function Xo(e, n) {
  return e.reduce((t, r, i) => ((t[r] = n[i]), t), {});
}
function es(...e) {
  let n = rn(e),
    t = Vo(e),
    { args: r, keys: i } = Jo(e);
  if (r.length === 0) return ge([], n);
  let o = new oe(qv(r, n, i ? (s) => Xo(i, s) : Ge));
  return t ? o.pipe(Yo(t)) : o;
}
function qv(e, n, t = Ge) {
  return (r) => {
    yh(
      n,
      () => {
        let { length: i } = e,
          o = new Array(i),
          s = i,
          a = i;
        for (let c = 0; c < i; c++)
          yh(
            n,
            () => {
              let l = ge(e[c], n),
                u = !1;
              l.subscribe(
                Q(
                  r,
                  (d) => {
                    ((o[c] = d),
                      u || ((u = !0), a--),
                      a || r.next(t(o.slice())));
                  },
                  () => {
                    --s || r.complete();
                  },
                ),
              );
            },
            r,
          );
      },
      r,
    );
  };
}
function yh(e, n, t) {
  e ? He(t, e, n) : n();
}
function vh(e, n, t, r, i, o, s, a) {
  let c = [],
    l = 0,
    u = 0,
    d = !1,
    g = () => {
      d && !c.length && !l && n.complete();
    },
    m = (C) => (l < r ? y(C) : c.push(C)),
    y = (C) => {
      (o && n.next(C), l++);
      let I = !1;
      Ee(t(C, u++)).subscribe(
        Q(
          n,
          (A) => {
            (i?.(A), o ? m(A) : n.next(A));
          },
          () => {
            I = !0;
          },
          void 0,
          () => {
            if (I)
              try {
                for (l--; c.length && l < r; ) {
                  let A = c.shift();
                  s ? He(n, s, () => y(A)) : y(A);
                }
                g();
              } catch (A) {
                n.error(A);
              }
          },
        ),
      );
    };
  return (
    e.subscribe(
      Q(n, m, () => {
        ((d = !0), g());
      }),
    ),
    () => {
      a?.();
    }
  );
}
function Me(e, n, t = 1 / 0) {
  return R(n)
    ? Me((r, i) => U((o, s) => n(r, o, i, s))(Ee(e(r, i))), t)
    : (typeof n == "number" && (t = n), Z((r, i) => vh(r, i, e, t)));
}
function Er(e = 1 / 0) {
  return Me(Ge, e);
}
function Ch() {
  return Er(1);
}
function br(...e) {
  return Ch()(ge(e, rn(e)));
}
function ts(e) {
  return new oe((n) => {
    Ee(e()).subscribe(n);
  });
}
function Ac(...e) {
  let n = Vo(e),
    { args: t, keys: r } = Jo(e),
    i = new oe((o) => {
      let { length: s } = t;
      if (!s) {
        o.complete();
        return;
      }
      let a = new Array(s),
        c = s,
        l = s;
      for (let u = 0; u < s; u++) {
        let d = !1;
        Ee(t[u]).subscribe(
          Q(
            o,
            (g) => {
              (d || ((d = !0), l--), (a[u] = g));
            },
            () => c--,
            void 0,
            () => {
              (!c || !d) && (l || o.next(r ? Xo(r, a) : a), o.complete());
            },
          ),
        );
      }
    });
  return n ? i.pipe(Yo(n)) : i;
}
function lt(e, n) {
  return Z((t, r) => {
    let i = 0;
    t.subscribe(Q(r, (o) => e.call(n, o, i++) && r.next(o)));
  });
}
function on(e) {
  return Z((n, t) => {
    let r = null,
      i = !1,
      o;
    ((r = n.subscribe(
      Q(t, void 0, void 0, (s) => {
        ((o = Ee(e(s, on(e)(n)))),
          r ? (r.unsubscribe(), (r = null), o.subscribe(t)) : (i = !0));
      }),
    )),
      i && (r.unsubscribe(), (r = null), o.subscribe(t)));
  });
}
function _h(e, n, t, r, i) {
  return (o, s) => {
    let a = t,
      c = n,
      l = 0;
    o.subscribe(
      Q(
        s,
        (u) => {
          let d = l++;
          ((c = a ? e(c, u, d) : ((a = !0), u)), r && s.next(c));
        },
        i &&
          (() => {
            (a && s.next(c), s.complete());
          }),
      ),
    );
  };
}
function Dr(e, n) {
  return R(n) ? Me(e, n, 1) : Me(e, 1);
}
function sn(e) {
  return Z((n, t) => {
    let r = !1;
    n.subscribe(
      Q(
        t,
        (i) => {
          ((r = !0), t.next(i));
        },
        () => {
          (r || t.next(e), t.complete());
        },
      ),
    );
  });
}
function jt(e) {
  return e <= 0
    ? () => We
    : Z((n, t) => {
        let r = 0;
        n.subscribe(
          Q(t, (i) => {
            ++r <= e && (t.next(i), e <= r && t.complete());
          }),
        );
      });
}
function Tc(e) {
  return U(() => e);
}
function ns(e = Gv) {
  return Z((n, t) => {
    let r = !1;
    n.subscribe(
      Q(
        t,
        (i) => {
          ((r = !0), t.next(i));
        },
        () => (r ? t.complete() : t.error(e())),
      ),
    );
  });
}
function Gv() {
  return new Vt();
}
function Di(e) {
  return Z((n, t) => {
    try {
      n.subscribe(t);
    } finally {
      t.add(e);
    }
  });
}
function _t(e, n) {
  let t = arguments.length >= 2;
  return (r) =>
    r.pipe(
      e ? lt((i, o) => e(i, o, r)) : Ge,
      jt(1),
      t ? sn(n) : ns(() => new Vt()),
    );
}
function wr(e) {
  return e <= 0
    ? () => We
    : Z((n, t) => {
        let r = [];
        n.subscribe(
          Q(
            t,
            (i) => {
              (r.push(i), e < r.length && r.shift());
            },
            () => {
              for (let i of r) t.next(i);
              t.complete();
            },
            void 0,
            () => {
              r = null;
            },
          ),
        );
      });
}
function Oc(e, n) {
  let t = arguments.length >= 2;
  return (r) =>
    r.pipe(
      e ? lt((i, o) => e(i, o, r)) : Ge,
      wr(1),
      t ? sn(n) : ns(() => new Vt()),
    );
}
function Pc(e, n) {
  return Z(_h(e, n, arguments.length >= 2, !0));
}
function Nc(...e) {
  let n = rn(e);
  return Z((t, r) => {
    (n ? br(e, t, n) : br(e, t)).subscribe(r);
  });
}
function ut(e, n) {
  return Z((t, r) => {
    let i = null,
      o = 0,
      s = !1,
      a = () => s && !i && r.complete();
    t.subscribe(
      Q(
        r,
        (c) => {
          i?.unsubscribe();
          let l = 0,
            u = o++;
          Ee(e(c, u)).subscribe(
            (i = Q(
              r,
              (d) => r.next(n ? n(c, d, u, l++) : d),
              () => {
                ((i = null), a());
              },
            )),
          );
        },
        () => {
          ((s = !0), a());
        },
      ),
    );
  });
}
function kc(e) {
  return Z((n, t) => {
    (Ee(e).subscribe(Q(t, () => t.complete(), bi)),
      !t.closed && n.subscribe(t));
  });
}
function Ne(e, n, t) {
  let r = R(e) || n || t ? { next: e, error: n, complete: t } : e;
  return r
    ? Z((i, o) => {
        var s;
        (s = r.subscribe) === null || s === void 0 || s.call(r);
        let a = !0;
        i.subscribe(
          Q(
            o,
            (c) => {
              var l;
              ((l = r.next) === null || l === void 0 || l.call(r, c),
                o.next(c));
            },
            () => {
              var c;
              ((a = !1),
                (c = r.complete) === null || c === void 0 || c.call(r),
                o.complete());
            },
            (c) => {
              var l;
              ((a = !1),
                (l = r.error) === null || l === void 0 || l.call(r, c),
                o.error(c));
            },
            () => {
              var c, l;
              (a && ((c = r.unsubscribe) === null || c === void 0 || c.call(r)),
                (l = r.finalize) === null || l === void 0 || l.call(r));
            },
          ),
        );
      })
    : Ge;
}
var ap = "https://g.co/ng/security#xss",
  _ = class extends Error {
    constructor(n, t) {
      (super($l(n, t)), (this.code = n));
    }
  };
function $l(e, n) {
  return `${`NG0${Math.abs(e)}`}${n ? ": " + n : ""}`;
}
function Fi(e) {
  return { toString: e }.toString();
}
var rs = "__parameters__";
function Wv(e) {
  return function (...t) {
    if (e) {
      let r = e(...t);
      for (let i in r) this[i] = r[i];
    }
  };
}
function cp(e, n, t) {
  return Fi(() => {
    let r = Wv(n);
    function i(...o) {
      if (this instanceof i) return (r.apply(this, o), this);
      let s = new i(...o);
      return ((a.annotation = s), a);
      function a(c, l, u) {
        let d = c.hasOwnProperty(rs)
          ? c[rs]
          : Object.defineProperty(c, rs, { value: [] })[rs];
        for (; d.length <= u; ) d.push(null);
        return ((d[u] = d[u] || []).push(s), c);
      }
    }
    return (
      t && (i.prototype = Object.create(t.prototype)),
      (i.prototype.ngMetadataName = e),
      (i.annotationCls = i),
      i
    );
  });
}
var kn = globalThis;
function ae(e) {
  for (let n in e) if (e[n] === ae) return n;
  throw Error("Could not find renamed property on target object.");
}
function Kv(e, n) {
  for (let t in n) n.hasOwnProperty(t) && !e.hasOwnProperty(t) && (e[t] = n[t]);
}
function je(e) {
  if (typeof e == "string") return e;
  if (Array.isArray(e)) return "[" + e.map(je).join(", ") + "]";
  if (e == null) return "" + e;
  if (e.overriddenName) return `${e.overriddenName}`;
  if (e.name) return `${e.name}`;
  let n = e.toString();
  if (n == null) return "" + n;
  let t = n.indexOf(`
`);
  return t === -1 ? n : n.substring(0, t);
}
function Eh(e, n) {
  return e == null || e === ""
    ? n === null
      ? ""
      : n
    : n == null || n === ""
      ? e
      : e + " " + n;
}
var Qv = ae({ __forward_ref__: ae });
function Wn(e) {
  return (
    (e.__forward_ref__ = Wn),
    (e.toString = function () {
      return je(this());
    }),
    e
  );
}
function Ve(e) {
  return lp(e) ? e() : e;
}
function lp(e) {
  return (
    typeof e == "function" && e.hasOwnProperty(Qv) && e.__forward_ref__ === Wn
  );
}
function x(e) {
  return {
    token: e.token,
    providedIn: e.providedIn || null,
    factory: e.factory,
    value: void 0,
  };
}
function Kn(e) {
  return { providers: e.providers || [], imports: e.imports || [] };
}
function js(e) {
  return bh(e, dp) || bh(e, fp);
}
function up(e) {
  return js(e) !== null;
}
function bh(e, n) {
  return e.hasOwnProperty(n) ? e[n] : null;
}
function Zv(e) {
  let n = e && (e[dp] || e[fp]);
  return n || null;
}
function Dh(e) {
  return e && (e.hasOwnProperty(wh) || e.hasOwnProperty(Yv)) ? e[wh] : null;
}
var dp = ae({ ɵprov: ae }),
  wh = ae({ ɵinj: ae }),
  fp = ae({ ngInjectableDef: ae }),
  Yv = ae({ ngInjectorDef: ae }),
  P = class {
    constructor(n, t) {
      ((this._desc = n),
        (this.ngMetadataName = "InjectionToken"),
        (this.ɵprov = void 0),
        typeof t == "number"
          ? (this.__NG_ELEMENT_ID__ = t)
          : t !== void 0 &&
            (this.ɵprov = x({
              token: this,
              providedIn: t.providedIn || "root",
              factory: t.factory,
            })));
    }
    get multi() {
      return this;
    }
    toString() {
      return `InjectionToken ${this._desc}`;
    }
  };
function hp(e) {
  return e && !!e.ɵproviders;
}
var Jv = ae({ ɵcmp: ae }),
  Xv = ae({ ɵdir: ae }),
  eC = ae({ ɵpipe: ae }),
  tC = ae({ ɵmod: ae }),
  ps = ae({ ɵfac: ae }),
  Mi = ae({ __NG_ELEMENT_ID__: ae }),
  Sh = ae({ __NG_ENV_ID__: ae });
function Tr(e) {
  return typeof e == "string" ? e : e == null ? "" : String(e);
}
function nC(e) {
  return typeof e == "function"
    ? e.name || e.toString()
    : typeof e == "object" && e != null && typeof e.type == "function"
      ? e.type.name || e.type.toString()
      : Tr(e);
}
function rC(e, n) {
  let t = n ? `. Dependency path: ${n.join(" > ")} > ${e}` : "";
  throw new _(-200, e);
}
function Hl(e, n) {
  throw new _(-201, !1);
}
var q = (function (e) {
    return (
      (e[(e.Default = 0)] = "Default"),
      (e[(e.Host = 1)] = "Host"),
      (e[(e.Self = 2)] = "Self"),
      (e[(e.SkipSelf = 4)] = "SkipSelf"),
      (e[(e.Optional = 8)] = "Optional"),
      e
    );
  })(q || {}),
  Kc;
function pp() {
  return Kc;
}
function Ue(e) {
  let n = Kc;
  return ((Kc = e), n);
}
function mp(e, n, t) {
  let r = js(e);
  if (r && r.providedIn == "root")
    return r.value === void 0 ? (r.value = r.factory()) : r.value;
  if (t & q.Optional) return null;
  if (n !== void 0) return n;
  Hl(e, "Injector");
}
var iC = {},
  xi = iC,
  Qc = "__NG_DI_FLAG__",
  ms = "ngTempTokenPath",
  oC = "ngTokenPath",
  sC = /\n/gm,
  aC = "\u0275",
  Mh = "__source",
  xr;
function cC() {
  return xr;
}
function an(e) {
  let n = xr;
  return ((xr = e), n);
}
function lC(e, n = q.Default) {
  if (xr === void 0) throw new _(-203, !1);
  return xr === null
    ? mp(e, void 0, n)
    : xr.get(e, n & q.Optional ? null : void 0, n);
}
function B(e, n = q.Default) {
  return (pp() || lC)(Ve(e), n);
}
function D(e, n = q.Default) {
  return B(e, Bs(n));
}
function Bs(e) {
  return typeof e > "u" || typeof e == "number"
    ? e
    : 0 | (e.optional && 8) | (e.host && 1) | (e.self && 2) | (e.skipSelf && 4);
}
function Zc(e) {
  let n = [];
  for (let t = 0; t < e.length; t++) {
    let r = Ve(e[t]);
    if (Array.isArray(r)) {
      if (r.length === 0) throw new _(900, !1);
      let i,
        o = q.Default;
      for (let s = 0; s < r.length; s++) {
        let a = r[s],
          c = uC(a);
        typeof c == "number" ? (c === -1 ? (i = a.token) : (o |= c)) : (i = a);
      }
      n.push(B(i, o));
    } else n.push(B(r));
  }
  return n;
}
function gp(e, n) {
  return ((e[Qc] = n), (e.prototype[Qc] = n), e);
}
function uC(e) {
  return e[Qc];
}
function dC(e, n, t, r) {
  let i = e[ms];
  throw (
    n[Mh] && i.unshift(n[Mh]),
    (e.message = fC(
      `
` + e.message,
      i,
      t,
      r,
    )),
    (e[oC] = i),
    (e[ms] = null),
    e
  );
}
function fC(e, n, t, r = null) {
  e =
    e &&
    e.charAt(0) ===
      `
` &&
    e.charAt(1) == aC
      ? e.slice(2)
      : e;
  let i = je(n);
  if (Array.isArray(n)) i = n.map(je).join(" -> ");
  else if (typeof n == "object") {
    let o = [];
    for (let s in n)
      if (n.hasOwnProperty(s)) {
        let a = n[s];
        o.push(s + ":" + (typeof a == "string" ? JSON.stringify(a) : je(a)));
      }
    i = `{${o.join(", ")}}`;
  }
  return `${t}${r ? "(" + r + ")" : ""}[${i}]: ${e.replace(
    sC,
    `
  `,
  )}`;
}
var Ul = gp(cp("Optional"), 8);
var yp = gp(cp("SkipSelf"), 4);
function Rn(e, n) {
  let t = e.hasOwnProperty(ps);
  return t ? e[ps] : null;
}
function hC(e, n, t) {
  if (e.length !== n.length) return !1;
  for (let r = 0; r < e.length; r++) {
    let i = e[r],
      o = n[r];
    if ((t && ((i = t(i)), (o = t(o))), o !== i)) return !1;
  }
  return !0;
}
function pC(e) {
  return e.flat(Number.POSITIVE_INFINITY);
}
function zl(e, n) {
  e.forEach((t) => (Array.isArray(t) ? zl(t, n) : n(t)));
}
function vp(e, n, t) {
  n >= e.length ? e.push(t) : e.splice(n, 0, t);
}
function gs(e, n) {
  return n >= e.length - 1 ? e.pop() : e.splice(n, 1)[0];
}
function mC(e, n, t, r) {
  let i = e.length;
  if (i == n) e.push(t, r);
  else if (i === 1) (e.push(r, e[0]), (e[0] = t));
  else {
    for (i--, e.push(e[i - 1], e[i]); i > n; ) {
      let o = i - 2;
      ((e[i] = e[o]), i--);
    }
    ((e[n] = t), (e[n + 1] = r));
  }
}
function gC(e, n, t) {
  let r = Ri(e, n);
  return (r >= 0 ? (e[r | 1] = t) : ((r = ~r), mC(e, r, n, t)), r);
}
function Fc(e, n) {
  let t = Ri(e, n);
  if (t >= 0) return e[t | 1];
}
function Ri(e, n) {
  return yC(e, n, 1);
}
function yC(e, n, t) {
  let r = 0,
    i = e.length >> t;
  for (; i !== r; ) {
    let o = r + ((i - r) >> 1),
      s = e[o << t];
    if (n === s) return o << t;
    s > n ? (i = o) : (r = o + 1);
  }
  return ~(i << t);
}
var Or = {},
  nt = [],
  Pr = new P(""),
  Cp = new P("", -1),
  _p = new P(""),
  ys = class {
    get(n, t = xi) {
      if (t === xi) {
        let r = new Error(`NullInjectorError: No provider for ${je(n)}!`);
        throw ((r.name = "NullInjectorError"), r);
      }
      return t;
    }
  },
  Ep = (function (e) {
    return (
      (e[(e.OnPush = 0)] = "OnPush"),
      (e[(e.Default = 1)] = "Default"),
      e
    );
  })(Ep || {}),
  Dt = (function (e) {
    return (
      (e[(e.Emulated = 0)] = "Emulated"),
      (e[(e.None = 2)] = "None"),
      (e[(e.ShadowDom = 3)] = "ShadowDom"),
      e
    );
  })(Dt || {}),
  un = (function (e) {
    return (
      (e[(e.None = 0)] = "None"),
      (e[(e.SignalBased = 1)] = "SignalBased"),
      (e[(e.HasDecoratorInputTransform = 2)] = "HasDecoratorInputTransform"),
      e
    );
  })(un || {});
function vC(e, n, t) {
  let r = e.length;
  for (;;) {
    let i = e.indexOf(n, t);
    if (i === -1) return i;
    if (i === 0 || e.charCodeAt(i - 1) <= 32) {
      let o = n.length;
      if (i + o === r || e.charCodeAt(i + o) <= 32) return i;
    }
    t = i + 1;
  }
}
function Yc(e, n, t) {
  let r = 0;
  for (; r < t.length; ) {
    let i = t[r];
    if (typeof i == "number") {
      if (i !== 0) break;
      r++;
      let o = t[r++],
        s = t[r++],
        a = t[r++];
      e.setAttribute(n, s, a, o);
    } else {
      let o = i,
        s = t[++r];
      (CC(o) ? e.setProperty(n, o, s) : e.setAttribute(n, o, s), r++);
    }
  }
  return r;
}
function bp(e) {
  return e === 3 || e === 4 || e === 6;
}
function CC(e) {
  return e.charCodeAt(0) === 64;
}
function Ai(e, n) {
  if (!(n === null || n.length === 0))
    if (e === null || e.length === 0) e = n.slice();
    else {
      let t = -1;
      for (let r = 0; r < n.length; r++) {
        let i = n[r];
        typeof i == "number"
          ? (t = i)
          : t === 0 ||
            (t === -1 || t === 2
              ? Ih(e, t, i, null, n[++r])
              : Ih(e, t, i, null, null));
      }
    }
  return e;
}
function Ih(e, n, t, r, i) {
  let o = 0,
    s = e.length;
  if (n === -1) s = -1;
  else
    for (; o < e.length; ) {
      let a = e[o++];
      if (typeof a == "number") {
        if (a === n) {
          s = -1;
          break;
        } else if (a > n) {
          s = o - 1;
          break;
        }
      }
    }
  for (; o < e.length; ) {
    let a = e[o];
    if (typeof a == "number") break;
    if (a === t) {
      if (r === null) {
        i !== null && (e[o + 1] = i);
        return;
      } else if (r === e[o + 1]) {
        e[o + 2] = i;
        return;
      }
    }
    (o++, r !== null && o++, i !== null && o++);
  }
  (s !== -1 && (e.splice(s, 0, n), (o = s + 1)),
    e.splice(o++, 0, t),
    r !== null && e.splice(o++, 0, r),
    i !== null && e.splice(o++, 0, i));
}
var Dp = "ng-template";
function _C(e, n, t, r) {
  let i = 0;
  if (r) {
    for (; i < n.length && typeof n[i] == "string"; i += 2)
      if (n[i] === "class" && vC(n[i + 1].toLowerCase(), t, 0) !== -1)
        return !0;
  } else if (ql(e)) return !1;
  if (((i = n.indexOf(1, i)), i > -1)) {
    let o;
    for (; ++i < n.length && typeof (o = n[i]) == "string"; )
      if (o.toLowerCase() === t) return !0;
  }
  return !1;
}
function ql(e) {
  return e.type === 4 && e.value !== Dp;
}
function EC(e, n, t) {
  let r = e.type === 4 && !t ? Dp : e.value;
  return n === r;
}
function bC(e, n, t) {
  let r = 4,
    i = e.attrs,
    o = i !== null ? SC(i) : 0,
    s = !1;
  for (let a = 0; a < n.length; a++) {
    let c = n[a];
    if (typeof c == "number") {
      if (!s && !dt(r) && !dt(c)) return !1;
      if (s && dt(c)) continue;
      ((s = !1), (r = c | (r & 1)));
      continue;
    }
    if (!s)
      if (r & 4) {
        if (
          ((r = 2 | (r & 1)),
          (c !== "" && !EC(e, c, t)) || (c === "" && n.length === 1))
        ) {
          if (dt(r)) return !1;
          s = !0;
        }
      } else if (r & 8) {
        if (i === null || !_C(e, i, c, t)) {
          if (dt(r)) return !1;
          s = !0;
        }
      } else {
        let l = n[++a],
          u = DC(c, i, ql(e), t);
        if (u === -1) {
          if (dt(r)) return !1;
          s = !0;
          continue;
        }
        if (l !== "") {
          let d;
          if (
            (u > o ? (d = "") : (d = i[u + 1].toLowerCase()), r & 2 && l !== d)
          ) {
            if (dt(r)) return !1;
            s = !0;
          }
        }
      }
  }
  return dt(r) || s;
}
function dt(e) {
  return (e & 1) === 0;
}
function DC(e, n, t, r) {
  if (n === null) return -1;
  let i = 0;
  if (r || !t) {
    let o = !1;
    for (; i < n.length; ) {
      let s = n[i];
      if (s === e) return i;
      if (s === 3 || s === 6) o = !0;
      else if (s === 1 || s === 2) {
        let a = n[++i];
        for (; typeof a == "string"; ) a = n[++i];
        continue;
      } else {
        if (s === 4) break;
        if (s === 0) {
          i += 4;
          continue;
        }
      }
      i += o ? 1 : 2;
    }
    return -1;
  } else return MC(n, e);
}
function wC(e, n, t = !1) {
  for (let r = 0; r < n.length; r++) if (bC(e, n[r], t)) return !0;
  return !1;
}
function SC(e) {
  for (let n = 0; n < e.length; n++) {
    let t = e[n];
    if (bp(t)) return n;
  }
  return e.length;
}
function MC(e, n) {
  let t = e.indexOf(4);
  if (t > -1)
    for (t++; t < e.length; ) {
      let r = e[t];
      if (typeof r == "number") return -1;
      if (r === n) return t;
      t++;
    }
  return -1;
}
function xh(e, n) {
  return e ? ":not(" + n.trim() + ")" : n;
}
function IC(e) {
  let n = e[0],
    t = 1,
    r = 2,
    i = "",
    o = !1;
  for (; t < e.length; ) {
    let s = e[t];
    if (typeof s == "string")
      if (r & 2) {
        let a = e[++t];
        i += "[" + s + (a.length > 0 ? '="' + a + '"' : "") + "]";
      } else r & 8 ? (i += "." + s) : r & 4 && (i += " " + s);
    else
      (i !== "" && !dt(s) && ((n += xh(o, i)), (i = "")),
        (r = s),
        (o = o || !dt(r)));
    t++;
  }
  return (i !== "" && (n += xh(o, i)), n);
}
function xC(e) {
  return e.map(IC).join(",");
}
function AC(e) {
  let n = [],
    t = [],
    r = 1,
    i = 2;
  for (; r < e.length; ) {
    let o = e[r];
    if (typeof o == "string")
      i === 2 ? o !== "" && n.push(o, e[++r]) : i === 8 && t.push(o);
    else {
      if (!dt(i)) break;
      i = o;
    }
    r++;
  }
  return { attrs: n, classes: t };
}
function te(e) {
  return Fi(() => {
    let n = xp(e),
      t = z(b({}, n), {
        decls: e.decls,
        vars: e.vars,
        template: e.template,
        consts: e.consts || null,
        ngContentSelectors: e.ngContentSelectors,
        onPush: e.changeDetection === Ep.OnPush,
        directiveDefs: null,
        pipeDefs: null,
        dependencies: (n.standalone && e.dependencies) || null,
        getStandaloneInjector: null,
        signals: e.signals ?? !1,
        data: e.data || {},
        encapsulation: e.encapsulation || Dt.Emulated,
        styles: e.styles || nt,
        _: null,
        schemas: e.schemas || null,
        tView: null,
        id: "",
      });
    Ap(t);
    let r = e.dependencies;
    return (
      (t.directiveDefs = Th(r, !1)),
      (t.pipeDefs = Th(r, !0)),
      (t.id = PC(t)),
      t
    );
  });
}
function TC(e) {
  return Ln(e) || wp(e);
}
function OC(e) {
  return e !== null;
}
function Qn(e) {
  return Fi(() => ({
    type: e.type,
    bootstrap: e.bootstrap || nt,
    declarations: e.declarations || nt,
    imports: e.imports || nt,
    exports: e.exports || nt,
    transitiveCompileScopes: null,
    schemas: e.schemas || null,
    id: e.id || null,
  }));
}
function Ah(e, n) {
  if (e == null) return Or;
  let t = {};
  for (let r in e)
    if (e.hasOwnProperty(r)) {
      let i = e[r],
        o,
        s,
        a = un.None;
      (Array.isArray(i)
        ? ((a = i[0]), (o = i[1]), (s = i[2] ?? o))
        : ((o = i), (s = i)),
        n ? ((t[o] = a !== un.None ? [r, a] : r), (n[o] = s)) : (t[o] = r));
    }
  return t;
}
function Oe(e) {
  return Fi(() => {
    let n = xp(e);
    return (Ap(n), n);
  });
}
function Gl(e) {
  return {
    type: e.type,
    name: e.name,
    factory: null,
    pure: e.pure !== !1,
    standalone: e.standalone === !0,
    onDestroy: e.type.prototype.ngOnDestroy || null,
  };
}
function Ln(e) {
  return e[Jv] || null;
}
function wp(e) {
  return e[Xv] || null;
}
function Sp(e) {
  return e[eC] || null;
}
function Mp(e) {
  let n = Ln(e) || wp(e) || Sp(e);
  return n !== null ? n.standalone : !1;
}
function Ip(e, n) {
  let t = e[tC] || null;
  if (!t && n === !0)
    throw new Error(`Type ${je(e)} does not have '\u0275mod' property.`);
  return t;
}
function xp(e) {
  let n = {};
  return {
    type: e.type,
    providersResolver: null,
    factory: null,
    hostBindings: e.hostBindings || null,
    hostVars: e.hostVars || 0,
    hostAttrs: e.hostAttrs || null,
    contentQueries: e.contentQueries || null,
    declaredInputs: n,
    inputTransforms: null,
    inputConfig: e.inputs || Or,
    exportAs: e.exportAs || null,
    standalone: e.standalone === !0,
    signals: e.signals === !0,
    selectors: e.selectors || nt,
    viewQuery: e.viewQuery || null,
    features: e.features || null,
    setInput: null,
    findHostDirectiveDefs: null,
    hostDirectives: null,
    inputs: Ah(e.inputs, n),
    outputs: Ah(e.outputs),
    debugInfo: null,
  };
}
function Ap(e) {
  e.features?.forEach((n) => n(e));
}
function Th(e, n) {
  if (!e) return null;
  let t = n ? Sp : TC;
  return () => (typeof e == "function" ? e() : e).map((r) => t(r)).filter(OC);
}
function PC(e) {
  let n = 0,
    t = [
      e.selectors,
      e.ngContentSelectors,
      e.hostVars,
      e.hostAttrs,
      e.consts,
      e.vars,
      e.decls,
      e.encapsulation,
      e.standalone,
      e.signals,
      e.exportAs,
      JSON.stringify(e.inputs),
      JSON.stringify(e.outputs),
      Object.getOwnPropertyNames(e.type.prototype),
      !!e.contentQueries,
      !!e.viewQuery,
    ].join("|");
  for (let i of t) n = (Math.imul(31, n) + i.charCodeAt(0)) << 0;
  return ((n += 2147483648), "c" + n);
}
function Wl(e) {
  return { ɵproviders: e };
}
function NC(...e) {
  return { ɵproviders: Tp(!0, e), ɵfromNgModule: !0 };
}
function Tp(e, ...n) {
  let t = [],
    r = new Set(),
    i,
    o = (s) => {
      t.push(s);
    };
  return (
    zl(n, (s) => {
      let a = s;
      Jc(a, o, [], r) && ((i ||= []), i.push(a));
    }),
    i !== void 0 && Op(i, o),
    t
  );
}
function Op(e, n) {
  for (let t = 0; t < e.length; t++) {
    let { ngModule: r, providers: i } = e[t];
    Kl(i, (o) => {
      n(o, r);
    });
  }
}
function Jc(e, n, t, r) {
  if (((e = Ve(e)), !e)) return !1;
  let i = null,
    o = Dh(e),
    s = !o && Ln(e);
  if (!o && !s) {
    let c = e.ngModule;
    if (((o = Dh(c)), o)) i = c;
    else return !1;
  } else {
    if (s && !s.standalone) return !1;
    i = e;
  }
  let a = r.has(i);
  if (s) {
    if (a) return !1;
    if ((r.add(i), s.dependencies)) {
      let c =
        typeof s.dependencies == "function" ? s.dependencies() : s.dependencies;
      for (let l of c) Jc(l, n, t, r);
    }
  } else if (o) {
    if (o.imports != null && !a) {
      r.add(i);
      let l;
      try {
        zl(o.imports, (u) => {
          Jc(u, n, t, r) && ((l ||= []), l.push(u));
        });
      } finally {
      }
      l !== void 0 && Op(l, n);
    }
    if (!a) {
      let l = Rn(i) || (() => new i());
      (n({ provide: i, useFactory: l, deps: nt }, i),
        n({ provide: _p, useValue: i, multi: !0 }, i),
        n({ provide: Pr, useValue: () => B(i), multi: !0 }, i));
    }
    let c = o.providers;
    if (c != null && !a) {
      let l = e;
      Kl(c, (u) => {
        n(u, l);
      });
    }
  } else return !1;
  return i !== e && e.providers !== void 0;
}
function Kl(e, n) {
  for (let t of e)
    (hp(t) && (t = t.ɵproviders), Array.isArray(t) ? Kl(t, n) : n(t));
}
var kC = ae({ provide: String, useValue: ae });
function Pp(e) {
  return e !== null && typeof e == "object" && kC in e;
}
function FC(e) {
  return !!(e && e.useExisting);
}
function RC(e) {
  return !!(e && e.useFactory);
}
function Nr(e) {
  return typeof e == "function";
}
function LC(e) {
  return !!e.useClass;
}
var $s = new P(""),
  cs = {},
  VC = {},
  Rc;
function Ql() {
  return (Rc === void 0 && (Rc = new ys()), Rc);
}
var it = class {},
  Ti = class extends it {
    get destroyed() {
      return this._destroyed;
    }
    constructor(n, t, r, i) {
      (super(),
        (this.parent = t),
        (this.source = r),
        (this.scopes = i),
        (this.records = new Map()),
        (this._ngOnDestroyHooks = new Set()),
        (this._onDestroyHooks = []),
        (this._destroyed = !1),
        el(n, (s) => this.processProvider(s)),
        this.records.set(Cp, Sr(void 0, this)),
        i.has("environment") && this.records.set(it, Sr(void 0, this)));
      let o = this.records.get($s);
      (o != null && typeof o.value == "string" && this.scopes.add(o.value),
        (this.injectorDefTypes = new Set(this.get(_p, nt, q.Self))));
    }
    destroy() {
      (this.assertNotDestroyed(), (this._destroyed = !0));
      let n = ee(null);
      try {
        for (let r of this._ngOnDestroyHooks) r.ngOnDestroy();
        let t = this._onDestroyHooks;
        this._onDestroyHooks = [];
        for (let r of t) r();
      } finally {
        (this.records.clear(),
          this._ngOnDestroyHooks.clear(),
          this.injectorDefTypes.clear(),
          ee(n));
      }
    }
    onDestroy(n) {
      return (
        this.assertNotDestroyed(),
        this._onDestroyHooks.push(n),
        () => this.removeOnDestroy(n)
      );
    }
    runInContext(n) {
      this.assertNotDestroyed();
      let t = an(this),
        r = Ue(void 0),
        i;
      try {
        return n();
      } finally {
        (an(t), Ue(r));
      }
    }
    get(n, t = xi, r = q.Default) {
      if ((this.assertNotDestroyed(), n.hasOwnProperty(Sh))) return n[Sh](this);
      r = Bs(r);
      let i,
        o = an(this),
        s = Ue(void 0);
      try {
        if (!(r & q.SkipSelf)) {
          let c = this.records.get(n);
          if (c === void 0) {
            let l = UC(n) && js(n);
            (l && this.injectableDefInScope(l)
              ? (c = Sr(Xc(n), cs))
              : (c = null),
              this.records.set(n, c));
          }
          if (c != null) return this.hydrate(n, c);
        }
        let a = r & q.Self ? Ql() : this.parent;
        return ((t = r & q.Optional && t === xi ? null : t), a.get(n, t));
      } catch (a) {
        if (a.name === "NullInjectorError") {
          if (((a[ms] = a[ms] || []).unshift(je(n)), o)) throw a;
          return dC(a, n, "R3InjectorError", this.source);
        } else throw a;
      } finally {
        (Ue(s), an(o));
      }
    }
    resolveInjectorInitializers() {
      let n = ee(null),
        t = an(this),
        r = Ue(void 0),
        i;
      try {
        let o = this.get(Pr, nt, q.Self);
        for (let s of o) s();
      } finally {
        (an(t), Ue(r), ee(n));
      }
    }
    toString() {
      let n = [],
        t = this.records;
      for (let r of t.keys()) n.push(je(r));
      return `R3Injector[${n.join(", ")}]`;
    }
    assertNotDestroyed() {
      if (this._destroyed) throw new _(205, !1);
    }
    processProvider(n) {
      n = Ve(n);
      let t = Nr(n) ? n : Ve(n && n.provide),
        r = BC(n);
      if (!Nr(n) && n.multi === !0) {
        let i = this.records.get(t);
        (i ||
          ((i = Sr(void 0, cs, !0)),
          (i.factory = () => Zc(i.multi)),
          this.records.set(t, i)),
          (t = n),
          i.multi.push(n));
      }
      this.records.set(t, r);
    }
    hydrate(n, t) {
      let r = ee(null);
      try {
        return (
          t.value === cs && ((t.value = VC), (t.value = t.factory())),
          typeof t.value == "object" &&
            t.value &&
            HC(t.value) &&
            this._ngOnDestroyHooks.add(t.value),
          t.value
        );
      } finally {
        ee(r);
      }
    }
    injectableDefInScope(n) {
      if (!n.providedIn) return !1;
      let t = Ve(n.providedIn);
      return typeof t == "string"
        ? t === "any" || this.scopes.has(t)
        : this.injectorDefTypes.has(t);
    }
    removeOnDestroy(n) {
      let t = this._onDestroyHooks.indexOf(n);
      t !== -1 && this._onDestroyHooks.splice(t, 1);
    }
  };
function Xc(e) {
  let n = js(e),
    t = n !== null ? n.factory : Rn(e);
  if (t !== null) return t;
  if (e instanceof P) throw new _(204, !1);
  if (e instanceof Function) return jC(e);
  throw new _(204, !1);
}
function jC(e) {
  if (e.length > 0) throw new _(204, !1);
  let t = Zv(e);
  return t !== null ? () => t.factory(e) : () => new e();
}
function BC(e) {
  if (Pp(e)) return Sr(void 0, e.useValue);
  {
    let n = Np(e);
    return Sr(n, cs);
  }
}
function Np(e, n, t) {
  let r;
  if (Nr(e)) {
    let i = Ve(e);
    return Rn(i) || Xc(i);
  } else if (Pp(e)) r = () => Ve(e.useValue);
  else if (RC(e)) r = () => e.useFactory(...Zc(e.deps || []));
  else if (FC(e)) r = () => B(Ve(e.useExisting));
  else {
    let i = Ve(e && (e.useClass || e.provide));
    if ($C(e)) r = () => new i(...Zc(e.deps));
    else return Rn(i) || Xc(i);
  }
  return r;
}
function Sr(e, n, t = !1) {
  return { factory: e, value: n, multi: t ? [] : void 0 };
}
function $C(e) {
  return !!e.deps;
}
function HC(e) {
  return (
    e !== null && typeof e == "object" && typeof e.ngOnDestroy == "function"
  );
}
function UC(e) {
  return typeof e == "function" || (typeof e == "object" && e instanceof P);
}
function el(e, n) {
  for (let t of e)
    Array.isArray(t) ? el(t, n) : t && hp(t) ? el(t.ɵproviders, n) : n(t);
}
function qt(e, n) {
  e instanceof Ti && e.assertNotDestroyed();
  let t,
    r = an(e),
    i = Ue(void 0);
  try {
    return n();
  } finally {
    (an(r), Ue(i));
  }
}
function zC() {
  return pp() !== void 0 || cC() != null;
}
function qC(e) {
  return typeof e == "function";
}
var Gt = 0,
  j = 1,
  k = 2,
  Le = 3,
  ft = 4,
  pt = 5,
  vs = 6,
  Cs = 7,
  ht = 8,
  kr = 9,
  wt = 10,
  be = 11,
  Oi = 12,
  Oh = 13,
  Br = 14,
  St = 15,
  Vn = 16,
  Mr = 17,
  Bt = 18,
  Hs = 19,
  kp = 20,
  cn = 21,
  Lc = 22,
  rt = 23,
  Qe = 25,
  Fp = 1;
var jn = 7,
  _s = 8,
  Fr = 9,
  Ke = 10,
  Es = (function (e) {
    return (
      (e[(e.None = 0)] = "None"),
      (e[(e.HasTransplantedViews = 2)] = "HasTransplantedViews"),
      e
    );
  })(Es || {});
function ln(e) {
  return Array.isArray(e) && typeof e[Fp] == "object";
}
function Wt(e) {
  return Array.isArray(e) && e[Fp] === !0;
}
function Zl(e) {
  return (e.flags & 4) !== 0;
}
function Us(e) {
  return e.componentOffset > -1;
}
function zs(e) {
  return (e.flags & 1) === 1;
}
function dn(e) {
  return !!e.template;
}
function tl(e) {
  return (e[k] & 512) !== 0;
}
var nl = class {
  constructor(n, t, r) {
    ((this.previousValue = n), (this.currentValue = t), (this.firstChange = r));
  }
  isFirstChange() {
    return this.firstChange;
  }
};
function Rp(e, n, t, r) {
  n !== null ? n.applyValueToInputSignal(n, r) : (e[t] = r);
}
function gn() {
  return Lp;
}
function Lp(e) {
  return (e.type.prototype.ngOnChanges && (e.setInput = WC), GC);
}
gn.ngInherit = !0;
function GC() {
  let e = jp(this),
    n = e?.current;
  if (n) {
    let t = e.previous;
    if (t === Or) e.previous = n;
    else for (let r in n) t[r] = n[r];
    ((e.current = null), this.ngOnChanges(n));
  }
}
function WC(e, n, t, r, i) {
  let o = this.declaredInputs[r],
    s = jp(e) || KC(e, { previous: Or, current: null }),
    a = s.current || (s.current = {}),
    c = s.previous,
    l = c[o];
  ((a[o] = new nl(l && l.currentValue, t, c === Or)), Rp(e, n, i, t));
}
var Vp = "__ngSimpleChanges__";
function jp(e) {
  return e[Vp] || null;
}
function KC(e, n) {
  return (e[Vp] = n);
}
var Ph = null;
var Et = function (e, n, t) {
    Ph?.(e, n, t);
  },
  Bp = "svg",
  QC = "math";
function Mt(e) {
  for (; Array.isArray(e); ) e = e[Gt];
  return e;
}
function $p(e, n) {
  return Mt(n[e]);
}
function ot(e, n) {
  return Mt(n[e.index]);
}
function Hp(e, n) {
  return e.data[n];
}
function Yl(e, n) {
  return e[n];
}
function yn(e, n) {
  let t = n[e];
  return ln(t) ? t : t[Gt];
}
function ZC(e) {
  return (e[k] & 4) === 4;
}
function Jl(e) {
  return (e[k] & 128) === 128;
}
function YC(e) {
  return Wt(e[Le]);
}
function Rr(e, n) {
  return n == null ? null : e[n];
}
function Up(e) {
  e[Mr] = 0;
}
function zp(e) {
  e[k] & 1024 || ((e[k] |= 1024), Jl(e) && Gs(e));
}
function JC(e, n) {
  for (; e > 0; ) ((n = n[Br]), e--);
  return n;
}
function qs(e) {
  return !!(e[k] & 9216 || e[rt]?.dirty);
}
function rl(e) {
  (e[wt].changeDetectionScheduler?.notify(8),
    e[k] & 64 && (e[k] |= 1024),
    qs(e) && Gs(e));
}
function Gs(e) {
  e[wt].changeDetectionScheduler?.notify(0);
  let n = Bn(e);
  for (; n !== null && !(n[k] & 8192 || ((n[k] |= 8192), !Jl(n))); ) n = Bn(n);
}
function qp(e, n) {
  if ((e[k] & 256) === 256) throw new _(911, !1);
  (e[cn] === null && (e[cn] = []), e[cn].push(n));
}
function XC(e, n) {
  if (e[cn] === null) return;
  let t = e[cn].indexOf(n);
  t !== -1 && e[cn].splice(t, 1);
}
function Bn(e) {
  let n = e[Le];
  return Wt(n) ? n[Le] : n;
}
var V = { lFrame: tm(null), bindingsEnabled: !0, skipHydrationRootTNode: null };
var Gp = !1;
function e_() {
  return V.lFrame.elementDepthCount;
}
function t_() {
  V.lFrame.elementDepthCount++;
}
function n_() {
  V.lFrame.elementDepthCount--;
}
function Wp() {
  return V.bindingsEnabled;
}
function r_() {
  return V.skipHydrationRootTNode !== null;
}
function i_(e) {
  return V.skipHydrationRootTNode === e;
}
function o_() {
  V.skipHydrationRootTNode = null;
}
function W() {
  return V.lFrame.lView;
}
function Ie() {
  return V.lFrame.tView;
}
function ne(e) {
  return ((V.lFrame.contextLView = e), e[ht]);
}
function re(e) {
  return ((V.lFrame.contextLView = null), e);
}
function ke() {
  let e = Kp();
  for (; e !== null && e.type === 64; ) e = e.parent;
  return e;
}
function Kp() {
  return V.lFrame.currentTNode;
}
function s_() {
  let e = V.lFrame,
    n = e.currentTNode;
  return e.isParent ? n : n.parent;
}
function Zn(e, n) {
  let t = V.lFrame;
  ((t.currentTNode = e), (t.isParent = n));
}
function Xl() {
  return V.lFrame.isParent;
}
function Qp() {
  V.lFrame.isParent = !1;
}
function a_() {
  return V.lFrame.contextLView;
}
function Zp() {
  return Gp;
}
function Nh(e) {
  Gp = e;
}
function Li() {
  let e = V.lFrame,
    n = e.bindingRootIndex;
  return (n === -1 && (n = e.bindingRootIndex = e.tView.bindingStartIndex), n);
}
function c_() {
  return V.lFrame.bindingIndex;
}
function l_(e) {
  return (V.lFrame.bindingIndex = e);
}
function Ws() {
  return V.lFrame.bindingIndex++;
}
function Yp(e) {
  let n = V.lFrame,
    t = n.bindingIndex;
  return ((n.bindingIndex = n.bindingIndex + e), t);
}
function u_() {
  return V.lFrame.inI18n;
}
function d_(e, n) {
  let t = V.lFrame;
  ((t.bindingIndex = t.bindingRootIndex = e), il(n));
}
function f_() {
  return V.lFrame.currentDirectiveIndex;
}
function il(e) {
  V.lFrame.currentDirectiveIndex = e;
}
function h_(e) {
  let n = V.lFrame.currentDirectiveIndex;
  return n === -1 ? null : e[n];
}
function Jp() {
  return V.lFrame.currentQueryIndex;
}
function eu(e) {
  V.lFrame.currentQueryIndex = e;
}
function p_(e) {
  let n = e[j];
  return n.type === 2 ? n.declTNode : n.type === 1 ? e[pt] : null;
}
function Xp(e, n, t) {
  if (t & q.SkipSelf) {
    let i = n,
      o = e;
    for (; (i = i.parent), i === null && !(t & q.Host); )
      if (((i = p_(o)), i === null || ((o = o[Br]), i.type & 10))) break;
    if (i === null) return !1;
    ((n = i), (e = o));
  }
  let r = (V.lFrame = em());
  return ((r.currentTNode = n), (r.lView = e), !0);
}
function tu(e) {
  let n = em(),
    t = e[j];
  ((V.lFrame = n),
    (n.currentTNode = t.firstChild),
    (n.lView = e),
    (n.tView = t),
    (n.contextLView = e),
    (n.bindingIndex = t.bindingStartIndex),
    (n.inI18n = !1));
}
function em() {
  let e = V.lFrame,
    n = e === null ? null : e.child;
  return n === null ? tm(e) : n;
}
function tm(e) {
  let n = {
    currentTNode: null,
    isParent: !0,
    lView: null,
    tView: null,
    selectedIndex: -1,
    contextLView: null,
    elementDepthCount: 0,
    currentNamespace: null,
    currentDirectiveIndex: -1,
    bindingRootIndex: -1,
    bindingIndex: -1,
    currentQueryIndex: 0,
    parent: e,
    child: null,
    inI18n: !1,
  };
  return (e !== null && (e.child = n), n);
}
function nm() {
  let e = V.lFrame;
  return ((V.lFrame = e.parent), (e.currentTNode = null), (e.lView = null), e);
}
var rm = nm;
function nu() {
  let e = nm();
  ((e.isParent = !0),
    (e.tView = null),
    (e.selectedIndex = -1),
    (e.contextLView = null),
    (e.elementDepthCount = 0),
    (e.currentDirectiveIndex = -1),
    (e.currentNamespace = null),
    (e.bindingRootIndex = -1),
    (e.bindingIndex = -1),
    (e.currentQueryIndex = 0));
}
function m_(e) {
  return (V.lFrame.contextLView = JC(e, V.lFrame.contextLView))[ht];
}
function Yn() {
  return V.lFrame.selectedIndex;
}
function $n(e) {
  V.lFrame.selectedIndex = e;
}
function ru() {
  let e = V.lFrame;
  return Hp(e.tView, e.selectedIndex);
}
function $r() {
  V.lFrame.currentNamespace = Bp;
}
function Hr() {
  g_();
}
function g_() {
  V.lFrame.currentNamespace = null;
}
function y_() {
  return V.lFrame.currentNamespace;
}
var im = !0;
function Ks() {
  return im;
}
function Qs(e) {
  im = e;
}
function v_(e, n, t) {
  let { ngOnChanges: r, ngOnInit: i, ngDoCheck: o } = n.type.prototype;
  if (r) {
    let s = Lp(n);
    ((t.preOrderHooks ??= []).push(e, s),
      (t.preOrderCheckHooks ??= []).push(e, s));
  }
  (i && (t.preOrderHooks ??= []).push(0 - e, i),
    o &&
      ((t.preOrderHooks ??= []).push(e, o),
      (t.preOrderCheckHooks ??= []).push(e, o)));
}
function Zs(e, n) {
  for (let t = n.directiveStart, r = n.directiveEnd; t < r; t++) {
    let o = e.data[t].type.prototype,
      {
        ngAfterContentInit: s,
        ngAfterContentChecked: a,
        ngAfterViewInit: c,
        ngAfterViewChecked: l,
        ngOnDestroy: u,
      } = o;
    (s && (e.contentHooks ??= []).push(-t, s),
      a &&
        ((e.contentHooks ??= []).push(t, a),
        (e.contentCheckHooks ??= []).push(t, a)),
      c && (e.viewHooks ??= []).push(-t, c),
      l &&
        ((e.viewHooks ??= []).push(t, l), (e.viewCheckHooks ??= []).push(t, l)),
      u != null && (e.destroyHooks ??= []).push(t, u));
  }
}
function ls(e, n, t) {
  om(e, n, 3, t);
}
function us(e, n, t, r) {
  (e[k] & 3) === t && om(e, n, t, r);
}
function Vc(e, n) {
  let t = e[k];
  (t & 3) === n && ((t &= 16383), (t += 1), (e[k] = t));
}
function om(e, n, t, r) {
  let i = r !== void 0 ? e[Mr] & 65535 : 0,
    o = r ?? -1,
    s = n.length - 1,
    a = 0;
  for (let c = i; c < s; c++)
    if (typeof n[c + 1] == "number") {
      if (((a = n[c]), r != null && a >= r)) break;
    } else
      (n[c] < 0 && (e[Mr] += 65536),
        (a < o || o == -1) &&
          (C_(e, t, n, c), (e[Mr] = (e[Mr] & 4294901760) + c + 2)),
        c++);
}
function kh(e, n) {
  Et(4, e, n);
  let t = ee(null);
  try {
    n.call(e);
  } finally {
    (ee(t), Et(5, e, n));
  }
}
function C_(e, n, t, r) {
  let i = t[r] < 0,
    o = t[r + 1],
    s = i ? -t[r] : t[r],
    a = e[s];
  i
    ? e[k] >> 14 < e[Mr] >> 16 &&
      (e[k] & 3) === n &&
      ((e[k] += 16384), kh(a, o))
    : kh(a, o);
}
var Ar = -1,
  Hn = class {
    constructor(n, t, r) {
      ((this.factory = n),
        (this.resolving = !1),
        (this.canSeeViewProviders = t),
        (this.injectImpl = r));
    }
  };
function __(e) {
  return e instanceof Hn;
}
function E_(e) {
  return (e.flags & 8) !== 0;
}
function b_(e) {
  return (e.flags & 16) !== 0;
}
var jc = {},
  ol = class {
    constructor(n, t) {
      ((this.injector = n), (this.parentInjector = t));
    }
    get(n, t, r) {
      r = Bs(r);
      let i = this.injector.get(n, jc, r);
      return i !== jc || t === jc ? i : this.parentInjector.get(n, t, r);
    }
  };
function sm(e) {
  return e !== Ar;
}
function bs(e) {
  return e & 32767;
}
function D_(e) {
  return e >> 16;
}
function Ds(e, n) {
  let t = D_(e),
    r = n;
  for (; t > 0; ) ((r = r[Br]), t--);
  return r;
}
var sl = !0;
function ws(e) {
  let n = sl;
  return ((sl = e), n);
}
var w_ = 256,
  am = w_ - 1,
  cm = 5,
  S_ = 0,
  bt = {};
function M_(e, n, t) {
  let r;
  (typeof t == "string"
    ? (r = t.charCodeAt(0) || 0)
    : t.hasOwnProperty(Mi) && (r = t[Mi]),
    r == null && (r = t[Mi] = S_++));
  let i = r & am,
    o = 1 << i;
  n.data[e + (i >> cm)] |= o;
}
function Ss(e, n) {
  let t = lm(e, n);
  if (t !== -1) return t;
  let r = n[j];
  r.firstCreatePass &&
    ((e.injectorIndex = n.length),
    Bc(r.data, e),
    Bc(n, null),
    Bc(r.blueprint, null));
  let i = iu(e, n),
    o = e.injectorIndex;
  if (sm(i)) {
    let s = bs(i),
      a = Ds(i, n),
      c = a[j].data;
    for (let l = 0; l < 8; l++) n[o + l] = a[s + l] | c[s + l];
  }
  return ((n[o + 8] = i), o);
}
function Bc(e, n) {
  e.push(0, 0, 0, 0, 0, 0, 0, 0, n);
}
function lm(e, n) {
  return e.injectorIndex === -1 ||
    (e.parent && e.parent.injectorIndex === e.injectorIndex) ||
    n[e.injectorIndex + 8] === null
    ? -1
    : e.injectorIndex;
}
function iu(e, n) {
  if (e.parent && e.parent.injectorIndex !== -1) return e.parent.injectorIndex;
  let t = 0,
    r = null,
    i = n;
  for (; i !== null; ) {
    if (((r = pm(i)), r === null)) return Ar;
    if ((t++, (i = i[Br]), r.injectorIndex !== -1))
      return r.injectorIndex | (t << 16);
  }
  return Ar;
}
function al(e, n, t) {
  M_(e, n, t);
}
function I_(e, n) {
  if (n === "class") return e.classes;
  if (n === "style") return e.styles;
  let t = e.attrs;
  if (t) {
    let r = t.length,
      i = 0;
    for (; i < r; ) {
      let o = t[i];
      if (bp(o)) break;
      if (o === 0) i = i + 2;
      else if (typeof o == "number")
        for (i++; i < r && typeof t[i] == "string"; ) i++;
      else {
        if (o === n) return t[i + 1];
        i = i + 2;
      }
    }
  }
  return null;
}
function um(e, n, t) {
  if (t & q.Optional || e !== void 0) return e;
  Hl(n, "NodeInjector");
}
function dm(e, n, t, r) {
  if (
    (t & q.Optional && r === void 0 && (r = null), !(t & (q.Self | q.Host)))
  ) {
    let i = e[kr],
      o = Ue(void 0);
    try {
      return i ? i.get(n, r, t & q.Optional) : mp(n, r, t & q.Optional);
    } finally {
      Ue(o);
    }
  }
  return um(r, n, t);
}
function fm(e, n, t, r = q.Default, i) {
  if (e !== null) {
    if (n[k] & 2048 && !(r & q.Self)) {
      let s = O_(e, n, t, r, bt);
      if (s !== bt) return s;
    }
    let o = hm(e, n, t, r, bt);
    if (o !== bt) return o;
  }
  return dm(n, t, r, i);
}
function hm(e, n, t, r, i) {
  let o = A_(t);
  if (typeof o == "function") {
    if (!Xp(n, e, r)) return r & q.Host ? um(i, t, r) : dm(n, t, r, i);
    try {
      let s;
      if (((s = o(r)), s == null && !(r & q.Optional))) Hl(t);
      else return s;
    } finally {
      rm();
    }
  } else if (typeof o == "number") {
    let s = null,
      a = lm(e, n),
      c = Ar,
      l = r & q.Host ? n[St][pt] : null;
    for (
      (a === -1 || r & q.SkipSelf) &&
      ((c = a === -1 ? iu(e, n) : n[a + 8]),
      c === Ar || !Rh(r, !1)
        ? (a = -1)
        : ((s = n[j]), (a = bs(c)), (n = Ds(c, n))));
      a !== -1;
    ) {
      let u = n[j];
      if (Fh(o, a, u.data)) {
        let d = x_(a, n, t, s, r, l);
        if (d !== bt) return d;
      }
      ((c = n[a + 8]),
        c !== Ar && Rh(r, n[j].data[a + 8] === l) && Fh(o, a, n)
          ? ((s = u), (a = bs(c)), (n = Ds(c, n)))
          : (a = -1));
    }
  }
  return i;
}
function x_(e, n, t, r, i, o) {
  let s = n[j],
    a = s.data[e + 8],
    c = r == null ? Us(a) && sl : r != s && (a.type & 3) !== 0,
    l = i & q.Host && o === a,
    u = ds(a, s, t, c, l);
  return u !== null ? Un(n, s, u, a) : bt;
}
function ds(e, n, t, r, i) {
  let o = e.providerIndexes,
    s = n.data,
    a = o & 1048575,
    c = e.directiveStart,
    l = e.directiveEnd,
    u = o >> 20,
    d = r ? a : a + u,
    g = i ? a + u : l;
  for (let m = d; m < g; m++) {
    let y = s[m];
    if ((m < c && t === y) || (m >= c && y.type === t)) return m;
  }
  if (i) {
    let m = s[c];
    if (m && dn(m) && m.type === t) return c;
  }
  return null;
}
function Un(e, n, t, r) {
  let i = e[t],
    o = n.data;
  if (__(i)) {
    let s = i;
    s.resolving && rC(nC(o[t]));
    let a = ws(s.canSeeViewProviders);
    s.resolving = !0;
    let c,
      l = s.injectImpl ? Ue(s.injectImpl) : null,
      u = Xp(e, r, q.Default);
    try {
      ((i = e[t] = s.factory(void 0, o, e, r)),
        n.firstCreatePass && t >= r.directiveStart && v_(t, o[t], n));
    } finally {
      (l !== null && Ue(l), ws(a), (s.resolving = !1), rm());
    }
  }
  return i;
}
function A_(e) {
  if (typeof e == "string") return e.charCodeAt(0) || 0;
  let n = e.hasOwnProperty(Mi) ? e[Mi] : void 0;
  return typeof n == "number" ? (n >= 0 ? n & am : T_) : n;
}
function Fh(e, n, t) {
  let r = 1 << e;
  return !!(t[n + (e >> cm)] & r);
}
function Rh(e, n) {
  return !(e & q.Self) && !(e & q.Host && n);
}
var Fn = class {
  constructor(n, t) {
    ((this._tNode = n), (this._lView = t));
  }
  get(n, t, r) {
    return fm(this._tNode, this._lView, n, Bs(r), t);
  }
};
function T_() {
  return new Fn(ke(), W());
}
function Jn(e) {
  return Fi(() => {
    let n = e.prototype.constructor,
      t = n[ps] || cl(n),
      r = Object.prototype,
      i = Object.getPrototypeOf(e.prototype).constructor;
    for (; i && i !== r; ) {
      let o = i[ps] || cl(i);
      if (o && o !== t) return o;
      i = Object.getPrototypeOf(i);
    }
    return (o) => new o();
  });
}
function cl(e) {
  return lp(e)
    ? () => {
        let n = cl(Ve(e));
        return n && n();
      }
    : Rn(e);
}
function O_(e, n, t, r, i) {
  let o = e,
    s = n;
  for (; o !== null && s !== null && s[k] & 2048 && !(s[k] & 512); ) {
    let a = hm(o, s, t, r | q.Self, bt);
    if (a !== bt) return a;
    let c = o.parent;
    if (!c) {
      let l = s[kp];
      if (l) {
        let u = l.get(t, bt, r);
        if (u !== bt) return u;
      }
      ((c = pm(s)), (s = s[Br]));
    }
    o = c;
  }
  return i;
}
function pm(e) {
  let n = e[j],
    t = n.type;
  return t === 2 ? n.declTNode : t === 1 ? e[pt] : null;
}
function ou(e) {
  return I_(ke(), e);
}
function Lh(e, n = null, t = null, r) {
  let i = mm(e, n, t, r);
  return (i.resolveInjectorInitializers(), i);
}
function mm(e, n = null, t = null, r, i = new Set()) {
  let o = [t || nt, NC(e)];
  return (
    (r = r || (typeof e == "object" ? void 0 : je(e))),
    new Ti(o, n || Ql(), r || null, i)
  );
}
var fn = class e {
  static {
    this.THROW_IF_NOT_FOUND = xi;
  }
  static {
    this.NULL = new ys();
  }
  static create(n, t) {
    if (Array.isArray(n)) return Lh({ name: "" }, t, n, "");
    {
      let r = n.name ?? "";
      return Lh({ name: r }, n.parent, n.providers, r);
    }
  }
  static {
    this.ɵprov = x({ token: e, providedIn: "any", factory: () => B(Cp) });
  }
  static {
    this.__NG_ELEMENT_ID__ = -1;
  }
};
var P_ = new P("");
P_.__NG_ELEMENT_ID__ = (e) => {
  let n = ke();
  if (n === null) throw new _(204, !1);
  if (n.type & 2) return n.value;
  if (e & q.Optional) return null;
  throw new _(204, !1);
};
var N_ = "ngOriginalError";
function $c(e) {
  return e[N_];
}
var gm = !0,
  ym = (() => {
    class e {
      static {
        this.__NG_ELEMENT_ID__ = k_;
      }
      static {
        this.__NG_ENV_ID__ = (t) => t;
      }
    }
    return e;
  })(),
  ll = class extends ym {
    constructor(n) {
      (super(), (this._lView = n));
    }
    onDestroy(n) {
      return (qp(this._lView, n), () => XC(this._lView, n));
    }
  };
function k_() {
  return new ll(W());
}
var Ur = (() => {
  class e {
    constructor() {
      ((this.taskId = 0),
        (this.pendingTasks = new Set()),
        (this.hasPendingTasks = new he(!1)));
    }
    get _hasPendingTasks() {
      return this.hasPendingTasks.value;
    }
    add() {
      this._hasPendingTasks || this.hasPendingTasks.next(!0);
      let t = this.taskId++;
      return (this.pendingTasks.add(t), t);
    }
    remove(t) {
      (this.pendingTasks.delete(t),
        this.pendingTasks.size === 0 &&
          this._hasPendingTasks &&
          this.hasPendingTasks.next(!1));
    }
    ngOnDestroy() {
      (this.pendingTasks.clear(),
        this._hasPendingTasks && this.hasPendingTasks.next(!1));
    }
    static {
      this.ɵprov = x({ token: e, providedIn: "root", factory: () => new e() });
    }
  }
  return e;
})();
var ul = class extends Te {
    constructor(n = !1) {
      (super(),
        (this.destroyRef = void 0),
        (this.pendingTasks = void 0),
        (this.__isAsync = n),
        zC() &&
          ((this.destroyRef = D(ym, { optional: !0 }) ?? void 0),
          (this.pendingTasks = D(Ur, { optional: !0 }) ?? void 0)));
    }
    emit(n) {
      let t = ee(null);
      try {
        super.next(n);
      } finally {
        ee(t);
      }
    }
    subscribe(n, t, r) {
      let i = n,
        o = t || (() => null),
        s = r;
      if (n && typeof n == "object") {
        let c = n;
        ((i = c.next?.bind(c)),
          (o = c.error?.bind(c)),
          (s = c.complete?.bind(c)));
      }
      this.__isAsync &&
        ((o = this.wrapInTimeout(o)),
        i && (i = this.wrapInTimeout(i)),
        s && (s = this.wrapInTimeout(s)));
      let a = super.subscribe({ next: i, error: o, complete: s });
      return (n instanceof _e && n.add(a), a);
    }
    wrapInTimeout(n) {
      return (t) => {
        let r = this.pendingTasks?.add();
        setTimeout(() => {
          (n(t), r !== void 0 && this.pendingTasks?.remove(r));
        });
      };
    }
  },
  Ce = ul;
function Ms(...e) {}
function vm(e) {
  let n, t;
  function r() {
    e = Ms;
    try {
      (t !== void 0 &&
        typeof cancelAnimationFrame == "function" &&
        cancelAnimationFrame(t),
        n !== void 0 && clearTimeout(n));
    } catch {}
  }
  return (
    (n = setTimeout(() => {
      (e(), r());
    })),
    typeof requestAnimationFrame == "function" &&
      (t = requestAnimationFrame(() => {
        (e(), r());
      })),
    () => r()
  );
}
function Vh(e) {
  return (
    queueMicrotask(() => e()),
    () => {
      e = Ms;
    }
  );
}
var su = "isAngularZone",
  Is = su + "_ID",
  F_ = 0,
  ye = class e {
    constructor(n) {
      ((this.hasPendingMacrotasks = !1),
        (this.hasPendingMicrotasks = !1),
        (this.isStable = !0),
        (this.onUnstable = new Ce(!1)),
        (this.onMicrotaskEmpty = new Ce(!1)),
        (this.onStable = new Ce(!1)),
        (this.onError = new Ce(!1)));
      let {
        enableLongStackTrace: t = !1,
        shouldCoalesceEventChangeDetection: r = !1,
        shouldCoalesceRunChangeDetection: i = !1,
        scheduleInRootZone: o = gm,
      } = n;
      if (typeof Zone > "u") throw new _(908, !1);
      Zone.assertZonePatched();
      let s = this;
      ((s._nesting = 0),
        (s._outer = s._inner = Zone.current),
        Zone.TaskTrackingZoneSpec &&
          (s._inner = s._inner.fork(new Zone.TaskTrackingZoneSpec())),
        t &&
          Zone.longStackTraceZoneSpec &&
          (s._inner = s._inner.fork(Zone.longStackTraceZoneSpec)),
        (s.shouldCoalesceEventChangeDetection = !i && r),
        (s.shouldCoalesceRunChangeDetection = i),
        (s.callbackScheduled = !1),
        (s.scheduleInRootZone = o),
        V_(s));
    }
    static isInAngularZone() {
      return typeof Zone < "u" && Zone.current.get(su) === !0;
    }
    static assertInAngularZone() {
      if (!e.isInAngularZone()) throw new _(909, !1);
    }
    static assertNotInAngularZone() {
      if (e.isInAngularZone()) throw new _(909, !1);
    }
    run(n, t, r) {
      return this._inner.run(n, t, r);
    }
    runTask(n, t, r, i) {
      let o = this._inner,
        s = o.scheduleEventTask("NgZoneEvent: " + i, n, R_, Ms, Ms);
      try {
        return o.runTask(s, t, r);
      } finally {
        o.cancelTask(s);
      }
    }
    runGuarded(n, t, r) {
      return this._inner.runGuarded(n, t, r);
    }
    runOutsideAngular(n) {
      return this._outer.run(n);
    }
  },
  R_ = {};
function au(e) {
  if (e._nesting == 0 && !e.hasPendingMicrotasks && !e.isStable)
    try {
      (e._nesting++, e.onMicrotaskEmpty.emit(null));
    } finally {
      if ((e._nesting--, !e.hasPendingMicrotasks))
        try {
          e.runOutsideAngular(() => e.onStable.emit(null));
        } finally {
          e.isStable = !0;
        }
    }
}
function L_(e) {
  if (e.isCheckStableRunning || e.callbackScheduled) return;
  e.callbackScheduled = !0;
  function n() {
    vm(() => {
      ((e.callbackScheduled = !1),
        dl(e),
        (e.isCheckStableRunning = !0),
        au(e),
        (e.isCheckStableRunning = !1));
    });
  }
  (e.scheduleInRootZone
    ? Zone.root.run(() => {
        n();
      })
    : e._outer.run(() => {
        n();
      }),
    dl(e));
}
function V_(e) {
  let n = () => {
      L_(e);
    },
    t = F_++;
  e._inner = e._inner.fork({
    name: "angular",
    properties: { [su]: !0, [Is]: t, [Is + t]: !0 },
    onInvokeTask: (r, i, o, s, a, c) => {
      if (j_(c)) return r.invokeTask(o, s, a, c);
      try {
        return (jh(e), r.invokeTask(o, s, a, c));
      } finally {
        (((e.shouldCoalesceEventChangeDetection && s.type === "eventTask") ||
          e.shouldCoalesceRunChangeDetection) &&
          n(),
          Bh(e));
      }
    },
    onInvoke: (r, i, o, s, a, c, l) => {
      try {
        return (jh(e), r.invoke(o, s, a, c, l));
      } finally {
        (e.shouldCoalesceRunChangeDetection &&
          !e.callbackScheduled &&
          !B_(c) &&
          n(),
          Bh(e));
      }
    },
    onHasTask: (r, i, o, s) => {
      (r.hasTask(o, s),
        i === o &&
          (s.change == "microTask"
            ? ((e._hasPendingMicrotasks = s.microTask), dl(e), au(e))
            : s.change == "macroTask" &&
              (e.hasPendingMacrotasks = s.macroTask)));
    },
    onHandleError: (r, i, o, s) => (
      r.handleError(o, s),
      e.runOutsideAngular(() => e.onError.emit(s)),
      !1
    ),
  });
}
function dl(e) {
  e._hasPendingMicrotasks ||
  ((e.shouldCoalesceEventChangeDetection ||
    e.shouldCoalesceRunChangeDetection) &&
    e.callbackScheduled === !0)
    ? (e.hasPendingMicrotasks = !0)
    : (e.hasPendingMicrotasks = !1);
}
function jh(e) {
  (e._nesting++, e.isStable && ((e.isStable = !1), e.onUnstable.emit(null)));
}
function Bh(e) {
  (e._nesting--, au(e));
}
var fl = class {
  constructor() {
    ((this.hasPendingMicrotasks = !1),
      (this.hasPendingMacrotasks = !1),
      (this.isStable = !0),
      (this.onUnstable = new Ce()),
      (this.onMicrotaskEmpty = new Ce()),
      (this.onStable = new Ce()),
      (this.onError = new Ce()));
  }
  run(n, t, r) {
    return n.apply(t, r);
  }
  runGuarded(n, t, r) {
    return n.apply(t, r);
  }
  runOutsideAngular(n) {
    return n();
  }
  runTask(n, t, r, i) {
    return n.apply(t, r);
  }
};
function j_(e) {
  return Cm(e, "__ignore_ng_zone__");
}
function B_(e) {
  return Cm(e, "__scheduler_tick__");
}
function Cm(e, n) {
  return !Array.isArray(e) || e.length !== 1 ? !1 : e[0]?.data?.[n] === !0;
}
var $t = class {
    constructor() {
      this._console = console;
    }
    handleError(n) {
      let t = this._findOriginalError(n);
      (this._console.error("ERROR", n),
        t && this._console.error("ORIGINAL ERROR", t));
    }
    _findOriginalError(n) {
      let t = n && $c(n);
      for (; t && $c(t); ) t = $c(t);
      return t || null;
    }
  },
  $_ = new P("", {
    providedIn: "root",
    factory: () => {
      let e = D(ye),
        n = D($t);
      return (t) => e.runOutsideAngular(() => n.handleError(t));
    },
  });
function H_() {
  return zr(ke(), W());
}
function zr(e, n) {
  return new Be(ot(e, n));
}
var Be = (() => {
  class e {
    constructor(t) {
      this.nativeElement = t;
    }
    static {
      this.__NG_ELEMENT_ID__ = H_;
    }
  }
  return e;
})();
function U_(e) {
  return e instanceof Be ? e.nativeElement : e;
}
function z_() {
  return this._results[Symbol.iterator]();
}
var hl = class e {
  get changes() {
    return (this._changes ??= new Ce());
  }
  constructor(n = !1) {
    ((this._emitDistinctChangesOnly = n),
      (this.dirty = !0),
      (this._onDirty = void 0),
      (this._results = []),
      (this._changesDetected = !1),
      (this._changes = void 0),
      (this.length = 0),
      (this.first = void 0),
      (this.last = void 0));
    let t = e.prototype;
    t[Symbol.iterator] || (t[Symbol.iterator] = z_);
  }
  get(n) {
    return this._results[n];
  }
  map(n) {
    return this._results.map(n);
  }
  filter(n) {
    return this._results.filter(n);
  }
  find(n) {
    return this._results.find(n);
  }
  reduce(n, t) {
    return this._results.reduce(n, t);
  }
  forEach(n) {
    this._results.forEach(n);
  }
  some(n) {
    return this._results.some(n);
  }
  toArray() {
    return this._results.slice();
  }
  toString() {
    return this._results.toString();
  }
  reset(n, t) {
    this.dirty = !1;
    let r = pC(n);
    (this._changesDetected = !hC(this._results, r, t)) &&
      ((this._results = r),
      (this.length = r.length),
      (this.last = r[this.length - 1]),
      (this.first = r[0]));
  }
  notifyOnChanges() {
    this._changes !== void 0 &&
      (this._changesDetected || !this._emitDistinctChangesOnly) &&
      this._changes.emit(this);
  }
  onDirty(n) {
    this._onDirty = n;
  }
  setDirty() {
    ((this.dirty = !0), this._onDirty?.());
  }
  destroy() {
    this._changes !== void 0 &&
      (this._changes.complete(), this._changes.unsubscribe());
  }
};
function _m(e) {
  return (e.flags & 128) === 128;
}
var Em = new Map(),
  q_ = 0;
function G_() {
  return q_++;
}
function W_(e) {
  Em.set(e[Hs], e);
}
function pl(e) {
  Em.delete(e[Hs]);
}
var $h = "__ngContext__";
function hn(e, n) {
  ln(n) ? ((e[$h] = n[Hs]), W_(n)) : (e[$h] = n);
}
function bm(e) {
  return wm(e[Oi]);
}
function Dm(e) {
  return wm(e[ft]);
}
function wm(e) {
  for (; e !== null && !Wt(e); ) e = e[ft];
  return e;
}
var ml;
function Sm(e) {
  ml = e;
}
function K_() {
  if (ml !== void 0) return ml;
  if (typeof document < "u") return document;
  throw new _(210, !1);
}
var cu = new P("", { providedIn: "root", factory: () => Q_ }),
  Q_ = "ng",
  lu = new P(""),
  Xn = new P("", { providedIn: "platform", factory: () => "unknown" });
var uu = new P(""),
  du = new P("", {
    providedIn: "root",
    factory: () =>
      K_().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce") ||
      null,
  });
var Z_ = "h",
  Y_ = "b";
var J_ = () => null;
function fu(e, n, t = !1) {
  return J_(e, n, t);
}
var Mm = !1,
  X_ = new P("", { providedIn: "root", factory: () => Mm });
var is;
function eE() {
  if (is === void 0 && ((is = null), kn.trustedTypes))
    try {
      is = kn.trustedTypes.createPolicy("angular#unsafe-bypass", {
        createHTML: (e) => e,
        createScript: (e) => e,
        createScriptURL: (e) => e,
      });
    } catch {}
  return is;
}
function Hh(e) {
  return eE()?.createScriptURL(e) || e;
}
var xs = class {
  constructor(n) {
    this.changingThisBreaksApplicationSecurity = n;
  }
  toString() {
    return `SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${ap})`;
  }
};
function Vi(e) {
  return e instanceof xs ? e.changingThisBreaksApplicationSecurity : e;
}
function hu(e, n) {
  let t = tE(e);
  if (t != null && t !== n) {
    if (t === "ResourceURL" && n === "URL") return !0;
    throw new Error(`Required a safe ${n}, got a ${t} (see ${ap})`);
  }
  return t === n;
}
function tE(e) {
  return (e instanceof xs && e.getTypeName()) || null;
}
var nE = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;
function Im(e) {
  return ((e = String(e)), e.match(nE) ? e : "unsafe:" + e);
}
var Ys = (function (e) {
  return (
    (e[(e.NONE = 0)] = "NONE"),
    (e[(e.HTML = 1)] = "HTML"),
    (e[(e.STYLE = 2)] = "STYLE"),
    (e[(e.SCRIPT = 3)] = "SCRIPT"),
    (e[(e.URL = 4)] = "URL"),
    (e[(e.RESOURCE_URL = 5)] = "RESOURCE_URL"),
    e
  );
})(Ys || {});
function Ze(e) {
  let n = Am();
  return n ? n.sanitize(Ys.URL, e) || "" : hu(e, "URL") ? Vi(e) : Im(Tr(e));
}
function rE(e) {
  let n = Am();
  if (n) return Hh(n.sanitize(Ys.RESOURCE_URL, e) || "");
  if (hu(e, "ResourceURL")) return Hh(Vi(e));
  throw new _(904, !1);
}
function iE(e, n) {
  return (n === "src" &&
    (e === "embed" ||
      e === "frame" ||
      e === "iframe" ||
      e === "media" ||
      e === "script")) ||
    (n === "href" && (e === "base" || e === "link"))
    ? rE
    : Ze;
}
function xm(e, n, t) {
  return iE(n, t)(e);
}
function Am() {
  let e = W();
  return e && e[wt].sanitizer;
}
var oE = /^>|^->|<!--|-->|--!>|<!-$/g,
  sE = /(<|>)/g,
  aE = "\u200B$1\u200B";
function cE(e) {
  return e.replace(oE, (n) => n.replace(sE, aE));
}
function Tm(e) {
  return e instanceof Function ? e() : e;
}
var Ht = (function (e) {
    return (
      (e[(e.Important = 1)] = "Important"),
      (e[(e.DashCase = 2)] = "DashCase"),
      e
    );
  })(Ht || {}),
  lE;
function pu(e, n) {
  return lE(e, n);
}
function Ir(e, n, t, r, i) {
  if (r != null) {
    let o,
      s = !1;
    Wt(r) ? (o = r) : ln(r) && ((s = !0), (r = r[Gt]));
    let a = Mt(r);
    (e === 0 && t !== null
      ? i == null
        ? Fm(n, t, a)
        : As(n, t, a, i || null, !0)
      : e === 1 && t !== null
        ? As(n, t, a, i || null, !0)
        : e === 2
          ? SE(n, a, s)
          : e === 3 && n.destroyNode(a),
      o != null && IE(n, e, o, t, i));
  }
}
function uE(e, n) {
  return e.createText(n);
}
function dE(e, n, t) {
  e.setValue(n, t);
}
function fE(e, n) {
  return e.createComment(cE(n));
}
function Om(e, n, t) {
  return e.createElement(n, t);
}
function hE(e, n) {
  (Pm(e, n), (n[Gt] = null), (n[pt] = null));
}
function pE(e, n, t, r, i, o) {
  ((r[Gt] = i), (r[pt] = n), Xs(e, r, t, 1, i, o));
}
function Pm(e, n) {
  (n[wt].changeDetectionScheduler?.notify(9), Xs(e, n, n[be], 2, null, null));
}
function mE(e) {
  let n = e[Oi];
  if (!n) return Hc(e[j], e);
  for (; n; ) {
    let t = null;
    if (ln(n)) t = n[Oi];
    else {
      let r = n[Ke];
      r && (t = r);
    }
    if (!t) {
      for (; n && !n[ft] && n !== e; ) (ln(n) && Hc(n[j], n), (n = n[Le]));
      (n === null && (n = e), ln(n) && Hc(n[j], n), (t = n && n[ft]));
    }
    n = t;
  }
}
function gE(e, n, t, r) {
  let i = Ke + r,
    o = t.length;
  (r > 0 && (t[i - 1][ft] = n),
    r < o - Ke
      ? ((n[ft] = t[i]), vp(t, Ke + r, n))
      : (t.push(n), (n[ft] = null)),
    (n[Le] = t));
  let s = n[Vn];
  s !== null && t !== s && Nm(s, n);
  let a = n[Bt];
  (a !== null && a.insertView(e), rl(n), (n[k] |= 128));
}
function Nm(e, n) {
  let t = e[Fr],
    r = n[Le];
  if (ln(r)) e[k] |= Es.HasTransplantedViews;
  else {
    let i = r[Le][St];
    n[St] !== i && (e[k] |= Es.HasTransplantedViews);
  }
  t === null ? (e[Fr] = [n]) : t.push(n);
}
function mu(e, n) {
  let t = e[Fr],
    r = t.indexOf(n);
  t.splice(r, 1);
}
function gl(e, n) {
  if (e.length <= Ke) return;
  let t = Ke + n,
    r = e[t];
  if (r) {
    let i = r[Vn];
    (i !== null && i !== e && mu(i, r), n > 0 && (e[t - 1][ft] = r[ft]));
    let o = gs(e, Ke + n);
    hE(r[j], r);
    let s = o[Bt];
    (s !== null && s.detachView(o[j]),
      (r[Le] = null),
      (r[ft] = null),
      (r[k] &= -129));
  }
  return r;
}
function km(e, n) {
  if (!(n[k] & 256)) {
    let t = n[be];
    (t.destroyNode && Xs(e, n, t, 3, null, null), mE(n));
  }
}
function Hc(e, n) {
  if (n[k] & 256) return;
  let t = ee(null);
  try {
    ((n[k] &= -129),
      (n[k] |= 256),
      n[rt] && yc(n[rt]),
      vE(e, n),
      yE(e, n),
      n[j].type === 1 && n[be].destroy());
    let r = n[Vn];
    if (r !== null && Wt(n[Le])) {
      r !== n[Le] && mu(r, n);
      let i = n[Bt];
      i !== null && i.detachView(e);
    }
    pl(n);
  } finally {
    ee(t);
  }
}
function yE(e, n) {
  let t = e.cleanup,
    r = n[Cs];
  if (t !== null)
    for (let o = 0; o < t.length - 1; o += 2)
      if (typeof t[o] == "string") {
        let s = t[o + 3];
        (s >= 0 ? r[s]() : r[-s].unsubscribe(), (o += 2));
      } else {
        let s = r[t[o + 1]];
        t[o].call(s);
      }
  r !== null && (n[Cs] = null);
  let i = n[cn];
  if (i !== null) {
    n[cn] = null;
    for (let o = 0; o < i.length; o++) {
      let s = i[o];
      s();
    }
  }
}
function vE(e, n) {
  let t;
  if (e != null && (t = e.destroyHooks) != null)
    for (let r = 0; r < t.length; r += 2) {
      let i = n[t[r]];
      if (!(i instanceof Hn)) {
        let o = t[r + 1];
        if (Array.isArray(o))
          for (let s = 0; s < o.length; s += 2) {
            let a = i[o[s]],
              c = o[s + 1];
            Et(4, a, c);
            try {
              c.call(a);
            } finally {
              Et(5, a, c);
            }
          }
        else {
          Et(4, i, o);
          try {
            o.call(i);
          } finally {
            Et(5, i, o);
          }
        }
      }
    }
}
function CE(e, n, t) {
  return _E(e, n.parent, t);
}
function _E(e, n, t) {
  let r = n;
  for (; r !== null && r.type & 168; ) ((n = r), (r = n.parent));
  if (r === null) return t[Gt];
  {
    let { componentOffset: i } = r;
    if (i > -1) {
      let { encapsulation: o } = e.data[r.directiveStart + i];
      if (o === Dt.None || o === Dt.Emulated) return null;
    }
    return ot(r, t);
  }
}
function As(e, n, t, r, i) {
  e.insertBefore(n, t, r, i);
}
function Fm(e, n, t) {
  e.appendChild(n, t);
}
function Uh(e, n, t, r, i) {
  r !== null ? As(e, n, t, r, i) : Fm(e, n, t);
}
function Rm(e, n) {
  return e.parentNode(n);
}
function EE(e, n) {
  return e.nextSibling(n);
}
function bE(e, n, t) {
  return wE(e, n, t);
}
function DE(e, n, t) {
  return e.type & 40 ? ot(e, t) : null;
}
var wE = DE,
  zh;
function Js(e, n, t, r) {
  let i = CE(e, r, n),
    o = n[be],
    s = r.parent || n[pt],
    a = bE(s, r, n);
  if (i != null)
    if (Array.isArray(t))
      for (let c = 0; c < t.length; c++) Uh(o, i, t[c], a, !1);
    else Uh(o, i, t, a, !1);
  zh !== void 0 && zh(o, r, n, t, i);
}
function wi(e, n) {
  if (n !== null) {
    let t = n.type;
    if (t & 3) return ot(n, e);
    if (t & 4) return yl(-1, e[n.index]);
    if (t & 8) {
      let r = n.child;
      if (r !== null) return wi(e, r);
      {
        let i = e[n.index];
        return Wt(i) ? yl(-1, i) : Mt(i);
      }
    } else {
      if (t & 128) return wi(e, n.next);
      if (t & 32) return pu(n, e)() || Mt(e[n.index]);
      {
        let r = Lm(e, n);
        if (r !== null) {
          if (Array.isArray(r)) return r[0];
          let i = Bn(e[St]);
          return wi(i, r);
        } else return wi(e, n.next);
      }
    }
  }
  return null;
}
function Lm(e, n) {
  if (n !== null) {
    let r = e[St][pt],
      i = n.projection;
    return r.projection[i];
  }
  return null;
}
function yl(e, n) {
  let t = Ke + e + 1;
  if (t < n.length) {
    let r = n[t],
      i = r[j].firstChild;
    if (i !== null) return wi(r, i);
  }
  return n[jn];
}
function SE(e, n, t) {
  e.removeChild(null, n, t);
}
function gu(e, n, t, r, i, o, s) {
  for (; t != null; ) {
    if (t.type === 128) {
      t = t.next;
      continue;
    }
    let a = r[t.index],
      c = t.type;
    if (
      (s && n === 0 && (a && hn(Mt(a), r), (t.flags |= 2)),
      (t.flags & 32) !== 32)
    )
      if (c & 8) (gu(e, n, t.child, r, i, o, !1), Ir(n, e, i, a, o));
      else if (c & 32) {
        let l = pu(t, r),
          u;
        for (; (u = l()); ) Ir(n, e, i, u, o);
        Ir(n, e, i, a, o);
      } else c & 16 ? ME(e, n, r, t, i, o) : Ir(n, e, i, a, o);
    t = s ? t.projectionNext : t.next;
  }
}
function Xs(e, n, t, r, i, o) {
  gu(t, r, e.firstChild, n, i, o, !1);
}
function ME(e, n, t, r, i, o) {
  let s = t[St],
    c = s[pt].projection[r.projection];
  if (Array.isArray(c))
    for (let l = 0; l < c.length; l++) {
      let u = c[l];
      Ir(n, e, i, u, o);
    }
  else {
    let l = c,
      u = s[Le];
    (_m(r) && (l.flags |= 128), gu(e, n, l, u, i, o, !0));
  }
}
function IE(e, n, t, r, i) {
  let o = t[jn],
    s = Mt(t);
  o !== s && Ir(n, e, r, o, i);
  for (let a = Ke; a < t.length; a++) {
    let c = t[a];
    Xs(c[j], c, e, n, r, o);
  }
}
function xE(e, n, t, r, i) {
  if (n) i ? e.addClass(t, r) : e.removeClass(t, r);
  else {
    let o = r.indexOf("-") === -1 ? void 0 : Ht.DashCase;
    i == null
      ? e.removeStyle(t, r, o)
      : (typeof i == "string" &&
          i.endsWith("!important") &&
          ((i = i.slice(0, -10)), (o |= Ht.Important)),
        e.setStyle(t, r, i, o));
  }
}
function AE(e, n, t) {
  e.setAttribute(n, "style", t);
}
function Vm(e, n, t) {
  t === "" ? e.removeAttribute(n, "class") : e.setAttribute(n, "class", t);
}
function jm(e, n, t) {
  let { mergedAttrs: r, classes: i, styles: o } = t;
  (r !== null && Yc(e, n, r),
    i !== null && Vm(e, n, i),
    o !== null && AE(e, n, o));
}
var It = {};
function v(e = 1) {
  Bm(Ie(), W(), Yn() + e, !1);
}
function Bm(e, n, t, r) {
  if (!r)
    if ((n[k] & 3) === 3) {
      let o = e.preOrderCheckHooks;
      o !== null && ls(n, o, t);
    } else {
      let o = e.preOrderHooks;
      o !== null && us(n, o, 0, t);
    }
  $n(t);
}
function E(e, n = q.Default) {
  let t = W();
  if (t === null) return B(e, n);
  let r = ke();
  return fm(r, t, Ve(e), n);
}
function $m() {
  let e = "invalid";
  throw new Error(e);
}
function Hm(e, n, t, r, i, o) {
  let s = ee(null);
  try {
    let a = null;
    (i & un.SignalBased && (a = n[r][Lt]),
      a !== null && a.transformFn !== void 0 && (o = a.transformFn(o)),
      i & un.HasDecoratorInputTransform &&
        (o = e.inputTransforms[r].call(n, o)),
      e.setInput !== null ? e.setInput(n, a, o, t, r) : Rp(n, a, r, o));
  } finally {
    ee(s);
  }
}
function TE(e, n) {
  let t = e.hostBindingOpCodes;
  if (t !== null)
    try {
      for (let r = 0; r < t.length; r++) {
        let i = t[r];
        if (i < 0) $n(~i);
        else {
          let o = i,
            s = t[++r],
            a = t[++r];
          d_(s, o);
          let c = n[o];
          a(2, c);
        }
      }
    } finally {
      $n(-1);
    }
}
function ea(e, n, t, r, i, o, s, a, c, l, u) {
  let d = n.blueprint.slice();
  return (
    (d[Gt] = i),
    (d[k] = r | 4 | 128 | 8 | 64),
    (l !== null || (e && e[k] & 2048)) && (d[k] |= 2048),
    Up(d),
    (d[Le] = d[Br] = e),
    (d[ht] = t),
    (d[wt] = s || (e && e[wt])),
    (d[be] = a || (e && e[be])),
    (d[kr] = c || (e && e[kr]) || null),
    (d[pt] = o),
    (d[Hs] = G_()),
    (d[vs] = u),
    (d[kp] = l),
    (d[St] = n.type == 2 ? e[St] : d),
    d
  );
}
function ji(e, n, t, r, i) {
  let o = e.data[n];
  if (o === null) ((o = OE(e, n, t, r, i)), u_() && (o.flags |= 32));
  else if (o.type & 64) {
    ((o.type = t), (o.value = r), (o.attrs = i));
    let s = s_();
    o.injectorIndex = s === null ? -1 : s.injectorIndex;
  }
  return (Zn(o, !0), o);
}
function OE(e, n, t, r, i) {
  let o = Kp(),
    s = Xl(),
    a = s ? o : o && o.parent,
    c = (e.data[n] = LE(e, a, t, n, r, i));
  return (
    e.firstChild === null && (e.firstChild = c),
    o !== null &&
      (s
        ? o.child == null && c.parent !== null && (o.child = c)
        : o.next === null && ((o.next = c), (c.prev = o))),
    c
  );
}
function Um(e, n, t, r) {
  if (t === 0) return -1;
  let i = n.length;
  for (let o = 0; o < t; o++)
    (n.push(r), e.blueprint.push(r), e.data.push(null));
  return i;
}
function zm(e, n, t, r, i) {
  let o = Yn(),
    s = r & 2;
  try {
    ($n(-1), s && n.length > Qe && Bm(e, n, Qe, !1), Et(s ? 2 : 0, i), t(r, i));
  } finally {
    ($n(o), Et(s ? 3 : 1, i));
  }
}
function yu(e, n, t) {
  if (Zl(n)) {
    let r = ee(null);
    try {
      let i = n.directiveStart,
        o = n.directiveEnd;
      for (let s = i; s < o; s++) {
        let a = e.data[s];
        if (a.contentQueries) {
          let c = t[s];
          a.contentQueries(1, c, s);
        }
      }
    } finally {
      ee(r);
    }
  }
}
function vu(e, n, t) {
  Wp() && (UE(e, n, t, ot(t, n)), (t.flags & 64) === 64 && Km(e, n, t));
}
function Cu(e, n, t = ot) {
  let r = n.localNames;
  if (r !== null) {
    let i = n.index + 1;
    for (let o = 0; o < r.length; o += 2) {
      let s = r[o + 1],
        a = s === -1 ? t(n, e) : e[s];
      e[i++] = a;
    }
  }
}
function qm(e) {
  let n = e.tView;
  return n === null || n.incompleteFirstPass
    ? (e.tView = _u(
        1,
        null,
        e.template,
        e.decls,
        e.vars,
        e.directiveDefs,
        e.pipeDefs,
        e.viewQuery,
        e.schemas,
        e.consts,
        e.id,
      ))
    : n;
}
function _u(e, n, t, r, i, o, s, a, c, l, u) {
  let d = Qe + r,
    g = d + i,
    m = PE(d, g),
    y = typeof l == "function" ? l() : l;
  return (m[j] = {
    type: e,
    blueprint: m,
    template: t,
    queries: null,
    viewQuery: a,
    declTNode: n,
    data: m.slice().fill(null, d),
    bindingStartIndex: d,
    expandoStartIndex: g,
    hostBindingOpCodes: null,
    firstCreatePass: !0,
    firstUpdatePass: !0,
    staticViewQueries: !1,
    staticContentQueries: !1,
    preOrderHooks: null,
    preOrderCheckHooks: null,
    contentHooks: null,
    contentCheckHooks: null,
    viewHooks: null,
    viewCheckHooks: null,
    destroyHooks: null,
    cleanup: null,
    contentQueries: null,
    components: null,
    directiveRegistry: typeof o == "function" ? o() : o,
    pipeRegistry: typeof s == "function" ? s() : s,
    firstChild: null,
    schemas: c,
    consts: y,
    incompleteFirstPass: !1,
    ssrId: u,
  });
}
function PE(e, n) {
  let t = [];
  for (let r = 0; r < n; r++) t.push(r < e ? null : It);
  return t;
}
function NE(e, n, t, r) {
  let o = r.get(X_, Mm) || t === Dt.ShadowDom,
    s = e.selectRootElement(n, o);
  return (kE(s), s);
}
function kE(e) {
  FE(e);
}
var FE = () => null;
function RE(e, n, t, r) {
  let i = Ym(n);
  (i.push(t), e.firstCreatePass && Jm(e).push(r, i.length - 1));
}
function LE(e, n, t, r, i, o) {
  let s = n ? n.injectorIndex : -1,
    a = 0;
  return (
    r_() && (a |= 128),
    {
      type: t,
      index: r,
      insertBeforeIndex: null,
      injectorIndex: s,
      directiveStart: -1,
      directiveEnd: -1,
      directiveStylingLast: -1,
      componentOffset: -1,
      propertyBindings: null,
      flags: a,
      providerIndexes: 0,
      value: i,
      attrs: o,
      mergedAttrs: null,
      localNames: null,
      initialInputs: void 0,
      inputs: null,
      outputs: null,
      tView: null,
      next: null,
      prev: null,
      projectionNext: null,
      child: null,
      parent: n,
      projection: null,
      styles: null,
      stylesWithoutHost: null,
      residualStyles: void 0,
      classes: null,
      classesWithoutHost: null,
      residualClasses: void 0,
      classBindings: 0,
      styleBindings: 0,
    }
  );
}
function qh(e, n, t, r, i) {
  for (let o in n) {
    if (!n.hasOwnProperty(o)) continue;
    let s = n[o];
    if (s === void 0) continue;
    r ??= {};
    let a,
      c = un.None;
    Array.isArray(s) ? ((a = s[0]), (c = s[1])) : (a = s);
    let l = o;
    if (i !== null) {
      if (!i.hasOwnProperty(o)) continue;
      l = i[o];
    }
    e === 0 ? Gh(r, t, l, a, c) : Gh(r, t, l, a);
  }
  return r;
}
function Gh(e, n, t, r, i) {
  let o;
  (e.hasOwnProperty(t) ? (o = e[t]).push(n, r) : (o = e[t] = [n, r]),
    i !== void 0 && o.push(i));
}
function VE(e, n, t) {
  let r = n.directiveStart,
    i = n.directiveEnd,
    o = e.data,
    s = n.attrs,
    a = [],
    c = null,
    l = null;
  for (let u = r; u < i; u++) {
    let d = o[u],
      g = t ? t.get(d) : null,
      m = g ? g.inputs : null,
      y = g ? g.outputs : null;
    ((c = qh(0, d.inputs, u, c, m)), (l = qh(1, d.outputs, u, l, y)));
    let C = c !== null && s !== null && !ql(n) ? eb(c, u, s) : null;
    a.push(C);
  }
  (c !== null &&
    (c.hasOwnProperty("class") && (n.flags |= 8),
    c.hasOwnProperty("style") && (n.flags |= 16)),
    (n.initialInputs = a),
    (n.inputs = c),
    (n.outputs = l));
}
function jE(e) {
  return e === "class"
    ? "className"
    : e === "for"
      ? "htmlFor"
      : e === "formaction"
        ? "formAction"
        : e === "innerHtml"
          ? "innerHTML"
          : e === "readonly"
            ? "readOnly"
            : e === "tabindex"
              ? "tabIndex"
              : e;
}
function Gm(e, n, t, r, i, o, s, a) {
  let c = ot(n, t),
    l = n.inputs,
    u;
  !a && l != null && (u = l[r])
    ? (bu(e, t, u, r, i), Us(n) && BE(t, n.index))
    : n.type & 3
      ? ((r = jE(r)),
        (i = s != null ? s(i, n.value || "", r) : i),
        o.setProperty(c, r, i))
      : n.type & 12;
}
function BE(e, n) {
  let t = yn(n, e);
  t[k] & 16 || (t[k] |= 64);
}
function Eu(e, n, t, r) {
  if (Wp()) {
    let i = r === null ? null : { "": -1 },
      o = qE(e, t),
      s,
      a;
    (o === null ? (s = a = null) : ([s, a] = o),
      s !== null && Wm(e, n, t, s, i, a),
      i && GE(t, r, i));
  }
  t.mergedAttrs = Ai(t.mergedAttrs, t.attrs);
}
function Wm(e, n, t, r, i, o) {
  for (let l = 0; l < r.length; l++) al(Ss(t, n), e, r[l].type);
  KE(t, e.data.length, r.length);
  for (let l = 0; l < r.length; l++) {
    let u = r[l];
    u.providersResolver && u.providersResolver(u);
  }
  let s = !1,
    a = !1,
    c = Um(e, n, r.length, null);
  for (let l = 0; l < r.length; l++) {
    let u = r[l];
    ((t.mergedAttrs = Ai(t.mergedAttrs, u.hostAttrs)),
      QE(e, t, n, c, u),
      WE(c, u, i),
      u.contentQueries !== null && (t.flags |= 4),
      (u.hostBindings !== null || u.hostAttrs !== null || u.hostVars !== 0) &&
        (t.flags |= 64));
    let d = u.type.prototype;
    (!s &&
      (d.ngOnChanges || d.ngOnInit || d.ngDoCheck) &&
      ((e.preOrderHooks ??= []).push(t.index), (s = !0)),
      !a &&
        (d.ngOnChanges || d.ngDoCheck) &&
        ((e.preOrderCheckHooks ??= []).push(t.index), (a = !0)),
      c++);
  }
  VE(e, t, o);
}
function $E(e, n, t, r, i) {
  let o = i.hostBindings;
  if (o) {
    let s = e.hostBindingOpCodes;
    s === null && (s = e.hostBindingOpCodes = []);
    let a = ~n.index;
    (HE(s) != a && s.push(a), s.push(t, r, o));
  }
}
function HE(e) {
  let n = e.length;
  for (; n > 0; ) {
    let t = e[--n];
    if (typeof t == "number" && t < 0) return t;
  }
  return 0;
}
function UE(e, n, t, r) {
  let i = t.directiveStart,
    o = t.directiveEnd;
  (Us(t) && ZE(n, t, e.data[i + t.componentOffset]),
    e.firstCreatePass || Ss(t, n),
    hn(r, n));
  let s = t.initialInputs;
  for (let a = i; a < o; a++) {
    let c = e.data[a],
      l = Un(n, e, a, t);
    if ((hn(l, n), s !== null && XE(n, a - i, l, c, t, s), dn(c))) {
      let u = yn(t.index, n);
      u[ht] = Un(n, e, a, t);
    }
  }
}
function Km(e, n, t) {
  let r = t.directiveStart,
    i = t.directiveEnd,
    o = t.index,
    s = f_();
  try {
    $n(o);
    for (let a = r; a < i; a++) {
      let c = e.data[a],
        l = n[a];
      (il(a),
        (c.hostBindings !== null || c.hostVars !== 0 || c.hostAttrs !== null) &&
          zE(c, l));
    }
  } finally {
    ($n(-1), il(s));
  }
}
function zE(e, n) {
  e.hostBindings !== null && e.hostBindings(1, n);
}
function qE(e, n) {
  let t = e.directiveRegistry,
    r = null,
    i = null;
  if (t)
    for (let o = 0; o < t.length; o++) {
      let s = t[o];
      if (wC(n, s.selectors, !1))
        if ((r || (r = []), dn(s)))
          if (s.findHostDirectiveDefs !== null) {
            let a = [];
            ((i = i || new Map()),
              s.findHostDirectiveDefs(s, a, i),
              r.unshift(...a, s));
            let c = a.length;
            vl(e, n, c);
          } else (r.unshift(s), vl(e, n, 0));
        else
          ((i = i || new Map()), s.findHostDirectiveDefs?.(s, r, i), r.push(s));
    }
  return r === null ? null : [r, i];
}
function vl(e, n, t) {
  ((n.componentOffset = t), (e.components ??= []).push(n.index));
}
function GE(e, n, t) {
  if (n) {
    let r = (e.localNames = []);
    for (let i = 0; i < n.length; i += 2) {
      let o = t[n[i + 1]];
      if (o == null) throw new _(-301, !1);
      r.push(n[i], o);
    }
  }
}
function WE(e, n, t) {
  if (t) {
    if (n.exportAs)
      for (let r = 0; r < n.exportAs.length; r++) t[n.exportAs[r]] = e;
    dn(n) && (t[""] = e);
  }
}
function KE(e, n, t) {
  ((e.flags |= 1),
    (e.directiveStart = n),
    (e.directiveEnd = n + t),
    (e.providerIndexes = n));
}
function QE(e, n, t, r, i) {
  e.data[r] = i;
  let o = i.factory || (i.factory = Rn(i.type, !0)),
    s = new Hn(o, dn(i), E);
  ((e.blueprint[r] = s), (t[r] = s), $E(e, n, r, Um(e, t, i.hostVars, It), i));
}
function ZE(e, n, t) {
  let r = ot(n, e),
    i = qm(t),
    o = e[wt].rendererFactory,
    s = 16;
  t.signals ? (s = 4096) : t.onPush && (s = 64);
  let a = ta(
    e,
    ea(e, i, null, s, r, n, null, o.createRenderer(r, t), null, null, null),
  );
  e[n.index] = a;
}
function YE(e, n, t, r, i, o) {
  let s = ot(e, n);
  JE(n[be], s, o, e.value, t, r, i);
}
function JE(e, n, t, r, i, o, s) {
  if (o == null) e.removeAttribute(n, i, t);
  else {
    let a = s == null ? Tr(o) : s(o, r || "", i);
    e.setAttribute(n, i, a, t);
  }
}
function XE(e, n, t, r, i, o) {
  let s = o[n];
  if (s !== null)
    for (let a = 0; a < s.length; ) {
      let c = s[a++],
        l = s[a++],
        u = s[a++],
        d = s[a++];
      Hm(r, t, c, l, u, d);
    }
}
function eb(e, n, t) {
  let r = null,
    i = 0;
  for (; i < t.length; ) {
    let o = t[i];
    if (o === 0) {
      i += 4;
      continue;
    } else if (o === 5) {
      i += 2;
      continue;
    }
    if (typeof o == "number") break;
    if (e.hasOwnProperty(o)) {
      r === null && (r = []);
      let s = e[o];
      for (let a = 0; a < s.length; a += 3)
        if (s[a] === n) {
          r.push(o, s[a + 1], s[a + 2], t[i + 1]);
          break;
        }
    }
    i += 2;
  }
  return r;
}
function Qm(e, n, t, r) {
  return [e, !0, 0, n, null, r, null, t, null, null];
}
function Zm(e, n) {
  let t = e.contentQueries;
  if (t !== null) {
    let r = ee(null);
    try {
      for (let i = 0; i < t.length; i += 2) {
        let o = t[i],
          s = t[i + 1];
        if (s !== -1) {
          let a = e.data[s];
          (eu(o), a.contentQueries(2, n[s], s));
        }
      }
    } finally {
      ee(r);
    }
  }
}
function ta(e, n) {
  return (e[Oi] ? (e[Oh][ft] = n) : (e[Oi] = n), (e[Oh] = n), n);
}
function Cl(e, n, t) {
  eu(0);
  let r = ee(null);
  try {
    n(e, t);
  } finally {
    ee(r);
  }
}
function Ym(e) {
  return (e[Cs] ??= []);
}
function Jm(e) {
  return (e.cleanup ??= []);
}
function Xm(e, n) {
  let t = e[kr],
    r = t ? t.get($t, null) : null;
  r && r.handleError(n);
}
function bu(e, n, t, r, i) {
  for (let o = 0; o < t.length; ) {
    let s = t[o++],
      a = t[o++],
      c = t[o++],
      l = n[s],
      u = e.data[s];
    Hm(u, l, r, a, c, i);
  }
}
function eg(e, n, t) {
  let r = $p(n, e);
  dE(e[be], r, t);
}
function tb(e, n) {
  let t = yn(n, e),
    r = t[j];
  nb(r, t);
  let i = t[Gt];
  (i !== null && t[vs] === null && (t[vs] = fu(i, t[kr])), Du(r, t, t[ht]));
}
function nb(e, n) {
  for (let t = n.length; t < e.blueprint.length; t++) n.push(e.blueprint[t]);
}
function Du(e, n, t) {
  tu(n);
  try {
    let r = e.viewQuery;
    r !== null && Cl(1, r, t);
    let i = e.template;
    (i !== null && zm(e, n, i, 1, t),
      e.firstCreatePass && (e.firstCreatePass = !1),
      n[Bt]?.finishViewCreation(e),
      e.staticContentQueries && Zm(e, n),
      e.staticViewQueries && Cl(2, e.viewQuery, t));
    let o = e.components;
    o !== null && rb(n, o);
  } catch (r) {
    throw (
      e.firstCreatePass &&
        ((e.incompleteFirstPass = !0), (e.firstCreatePass = !1)),
      r
    );
  } finally {
    ((n[k] &= -5), nu());
  }
}
function rb(e, n) {
  for (let t = 0; t < n.length; t++) tb(e, n[t]);
}
function ib(e, n, t, r) {
  let i = ee(null);
  try {
    let o = n.tView,
      a = e[k] & 4096 ? 4096 : 16,
      c = ea(
        e,
        o,
        t,
        a,
        null,
        n,
        null,
        null,
        r?.injector ?? null,
        r?.embeddedViewInjector ?? null,
        r?.dehydratedView ?? null,
      ),
      l = e[n.index];
    c[Vn] = l;
    let u = e[Bt];
    return (u !== null && (c[Bt] = u.createEmbeddedView(o)), Du(o, c, t), c);
  } finally {
    ee(i);
  }
}
function Wh(e, n) {
  return !n || n.firstChild === null || _m(e);
}
function ob(e, n, t, r = !0) {
  let i = n[j];
  if ((gE(i, n, e, t), r)) {
    let s = yl(t, e),
      a = n[be],
      c = Rm(a, e[jn]);
    c !== null && pE(i, e[pt], a, n, c, s);
  }
  let o = n[vs];
  o !== null && o.firstChild !== null && (o.firstChild = null);
}
function Ts(e, n, t, r, i = !1) {
  for (; t !== null; ) {
    if (t.type === 128) {
      t = i ? t.projectionNext : t.next;
      continue;
    }
    let o = n[t.index];
    (o !== null && r.push(Mt(o)), Wt(o) && sb(o, r));
    let s = t.type;
    if (s & 8) Ts(e, n, t.child, r);
    else if (s & 32) {
      let a = pu(t, n),
        c;
      for (; (c = a()); ) r.push(c);
    } else if (s & 16) {
      let a = Lm(n, t);
      if (Array.isArray(a)) r.push(...a);
      else {
        let c = Bn(n[St]);
        Ts(c[j], c, a, r, !0);
      }
    }
    t = i ? t.projectionNext : t.next;
  }
  return r;
}
function sb(e, n) {
  for (let t = Ke; t < e.length; t++) {
    let r = e[t],
      i = r[j].firstChild;
    i !== null && Ts(r[j], r, i, n);
  }
  e[jn] !== e[Gt] && n.push(e[jn]);
}
var tg = [];
function ab(e) {
  return e[rt] ?? cb(e);
}
function cb(e) {
  let n = tg.pop() ?? Object.create(ub);
  return ((n.lView = e), n);
}
function lb(e) {
  e.lView[rt] !== e && ((e.lView = null), tg.push(e));
}
var ub = z(b({}, _i), {
  consumerIsAlwaysLive: !0,
  consumerMarkedDirty: (e) => {
    Gs(e.lView);
  },
  consumerOnSignalRead() {
    this.lView[rt] = this;
  },
});
function db(e) {
  let n = e[rt] ?? Object.create(fb);
  return ((n.lView = e), n);
}
var fb = z(b({}, _i), {
  consumerIsAlwaysLive: !0,
  consumerMarkedDirty: (e) => {
    let n = Bn(e.lView);
    for (; n && !ng(n[j]); ) n = Bn(n);
    n && zp(n);
  },
  consumerOnSignalRead() {
    this.lView[rt] = this;
  },
});
function ng(e) {
  return e.type !== 2;
}
var hb = 100;
function rg(e, n = !0, t = 0) {
  let r = e[wt],
    i = r.rendererFactory,
    o = !1;
  o || i.begin?.();
  try {
    pb(e, t);
  } catch (s) {
    throw (n && Xm(e, s), s);
  } finally {
    o || (i.end?.(), r.inlineEffectRunner?.flush());
  }
}
function pb(e, n) {
  let t = Zp();
  try {
    (Nh(!0), _l(e, n));
    let r = 0;
    for (; qs(e); ) {
      if (r === hb) throw new _(103, !1);
      (r++, _l(e, 1));
    }
  } finally {
    Nh(t);
  }
}
function mb(e, n, t, r) {
  let i = n[k];
  if ((i & 256) === 256) return;
  let o = !1,
    s = !1;
  (!o && n[wt].inlineEffectRunner?.flush(), tu(n));
  let a = !0,
    c = null,
    l = null;
  o ||
    (ng(e)
      ? ((l = ab(n)), (c = To(l)))
      : Lf() === null
        ? ((a = !1), (l = db(n)), (c = To(l)))
        : n[rt] && (yc(n[rt]), (n[rt] = null)));
  try {
    (Up(n), l_(e.bindingStartIndex), t !== null && zm(e, n, t, 2, r));
    let u = (i & 3) === 3;
    if (!o)
      if (u) {
        let m = e.preOrderCheckHooks;
        m !== null && ls(n, m, null);
      } else {
        let m = e.preOrderHooks;
        (m !== null && us(n, m, 0, null), Vc(n, 0));
      }
    if ((s || gb(n), ig(n, 0), e.contentQueries !== null && Zm(e, n), !o))
      if (u) {
        let m = e.contentCheckHooks;
        m !== null && ls(n, m);
      } else {
        let m = e.contentHooks;
        (m !== null && us(n, m, 1), Vc(n, 1));
      }
    TE(e, n);
    let d = e.components;
    d !== null && sg(n, d, 0);
    let g = e.viewQuery;
    if ((g !== null && Cl(2, g, r), !o))
      if (u) {
        let m = e.viewCheckHooks;
        m !== null && ls(n, m);
      } else {
        let m = e.viewHooks;
        (m !== null && us(n, m, 2), Vc(n, 2));
      }
    if ((e.firstUpdatePass === !0 && (e.firstUpdatePass = !1), n[Lc])) {
      for (let m of n[Lc]) m();
      n[Lc] = null;
    }
    o || (n[k] &= -73);
  } catch (u) {
    throw (o || Gs(n), u);
  } finally {
    (l !== null && (mc(l, c), a && lb(l)), nu());
  }
}
function ig(e, n) {
  for (let t = bm(e); t !== null; t = Dm(t))
    for (let r = Ke; r < t.length; r++) {
      let i = t[r];
      og(i, n);
    }
}
function gb(e) {
  for (let n = bm(e); n !== null; n = Dm(n)) {
    if (!(n[k] & Es.HasTransplantedViews)) continue;
    let t = n[Fr];
    for (let r = 0; r < t.length; r++) {
      let i = t[r];
      zp(i);
    }
  }
}
function yb(e, n, t) {
  let r = yn(n, e);
  og(r, t);
}
function og(e, n) {
  Jl(e) && _l(e, n);
}
function _l(e, n) {
  let r = e[j],
    i = e[k],
    o = e[rt],
    s = !!(n === 0 && i & 16);
  if (
    ((s ||= !!(i & 64 && n === 0)),
    (s ||= !!(i & 1024)),
    (s ||= !!(o?.dirty && gc(o))),
    (s ||= !1),
    o && (o.dirty = !1),
    (e[k] &= -9217),
    s)
  )
    mb(r, e, r.template, e[ht]);
  else if (i & 8192) {
    ig(e, 1);
    let a = r.components;
    a !== null && sg(e, a, 1);
  }
}
function sg(e, n, t) {
  for (let r = 0; r < n.length; r++) yb(e, n[r], t);
}
function wu(e, n) {
  let t = Zp() ? 64 : 1088;
  for (e[wt].changeDetectionScheduler?.notify(n); e; ) {
    e[k] |= t;
    let r = Bn(e);
    if (tl(e) && !r) return e;
    e = r;
  }
  return null;
}
var zn = class {
    get rootNodes() {
      let n = this._lView,
        t = n[j];
      return Ts(t, n, t.firstChild, []);
    }
    constructor(n, t, r = !0) {
      ((this._lView = n),
        (this._cdRefInjectingView = t),
        (this.notifyErrorHandler = r),
        (this._appRef = null),
        (this._attachedToViewContainer = !1));
    }
    get context() {
      return this._lView[ht];
    }
    set context(n) {
      this._lView[ht] = n;
    }
    get destroyed() {
      return (this._lView[k] & 256) === 256;
    }
    destroy() {
      if (this._appRef) this._appRef.detachView(this);
      else if (this._attachedToViewContainer) {
        let n = this._lView[Le];
        if (Wt(n)) {
          let t = n[_s],
            r = t ? t.indexOf(this) : -1;
          r > -1 && (gl(n, r), gs(t, r));
        }
        this._attachedToViewContainer = !1;
      }
      km(this._lView[j], this._lView);
    }
    onDestroy(n) {
      qp(this._lView, n);
    }
    markForCheck() {
      wu(this._cdRefInjectingView || this._lView, 4);
    }
    detach() {
      this._lView[k] &= -129;
    }
    reattach() {
      (rl(this._lView), (this._lView[k] |= 128));
    }
    detectChanges() {
      ((this._lView[k] |= 1024), rg(this._lView, this.notifyErrorHandler));
    }
    checkNoChanges() {}
    attachToViewContainerRef() {
      if (this._appRef) throw new _(902, !1);
      this._attachedToViewContainer = !0;
    }
    detachFromAppRef() {
      this._appRef = null;
      let n = tl(this._lView),
        t = this._lView[Vn];
      (t !== null && !n && mu(t, this._lView), Pm(this._lView[j], this._lView));
    }
    attachToAppRef(n) {
      if (this._attachedToViewContainer) throw new _(902, !1);
      this._appRef = n;
      let t = tl(this._lView),
        r = this._lView[Vn];
      (r !== null && !t && Nm(r, this._lView), rl(this._lView));
    }
  },
  qn = (() => {
    class e {
      static {
        this.__NG_ELEMENT_ID__ = _b;
      }
    }
    return e;
  })(),
  vb = qn,
  Cb = class extends vb {
    constructor(n, t, r) {
      (super(),
        (this._declarationLView = n),
        (this._declarationTContainer = t),
        (this.elementRef = r));
    }
    get ssrId() {
      return this._declarationTContainer.tView?.ssrId || null;
    }
    createEmbeddedView(n, t) {
      return this.createEmbeddedViewImpl(n, t);
    }
    createEmbeddedViewImpl(n, t, r) {
      let i = ib(this._declarationLView, this._declarationTContainer, n, {
        embeddedViewInjector: t,
        dehydratedView: r,
      });
      return new zn(i);
    }
  };
function _b() {
  return na(ke(), W());
}
function na(e, n) {
  return e.type & 4 ? new Cb(n, e, zr(e, n)) : null;
}
var Hk = new RegExp(`^(\\d+)*(${Y_}|${Z_})*(.*)`);
var Eb = () => null;
function Kh(e, n) {
  return Eb(e, n);
}
var Lr = class {},
  Su = new P("", { providedIn: "root", factory: () => !1 });
var ag = new P(""),
  cg = new P(""),
  El = class {},
  Os = class {};
function bb(e) {
  let n = Error(`No component factory found for ${je(e)}.`);
  return ((n[Db] = e), n);
}
var Db = "ngComponent";
var bl = class {
    resolveComponentFactory(n) {
      throw bb(n);
    }
  },
  Vr = class {
    static {
      this.NULL = new bl();
    }
  },
  pn = class {},
  mt = (() => {
    class e {
      constructor() {
        this.destroyNode = null;
      }
      static {
        this.__NG_ELEMENT_ID__ = () => wb();
      }
    }
    return e;
  })();
function wb() {
  let e = W(),
    n = ke(),
    t = yn(n.index, e);
  return (ln(t) ? t : e)[be];
}
var Sb = (() => {
  class e {
    static {
      this.ɵprov = x({ token: e, providedIn: "root", factory: () => null });
    }
  }
  return e;
})();
function Ps(e, n, t) {
  let r = t ? e.styles : null,
    i = t ? e.classes : null,
    o = 0;
  if (n !== null)
    for (let s = 0; s < n.length; s++) {
      let a = n[s];
      if (typeof a == "number") o = a;
      else if (o == 1) i = Eh(i, a);
      else if (o == 2) {
        let c = a,
          l = n[++s];
        r = Eh(r, c + ": " + l + ";");
      }
    }
  (t ? (e.styles = r) : (e.stylesWithoutHost = r),
    t ? (e.classes = i) : (e.classesWithoutHost = i));
}
var Ns = class extends Vr {
  constructor(n) {
    (super(), (this.ngModule = n));
  }
  resolveComponentFactory(n) {
    let t = Ln(n);
    return new Pi(t, this.ngModule);
  }
};
function Qh(e, n) {
  let t = [];
  for (let r in e) {
    if (!e.hasOwnProperty(r)) continue;
    let i = e[r];
    if (i === void 0) continue;
    let o = Array.isArray(i),
      s = o ? i[0] : i,
      a = o ? i[1] : un.None;
    n
      ? t.push({
          propName: s,
          templateName: r,
          isSignal: (a & un.SignalBased) !== 0,
        })
      : t.push({ propName: s, templateName: r });
  }
  return t;
}
function Mb(e) {
  let n = e.toLowerCase();
  return n === "svg" ? Bp : n === "math" ? QC : null;
}
var Pi = class extends Os {
    get inputs() {
      let n = this.componentDef,
        t = n.inputTransforms,
        r = Qh(n.inputs, !0);
      if (t !== null)
        for (let i of r)
          t.hasOwnProperty(i.propName) && (i.transform = t[i.propName]);
      return r;
    }
    get outputs() {
      return Qh(this.componentDef.outputs, !1);
    }
    constructor(n, t) {
      (super(),
        (this.componentDef = n),
        (this.ngModule = t),
        (this.componentType = n.type),
        (this.selector = xC(n.selectors)),
        (this.ngContentSelectors = n.ngContentSelectors
          ? n.ngContentSelectors
          : []),
        (this.isBoundToModule = !!t));
    }
    create(n, t, r, i) {
      let o = ee(null);
      try {
        i = i || this.ngModule;
        let s = i instanceof it ? i : i?.injector;
        s &&
          this.componentDef.getStandaloneInjector !== null &&
          (s = this.componentDef.getStandaloneInjector(s) || s);
        let a = s ? new ol(n, s) : n,
          c = a.get(pn, null);
        if (c === null) throw new _(407, !1);
        let l = a.get(Sb, null),
          u = a.get(Lr, null),
          d = {
            rendererFactory: c,
            sanitizer: l,
            inlineEffectRunner: null,
            changeDetectionScheduler: u,
          },
          g = c.createRenderer(null, this.componentDef),
          m = this.componentDef.selectors[0][0] || "div",
          y = r
            ? NE(g, r, this.componentDef.encapsulation, a)
            : Om(g, m, Mb(m)),
          C = 512;
        this.componentDef.signals
          ? (C |= 4096)
          : this.componentDef.onPush || (C |= 16);
        let I = null;
        y !== null && (I = fu(y, a, !0));
        let A = _u(0, null, null, 1, 0, null, null, null, null, null, null),
          H = ea(null, A, null, C, null, null, d, g, a, null, I);
        tu(H);
        let Y,
          J,
          Fe = null;
        try {
          let le = this.componentDef,
            me,
            xe = null;
          le.findHostDirectiveDefs
            ? ((me = []),
              (xe = new Map()),
              le.findHostDirectiveDefs(le, me, xe),
              me.push(le))
            : (me = [le]);
          let Rt = Ib(H, y);
          ((Fe = xb(Rt, y, le, me, H, d, g)),
            (J = Hp(A, Qe)),
            y && Ob(g, le, y, r),
            t !== void 0 && Pb(J, this.ngContentSelectors, t),
            (Y = Tb(Fe, le, me, xe, H, [Nb])),
            Du(A, H, null));
        } catch (le) {
          throw (Fe !== null && pl(Fe), pl(H), le);
        } finally {
          nu();
        }
        return new Dl(this.componentType, Y, zr(J, H), H, J);
      } finally {
        ee(o);
      }
    }
  },
  Dl = class extends El {
    constructor(n, t, r, i, o) {
      (super(),
        (this.location = r),
        (this._rootLView = i),
        (this._tNode = o),
        (this.previousInputValues = null),
        (this.instance = t),
        (this.hostView = this.changeDetectorRef = new zn(i, void 0, !1)),
        (this.componentType = n));
    }
    setInput(n, t) {
      let r = this._tNode.inputs,
        i;
      if (r !== null && (i = r[n])) {
        if (
          ((this.previousInputValues ??= new Map()),
          this.previousInputValues.has(n) &&
            Object.is(this.previousInputValues.get(n), t))
        )
          return;
        let o = this._rootLView;
        (bu(o[j], o, i, n, t), this.previousInputValues.set(n, t));
        let s = yn(this._tNode.index, o);
        wu(s, 1);
      }
    }
    get injector() {
      return new Fn(this._tNode, this._rootLView);
    }
    destroy() {
      this.hostView.destroy();
    }
    onDestroy(n) {
      this.hostView.onDestroy(n);
    }
  };
function Ib(e, n) {
  let t = e[j],
    r = Qe;
  return ((e[r] = n), ji(t, r, 2, "#host", null));
}
function xb(e, n, t, r, i, o, s) {
  let a = i[j];
  Ab(r, e, n, s);
  let c = null;
  n !== null && (c = fu(n, i[kr]));
  let l = o.rendererFactory.createRenderer(n, t),
    u = 16;
  t.signals ? (u = 4096) : t.onPush && (u = 64);
  let d = ea(i, qm(t), null, u, i[e.index], e, o, l, null, null, c);
  return (
    a.firstCreatePass && vl(a, e, r.length - 1),
    ta(i, d),
    (i[e.index] = d)
  );
}
function Ab(e, n, t, r) {
  for (let i of e) n.mergedAttrs = Ai(n.mergedAttrs, i.hostAttrs);
  n.mergedAttrs !== null &&
    (Ps(n, n.mergedAttrs, !0), t !== null && jm(r, t, n));
}
function Tb(e, n, t, r, i, o) {
  let s = ke(),
    a = i[j],
    c = ot(s, i);
  Wm(a, i, s, t, null, r);
  for (let u = 0; u < t.length; u++) {
    let d = s.directiveStart + u,
      g = Un(i, a, d, s);
    hn(g, i);
  }
  (Km(a, i, s), c && hn(c, i));
  let l = Un(i, a, s.directiveStart + s.componentOffset, s);
  if (((e[ht] = i[ht] = l), o !== null)) for (let u of o) u(l, n);
  return (yu(a, s, i), l);
}
function Ob(e, n, t, r) {
  if (r) Yc(e, t, ["ng-version", "18.2.14"]);
  else {
    let { attrs: i, classes: o } = AC(n.selectors[0]);
    (i && Yc(e, t, i), o && o.length > 0 && Vm(e, t, o.join(" ")));
  }
}
function Pb(e, n, t) {
  let r = (e.projection = []);
  for (let i = 0; i < n.length; i++) {
    let o = t[i];
    r.push(o != null ? Array.from(o) : null);
  }
}
function Nb() {
  let e = ke();
  Zs(W()[j], e);
}
var vn = (() => {
  class e {
    static {
      this.__NG_ELEMENT_ID__ = kb;
    }
  }
  return e;
})();
function kb() {
  let e = ke();
  return ug(e, W());
}
var Fb = vn,
  lg = class extends Fb {
    constructor(n, t, r) {
      (super(),
        (this._lContainer = n),
        (this._hostTNode = t),
        (this._hostLView = r));
    }
    get element() {
      return zr(this._hostTNode, this._hostLView);
    }
    get injector() {
      return new Fn(this._hostTNode, this._hostLView);
    }
    get parentInjector() {
      let n = iu(this._hostTNode, this._hostLView);
      if (sm(n)) {
        let t = Ds(n, this._hostLView),
          r = bs(n),
          i = t[j].data[r + 8];
        return new Fn(i, t);
      } else return new Fn(null, this._hostLView);
    }
    clear() {
      for (; this.length > 0; ) this.remove(this.length - 1);
    }
    get(n) {
      let t = Zh(this._lContainer);
      return (t !== null && t[n]) || null;
    }
    get length() {
      return this._lContainer.length - Ke;
    }
    createEmbeddedView(n, t, r) {
      let i, o;
      typeof r == "number"
        ? (i = r)
        : r != null && ((i = r.index), (o = r.injector));
      let s = Kh(this._lContainer, n.ssrId),
        a = n.createEmbeddedViewImpl(t || {}, o, s);
      return (this.insertImpl(a, i, Wh(this._hostTNode, s)), a);
    }
    createComponent(n, t, r, i, o) {
      let s = n && !qC(n),
        a;
      if (s) a = t;
      else {
        let y = t || {};
        ((a = y.index),
          (r = y.injector),
          (i = y.projectableNodes),
          (o = y.environmentInjector || y.ngModuleRef));
      }
      let c = s ? n : new Pi(Ln(n)),
        l = r || this.parentInjector;
      if (!o && c.ngModule == null) {
        let C = (s ? l : this.parentInjector).get(it, null);
        C && (o = C);
      }
      let u = Ln(c.componentType ?? {}),
        d = Kh(this._lContainer, u?.id ?? null),
        g = d?.firstChild ?? null,
        m = c.create(l, i, g, o);
      return (this.insertImpl(m.hostView, a, Wh(this._hostTNode, d)), m);
    }
    insert(n, t) {
      return this.insertImpl(n, t, !0);
    }
    insertImpl(n, t, r) {
      let i = n._lView;
      if (YC(i)) {
        let a = this.indexOf(n);
        if (a !== -1) this.detach(a);
        else {
          let c = i[Le],
            l = new lg(c, c[pt], c[Le]);
          l.detach(l.indexOf(n));
        }
      }
      let o = this._adjustIndex(t),
        s = this._lContainer;
      return (ob(s, i, o, r), n.attachToViewContainerRef(), vp(Uc(s), o, n), n);
    }
    move(n, t) {
      return this.insert(n, t);
    }
    indexOf(n) {
      let t = Zh(this._lContainer);
      return t !== null ? t.indexOf(n) : -1;
    }
    remove(n) {
      let t = this._adjustIndex(n, -1),
        r = gl(this._lContainer, t);
      r && (gs(Uc(this._lContainer), t), km(r[j], r));
    }
    detach(n) {
      let t = this._adjustIndex(n, -1),
        r = gl(this._lContainer, t);
      return r && gs(Uc(this._lContainer), t) != null ? new zn(r) : null;
    }
    _adjustIndex(n, t = 0) {
      return n ?? this.length + t;
    }
  };
function Zh(e) {
  return e[_s];
}
function Uc(e) {
  return e[_s] || (e[_s] = []);
}
function ug(e, n) {
  let t,
    r = n[e.index];
  return (
    Wt(r) ? (t = r) : ((t = Qm(r, n, null, e)), (n[e.index] = t), ta(n, t)),
    Lb(t, n, e, r),
    new lg(t, e, n)
  );
}
function Rb(e, n) {
  let t = e[be],
    r = t.createComment(""),
    i = ot(n, e),
    o = Rm(t, i);
  return (As(t, o, r, EE(t, i), !1), r);
}
var Lb = Bb,
  Vb = () => !1;
function jb(e, n, t) {
  return Vb(e, n, t);
}
function Bb(e, n, t, r) {
  if (e[jn]) return;
  let i;
  (t.type & 8 ? (i = Mt(r)) : (i = Rb(n, t)), (e[jn] = i));
}
var wl = class e {
    constructor(n) {
      ((this.queryList = n), (this.matches = null));
    }
    clone() {
      return new e(this.queryList);
    }
    setDirty() {
      this.queryList.setDirty();
    }
  },
  Sl = class e {
    constructor(n = []) {
      this.queries = n;
    }
    createEmbeddedView(n) {
      let t = n.queries;
      if (t !== null) {
        let r = n.contentQueries !== null ? n.contentQueries[0] : t.length,
          i = [];
        for (let o = 0; o < r; o++) {
          let s = t.getByIndex(o),
            a = this.queries[s.indexInDeclarationView];
          i.push(a.clone());
        }
        return new e(i);
      }
      return null;
    }
    insertView(n) {
      this.dirtyQueriesWithMatches(n);
    }
    detachView(n) {
      this.dirtyQueriesWithMatches(n);
    }
    finishViewCreation(n) {
      this.dirtyQueriesWithMatches(n);
    }
    dirtyQueriesWithMatches(n) {
      for (let t = 0; t < this.queries.length; t++)
        Mu(n, t).matches !== null && this.queries[t].setDirty();
    }
  },
  ks = class {
    constructor(n, t, r = null) {
      ((this.flags = t),
        (this.read = r),
        typeof n == "string" ? (this.predicate = Kb(n)) : (this.predicate = n));
    }
  },
  Ml = class e {
    constructor(n = []) {
      this.queries = n;
    }
    elementStart(n, t) {
      for (let r = 0; r < this.queries.length; r++)
        this.queries[r].elementStart(n, t);
    }
    elementEnd(n) {
      for (let t = 0; t < this.queries.length; t++)
        this.queries[t].elementEnd(n);
    }
    embeddedTView(n) {
      let t = null;
      for (let r = 0; r < this.length; r++) {
        let i = t !== null ? t.length : 0,
          o = this.getByIndex(r).embeddedTView(n, i);
        o &&
          ((o.indexInDeclarationView = r), t !== null ? t.push(o) : (t = [o]));
      }
      return t !== null ? new e(t) : null;
    }
    template(n, t) {
      for (let r = 0; r < this.queries.length; r++)
        this.queries[r].template(n, t);
    }
    getByIndex(n) {
      return this.queries[n];
    }
    get length() {
      return this.queries.length;
    }
    track(n) {
      this.queries.push(n);
    }
  },
  Il = class e {
    constructor(n, t = -1) {
      ((this.metadata = n),
        (this.matches = null),
        (this.indexInDeclarationView = -1),
        (this.crossesNgTemplate = !1),
        (this._appliesToNextNode = !0),
        (this._declarationNodeIndex = t));
    }
    elementStart(n, t) {
      this.isApplyingToNode(t) && this.matchTNode(n, t);
    }
    elementEnd(n) {
      this._declarationNodeIndex === n.index && (this._appliesToNextNode = !1);
    }
    template(n, t) {
      this.elementStart(n, t);
    }
    embeddedTView(n, t) {
      return this.isApplyingToNode(n)
        ? ((this.crossesNgTemplate = !0),
          this.addMatch(-n.index, t),
          new e(this.metadata))
        : null;
    }
    isApplyingToNode(n) {
      if (this._appliesToNextNode && (this.metadata.flags & 1) !== 1) {
        let t = this._declarationNodeIndex,
          r = n.parent;
        for (; r !== null && r.type & 8 && r.index !== t; ) r = r.parent;
        return t === (r !== null ? r.index : -1);
      }
      return this._appliesToNextNode;
    }
    matchTNode(n, t) {
      let r = this.metadata.predicate;
      if (Array.isArray(r))
        for (let i = 0; i < r.length; i++) {
          let o = r[i];
          (this.matchTNodeWithReadOption(n, t, $b(t, o)),
            this.matchTNodeWithReadOption(n, t, ds(t, n, o, !1, !1)));
        }
      else
        r === qn
          ? t.type & 4 && this.matchTNodeWithReadOption(n, t, -1)
          : this.matchTNodeWithReadOption(n, t, ds(t, n, r, !1, !1));
    }
    matchTNodeWithReadOption(n, t, r) {
      if (r !== null) {
        let i = this.metadata.read;
        if (i !== null)
          if (i === Be || i === vn || (i === qn && t.type & 4))
            this.addMatch(t.index, -2);
          else {
            let o = ds(t, n, i, !1, !1);
            o !== null && this.addMatch(t.index, o);
          }
        else this.addMatch(t.index, r);
      }
    }
    addMatch(n, t) {
      this.matches === null ? (this.matches = [n, t]) : this.matches.push(n, t);
    }
  };
function $b(e, n) {
  let t = e.localNames;
  if (t !== null) {
    for (let r = 0; r < t.length; r += 2) if (t[r] === n) return t[r + 1];
  }
  return null;
}
function Hb(e, n) {
  return e.type & 11 ? zr(e, n) : e.type & 4 ? na(e, n) : null;
}
function Ub(e, n, t, r) {
  return t === -1 ? Hb(n, e) : t === -2 ? zb(e, n, r) : Un(e, e[j], t, n);
}
function zb(e, n, t) {
  if (t === Be) return zr(n, e);
  if (t === qn) return na(n, e);
  if (t === vn) return ug(n, e);
}
function dg(e, n, t, r) {
  let i = n[Bt].queries[r];
  if (i.matches === null) {
    let o = e.data,
      s = t.matches,
      a = [];
    for (let c = 0; s !== null && c < s.length; c += 2) {
      let l = s[c];
      if (l < 0) a.push(null);
      else {
        let u = o[l];
        a.push(Ub(n, u, s[c + 1], t.metadata.read));
      }
    }
    i.matches = a;
  }
  return i.matches;
}
function xl(e, n, t, r) {
  let i = e.queries.getByIndex(t),
    o = i.matches;
  if (o !== null) {
    let s = dg(e, n, i, t);
    for (let a = 0; a < o.length; a += 2) {
      let c = o[a];
      if (c > 0) r.push(s[a / 2]);
      else {
        let l = o[a + 1],
          u = n[-c];
        for (let d = Ke; d < u.length; d++) {
          let g = u[d];
          g[Vn] === g[Le] && xl(g[j], g, l, r);
        }
        if (u[Fr] !== null) {
          let d = u[Fr];
          for (let g = 0; g < d.length; g++) {
            let m = d[g];
            xl(m[j], m, l, r);
          }
        }
      }
    }
  }
  return r;
}
function qb(e, n) {
  return e[Bt].queries[n].queryList;
}
function fg(e, n, t) {
  let r = new hl((t & 4) === 4);
  return (
    RE(e, n, r, r.destroy),
    (n[Bt] ??= new Sl()).queries.push(new wl(r)) - 1
  );
}
function Gb(e, n, t) {
  let r = Ie();
  return (
    r.firstCreatePass &&
      (hg(r, new ks(e, n, t), -1), (n & 2) === 2 && (r.staticViewQueries = !0)),
    fg(r, W(), n)
  );
}
function Wb(e, n, t, r) {
  let i = Ie();
  if (i.firstCreatePass) {
    let o = ke();
    (hg(i, new ks(n, t, r), o.index),
      Qb(i, e),
      (t & 2) === 2 && (i.staticContentQueries = !0));
  }
  return fg(i, W(), t);
}
function Kb(e) {
  return e.split(",").map((n) => n.trim());
}
function hg(e, n, t) {
  (e.queries === null && (e.queries = new Ml()), e.queries.track(new Il(n, t)));
}
function Qb(e, n) {
  let t = e.contentQueries || (e.contentQueries = []),
    r = t.length ? t[t.length - 1] : -1;
  n !== r && t.push(e.queries.length - 1, n);
}
function Mu(e, n) {
  return e.queries.getByIndex(n);
}
function Zb(e, n) {
  let t = e[j],
    r = Mu(t, n);
  return r.crossesNgTemplate ? xl(t, e, n, []) : dg(t, e, r, n);
}
var Yh = new Set();
function qr(e) {
  Yh.has(e) ||
    (Yh.add(e),
    performance?.mark?.("mark_feature_usage", { detail: { feature: e } }));
}
function Yb(e) {
  return typeof e == "function" && e[Lt] !== void 0;
}
function ra(e, n) {
  qr("NgSignals");
  let t = Kf(e),
    r = t[Lt];
  return (
    n?.equal && (r.equal = n.equal),
    (t.set = (i) => vc(r, i)),
    (t.update = (i) => Qf(r, i)),
    (t.asReadonly = Jb.bind(t)),
    t
  );
}
function Jb() {
  let e = this[Lt];
  if (e.readonlyFn === void 0) {
    let n = () => this();
    ((n[Lt] = e), (e.readonlyFn = n));
  }
  return e.readonlyFn;
}
function pg(e) {
  return Yb(e) && typeof e.set == "function";
}
function Xb(e) {
  return Object.getPrototypeOf(e.prototype).constructor;
}
function Cn(e) {
  let n = Xb(e.type),
    t = !0,
    r = [e];
  for (; n; ) {
    let i;
    if (dn(e)) i = n.ɵcmp || n.ɵdir;
    else {
      if (n.ɵcmp) throw new _(903, !1);
      i = n.ɵdir;
    }
    if (i) {
      if (t) {
        r.push(i);
        let s = e;
        ((s.inputs = os(e.inputs)),
          (s.inputTransforms = os(e.inputTransforms)),
          (s.declaredInputs = os(e.declaredInputs)),
          (s.outputs = os(e.outputs)));
        let a = i.hostBindings;
        a && iD(e, a);
        let c = i.viewQuery,
          l = i.contentQueries;
        if (
          (c && nD(e, c),
          l && rD(e, l),
          eD(e, i),
          Kv(e.outputs, i.outputs),
          dn(i) && i.data.animation)
        ) {
          let u = e.data;
          u.animation = (u.animation || []).concat(i.data.animation);
        }
      }
      let o = i.features;
      if (o)
        for (let s = 0; s < o.length; s++) {
          let a = o[s];
          (a && a.ngInherit && a(e), a === Cn && (t = !1));
        }
    }
    n = Object.getPrototypeOf(n);
  }
  tD(r);
}
function eD(e, n) {
  for (let t in n.inputs) {
    if (!n.inputs.hasOwnProperty(t) || e.inputs.hasOwnProperty(t)) continue;
    let r = n.inputs[t];
    if (
      r !== void 0 &&
      ((e.inputs[t] = r),
      (e.declaredInputs[t] = n.declaredInputs[t]),
      n.inputTransforms !== null)
    ) {
      let i = Array.isArray(r) ? r[0] : r;
      if (!n.inputTransforms.hasOwnProperty(i)) continue;
      ((e.inputTransforms ??= {}),
        (e.inputTransforms[i] = n.inputTransforms[i]));
    }
  }
}
function tD(e) {
  let n = 0,
    t = null;
  for (let r = e.length - 1; r >= 0; r--) {
    let i = e[r];
    ((i.hostVars = n += i.hostVars),
      (i.hostAttrs = Ai(i.hostAttrs, (t = Ai(t, i.hostAttrs)))));
  }
}
function os(e) {
  return e === Or ? {} : e === nt ? [] : e;
}
function nD(e, n) {
  let t = e.viewQuery;
  t
    ? (e.viewQuery = (r, i) => {
        (n(r, i), t(r, i));
      })
    : (e.viewQuery = n);
}
function rD(e, n) {
  let t = e.contentQueries;
  t
    ? (e.contentQueries = (r, i, o) => {
        (n(r, i, o), t(r, i, o));
      })
    : (e.contentQueries = n);
}
function iD(e, n) {
  let t = e.hostBindings;
  t
    ? (e.hostBindings = (r, i) => {
        (n(r, i), t(r, i));
      })
    : (e.hostBindings = n);
}
function Iu(e) {
  let n = e.inputConfig,
    t = {};
  for (let r in n)
    if (n.hasOwnProperty(r)) {
      let i = n[r];
      Array.isArray(i) && i[3] && (t[r] = i[3]);
    }
  e.inputTransforms = t;
}
var mn = class {},
  Ni = class {};
var Al = class extends mn {
    constructor(n, t, r, i = !0) {
      (super(),
        (this.ngModuleType = n),
        (this._parent = t),
        (this._bootstrapComponents = []),
        (this.destroyCbs = []),
        (this.componentFactoryResolver = new Ns(this)));
      let o = Ip(n);
      ((this._bootstrapComponents = Tm(o.bootstrap)),
        (this._r3Injector = mm(
          n,
          t,
          [
            { provide: mn, useValue: this },
            { provide: Vr, useValue: this.componentFactoryResolver },
            ...r,
          ],
          je(n),
          new Set(["environment"]),
        )),
        i && this.resolveInjectorInitializers());
    }
    resolveInjectorInitializers() {
      (this._r3Injector.resolveInjectorInitializers(),
        (this.instance = this._r3Injector.get(this.ngModuleType)));
    }
    get injector() {
      return this._r3Injector;
    }
    destroy() {
      let n = this._r3Injector;
      (!n.destroyed && n.destroy(),
        this.destroyCbs.forEach((t) => t()),
        (this.destroyCbs = null));
    }
    onDestroy(n) {
      this.destroyCbs.push(n);
    }
  },
  Tl = class extends Ni {
    constructor(n) {
      (super(), (this.moduleType = n));
    }
    create(n) {
      return new Al(this.moduleType, n, []);
    }
  };
var Fs = class extends mn {
  constructor(n) {
    (super(),
      (this.componentFactoryResolver = new Ns(this)),
      (this.instance = null));
    let t = new Ti(
      [
        ...n.providers,
        { provide: mn, useValue: this },
        { provide: Vr, useValue: this.componentFactoryResolver },
      ],
      n.parent || Ql(),
      n.debugName,
      new Set(["environment"]),
    );
    ((this.injector = t),
      n.runEnvironmentInitializers && t.resolveInjectorInitializers());
  }
  destroy() {
    this.injector.destroy();
  }
  onDestroy(n) {
    this.injector.onDestroy(n);
  }
};
function xu(e, n, t = null) {
  return new Fs({
    providers: e,
    parent: n,
    debugName: t,
    runEnvironmentInitializers: !0,
  }).injector;
}
function mg(e) {
  return sD(e)
    ? Array.isArray(e) || (!(e instanceof Map) && Symbol.iterator in e)
    : !1;
}
function oD(e, n) {
  if (Array.isArray(e)) for (let t = 0; t < e.length; t++) n(e[t]);
  else {
    let t = e[Symbol.iterator](),
      r;
    for (; !(r = t.next()).done; ) n(r.value);
  }
}
function sD(e) {
  return e !== null && (typeof e == "function" || typeof e == "object");
}
function ia(e, n, t) {
  return (e[n] = t);
}
function aD(e, n) {
  return e[n];
}
function Ut(e, n, t) {
  let r = e[n];
  return Object.is(r, t) ? !1 : ((e[n] = t), !0);
}
function gg(e, n, t, r) {
  let i = Ut(e, n, t);
  return Ut(e, n + 1, r) || i;
}
function cD(e) {
  return (e.flags & 32) === 32;
}
function lD(e, n, t, r, i, o, s, a, c) {
  let l = n.consts,
    u = ji(n, e, 4, s || null, a || null);
  (Eu(n, t, u, Rr(l, c)), Zs(n, u));
  let d = (u.tView = _u(
    2,
    u,
    r,
    i,
    o,
    n.directiveRegistry,
    n.pipeRegistry,
    null,
    n.schemas,
    l,
    null,
  ));
  return (
    n.queries !== null &&
      (n.queries.template(n, u), (d.queries = n.queries.embeddedTView(u))),
    u
  );
}
function uD(e, n, t, r, i, o, s, a, c, l) {
  let u = t + Qe,
    d = n.firstCreatePass ? lD(u, n, e, r, i, o, s, a, c) : n.data[u];
  Zn(d, !1);
  let g = dD(n, e, d, t);
  (Ks() && Js(n, e, g, d), hn(g, e));
  let m = Qm(g, e, g, d);
  return (
    (e[u] = m),
    ta(e, m),
    jb(m, d, e),
    zs(d) && vu(n, e, d),
    c != null && Cu(e, d, l),
    d
  );
}
function K(e, n, t, r, i, o, s, a) {
  let c = W(),
    l = Ie(),
    u = Rr(l.consts, o);
  return (uD(c, l, e, n, t, r, i, u, s, a), K);
}
var dD = fD;
function fD(e, n, t, r) {
  return (Qs(!0), n[be].createComment(""));
}
var Si = (function (e) {
    return (
      (e[(e.EarlyRead = 0)] = "EarlyRead"),
      (e[(e.Write = 1)] = "Write"),
      (e[(e.MixedReadWrite = 2)] = "MixedReadWrite"),
      (e[(e.Read = 3)] = "Read"),
      e
    );
  })(Si || {}),
  hD = (() => {
    class e {
      constructor() {
        this.impl = null;
      }
      execute() {
        this.impl?.execute();
      }
      static {
        this.ɵprov = x({
          token: e,
          providedIn: "root",
          factory: () => new e(),
        });
      }
    }
    return e;
  })(),
  Jh = class e {
    constructor() {
      ((this.ngZone = D(ye)),
        (this.scheduler = D(Lr)),
        (this.errorHandler = D($t, { optional: !0 })),
        (this.sequences = new Set()),
        (this.deferredRegistrations = new Set()),
        (this.executing = !1));
    }
    static {
      this.PHASES = [Si.EarlyRead, Si.Write, Si.MixedReadWrite, Si.Read];
    }
    execute() {
      this.executing = !0;
      for (let n of e.PHASES)
        for (let t of this.sequences)
          if (!(t.erroredOrDestroyed || !t.hooks[n]))
            try {
              t.pipelinedValue = this.ngZone.runOutsideAngular(() =>
                t.hooks[n](t.pipelinedValue),
              );
            } catch (r) {
              ((t.erroredOrDestroyed = !0), this.errorHandler?.handleError(r));
            }
      this.executing = !1;
      for (let n of this.sequences)
        (n.afterRun(), n.once && (this.sequences.delete(n), n.destroy()));
      for (let n of this.deferredRegistrations) this.sequences.add(n);
      (this.deferredRegistrations.size > 0 && this.scheduler.notify(7),
        this.deferredRegistrations.clear());
    }
    register(n) {
      this.executing
        ? this.deferredRegistrations.add(n)
        : (this.sequences.add(n), this.scheduler.notify(6));
    }
    unregister(n) {
      this.executing && this.sequences.has(n)
        ? ((n.erroredOrDestroyed = !0),
          (n.pipelinedValue = void 0),
          (n.once = !0))
        : (this.sequences.delete(n), this.deferredRegistrations.delete(n));
    }
    static {
      this.ɵprov = x({ token: e, providedIn: "root", factory: () => new e() });
    }
  };
function Kt(e, n, t, r) {
  let i = W(),
    o = Ws();
  if (Ut(i, o, n)) {
    let s = Ie(),
      a = ru();
    YE(a, i, e, n, t, r);
  }
  return Kt;
}
function pD(e, n, t, r) {
  return Ut(e, Ws(), t) ? n + Tr(t) + r : It;
}
function mD(e, n, t, r, i, o) {
  let s = c_(),
    a = gg(e, s, t, i);
  return (Yp(2), a ? n + Tr(t) + r + Tr(i) + o : It);
}
function ss(e, n) {
  return (e << 17) | (n << 2);
}
function Gn(e) {
  return (e >> 17) & 32767;
}
function gD(e) {
  return (e & 2) == 2;
}
function yD(e, n) {
  return (e & 131071) | (n << 17);
}
function Ol(e) {
  return e | 2;
}
function jr(e) {
  return (e & 131068) >> 2;
}
function zc(e, n) {
  return (e & -131069) | (n << 2);
}
function vD(e) {
  return (e & 1) === 1;
}
function Pl(e) {
  return e | 1;
}
function CD(e, n, t, r, i, o) {
  let s = o ? n.classBindings : n.styleBindings,
    a = Gn(s),
    c = jr(s);
  e[r] = t;
  let l = !1,
    u;
  if (Array.isArray(t)) {
    let d = t;
    ((u = d[1]), (u === null || Ri(d, u) > 0) && (l = !0));
  } else u = t;
  if (i)
    if (c !== 0) {
      let g = Gn(e[a + 1]);
      ((e[r + 1] = ss(g, a)),
        g !== 0 && (e[g + 1] = zc(e[g + 1], r)),
        (e[a + 1] = yD(e[a + 1], r)));
    } else
      ((e[r + 1] = ss(a, 0)), a !== 0 && (e[a + 1] = zc(e[a + 1], r)), (a = r));
  else
    ((e[r + 1] = ss(c, 0)),
      a === 0 ? (a = r) : (e[c + 1] = zc(e[c + 1], r)),
      (c = r));
  (l && (e[r + 1] = Ol(e[r + 1])),
    Xh(e, u, r, !0),
    Xh(e, u, r, !1),
    _D(n, u, e, r, o),
    (s = ss(a, c)),
    o ? (n.classBindings = s) : (n.styleBindings = s));
}
function _D(e, n, t, r, i) {
  let o = i ? e.residualClasses : e.residualStyles;
  o != null &&
    typeof n == "string" &&
    Ri(o, n) >= 0 &&
    (t[r + 1] = Pl(t[r + 1]));
}
function Xh(e, n, t, r) {
  let i = e[t + 1],
    o = n === null,
    s = r ? Gn(i) : jr(i),
    a = !1;
  for (; s !== 0 && (a === !1 || o); ) {
    let c = e[s],
      l = e[s + 1];
    (ED(c, n) && ((a = !0), (e[s + 1] = r ? Pl(l) : Ol(l))),
      (s = r ? Gn(l) : jr(l)));
  }
  a && (e[t + 1] = r ? Ol(i) : Pl(i));
}
function ED(e, n) {
  return e === null || n == null || (Array.isArray(e) ? e[1] : e) === n
    ? !0
    : Array.isArray(e) && typeof n == "string"
      ? Ri(e, n) >= 0
      : !1;
}
function w(e, n, t) {
  let r = W(),
    i = Ws();
  if (Ut(r, i, n)) {
    let o = Ie(),
      s = ru();
    Gm(o, s, r, e, n, r[be], t, !1);
  }
  return w;
}
function ep(e, n, t, r, i) {
  let o = n.inputs,
    s = i ? "class" : "style";
  bu(e, t, o[s], s, r);
}
function Gr(e, n, t) {
  return (yg(e, n, t, !1), Gr);
}
function Au(e, n) {
  return (yg(e, n, null, !0), Au);
}
function yg(e, n, t, r) {
  let i = W(),
    o = Ie(),
    s = Yp(2);
  if ((o.firstUpdatePass && DD(o, e, s, r), n !== It && Ut(i, s, n))) {
    let a = o.data[Yn()];
    xD(o, a, i, i[be], e, (i[s + 1] = AD(n, t)), r, s);
  }
}
function bD(e, n) {
  return n >= e.expandoStartIndex;
}
function DD(e, n, t, r) {
  let i = e.data;
  if (i[t + 1] === null) {
    let o = i[Yn()],
      s = bD(e, t);
    (TD(o, r) && n === null && !s && (n = !1),
      (n = wD(i, o, n, r)),
      CD(i, o, n, t, s, r));
  }
}
function wD(e, n, t, r) {
  let i = h_(e),
    o = r ? n.residualClasses : n.residualStyles;
  if (i === null)
    (r ? n.classBindings : n.styleBindings) === 0 &&
      ((t = qc(null, e, n, t, r)), (t = ki(t, n.attrs, r)), (o = null));
  else {
    let s = n.directiveStylingLast;
    if (s === -1 || e[s] !== i)
      if (((t = qc(i, e, n, t, r)), o === null)) {
        let c = SD(e, n, r);
        c !== void 0 &&
          Array.isArray(c) &&
          ((c = qc(null, e, n, c[1], r)),
          (c = ki(c, n.attrs, r)),
          MD(e, n, r, c));
      } else o = ID(e, n, r);
  }
  return (
    o !== void 0 && (r ? (n.residualClasses = o) : (n.residualStyles = o)),
    t
  );
}
function SD(e, n, t) {
  let r = t ? n.classBindings : n.styleBindings;
  if (jr(r) !== 0) return e[Gn(r)];
}
function MD(e, n, t, r) {
  let i = t ? n.classBindings : n.styleBindings;
  e[Gn(i)] = r;
}
function ID(e, n, t) {
  let r,
    i = n.directiveEnd;
  for (let o = 1 + n.directiveStylingLast; o < i; o++) {
    let s = e[o].hostAttrs;
    r = ki(r, s, t);
  }
  return ki(r, n.attrs, t);
}
function qc(e, n, t, r, i) {
  let o = null,
    s = t.directiveEnd,
    a = t.directiveStylingLast;
  for (
    a === -1 ? (a = t.directiveStart) : a++;
    a < s && ((o = n[a]), (r = ki(r, o.hostAttrs, i)), o !== e);
  )
    a++;
  return (e !== null && (t.directiveStylingLast = a), r);
}
function ki(e, n, t) {
  let r = t ? 1 : 2,
    i = -1;
  if (n !== null)
    for (let o = 0; o < n.length; o++) {
      let s = n[o];
      typeof s == "number"
        ? (i = s)
        : i === r &&
          (Array.isArray(e) || (e = e === void 0 ? [] : ["", e]),
          gC(e, s, t ? !0 : n[++o]));
    }
  return e === void 0 ? null : e;
}
function xD(e, n, t, r, i, o, s, a) {
  if (!(n.type & 3)) return;
  let c = e.data,
    l = c[a + 1],
    u = vD(l) ? tp(c, n, t, i, jr(l), s) : void 0;
  if (!Rs(u)) {
    Rs(o) || (gD(l) && (o = tp(c, null, t, i, a, s)));
    let d = $p(Yn(), t);
    xE(r, s, d, i, o);
  }
}
function tp(e, n, t, r, i, o) {
  let s = n === null,
    a;
  for (; i > 0; ) {
    let c = e[i],
      l = Array.isArray(c),
      u = l ? c[1] : c,
      d = u === null,
      g = t[i + 1];
    g === It && (g = d ? nt : void 0);
    let m = d ? Fc(g, r) : u === r ? g : void 0;
    if ((l && !Rs(m) && (m = Fc(c, r)), Rs(m) && ((a = m), s))) return a;
    let y = e[i + 1];
    i = s ? Gn(y) : jr(y);
  }
  if (n !== null) {
    let c = o ? n.residualClasses : n.residualStyles;
    c != null && (a = Fc(c, r));
  }
  return a;
}
function Rs(e) {
  return e !== void 0;
}
function AD(e, n) {
  return (
    e == null ||
      e === "" ||
      (typeof n == "string"
        ? (e = e + n)
        : typeof e == "object" && (e = je(Vi(e)))),
    e
  );
}
function TD(e, n) {
  return (e.flags & (n ? 8 : 16)) !== 0;
}
function OD(e, n, t, r, i, o) {
  let s = n.consts,
    a = Rr(s, i),
    c = ji(n, e, 2, r, a);
  return (
    Eu(n, t, c, Rr(s, o)),
    c.attrs !== null && Ps(c, c.attrs, !1),
    c.mergedAttrs !== null && Ps(c, c.mergedAttrs, !0),
    n.queries !== null && n.queries.elementStart(n, c),
    c
  );
}
function f(e, n, t, r) {
  let i = W(),
    o = Ie(),
    s = Qe + e,
    a = i[be],
    c = o.firstCreatePass ? OD(s, o, i, n, t, r) : o.data[s],
    l = PD(o, i, c, a, n, e);
  i[s] = l;
  let u = zs(c);
  return (
    Zn(c, !0),
    jm(a, l, c),
    !cD(c) && Ks() && Js(o, i, l, c),
    e_() === 0 && hn(l, i),
    t_(),
    u && (vu(o, i, c), yu(o, c, i)),
    r !== null && Cu(i, c),
    f
  );
}
function h() {
  let e = ke();
  Xl() ? Qp() : ((e = e.parent), Zn(e, !1));
  let n = e;
  (i_(n) && o_(), n_());
  let t = Ie();
  return (
    t.firstCreatePass && (Zs(t, e), Zl(e) && t.queries.elementEnd(e)),
    n.classesWithoutHost != null &&
      E_(n) &&
      ep(t, n, W(), n.classesWithoutHost, !0),
    n.stylesWithoutHost != null &&
      b_(n) &&
      ep(t, n, W(), n.stylesWithoutHost, !1),
    h
  );
}
function L(e, n, t, r) {
  return (f(e, n, t, r), h(), L);
}
var PD = (e, n, t, r, i, o) => (Qs(!0), Om(r, i, y_()));
function ND(e, n, t, r, i) {
  let o = n.consts,
    s = Rr(o, r),
    a = ji(n, e, 8, "ng-container", s);
  s !== null && Ps(a, s, !0);
  let c = Rr(o, i);
  return (
    Eu(n, t, a, c),
    n.queries !== null && n.queries.elementStart(n, a),
    a
  );
}
function Tu(e, n, t) {
  let r = W(),
    i = Ie(),
    o = e + Qe,
    s = i.firstCreatePass ? ND(o, i, r, n, t) : i.data[o];
  Zn(s, !0);
  let a = kD(i, r, s, e);
  return (
    (r[o] = a),
    Ks() && Js(i, r, a, s),
    hn(a, r),
    zs(s) && (vu(i, r, s), yu(i, s, r)),
    t != null && Cu(r, s),
    Tu
  );
}
function Ou() {
  let e = ke(),
    n = Ie();
  return (
    Xl() ? Qp() : ((e = e.parent), Zn(e, !1)),
    n.firstCreatePass && (Zs(n, e), Zl(e) && n.queries.elementEnd(e)),
    Ou
  );
}
var kD = (e, n, t, r) => (Qs(!0), fE(n[be], ""));
function De() {
  return W();
}
var Nn = void 0;
function FD(e) {
  let n = e,
    t = Math.floor(Math.abs(e)),
    r = e.toString().replace(/^[^.]*\.?/, "").length;
  return t === 1 && r === 0 ? 1 : 5;
}
var RD = [
    "en",
    [["a", "p"], ["AM", "PM"], Nn],
    [["AM", "PM"], Nn, Nn],
    [
      ["S", "M", "T", "W", "T", "F", "S"],
      ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    ],
    Nn,
    [
      ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ],
    ],
    Nn,
    [
      ["B", "A"],
      ["BC", "AD"],
      ["Before Christ", "Anno Domini"],
    ],
    0,
    [6, 0],
    ["M/d/yy", "MMM d, y", "MMMM d, y", "EEEE, MMMM d, y"],
    ["h:mm a", "h:mm:ss a", "h:mm:ss a z", "h:mm:ss a zzzz"],
    ["{1}, {0}", Nn, "{1} 'at' {0}", Nn],
    [".", ",", ";", "%", "+", "-", "E", "\xD7", "\u2030", "\u221E", "NaN", ":"],
    ["#,##0.###", "#,##0%", "\xA4#,##0.00", "#E0"],
    "USD",
    "$",
    "US Dollar",
    {},
    "ltr",
    FD,
  ],
  Ii = {};
function vg(e, n, t) {
  (typeof n != "string" && ((t = n), (n = e[zt.LocaleId])),
    (n = n.toLowerCase().replace(/_/g, "-")),
    (Ii[n] = e),
    t && (Ii[n][zt.ExtraData] = t));
}
function oa(e) {
  let n = LD(e),
    t = np(n);
  if (t) return t;
  let r = n.split("-")[0];
  if (((t = np(r)), t)) return t;
  if (r === "en") return RD;
  throw new _(701, !1);
}
function np(e) {
  return (
    e in Ii ||
      (Ii[e] =
        kn.ng &&
        kn.ng.common &&
        kn.ng.common.locales &&
        kn.ng.common.locales[e]),
    Ii[e]
  );
}
var zt = (function (e) {
  return (
    (e[(e.LocaleId = 0)] = "LocaleId"),
    (e[(e.DayPeriodsFormat = 1)] = "DayPeriodsFormat"),
    (e[(e.DayPeriodsStandalone = 2)] = "DayPeriodsStandalone"),
    (e[(e.DaysFormat = 3)] = "DaysFormat"),
    (e[(e.DaysStandalone = 4)] = "DaysStandalone"),
    (e[(e.MonthsFormat = 5)] = "MonthsFormat"),
    (e[(e.MonthsStandalone = 6)] = "MonthsStandalone"),
    (e[(e.Eras = 7)] = "Eras"),
    (e[(e.FirstDayOfWeek = 8)] = "FirstDayOfWeek"),
    (e[(e.WeekendRange = 9)] = "WeekendRange"),
    (e[(e.DateFormat = 10)] = "DateFormat"),
    (e[(e.TimeFormat = 11)] = "TimeFormat"),
    (e[(e.DateTimeFormat = 12)] = "DateTimeFormat"),
    (e[(e.NumberSymbols = 13)] = "NumberSymbols"),
    (e[(e.NumberFormats = 14)] = "NumberFormats"),
    (e[(e.CurrencyCode = 15)] = "CurrencyCode"),
    (e[(e.CurrencySymbol = 16)] = "CurrencySymbol"),
    (e[(e.CurrencyName = 17)] = "CurrencyName"),
    (e[(e.Currencies = 18)] = "Currencies"),
    (e[(e.Directionality = 19)] = "Directionality"),
    (e[(e.PluralCase = 20)] = "PluralCase"),
    (e[(e.ExtraData = 21)] = "ExtraData"),
    e
  );
})(zt || {});
function LD(e) {
  return e.toLowerCase().replace(/_/g, "-");
}
var Ls = "en-US",
  VD = "USD";
var jD = Ls;
function BD(e) {
  typeof e == "string" && (jD = e.toLowerCase().replace(/_/g, "-"));
}
var $D = (e, n, t) => {};
function S(e, n, t, r) {
  let i = W(),
    o = Ie(),
    s = ke();
  return (Cg(o, i, i[be], s, e, n, r), S);
}
function HD(e, n, t, r) {
  let i = e.cleanup;
  if (i != null)
    for (let o = 0; o < i.length - 1; o += 2) {
      let s = i[o];
      if (s === t && i[o + 1] === r) {
        let a = n[Cs],
          c = i[o + 2];
        return a.length > c ? a[c] : null;
      }
      typeof s == "string" && (o += 2);
    }
  return null;
}
function Cg(e, n, t, r, i, o, s) {
  let a = zs(r),
    l = e.firstCreatePass && Jm(e),
    u = n[ht],
    d = Ym(n),
    g = !0;
  if (r.type & 3 || s) {
    let C = ot(r, n),
      I = s ? s(C) : C,
      A = d.length,
      H = s ? (J) => s(Mt(J[r.index])) : r.index,
      Y = null;
    if ((!s && a && (Y = HD(e, n, i, r.index)), Y !== null)) {
      let J = Y.__ngLastListenerFn__ || Y;
      ((J.__ngNextListenerFn__ = o), (Y.__ngLastListenerFn__ = o), (g = !1));
    } else {
      ((o = ip(r, n, u, o)), $D(C, i, o));
      let J = t.listen(I, i, o);
      (d.push(o, J), l && l.push(i, H, A, A + 1));
    }
  } else o = ip(r, n, u, o);
  let m = r.outputs,
    y;
  if (g && m !== null && (y = m[i])) {
    let C = y.length;
    if (C)
      for (let I = 0; I < C; I += 2) {
        let A = y[I],
          H = y[I + 1],
          Fe = n[A][H].subscribe(o),
          le = d.length;
        (d.push(o, Fe), l && l.push(i, r.index, le, -(le + 1)));
      }
  }
}
function rp(e, n, t, r) {
  let i = ee(null);
  try {
    return (Et(6, n, t), t(r) !== !1);
  } catch (o) {
    return (Xm(e, o), !1);
  } finally {
    (Et(7, n, t), ee(i));
  }
}
function ip(e, n, t, r) {
  return function i(o) {
    if (o === Function) return r;
    let s = e.componentOffset > -1 ? yn(e.index, n) : n;
    wu(s, 5);
    let a = rp(n, t, r, o),
      c = i.__ngNextListenerFn__;
    for (; c; ) ((a = rp(n, t, c, o) && a), (c = c.__ngNextListenerFn__));
    return a;
  };
}
function N(e = 1) {
  return m_(e);
}
function _g(e, n, t, r) {
  Wb(e, n, t, r);
}
function Eg(e, n, t) {
  Gb(e, n, t);
}
function sa(e) {
  let n = W(),
    t = Ie(),
    r = Jp();
  eu(r + 1);
  let i = Mu(t, r);
  if (e.dirty && ZC(n) === ((i.metadata.flags & 2) === 2)) {
    if (i.matches === null) e.reset([]);
    else {
      let o = Zb(n, r);
      (e.reset(o, U_), e.notifyOnChanges());
    }
    return !0;
  }
  return !1;
}
function aa() {
  return qb(W(), Jp());
}
function UD(e, n, t, r) {
  (t >= e.data.length && ((e.data[t] = null), (e.blueprint[t] = null)),
    (n[t] = r));
}
function Wr(e) {
  let n = a_();
  return Yl(n, Qe + e);
}
function p(e, n = "") {
  let t = W(),
    r = Ie(),
    i = e + Qe,
    o = r.firstCreatePass ? ji(r, i, 1, n, null) : r.data[i],
    s = zD(r, t, o, n, e);
  ((t[i] = s), Ks() && Js(r, t, s, o), Zn(o, !1));
}
var zD = (e, n, t, r, i) => (Qs(!0), uE(n[be], r));
function we(e) {
  return (ce("", e, ""), we);
}
function ce(e, n, t) {
  let r = W(),
    i = pD(r, e, n, t);
  return (i !== It && eg(r, Yn(), i), ce);
}
function _n(e, n, t, r, i) {
  let o = W(),
    s = mD(o, e, n, t, r, i);
  return (s !== It && eg(o, Yn(), s), _n);
}
function Kr(e, n, t) {
  pg(n) && (n = n());
  let r = W(),
    i = Ws();
  if (Ut(r, i, n)) {
    let o = Ie(),
      s = ru();
    Gm(o, s, r, e, n, r[be], t, !1);
  }
  return Kr;
}
function Bi(e, n) {
  let t = pg(e);
  return (t && e.set(n), t);
}
function Qr(e, n) {
  let t = W(),
    r = Ie(),
    i = ke();
  return (Cg(r, t, t[be], i, e, n), Qr);
}
function qD(e, n, t) {
  let r = Ie();
  if (r.firstCreatePass) {
    let i = dn(e);
    (Nl(t, r.data, r.blueprint, i, !0), Nl(n, r.data, r.blueprint, i, !1));
  }
}
function Nl(e, n, t, r, i) {
  if (((e = Ve(e)), Array.isArray(e)))
    for (let o = 0; o < e.length; o++) Nl(e[o], n, t, r, i);
  else {
    let o = Ie(),
      s = W(),
      a = ke(),
      c = Nr(e) ? e : Ve(e.provide),
      l = Np(e),
      u = a.providerIndexes & 1048575,
      d = a.directiveStart,
      g = a.providerIndexes >> 20;
    if (Nr(e) || !e.multi) {
      let m = new Hn(l, i, E),
        y = Wc(c, n, i ? u : u + g, d);
      y === -1
        ? (al(Ss(a, s), o, c),
          Gc(o, e, n.length),
          n.push(c),
          a.directiveStart++,
          a.directiveEnd++,
          i && (a.providerIndexes += 1048576),
          t.push(m),
          s.push(m))
        : ((t[y] = m), (s[y] = m));
    } else {
      let m = Wc(c, n, u + g, d),
        y = Wc(c, n, u, u + g),
        C = m >= 0 && t[m],
        I = y >= 0 && t[y];
      if ((i && !I) || (!i && !C)) {
        al(Ss(a, s), o, c);
        let A = KD(i ? WD : GD, t.length, i, r, l);
        (!i && I && (t[y].providerFactory = A),
          Gc(o, e, n.length, 0),
          n.push(c),
          a.directiveStart++,
          a.directiveEnd++,
          i && (a.providerIndexes += 1048576),
          t.push(A),
          s.push(A));
      } else {
        let A = bg(t[i ? y : m], l, !i && r);
        Gc(o, e, m > -1 ? m : y, A);
      }
      !i && r && I && t[y].componentProviders++;
    }
  }
}
function Gc(e, n, t, r) {
  let i = Nr(n),
    o = LC(n);
  if (i || o) {
    let c = (o ? Ve(n.useClass) : n).prototype.ngOnDestroy;
    if (c) {
      let l = e.destroyHooks || (e.destroyHooks = []);
      if (!i && n.multi) {
        let u = l.indexOf(t);
        u === -1 ? l.push(t, [r, c]) : l[u + 1].push(r, c);
      } else l.push(t, c);
    }
  }
}
function bg(e, n, t) {
  return (t && e.componentProviders++, e.multi.push(n) - 1);
}
function Wc(e, n, t, r) {
  for (let i = t; i < r; i++) if (n[i] === e) return i;
  return -1;
}
function GD(e, n, t, r) {
  return kl(this.multi, []);
}
function WD(e, n, t, r) {
  let i = this.multi,
    o;
  if (this.providerFactory) {
    let s = this.providerFactory.componentProviders,
      a = Un(t, t[j], this.providerFactory.index, r);
    ((o = a.slice(0, s)), kl(i, o));
    for (let c = s; c < a.length; c++) o.push(a[c]);
  } else ((o = []), kl(i, o));
  return o;
}
function kl(e, n) {
  for (let t = 0; t < e.length; t++) {
    let r = e[t];
    n.push(r());
  }
  return n;
}
function KD(e, n, t, r, i) {
  let o = new Hn(e, t, E);
  return (
    (o.multi = []),
    (o.index = n),
    (o.componentProviders = 0),
    bg(o, i, r && !t),
    o
  );
}
function $i(e, n = []) {
  return (t) => {
    t.providersResolver = (r, i) => qD(r, i ? i(e) : e, n);
  };
}
var QD = (() => {
  class e {
    constructor(t) {
      ((this._injector = t), (this.cachedInjectors = new Map()));
    }
    getOrCreateStandaloneInjector(t) {
      if (!t.standalone) return null;
      if (!this.cachedInjectors.has(t)) {
        let r = Tp(!1, t.type),
          i =
            r.length > 0
              ? xu([r], this._injector, `Standalone[${t.type.name}]`)
              : null;
        this.cachedInjectors.set(t, i);
      }
      return this.cachedInjectors.get(t);
    }
    ngOnDestroy() {
      try {
        for (let t of this.cachedInjectors.values()) t !== null && t.destroy();
      } finally {
        this.cachedInjectors.clear();
      }
    }
    static {
      this.ɵprov = x({
        token: e,
        providedIn: "environment",
        factory: () => new e(B(it)),
      });
    }
  }
  return e;
})();
function ie(e) {
  (qr("NgStandalone"),
    (e.getStandaloneInjector = (n) =>
      n.get(QD).getOrCreateStandaloneInjector(e)));
}
function Dg(e, n, t) {
  let r = Li() + e,
    i = W();
  return i[r] === It ? ia(i, r, t ? n.call(t) : n()) : aD(i, r);
}
function ue(e, n, t, r) {
  return wg(W(), Li(), e, n, t, r);
}
function Hi(e, n, t, r, i) {
  return ZD(W(), Li(), e, n, t, r, i);
}
function Pu(e, n) {
  let t = e[n];
  return t === It ? void 0 : t;
}
function wg(e, n, t, r, i, o) {
  let s = n + t;
  return Ut(e, s, i) ? ia(e, s + 1, o ? r.call(o, i) : r(i)) : Pu(e, s + 1);
}
function ZD(e, n, t, r, i, o, s) {
  let a = n + t;
  return gg(e, a, i, o)
    ? ia(e, a + 2, s ? r.call(s, i, o) : r(i, o))
    : Pu(e, a + 2);
}
function YD(e, n, t, r, i, o) {
  let s = n + t,
    a = !1;
  for (let c = 0; c < i.length; c++) Ut(e, s++, i[c]) && (a = !0);
  return a ? ia(e, s, r.apply(o, i)) : Pu(e, s);
}
function xt(e, n) {
  let t = Ie(),
    r,
    i = e + Qe;
  t.firstCreatePass
    ? ((r = JD(n, t.pipeRegistry)),
      (t.data[i] = r),
      r.onDestroy && (t.destroyHooks ??= []).push(i, r.onDestroy))
    : (r = t.data[i]);
  let o = r.factory || (r.factory = Rn(r.type, !0)),
    s,
    a = Ue(E);
  try {
    let c = ws(!1),
      l = o();
    return (ws(c), UD(t, W(), i, l), l);
  } finally {
    Ue(a);
  }
}
function JD(e, n) {
  if (n)
    for (let t = n.length - 1; t >= 0; t--) {
      let r = n[t];
      if (e === r.name) return r;
    }
}
function Nu(e, n, t) {
  let r = e + Qe,
    i = W(),
    o = Yl(i, r);
  return Sg(i, r) ? wg(i, Li(), n, o.transform, t, o) : o.transform(t);
}
function er(e, n, t) {
  let r = e + Qe,
    i = W(),
    o = Yl(i, r);
  return Sg(i, r) ? YD(i, Li(), n, o.transform, t, o) : o.transform.apply(o, t);
}
function Sg(e, n) {
  return e[j].data[n].pure;
}
function Zr(e, n) {
  return na(e, n);
}
var ca = (() => {
  class e {
    log(t) {
      console.log(t);
    }
    warn(t) {
      console.warn(t);
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "platform" });
    }
  }
  return e;
})();
var Mg = new P("");
function tr(e) {
  return !!e && typeof e.then == "function";
}
function Ig(e) {
  return !!e && typeof e.subscribe == "function";
}
var xg = new P(""),
  Ag = (() => {
    class e {
      constructor() {
        ((this.initialized = !1),
          (this.done = !1),
          (this.donePromise = new Promise((t, r) => {
            ((this.resolve = t), (this.reject = r));
          })),
          (this.appInits = D(xg, { optional: !0 }) ?? []));
      }
      runInitializers() {
        if (this.initialized) return;
        let t = [];
        for (let i of this.appInits) {
          let o = i();
          if (tr(o)) t.push(o);
          else if (Ig(o)) {
            let s = new Promise((a, c) => {
              o.subscribe({ complete: a, error: c });
            });
            t.push(s);
          }
        }
        let r = () => {
          ((this.done = !0), this.resolve());
        };
        (Promise.all(t)
          .then(() => {
            r();
          })
          .catch((i) => {
            this.reject(i);
          }),
          t.length === 0 && r(),
          (this.initialized = !0));
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })(),
  ku = new P("");
function XD() {
  Wf(() => {
    throw new _(600, !1);
  });
}
function ew(e) {
  return e.isBoundToModule;
}
var tw = 10;
function nw(e, n, t) {
  try {
    let r = t();
    return tr(r)
      ? r.catch((i) => {
          throw (n.runOutsideAngular(() => e.handleError(i)), i);
        })
      : r;
  } catch (r) {
    throw (n.runOutsideAngular(() => e.handleError(r)), r);
  }
}
var nr = (() => {
  class e {
    constructor() {
      ((this._bootstrapListeners = []),
        (this._runningTick = !1),
        (this._destroyed = !1),
        (this._destroyListeners = []),
        (this._views = []),
        (this.internalErrorHandler = D($_)),
        (this.afterRenderManager = D(hD)),
        (this.zonelessEnabled = D(Su)),
        (this.dirtyFlags = 0),
        (this.deferredDirtyFlags = 0),
        (this.externalTestViews = new Set()),
        (this.beforeRender = new Te()),
        (this.afterTick = new Te()),
        (this.componentTypes = []),
        (this.components = []),
        (this.isStable = D(Ur).hasPendingTasks.pipe(U((t) => !t))),
        (this._injector = D(it)));
    }
    get allViews() {
      return [...this.externalTestViews.keys(), ...this._views];
    }
    get destroyed() {
      return this._destroyed;
    }
    whenStable() {
      let t;
      return new Promise((r) => {
        t = this.isStable.subscribe({
          next: (i) => {
            i && r();
          },
        });
      }).finally(() => {
        t.unsubscribe();
      });
    }
    get injector() {
      return this._injector;
    }
    bootstrap(t, r) {
      let i = t instanceof Os;
      if (!this._injector.get(Ag).done) {
        let g = !i && Mp(t),
          m = !1;
        throw new _(405, m);
      }
      let s;
      (i ? (s = t) : (s = this._injector.get(Vr).resolveComponentFactory(t)),
        this.componentTypes.push(s.componentType));
      let a = ew(s) ? void 0 : this._injector.get(mn),
        c = r || s.selector,
        l = s.create(fn.NULL, [], c, a),
        u = l.location.nativeElement,
        d = l.injector.get(Mg, null);
      return (
        d?.registerApplication(u),
        l.onDestroy(() => {
          (this.detachView(l.hostView),
            fs(this.components, l),
            d?.unregisterApplication(u));
        }),
        this._loadComponent(l),
        l
      );
    }
    tick() {
      (this.zonelessEnabled || (this.dirtyFlags |= 1), this._tick());
    }
    _tick() {
      if (this._runningTick) throw new _(101, !1);
      let t = ee(null);
      try {
        ((this._runningTick = !0), this.synchronize());
      } catch (r) {
        this.internalErrorHandler(r);
      } finally {
        ((this._runningTick = !1), ee(t), this.afterTick.next());
      }
    }
    synchronize() {
      let t = null;
      (this._injector.destroyed ||
        (t = this._injector.get(pn, null, { optional: !0 })),
        (this.dirtyFlags |= this.deferredDirtyFlags),
        (this.deferredDirtyFlags = 0));
      let r = 0;
      for (; this.dirtyFlags !== 0 && r++ < tw; ) this.synchronizeOnce(t);
    }
    synchronizeOnce(t) {
      if (
        ((this.dirtyFlags |= this.deferredDirtyFlags),
        (this.deferredDirtyFlags = 0),
        this.dirtyFlags & 7)
      ) {
        let r = !!(this.dirtyFlags & 1);
        ((this.dirtyFlags &= -8),
          (this.dirtyFlags |= 8),
          this.beforeRender.next(r));
        for (let { _lView: i, notifyErrorHandler: o } of this._views)
          rw(i, o, r, this.zonelessEnabled);
        if (
          ((this.dirtyFlags &= -5),
          this.syncDirtyFlagsWithViews(),
          this.dirtyFlags & 7)
        )
          return;
      } else (t?.begin?.(), t?.end?.());
      (this.dirtyFlags & 8 &&
        ((this.dirtyFlags &= -9), this.afterRenderManager.execute()),
        this.syncDirtyFlagsWithViews());
    }
    syncDirtyFlagsWithViews() {
      if (this.allViews.some(({ _lView: t }) => qs(t))) {
        this.dirtyFlags |= 2;
        return;
      } else this.dirtyFlags &= -8;
    }
    attachView(t) {
      let r = t;
      (this._views.push(r), r.attachToAppRef(this));
    }
    detachView(t) {
      let r = t;
      (fs(this._views, r), r.detachFromAppRef());
    }
    _loadComponent(t) {
      (this.attachView(t.hostView), this.tick(), this.components.push(t));
      let r = this._injector.get(ku, []);
      [...this._bootstrapListeners, ...r].forEach((i) => i(t));
    }
    ngOnDestroy() {
      if (!this._destroyed)
        try {
          (this._destroyListeners.forEach((t) => t()),
            this._views.slice().forEach((t) => t.destroy()));
        } finally {
          ((this._destroyed = !0),
            (this._views = []),
            (this._bootstrapListeners = []),
            (this._destroyListeners = []));
        }
    }
    onDestroy(t) {
      return (
        this._destroyListeners.push(t),
        () => fs(this._destroyListeners, t)
      );
    }
    destroy() {
      if (this._destroyed) throw new _(406, !1);
      let t = this._injector;
      t.destroy && !t.destroyed && t.destroy();
    }
    get viewCount() {
      return this._views.length;
    }
    warnIfDestroyed() {}
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
    }
  }
  return e;
})();
function fs(e, n) {
  let t = e.indexOf(n);
  t > -1 && e.splice(t, 1);
}
function rw(e, n, t, r) {
  if (!t && !qs(e)) return;
  rg(e, n, t && !r ? 0 : 1);
}
var Fl = class {
    constructor(n, t) {
      ((this.ngModuleFactory = n), (this.componentFactories = t));
    }
  },
  Fu = (() => {
    class e {
      compileModuleSync(t) {
        return new Tl(t);
      }
      compileModuleAsync(t) {
        return Promise.resolve(this.compileModuleSync(t));
      }
      compileModuleAndAllComponentsSync(t) {
        let r = this.compileModuleSync(t),
          i = Ip(t),
          o = Tm(i.declarations).reduce((s, a) => {
            let c = Ln(a);
            return (c && s.push(new Pi(c)), s);
          }, []);
        return new Fl(r, o);
      }
      compileModuleAndAllComponentsAsync(t) {
        return Promise.resolve(this.compileModuleAndAllComponentsSync(t));
      }
      clearCache() {}
      clearCacheFor(t) {}
      getModuleId(t) {}
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })();
var iw = (() => {
  class e {
    constructor() {
      ((this.zone = D(ye)),
        (this.changeDetectionScheduler = D(Lr)),
        (this.applicationRef = D(nr)));
    }
    initialize() {
      this._onMicrotaskEmptySubscription ||
        (this._onMicrotaskEmptySubscription =
          this.zone.onMicrotaskEmpty.subscribe({
            next: () => {
              this.changeDetectionScheduler.runningTick ||
                this.zone.run(() => {
                  this.applicationRef.tick();
                });
            },
          }));
    }
    ngOnDestroy() {
      this._onMicrotaskEmptySubscription?.unsubscribe();
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
    }
  }
  return e;
})();
function ow({
  ngZoneFactory: e,
  ignoreChangesOutsideZone: n,
  scheduleInRootZone: t,
}) {
  return (
    (e ??= () => new ye(z(b({}, sw()), { scheduleInRootZone: t }))),
    [
      { provide: ye, useFactory: e },
      {
        provide: Pr,
        multi: !0,
        useFactory: () => {
          let r = D(iw, { optional: !0 });
          return () => r.initialize();
        },
      },
      {
        provide: Pr,
        multi: !0,
        useFactory: () => {
          let r = D(aw);
          return () => {
            r.initialize();
          };
        },
      },
      n === !0 ? { provide: ag, useValue: !0 } : [],
      { provide: cg, useValue: t ?? gm },
    ]
  );
}
function sw(e) {
  return {
    enableLongStackTrace: !1,
    shouldCoalesceEventChangeDetection: e?.eventCoalescing ?? !1,
    shouldCoalesceRunChangeDetection: e?.runCoalescing ?? !1,
  };
}
var aw = (() => {
  class e {
    constructor() {
      ((this.subscription = new _e()),
        (this.initialized = !1),
        (this.zone = D(ye)),
        (this.pendingTasks = D(Ur)));
    }
    initialize() {
      if (this.initialized) return;
      this.initialized = !0;
      let t = null;
      (!this.zone.isStable &&
        !this.zone.hasPendingMacrotasks &&
        !this.zone.hasPendingMicrotasks &&
        (t = this.pendingTasks.add()),
        this.zone.runOutsideAngular(() => {
          this.subscription.add(
            this.zone.onStable.subscribe(() => {
              (ye.assertNotInAngularZone(),
                queueMicrotask(() => {
                  t !== null &&
                    !this.zone.hasPendingMacrotasks &&
                    !this.zone.hasPendingMicrotasks &&
                    (this.pendingTasks.remove(t), (t = null));
                }));
            }),
          );
        }),
        this.subscription.add(
          this.zone.onUnstable.subscribe(() => {
            (ye.assertInAngularZone(), (t ??= this.pendingTasks.add()));
          }),
        ));
    }
    ngOnDestroy() {
      this.subscription.unsubscribe();
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
    }
  }
  return e;
})();
var cw = (() => {
  class e {
    constructor() {
      ((this.appRef = D(nr)),
        (this.taskService = D(Ur)),
        (this.ngZone = D(ye)),
        (this.zonelessEnabled = D(Su)),
        (this.disableScheduling = D(ag, { optional: !0 }) ?? !1),
        (this.zoneIsDefined = typeof Zone < "u" && !!Zone.root.run),
        (this.schedulerTickApplyArgs = [{ data: { __scheduler_tick__: !0 } }]),
        (this.subscriptions = new _e()),
        (this.angularZoneId = this.zoneIsDefined
          ? this.ngZone._inner?.get(Is)
          : null),
        (this.scheduleInRootZone =
          !this.zonelessEnabled &&
          this.zoneIsDefined &&
          (D(cg, { optional: !0 }) ?? !1)),
        (this.cancelScheduledCallback = null),
        (this.useMicrotaskScheduler = !1),
        (this.runningTick = !1),
        (this.pendingRenderTaskId = null),
        this.subscriptions.add(
          this.appRef.afterTick.subscribe(() => {
            this.runningTick || this.cleanup();
          }),
        ),
        this.subscriptions.add(
          this.ngZone.onUnstable.subscribe(() => {
            this.runningTick || this.cleanup();
          }),
        ),
        (this.disableScheduling ||=
          !this.zonelessEnabled &&
          (this.ngZone instanceof fl || !this.zoneIsDefined)));
    }
    notify(t) {
      if (!this.zonelessEnabled && t === 5) return;
      switch (t) {
        case 0: {
          this.appRef.dirtyFlags |= 2;
          break;
        }
        case 3:
        case 2:
        case 4:
        case 5:
        case 1: {
          this.appRef.dirtyFlags |= 4;
          break;
        }
        case 7: {
          this.appRef.deferredDirtyFlags |= 8;
          break;
        }
        case 9:
        case 8:
        case 6:
        case 10:
        default:
          this.appRef.dirtyFlags |= 8;
      }
      if (!this.shouldScheduleTick()) return;
      let r = this.useMicrotaskScheduler ? Vh : vm;
      ((this.pendingRenderTaskId = this.taskService.add()),
        this.scheduleInRootZone
          ? (this.cancelScheduledCallback = Zone.root.run(() =>
              r(() => this.tick()),
            ))
          : (this.cancelScheduledCallback = this.ngZone.runOutsideAngular(() =>
              r(() => this.tick()),
            )));
    }
    shouldScheduleTick() {
      return !(
        this.disableScheduling ||
        this.pendingRenderTaskId !== null ||
        this.runningTick ||
        this.appRef._runningTick ||
        (!this.zonelessEnabled &&
          this.zoneIsDefined &&
          Zone.current.get(Is + this.angularZoneId))
      );
    }
    tick() {
      if (this.runningTick || this.appRef.destroyed) return;
      !this.zonelessEnabled &&
        this.appRef.dirtyFlags & 7 &&
        (this.appRef.dirtyFlags |= 1);
      let t = this.taskService.add();
      try {
        this.ngZone.run(
          () => {
            ((this.runningTick = !0), this.appRef._tick());
          },
          void 0,
          this.schedulerTickApplyArgs,
        );
      } catch (r) {
        throw (this.taskService.remove(t), r);
      } finally {
        this.cleanup();
      }
      ((this.useMicrotaskScheduler = !0),
        Vh(() => {
          ((this.useMicrotaskScheduler = !1), this.taskService.remove(t));
        }));
    }
    ngOnDestroy() {
      (this.subscriptions.unsubscribe(), this.cleanup());
    }
    cleanup() {
      if (
        ((this.runningTick = !1),
        this.cancelScheduledCallback?.(),
        (this.cancelScheduledCallback = null),
        this.pendingRenderTaskId !== null)
      ) {
        let t = this.pendingRenderTaskId;
        ((this.pendingRenderTaskId = null), this.taskService.remove(t));
      }
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
    }
  }
  return e;
})();
function lw() {
  return (typeof $localize < "u" && $localize.locale) || Ls;
}
var Yr = new P("", {
    providedIn: "root",
    factory: () => D(Yr, q.Optional | q.SkipSelf) || lw(),
  }),
  Tg = new P("", { providedIn: "root", factory: () => VD });
var Rl = new P("");
function as(e) {
  return !e.moduleRef;
}
function uw(e) {
  let n = as(e) ? e.r3Injector : e.moduleRef.injector,
    t = n.get(ye);
  return t.run(() => {
    as(e)
      ? e.r3Injector.resolveInjectorInitializers()
      : e.moduleRef.resolveInjectorInitializers();
    let r = n.get($t, null),
      i;
    if (
      (t.runOutsideAngular(() => {
        i = t.onError.subscribe({
          next: (o) => {
            r.handleError(o);
          },
        });
      }),
      as(e))
    ) {
      let o = () => n.destroy(),
        s = e.platformInjector.get(Rl);
      (s.add(o),
        n.onDestroy(() => {
          (i.unsubscribe(), s.delete(o));
        }));
    } else {
      let o = () => e.moduleRef.destroy(),
        s = e.platformInjector.get(Rl);
      (s.add(o),
        e.moduleRef.onDestroy(() => {
          (fs(e.allPlatformModules, e.moduleRef), i.unsubscribe(), s.delete(o));
        }));
    }
    return nw(r, t, () => {
      let o = n.get(Ag);
      return (
        o.runInitializers(),
        o.donePromise.then(() => {
          let s = n.get(Yr, Ls);
          if ((BD(s || Ls), as(e))) {
            let a = n.get(nr);
            return (
              e.rootComponent !== void 0 && a.bootstrap(e.rootComponent),
              a
            );
          } else return (dw(e.moduleRef, e.allPlatformModules), e.moduleRef);
        })
      );
    });
  });
}
function dw(e, n) {
  let t = e.injector.get(nr);
  if (e._bootstrapComponents.length > 0)
    e._bootstrapComponents.forEach((r) => t.bootstrap(r));
  else if (e.instance.ngDoBootstrap) e.instance.ngDoBootstrap(t);
  else throw new _(-403, !1);
  n.push(e);
}
var hs = null,
  Og = new P("");
function fw(e = [], n) {
  return fn.create({
    name: n,
    providers: [
      { provide: $s, useValue: "platform" },
      { provide: Rl, useValue: new Set([() => (hs = null)]) },
      ...e,
    ],
  });
}
function hw(e = []) {
  if (hs) return hs;
  let n = fw(e);
  return (n.get(Og, !1) || (hs = n), XD(), pw(n), n);
}
function pw(e) {
  e.get(lu, null)?.forEach((t) => t());
}
var En = (() => {
  class e {
    static {
      this.__NG_ELEMENT_ID__ = mw;
    }
  }
  return e;
})();
function mw(e) {
  return gw(ke(), W(), (e & 16) === 16);
}
function gw(e, n, t) {
  if (Us(e) && !t) {
    let r = yn(e.index, n);
    return new zn(r, r);
  } else if (e.type & 175) {
    let r = n[St];
    return new zn(r, n);
  }
  return null;
}
var Ll = class {
    constructor() {}
    supports(n) {
      return mg(n);
    }
    create(n) {
      return new Vl(n);
    }
  },
  yw = (e, n) => n,
  Vl = class {
    constructor(n) {
      ((this.length = 0),
        (this._linkedRecords = null),
        (this._unlinkedRecords = null),
        (this._previousItHead = null),
        (this._itHead = null),
        (this._itTail = null),
        (this._additionsHead = null),
        (this._additionsTail = null),
        (this._movesHead = null),
        (this._movesTail = null),
        (this._removalsHead = null),
        (this._removalsTail = null),
        (this._identityChangesHead = null),
        (this._identityChangesTail = null),
        (this._trackByFn = n || yw));
    }
    forEachItem(n) {
      let t;
      for (t = this._itHead; t !== null; t = t._next) n(t);
    }
    forEachOperation(n) {
      let t = this._itHead,
        r = this._removalsHead,
        i = 0,
        o = null;
      for (; t || r; ) {
        let s = !r || (t && t.currentIndex < op(r, i, o)) ? t : r,
          a = op(s, i, o),
          c = s.currentIndex;
        if (s === r) (i--, (r = r._nextRemoved));
        else if (((t = t._next), s.previousIndex == null)) i++;
        else {
          o || (o = []);
          let l = a - i,
            u = c - i;
          if (l != u) {
            for (let g = 0; g < l; g++) {
              let m = g < o.length ? o[g] : (o[g] = 0),
                y = m + g;
              u <= y && y < l && (o[g] = m + 1);
            }
            let d = s.previousIndex;
            o[d] = u - l;
          }
        }
        a !== c && n(s, a, c);
      }
    }
    forEachPreviousItem(n) {
      let t;
      for (t = this._previousItHead; t !== null; t = t._nextPrevious) n(t);
    }
    forEachAddedItem(n) {
      let t;
      for (t = this._additionsHead; t !== null; t = t._nextAdded) n(t);
    }
    forEachMovedItem(n) {
      let t;
      for (t = this._movesHead; t !== null; t = t._nextMoved) n(t);
    }
    forEachRemovedItem(n) {
      let t;
      for (t = this._removalsHead; t !== null; t = t._nextRemoved) n(t);
    }
    forEachIdentityChange(n) {
      let t;
      for (t = this._identityChangesHead; t !== null; t = t._nextIdentityChange)
        n(t);
    }
    diff(n) {
      if ((n == null && (n = []), !mg(n))) throw new _(900, !1);
      return this.check(n) ? this : null;
    }
    onDestroy() {}
    check(n) {
      this._reset();
      let t = this._itHead,
        r = !1,
        i,
        o,
        s;
      if (Array.isArray(n)) {
        this.length = n.length;
        for (let a = 0; a < this.length; a++)
          ((o = n[a]),
            (s = this._trackByFn(a, o)),
            t === null || !Object.is(t.trackById, s)
              ? ((t = this._mismatch(t, o, s, a)), (r = !0))
              : (r && (t = this._verifyReinsertion(t, o, s, a)),
                Object.is(t.item, o) || this._addIdentityChange(t, o)),
            (t = t._next));
      } else
        ((i = 0),
          oD(n, (a) => {
            ((s = this._trackByFn(i, a)),
              t === null || !Object.is(t.trackById, s)
                ? ((t = this._mismatch(t, a, s, i)), (r = !0))
                : (r && (t = this._verifyReinsertion(t, a, s, i)),
                  Object.is(t.item, a) || this._addIdentityChange(t, a)),
              (t = t._next),
              i++);
          }),
          (this.length = i));
      return (this._truncate(t), (this.collection = n), this.isDirty);
    }
    get isDirty() {
      return (
        this._additionsHead !== null ||
        this._movesHead !== null ||
        this._removalsHead !== null ||
        this._identityChangesHead !== null
      );
    }
    _reset() {
      if (this.isDirty) {
        let n;
        for (n = this._previousItHead = this._itHead; n !== null; n = n._next)
          n._nextPrevious = n._next;
        for (n = this._additionsHead; n !== null; n = n._nextAdded)
          n.previousIndex = n.currentIndex;
        for (
          this._additionsHead = this._additionsTail = null, n = this._movesHead;
          n !== null;
          n = n._nextMoved
        )
          n.previousIndex = n.currentIndex;
        ((this._movesHead = this._movesTail = null),
          (this._removalsHead = this._removalsTail = null),
          (this._identityChangesHead = this._identityChangesTail = null));
      }
    }
    _mismatch(n, t, r, i) {
      let o;
      return (
        n === null ? (o = this._itTail) : ((o = n._prev), this._remove(n)),
        (n =
          this._unlinkedRecords === null
            ? null
            : this._unlinkedRecords.get(r, null)),
        n !== null
          ? (Object.is(n.item, t) || this._addIdentityChange(n, t),
            this._reinsertAfter(n, o, i))
          : ((n =
              this._linkedRecords === null
                ? null
                : this._linkedRecords.get(r, i)),
            n !== null
              ? (Object.is(n.item, t) || this._addIdentityChange(n, t),
                this._moveAfter(n, o, i))
              : (n = this._addAfter(new jl(t, r), o, i))),
        n
      );
    }
    _verifyReinsertion(n, t, r, i) {
      let o =
        this._unlinkedRecords === null
          ? null
          : this._unlinkedRecords.get(r, null);
      return (
        o !== null
          ? (n = this._reinsertAfter(o, n._prev, i))
          : n.currentIndex != i &&
            ((n.currentIndex = i), this._addToMoves(n, i)),
        n
      );
    }
    _truncate(n) {
      for (; n !== null; ) {
        let t = n._next;
        (this._addToRemovals(this._unlink(n)), (n = t));
      }
      (this._unlinkedRecords !== null && this._unlinkedRecords.clear(),
        this._additionsTail !== null && (this._additionsTail._nextAdded = null),
        this._movesTail !== null && (this._movesTail._nextMoved = null),
        this._itTail !== null && (this._itTail._next = null),
        this._removalsTail !== null && (this._removalsTail._nextRemoved = null),
        this._identityChangesTail !== null &&
          (this._identityChangesTail._nextIdentityChange = null));
    }
    _reinsertAfter(n, t, r) {
      this._unlinkedRecords !== null && this._unlinkedRecords.remove(n);
      let i = n._prevRemoved,
        o = n._nextRemoved;
      return (
        i === null ? (this._removalsHead = o) : (i._nextRemoved = o),
        o === null ? (this._removalsTail = i) : (o._prevRemoved = i),
        this._insertAfter(n, t, r),
        this._addToMoves(n, r),
        n
      );
    }
    _moveAfter(n, t, r) {
      return (
        this._unlink(n),
        this._insertAfter(n, t, r),
        this._addToMoves(n, r),
        n
      );
    }
    _addAfter(n, t, r) {
      return (
        this._insertAfter(n, t, r),
        this._additionsTail === null
          ? (this._additionsTail = this._additionsHead = n)
          : (this._additionsTail = this._additionsTail._nextAdded = n),
        n
      );
    }
    _insertAfter(n, t, r) {
      let i = t === null ? this._itHead : t._next;
      return (
        (n._next = i),
        (n._prev = t),
        i === null ? (this._itTail = n) : (i._prev = n),
        t === null ? (this._itHead = n) : (t._next = n),
        this._linkedRecords === null && (this._linkedRecords = new Vs()),
        this._linkedRecords.put(n),
        (n.currentIndex = r),
        n
      );
    }
    _remove(n) {
      return this._addToRemovals(this._unlink(n));
    }
    _unlink(n) {
      this._linkedRecords !== null && this._linkedRecords.remove(n);
      let t = n._prev,
        r = n._next;
      return (
        t === null ? (this._itHead = r) : (t._next = r),
        r === null ? (this._itTail = t) : (r._prev = t),
        n
      );
    }
    _addToMoves(n, t) {
      return (
        n.previousIndex === t ||
          (this._movesTail === null
            ? (this._movesTail = this._movesHead = n)
            : (this._movesTail = this._movesTail._nextMoved = n)),
        n
      );
    }
    _addToRemovals(n) {
      return (
        this._unlinkedRecords === null && (this._unlinkedRecords = new Vs()),
        this._unlinkedRecords.put(n),
        (n.currentIndex = null),
        (n._nextRemoved = null),
        this._removalsTail === null
          ? ((this._removalsTail = this._removalsHead = n),
            (n._prevRemoved = null))
          : ((n._prevRemoved = this._removalsTail),
            (this._removalsTail = this._removalsTail._nextRemoved = n)),
        n
      );
    }
    _addIdentityChange(n, t) {
      return (
        (n.item = t),
        this._identityChangesTail === null
          ? (this._identityChangesTail = this._identityChangesHead = n)
          : (this._identityChangesTail =
              this._identityChangesTail._nextIdentityChange =
                n),
        n
      );
    }
  },
  jl = class {
    constructor(n, t) {
      ((this.item = n),
        (this.trackById = t),
        (this.currentIndex = null),
        (this.previousIndex = null),
        (this._nextPrevious = null),
        (this._prev = null),
        (this._next = null),
        (this._prevDup = null),
        (this._nextDup = null),
        (this._prevRemoved = null),
        (this._nextRemoved = null),
        (this._nextAdded = null),
        (this._nextMoved = null),
        (this._nextIdentityChange = null));
    }
  },
  Bl = class {
    constructor() {
      ((this._head = null), (this._tail = null));
    }
    add(n) {
      this._head === null
        ? ((this._head = this._tail = n),
          (n._nextDup = null),
          (n._prevDup = null))
        : ((this._tail._nextDup = n),
          (n._prevDup = this._tail),
          (n._nextDup = null),
          (this._tail = n));
    }
    get(n, t) {
      let r;
      for (r = this._head; r !== null; r = r._nextDup)
        if ((t === null || t <= r.currentIndex) && Object.is(r.trackById, n))
          return r;
      return null;
    }
    remove(n) {
      let t = n._prevDup,
        r = n._nextDup;
      return (
        t === null ? (this._head = r) : (t._nextDup = r),
        r === null ? (this._tail = t) : (r._prevDup = t),
        this._head === null
      );
    }
  },
  Vs = class {
    constructor() {
      this.map = new Map();
    }
    put(n) {
      let t = n.trackById,
        r = this.map.get(t);
      (r || ((r = new Bl()), this.map.set(t, r)), r.add(n));
    }
    get(n, t) {
      let r = n,
        i = this.map.get(r);
      return i ? i.get(n, t) : null;
    }
    remove(n) {
      let t = n.trackById;
      return (this.map.get(t).remove(n) && this.map.delete(t), n);
    }
    get isEmpty() {
      return this.map.size === 0;
    }
    clear() {
      this.map.clear();
    }
  };
function op(e, n, t) {
  let r = e.previousIndex;
  if (r === null) return r;
  let i = 0;
  return (t && r < t.length && (i = t[r]), r + n + i);
}
function sp() {
  return new Ru([new Ll()]);
}
var Ru = (() => {
  class e {
    static {
      this.ɵprov = x({ token: e, providedIn: "root", factory: sp });
    }
    constructor(t) {
      this.factories = t;
    }
    static create(t, r) {
      if (r != null) {
        let i = r.factories.slice();
        t = t.concat(i);
      }
      return new e(t);
    }
    static extend(t) {
      return {
        provide: e,
        useFactory: (r) => e.create(t, r || sp()),
        deps: [[e, new yp(), new Ul()]],
      };
    }
    find(t) {
      let r = this.factories.find((i) => i.supports(t));
      if (r != null) return r;
      throw new _(901, !1);
    }
  }
  return e;
})();
function Pg(e) {
  let {
    rootComponent: n,
    appProviders: t,
    platformProviders: r,
    platformRef: i,
  } = e;
  try {
    let o = i?.injector ?? hw(r);
    if (o.get(Og, !1) === !0 && !e.platformRef) throw new _(401, !1);
    let s = [ow({}), { provide: Lr, useExisting: cw }, ...(t || [])],
      a = new Fs({
        providers: s,
        parent: o,
        debugName: "",
        runEnvironmentInitializers: !1,
      });
    return uw({
      r3Injector: a.injector,
      platformInjector: o,
      rootComponent: n,
    });
  } catch (o) {
    return Promise.reject(o);
  }
}
function rr(e) {
  return typeof e == "boolean" ? e : e != null && e !== "false";
}
function la(e, n) {
  qr("NgSignals");
  let t = zf(e);
  return (n?.equal && (t[Lt].equal = n.equal), t);
}
function bn(e) {
  let n = ee(null);
  try {
    return e();
  } finally {
    ee(n);
  }
}
var Bg = null;
function Yt() {
  return Bg;
}
function $g(e) {
  Bg ??= e;
}
var ua = class {};
var $e = new P(""),
  qu = (() => {
    class e {
      historyGo(t) {
        throw new Error("");
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({
          token: e,
          factory: () => D(vw),
          providedIn: "platform",
        });
      }
    }
    return e;
  })();
var vw = (() => {
  class e extends qu {
    constructor() {
      (super(),
        (this._doc = D($e)),
        (this._location = window.location),
        (this._history = window.history));
    }
    getBaseHrefFromDOM() {
      return Yt().getBaseHref(this._doc);
    }
    onPopState(t) {
      let r = Yt().getGlobalEventTarget(this._doc, "window");
      return (
        r.addEventListener("popstate", t, !1),
        () => r.removeEventListener("popstate", t)
      );
    }
    onHashChange(t) {
      let r = Yt().getGlobalEventTarget(this._doc, "window");
      return (
        r.addEventListener("hashchange", t, !1),
        () => r.removeEventListener("hashchange", t)
      );
    }
    get href() {
      return this._location.href;
    }
    get protocol() {
      return this._location.protocol;
    }
    get hostname() {
      return this._location.hostname;
    }
    get port() {
      return this._location.port;
    }
    get pathname() {
      return this._location.pathname;
    }
    get search() {
      return this._location.search;
    }
    get hash() {
      return this._location.hash;
    }
    set pathname(t) {
      this._location.pathname = t;
    }
    pushState(t, r, i) {
      this._history.pushState(t, r, i);
    }
    replaceState(t, r, i) {
      this._history.replaceState(t, r, i);
    }
    forward() {
      this._history.forward();
    }
    back() {
      this._history.back();
    }
    historyGo(t = 0) {
      this._history.go(t);
    }
    getState() {
      return this._history.state;
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵprov = x({
        token: e,
        factory: () => new e(),
        providedIn: "platform",
      });
    }
  }
  return e;
})();
function Gu(e, n) {
  if (e.length == 0) return n;
  if (n.length == 0) return e;
  let t = 0;
  return (
    e.endsWith("/") && t++,
    n.startsWith("/") && t++,
    t == 2 ? e + n.substring(1) : t == 1 ? e + n : e + "/" + n
  );
}
function Ng(e) {
  let n = e.match(/#|\?|$/),
    t = (n && n.index) || e.length,
    r = t - (e[t - 1] === "/" ? 1 : 0);
  return e.slice(0, r) + e.slice(t);
}
function Qt(e) {
  return e && e[0] !== "?" ? "?" + e : e;
}
var Dn = (() => {
    class e {
      historyGo(t) {
        throw new Error("");
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: () => D(Ug), providedIn: "root" });
      }
    }
    return e;
  })(),
  Hg = new P(""),
  Ug = (() => {
    class e extends Dn {
      constructor(t, r) {
        (super(),
          (this._platformLocation = t),
          (this._removeListenerFns = []),
          (this._baseHref =
            r ??
            this._platformLocation.getBaseHrefFromDOM() ??
            D($e).location?.origin ??
            ""));
      }
      ngOnDestroy() {
        for (; this._removeListenerFns.length; )
          this._removeListenerFns.pop()();
      }
      onPopState(t) {
        this._removeListenerFns.push(
          this._platformLocation.onPopState(t),
          this._platformLocation.onHashChange(t),
        );
      }
      getBaseHref() {
        return this._baseHref;
      }
      prepareExternalUrl(t) {
        return Gu(this._baseHref, t);
      }
      path(t = !1) {
        let r =
            this._platformLocation.pathname + Qt(this._platformLocation.search),
          i = this._platformLocation.hash;
        return i && t ? `${r}${i}` : r;
      }
      pushState(t, r, i, o) {
        let s = this.prepareExternalUrl(i + Qt(o));
        this._platformLocation.pushState(t, r, s);
      }
      replaceState(t, r, i, o) {
        let s = this.prepareExternalUrl(i + Qt(o));
        this._platformLocation.replaceState(t, r, s);
      }
      forward() {
        this._platformLocation.forward();
      }
      back() {
        this._platformLocation.back();
      }
      getState() {
        return this._platformLocation.getState();
      }
      historyGo(t = 0) {
        this._platformLocation.historyGo?.(t);
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(B(qu), B(Hg, 8));
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })(),
  zg = (() => {
    class e extends Dn {
      constructor(t, r) {
        (super(),
          (this._platformLocation = t),
          (this._baseHref = ""),
          (this._removeListenerFns = []),
          r != null && (this._baseHref = r));
      }
      ngOnDestroy() {
        for (; this._removeListenerFns.length; )
          this._removeListenerFns.pop()();
      }
      onPopState(t) {
        this._removeListenerFns.push(
          this._platformLocation.onPopState(t),
          this._platformLocation.onHashChange(t),
        );
      }
      getBaseHref() {
        return this._baseHref;
      }
      path(t = !1) {
        let r = this._platformLocation.hash ?? "#";
        return r.length > 0 ? r.substring(1) : r;
      }
      prepareExternalUrl(t) {
        let r = Gu(this._baseHref, t);
        return r.length > 0 ? "#" + r : r;
      }
      pushState(t, r, i, o) {
        let s = this.prepareExternalUrl(i + Qt(o));
        (s.length == 0 && (s = this._platformLocation.pathname),
          this._platformLocation.pushState(t, r, s));
      }
      replaceState(t, r, i, o) {
        let s = this.prepareExternalUrl(i + Qt(o));
        (s.length == 0 && (s = this._platformLocation.pathname),
          this._platformLocation.replaceState(t, r, s));
      }
      forward() {
        this._platformLocation.forward();
      }
      back() {
        this._platformLocation.back();
      }
      getState() {
        return this._platformLocation.getState();
      }
      historyGo(t = 0) {
        this._platformLocation.historyGo?.(t);
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(B(qu), B(Hg, 8));
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac });
      }
    }
    return e;
  })(),
  pe = (() => {
    class e {
      constructor(t) {
        ((this._subject = new Ce()),
          (this._urlChangeListeners = []),
          (this._urlChangeSubscription = null),
          (this._locationStrategy = t));
        let r = this._locationStrategy.getBaseHref();
        ((this._basePath = Ew(Ng(kg(r)))),
          this._locationStrategy.onPopState((i) => {
            this._subject.emit({
              url: this.path(!0),
              pop: !0,
              state: i.state,
              type: i.type,
            });
          }));
      }
      ngOnDestroy() {
        (this._urlChangeSubscription?.unsubscribe(),
          (this._urlChangeListeners = []));
      }
      path(t = !1) {
        return this.normalize(this._locationStrategy.path(t));
      }
      getState() {
        return this._locationStrategy.getState();
      }
      isCurrentPathEqualTo(t, r = "") {
        return this.path() == this.normalize(t + Qt(r));
      }
      normalize(t) {
        return e.stripTrailingSlash(_w(this._basePath, kg(t)));
      }
      prepareExternalUrl(t) {
        return (
          t && t[0] !== "/" && (t = "/" + t),
          this._locationStrategy.prepareExternalUrl(t)
        );
      }
      go(t, r = "", i = null) {
        (this._locationStrategy.pushState(i, "", t, r),
          this._notifyUrlChangeListeners(
            this.prepareExternalUrl(t + Qt(r)),
            i,
          ));
      }
      replaceState(t, r = "", i = null) {
        (this._locationStrategy.replaceState(i, "", t, r),
          this._notifyUrlChangeListeners(
            this.prepareExternalUrl(t + Qt(r)),
            i,
          ));
      }
      forward() {
        this._locationStrategy.forward();
      }
      back() {
        this._locationStrategy.back();
      }
      historyGo(t = 0) {
        this._locationStrategy.historyGo?.(t);
      }
      onUrlChange(t) {
        return (
          this._urlChangeListeners.push(t),
          (this._urlChangeSubscription ??= this.subscribe((r) => {
            this._notifyUrlChangeListeners(r.url, r.state);
          })),
          () => {
            let r = this._urlChangeListeners.indexOf(t);
            (this._urlChangeListeners.splice(r, 1),
              this._urlChangeListeners.length === 0 &&
                (this._urlChangeSubscription?.unsubscribe(),
                (this._urlChangeSubscription = null)));
          }
        );
      }
      _notifyUrlChangeListeners(t = "", r) {
        this._urlChangeListeners.forEach((i) => i(t, r));
      }
      subscribe(t, r, i) {
        return this._subject.subscribe({ next: t, error: r, complete: i });
      }
      static {
        this.normalizeQueryParams = Qt;
      }
      static {
        this.joinWithSlash = Gu;
      }
      static {
        this.stripTrailingSlash = Ng;
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(B(Dn));
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: () => Cw(), providedIn: "root" });
      }
    }
    return e;
  })();
function Cw() {
  return new pe(B(Dn));
}
function _w(e, n) {
  if (!e || !n.startsWith(e)) return n;
  let t = n.substring(e.length);
  return t === "" || ["/", ";", "?", "#"].includes(t[0]) ? t : n;
}
function kg(e) {
  return e.replace(/\/index.html$/, "");
}
function Ew(e) {
  if (new RegExp("^(https?:)?//").test(e)) {
    let [, t] = e.split(/\/\/[^\/]+/);
    return t;
  }
  return e;
}
var qg = {
    ADP: [void 0, void 0, 0],
    AFN: [void 0, "\u060B", 0],
    ALL: [void 0, void 0, 0],
    AMD: [void 0, "\u058F", 2],
    AOA: [void 0, "Kz"],
    ARS: [void 0, "$"],
    AUD: ["A$", "$"],
    AZN: [void 0, "\u20BC"],
    BAM: [void 0, "KM"],
    BBD: [void 0, "$"],
    BDT: [void 0, "\u09F3"],
    BHD: [void 0, void 0, 3],
    BIF: [void 0, void 0, 0],
    BMD: [void 0, "$"],
    BND: [void 0, "$"],
    BOB: [void 0, "Bs"],
    BRL: ["R$"],
    BSD: [void 0, "$"],
    BWP: [void 0, "P"],
    BYN: [void 0, void 0, 2],
    BYR: [void 0, void 0, 0],
    BZD: [void 0, "$"],
    CAD: ["CA$", "$", 2],
    CHF: [void 0, void 0, 2],
    CLF: [void 0, void 0, 4],
    CLP: [void 0, "$", 0],
    CNY: ["CN\xA5", "\xA5"],
    COP: [void 0, "$", 2],
    CRC: [void 0, "\u20A1", 2],
    CUC: [void 0, "$"],
    CUP: [void 0, "$"],
    CZK: [void 0, "K\u010D", 2],
    DJF: [void 0, void 0, 0],
    DKK: [void 0, "kr", 2],
    DOP: [void 0, "$"],
    EGP: [void 0, "E\xA3"],
    ESP: [void 0, "\u20A7", 0],
    EUR: ["\u20AC"],
    FJD: [void 0, "$"],
    FKP: [void 0, "\xA3"],
    GBP: ["\xA3"],
    GEL: [void 0, "\u20BE"],
    GHS: [void 0, "GH\u20B5"],
    GIP: [void 0, "\xA3"],
    GNF: [void 0, "FG", 0],
    GTQ: [void 0, "Q"],
    GYD: [void 0, "$", 2],
    HKD: ["HK$", "$"],
    HNL: [void 0, "L"],
    HRK: [void 0, "kn"],
    HUF: [void 0, "Ft", 2],
    IDR: [void 0, "Rp", 2],
    ILS: ["\u20AA"],
    INR: ["\u20B9"],
    IQD: [void 0, void 0, 0],
    IRR: [void 0, void 0, 0],
    ISK: [void 0, "kr", 0],
    ITL: [void 0, void 0, 0],
    JMD: [void 0, "$"],
    JOD: [void 0, void 0, 3],
    JPY: ["\xA5", void 0, 0],
    KHR: [void 0, "\u17DB"],
    KMF: [void 0, "CF", 0],
    KPW: [void 0, "\u20A9", 0],
    KRW: ["\u20A9", void 0, 0],
    KWD: [void 0, void 0, 3],
    KYD: [void 0, "$"],
    KZT: [void 0, "\u20B8"],
    LAK: [void 0, "\u20AD", 0],
    LBP: [void 0, "L\xA3", 0],
    LKR: [void 0, "Rs"],
    LRD: [void 0, "$"],
    LTL: [void 0, "Lt"],
    LUF: [void 0, void 0, 0],
    LVL: [void 0, "Ls"],
    LYD: [void 0, void 0, 3],
    MGA: [void 0, "Ar", 0],
    MGF: [void 0, void 0, 0],
    MMK: [void 0, "K", 0],
    MNT: [void 0, "\u20AE", 2],
    MRO: [void 0, void 0, 0],
    MUR: [void 0, "Rs", 2],
    MXN: ["MX$", "$"],
    MYR: [void 0, "RM"],
    NAD: [void 0, "$"],
    NGN: [void 0, "\u20A6"],
    NIO: [void 0, "C$"],
    NOK: [void 0, "kr", 2],
    NPR: [void 0, "Rs"],
    NZD: ["NZ$", "$"],
    OMR: [void 0, void 0, 3],
    PHP: ["\u20B1"],
    PKR: [void 0, "Rs", 2],
    PLN: [void 0, "z\u0142"],
    PYG: [void 0, "\u20B2", 0],
    RON: [void 0, "lei"],
    RSD: [void 0, void 0, 0],
    RUB: [void 0, "\u20BD"],
    RWF: [void 0, "RF", 0],
    SBD: [void 0, "$"],
    SEK: [void 0, "kr", 2],
    SGD: [void 0, "$"],
    SHP: [void 0, "\xA3"],
    SLE: [void 0, void 0, 2],
    SLL: [void 0, void 0, 0],
    SOS: [void 0, void 0, 0],
    SRD: [void 0, "$"],
    SSP: [void 0, "\xA3"],
    STD: [void 0, void 0, 0],
    STN: [void 0, "Db"],
    SYP: [void 0, "\xA3", 0],
    THB: [void 0, "\u0E3F"],
    TMM: [void 0, void 0, 0],
    TND: [void 0, void 0, 3],
    TOP: [void 0, "T$"],
    TRL: [void 0, void 0, 0],
    TRY: [void 0, "\u20BA"],
    TTD: [void 0, "$"],
    TWD: ["NT$", "$", 2],
    TZS: [void 0, void 0, 2],
    UAH: [void 0, "\u20B4"],
    UGX: [void 0, void 0, 0],
    USD: ["$"],
    UYI: [void 0, void 0, 0],
    UYU: [void 0, "$"],
    UYW: [void 0, void 0, 4],
    UZS: [void 0, void 0, 2],
    VEF: [void 0, "Bs", 2],
    VND: ["\u20AB", void 0, 0],
    VUV: [void 0, void 0, 0],
    XAF: ["FCFA", void 0, 0],
    XCD: ["EC$", "$"],
    XOF: ["F\u202FCFA", void 0, 0],
    XPF: ["CFPF", void 0, 0],
    XXX: ["\xA4"],
    YER: [void 0, void 0, 0],
    ZAR: [void 0, "R"],
    ZMK: [void 0, void 0, 0],
    ZMW: [void 0, "ZK"],
    ZWD: [void 0, void 0, 0],
  },
  Gg = (function (e) {
    return (
      (e[(e.Decimal = 0)] = "Decimal"),
      (e[(e.Percent = 1)] = "Percent"),
      (e[(e.Currency = 2)] = "Currency"),
      (e[(e.Scientific = 3)] = "Scientific"),
      e
    );
  })(Gg || {});
var Zt = {
  Decimal: 0,
  Group: 1,
  List: 2,
  PercentSign: 3,
  PlusSign: 4,
  MinusSign: 5,
  Exponential: 6,
  SuperscriptingExponent: 7,
  PerMille: 8,
  Infinity: 9,
  NaN: 10,
  TimeSeparator: 11,
  CurrencyDecimal: 12,
  CurrencyGroup: 13,
};
function Ui(e, n) {
  let t = oa(e),
    r = t[zt.NumberSymbols][n];
  if (typeof r > "u") {
    if (n === Zt.CurrencyDecimal) return t[zt.NumberSymbols][Zt.Decimal];
    if (n === Zt.CurrencyGroup) return t[zt.NumberSymbols][Zt.Group];
  }
  return r;
}
function bw(e, n) {
  return oa(e)[zt.NumberFormats][n];
}
function Dw(e) {
  return oa(e)[zt.Currencies];
}
function ww(e, n, t = "en") {
  let r = Dw(t)[e] || qg[e] || [],
    i = r[1];
  return n === "narrow" && typeof i == "string" ? i : r[0] || e;
}
var Sw = 2;
function Mw(e) {
  let n,
    t = qg[e];
  return (t && (n = t[2]), typeof n == "number" ? n : Sw);
}
var Iw = /^(\d+)?\.((\d+)(-(\d+))?)?$/,
  Fg = 22,
  da = ".",
  zi = "0",
  xw = ";",
  Aw = ",",
  Lu = "#",
  Rg = "\xA4";
function Tw(e, n, t, r, i, o, s = !1) {
  let a = "",
    c = !1;
  if (!isFinite(e)) a = Ui(t, Zt.Infinity);
  else {
    let l = kw(e);
    s && (l = Nw(l));
    let u = n.minInt,
      d = n.minFrac,
      g = n.maxFrac;
    if (o) {
      let H = o.match(Iw);
      if (H === null) throw new Error(`${o} is not a valid digit info`);
      let Y = H[1],
        J = H[3],
        Fe = H[5];
      (Y != null && (u = Vu(Y)),
        J != null && (d = Vu(J)),
        Fe != null ? (g = Vu(Fe)) : J != null && d > g && (g = d));
    }
    Fw(l, d, g);
    let m = l.digits,
      y = l.integerLen,
      C = l.exponent,
      I = [];
    for (c = m.every((H) => !H); y < u; y++) m.unshift(0);
    for (; y < 0; y++) m.unshift(0);
    y > 0 ? (I = m.splice(y, m.length)) : ((I = m), (m = [0]));
    let A = [];
    for (
      m.length >= n.lgSize && A.unshift(m.splice(-n.lgSize, m.length).join(""));
      m.length > n.gSize;
    )
      A.unshift(m.splice(-n.gSize, m.length).join(""));
    (m.length && A.unshift(m.join("")),
      (a = A.join(Ui(t, r))),
      I.length && (a += Ui(t, i) + I.join("")),
      C && (a += Ui(t, Zt.Exponential) + "+" + C));
  }
  return (
    e < 0 && !c ? (a = n.negPre + a + n.negSuf) : (a = n.posPre + a + n.posSuf),
    a
  );
}
function Ow(e, n, t, r, i) {
  let o = bw(n, Gg.Currency),
    s = Pw(o, Ui(n, Zt.MinusSign));
  return (
    (s.minFrac = Mw(r)),
    (s.maxFrac = s.minFrac),
    Tw(e, s, n, Zt.CurrencyGroup, Zt.CurrencyDecimal, i)
      .replace(Rg, t)
      .replace(Rg, "")
      .trim()
  );
}
function Pw(e, n = "-") {
  let t = {
      minInt: 1,
      minFrac: 0,
      maxFrac: 0,
      posPre: "",
      posSuf: "",
      negPre: "",
      negSuf: "",
      gSize: 0,
      lgSize: 0,
    },
    r = e.split(xw),
    i = r[0],
    o = r[1],
    s =
      i.indexOf(da) !== -1
        ? i.split(da)
        : [
            i.substring(0, i.lastIndexOf(zi) + 1),
            i.substring(i.lastIndexOf(zi) + 1),
          ],
    a = s[0],
    c = s[1] || "";
  t.posPre = a.substring(0, a.indexOf(Lu));
  for (let u = 0; u < c.length; u++) {
    let d = c.charAt(u);
    d === zi
      ? (t.minFrac = t.maxFrac = u + 1)
      : d === Lu
        ? (t.maxFrac = u + 1)
        : (t.posSuf += d);
  }
  let l = a.split(Aw);
  if (
    ((t.gSize = l[1] ? l[1].length : 0),
    (t.lgSize = l[2] || l[1] ? (l[2] || l[1]).length : 0),
    o)
  ) {
    let u = i.length - t.posPre.length - t.posSuf.length,
      d = o.indexOf(Lu);
    ((t.negPre = o.substring(0, d).replace(/'/g, "")),
      (t.negSuf = o.slice(d + u).replace(/'/g, "")));
  } else ((t.negPre = n + t.posPre), (t.negSuf = t.posSuf));
  return t;
}
function Nw(e) {
  if (e.digits[0] === 0) return e;
  let n = e.digits.length - e.integerLen;
  return (
    e.exponent
      ? (e.exponent += 2)
      : (n === 0 ? e.digits.push(0, 0) : n === 1 && e.digits.push(0),
        (e.integerLen += 2)),
    e
  );
}
function kw(e) {
  let n = Math.abs(e) + "",
    t = 0,
    r,
    i,
    o,
    s,
    a;
  for (
    (i = n.indexOf(da)) > -1 && (n = n.replace(da, "")),
      (o = n.search(/e/i)) > 0
        ? (i < 0 && (i = o), (i += +n.slice(o + 1)), (n = n.substring(0, o)))
        : i < 0 && (i = n.length),
      o = 0;
    n.charAt(o) === zi;
    o++
  );
  if (o === (a = n.length)) ((r = [0]), (i = 1));
  else {
    for (a--; n.charAt(a) === zi; ) a--;
    for (i -= o, r = [], s = 0; o <= a; o++, s++) r[s] = Number(n.charAt(o));
  }
  return (
    i > Fg && ((r = r.splice(0, Fg - 1)), (t = i - 1), (i = 1)),
    { digits: r, exponent: t, integerLen: i }
  );
}
function Fw(e, n, t) {
  if (n > t)
    throw new Error(
      `The minimum number of digits after fraction (${n}) is higher than the maximum (${t}).`,
    );
  let r = e.digits,
    i = r.length - e.integerLen,
    o = Math.min(Math.max(n, i), t),
    s = o + e.integerLen,
    a = r[s];
  if (s > 0) {
    r.splice(Math.max(e.integerLen, s));
    for (let d = s; d < r.length; d++) r[d] = 0;
  } else {
    ((i = Math.max(0, i)),
      (e.integerLen = 1),
      (r.length = Math.max(1, (s = o + 1))),
      (r[0] = 0));
    for (let d = 1; d < s; d++) r[d] = 0;
  }
  if (a >= 5)
    if (s - 1 < 0) {
      for (let d = 0; d > s; d--) (r.unshift(0), e.integerLen++);
      (r.unshift(1), e.integerLen++);
    } else r[s - 1]++;
  for (; i < Math.max(0, o); i++) r.push(0);
  let c = o !== 0,
    l = n + e.integerLen,
    u = r.reduceRight(function (d, g, m, y) {
      return (
        (g = g + d),
        (y[m] = g < 10 ? g : g - 10),
        c && (y[m] === 0 && m >= l ? y.pop() : (c = !1)),
        g >= 10 ? 1 : 0
      );
    }, 0);
  u && (r.unshift(u), e.integerLen++);
}
function Vu(e) {
  let n = parseInt(e);
  if (isNaN(n)) throw new Error("Invalid integer literal when parsing " + e);
  return n;
}
function Wg(e, n, t) {
  return vg(e, n, t);
}
function Kg(e, n) {
  n = encodeURIComponent(n);
  for (let t of e.split(";")) {
    let r = t.indexOf("="),
      [i, o] = r == -1 ? [t, ""] : [t.slice(0, r), t.slice(r + 1)];
    if (i.trim() === n) return decodeURIComponent(o);
  }
  return null;
}
var ju = /\s+/,
  Lg = [],
  Jr = (() => {
    class e {
      constructor(t, r) {
        ((this._ngEl = t),
          (this._renderer = r),
          (this.initialClasses = Lg),
          (this.stateMap = new Map()));
      }
      set klass(t) {
        this.initialClasses = t != null ? t.trim().split(ju) : Lg;
      }
      set ngClass(t) {
        this.rawClass = typeof t == "string" ? t.trim().split(ju) : t;
      }
      ngDoCheck() {
        for (let r of this.initialClasses) this._updateState(r, !0);
        let t = this.rawClass;
        if (Array.isArray(t) || t instanceof Set)
          for (let r of t) this._updateState(r, !0);
        else if (t != null)
          for (let r of Object.keys(t)) this._updateState(r, !!t[r]);
        this._applyStateDiff();
      }
      _updateState(t, r) {
        let i = this.stateMap.get(t);
        i !== void 0
          ? (i.enabled !== r && ((i.changed = !0), (i.enabled = r)),
            (i.touched = !0))
          : this.stateMap.set(t, { enabled: r, changed: !0, touched: !0 });
      }
      _applyStateDiff() {
        for (let t of this.stateMap) {
          let r = t[0],
            i = t[1];
          (i.changed
            ? (this._toggleClass(r, i.enabled), (i.changed = !1))
            : i.touched ||
              (i.enabled && this._toggleClass(r, !1), this.stateMap.delete(r)),
            (i.touched = !1));
        }
      }
      _toggleClass(t, r) {
        ((t = t.trim()),
          t.length > 0 &&
            t.split(ju).forEach((i) => {
              r
                ? this._renderer.addClass(this._ngEl.nativeElement, i)
                : this._renderer.removeClass(this._ngEl.nativeElement, i);
            }));
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(E(Be), E(mt));
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [["", "ngClass", ""]],
          inputs: { klass: [0, "class", "klass"], ngClass: "ngClass" },
          standalone: !0,
        });
      }
    }
    return e;
  })();
var Bu = class {
    constructor(n, t, r, i) {
      ((this.$implicit = n),
        (this.ngForOf = t),
        (this.index = r),
        (this.count = i));
    }
    get first() {
      return this.index === 0;
    }
    get last() {
      return this.index === this.count - 1;
    }
    get even() {
      return this.index % 2 === 0;
    }
    get odd() {
      return !this.even;
    }
  },
  At = (() => {
    class e {
      set ngForOf(t) {
        ((this._ngForOf = t), (this._ngForOfDirty = !0));
      }
      set ngForTrackBy(t) {
        this._trackByFn = t;
      }
      get ngForTrackBy() {
        return this._trackByFn;
      }
      constructor(t, r, i) {
        ((this._viewContainer = t),
          (this._template = r),
          (this._differs = i),
          (this._ngForOf = null),
          (this._ngForOfDirty = !0),
          (this._differ = null));
      }
      set ngForTemplate(t) {
        t && (this._template = t);
      }
      ngDoCheck() {
        if (this._ngForOfDirty) {
          this._ngForOfDirty = !1;
          let t = this._ngForOf;
          if (!this._differ && t)
            if (0)
              try {
              } catch {}
            else this._differ = this._differs.find(t).create(this.ngForTrackBy);
        }
        if (this._differ) {
          let t = this._differ.diff(this._ngForOf);
          t && this._applyChanges(t);
        }
      }
      _applyChanges(t) {
        let r = this._viewContainer;
        t.forEachOperation((i, o, s) => {
          if (i.previousIndex == null)
            r.createEmbeddedView(
              this._template,
              new Bu(i.item, this._ngForOf, -1, -1),
              s === null ? void 0 : s,
            );
          else if (s == null) r.remove(o === null ? void 0 : o);
          else if (o !== null) {
            let a = r.get(o);
            (r.move(a, s), Vg(a, i));
          }
        });
        for (let i = 0, o = r.length; i < o; i++) {
          let a = r.get(i).context;
          ((a.index = i), (a.count = o), (a.ngForOf = this._ngForOf));
        }
        t.forEachIdentityChange((i) => {
          let o = r.get(i.currentIndex);
          Vg(o, i);
        });
      }
      static ngTemplateContextGuard(t, r) {
        return !0;
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(E(vn), E(qn), E(Ru));
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [["", "ngFor", "", "ngForOf", ""]],
          inputs: {
            ngForOf: "ngForOf",
            ngForTrackBy: "ngForTrackBy",
            ngForTemplate: "ngForTemplate",
          },
          standalone: !0,
        });
      }
    }
    return e;
  })();
function Vg(e, n) {
  e.context.$implicit = n.item;
}
var Tt = (() => {
    class e {
      constructor(t, r) {
        ((this._viewContainer = t),
          (this._context = new $u()),
          (this._thenTemplateRef = null),
          (this._elseTemplateRef = null),
          (this._thenViewRef = null),
          (this._elseViewRef = null),
          (this._thenTemplateRef = r));
      }
      set ngIf(t) {
        ((this._context.$implicit = this._context.ngIf = t),
          this._updateView());
      }
      set ngIfThen(t) {
        (jg("ngIfThen", t),
          (this._thenTemplateRef = t),
          (this._thenViewRef = null),
          this._updateView());
      }
      set ngIfElse(t) {
        (jg("ngIfElse", t),
          (this._elseTemplateRef = t),
          (this._elseViewRef = null),
          this._updateView());
      }
      _updateView() {
        this._context.$implicit
          ? this._thenViewRef ||
            (this._viewContainer.clear(),
            (this._elseViewRef = null),
            this._thenTemplateRef &&
              (this._thenViewRef = this._viewContainer.createEmbeddedView(
                this._thenTemplateRef,
                this._context,
              )))
          : this._elseViewRef ||
            (this._viewContainer.clear(),
            (this._thenViewRef = null),
            this._elseTemplateRef &&
              (this._elseViewRef = this._viewContainer.createEmbeddedView(
                this._elseTemplateRef,
                this._context,
              )));
      }
      static ngTemplateContextGuard(t, r) {
        return !0;
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(E(vn), E(qn));
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [["", "ngIf", ""]],
          inputs: { ngIf: "ngIf", ngIfThen: "ngIfThen", ngIfElse: "ngIfElse" },
          standalone: !0,
        });
      }
    }
    return e;
  })(),
  $u = class {
    constructor() {
      ((this.$implicit = null), (this.ngIf = null));
    }
  };
function jg(e, n) {
  if (!!!(!n || n.createEmbeddedView))
    throw new Error(`${e} must be a TemplateRef, but received '${je(n)}'.`);
}
function Qg(e, n) {
  return new _(2100, !1);
}
var Rw =
    /(?:[0-9A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CA\uA7D0\uA7D1\uA7D3\uA7D5-\uA7D9\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDE80-\uDEA9\uDEB0\uDEB1\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDEE0-\uDEF2\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDE40-\uDE7F\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDD00-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD50-\uDD52\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E]|\uD838[\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF38\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A])\S*/g,
  Zg = (() => {
    class e {
      transform(t) {
        if (t == null) return null;
        if (typeof t != "string") throw Qg(e, t);
        return t.replace(
          Rw,
          (r) => r[0].toUpperCase() + r.slice(1).toLowerCase(),
        );
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵpipe = Gl({
          name: "titlecase",
          type: e,
          pure: !0,
          standalone: !0,
        });
      }
    }
    return e;
  })();
var Xr = (() => {
  class e {
    constructor(t, r = "USD") {
      ((this._locale = t), (this._defaultCurrencyCode = r));
    }
    transform(t, r = this._defaultCurrencyCode, i = "symbol", o, s) {
      if (!Lw(t)) return null;
      ((s ||= this._locale),
        typeof i == "boolean" && (i = i ? "symbol" : "code"));
      let a = r || this._defaultCurrencyCode;
      i !== "code" &&
        (i === "symbol" || i === "symbol-narrow"
          ? (a = ww(a, i === "symbol" ? "wide" : "narrow", s))
          : (a = i));
      try {
        let c = Vw(t);
        return Ow(c, s, a, r, o);
      } catch (c) {
        throw Qg(e, c.message);
      }
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(Yr, 16), E(Tg, 16));
      };
    }
    static {
      this.ɵpipe = Gl({ name: "currency", type: e, pure: !0, standalone: !0 });
    }
  }
  return e;
})();
function Lw(e) {
  return !(e == null || e === "" || e !== e);
}
function Vw(e) {
  if (typeof e == "string" && !isNaN(Number(e) - parseFloat(e)))
    return Number(e);
  if (typeof e != "number") throw new Error(`${e} is not a number`);
  return e;
}
var Wu = "browser",
  jw = "server";
function Bw(e) {
  return e === Wu;
}
function Ku(e) {
  return e === jw;
}
var Yg = (() => {
    class e {
      static {
        this.ɵprov = x({
          token: e,
          providedIn: "root",
          factory: () => (Bw(D(Xn)) ? new Hu(D($e), window) : new Uu()),
        });
      }
    }
    return e;
  })(),
  Hu = class {
    constructor(n, t) {
      ((this.document = n), (this.window = t), (this.offset = () => [0, 0]));
    }
    setOffset(n) {
      Array.isArray(n) ? (this.offset = () => n) : (this.offset = n);
    }
    getScrollPosition() {
      return [this.window.scrollX, this.window.scrollY];
    }
    scrollToPosition(n) {
      this.window.scrollTo(n[0], n[1]);
    }
    scrollToAnchor(n) {
      let t = $w(this.document, n);
      t && (this.scrollToElement(t), t.focus());
    }
    setHistoryScrollRestoration(n) {
      this.window.history.scrollRestoration = n;
    }
    scrollToElement(n) {
      let t = n.getBoundingClientRect(),
        r = t.left + this.window.pageXOffset,
        i = t.top + this.window.pageYOffset,
        o = this.offset();
      this.window.scrollTo(r - o[0], i - o[1]);
    }
  };
function $w(e, n) {
  let t = e.getElementById(n) || e.getElementsByName(n)[0];
  if (t) return t;
  if (
    typeof e.createTreeWalker == "function" &&
    e.body &&
    typeof e.body.attachShadow == "function"
  ) {
    let r = e.createTreeWalker(e.body, NodeFilter.SHOW_ELEMENT),
      i = r.currentNode;
    for (; i; ) {
      let o = i.shadowRoot;
      if (o) {
        let s = o.getElementById(n) || o.querySelector(`[name="${n}"]`);
        if (s) return s;
      }
      i = r.nextNode();
    }
  }
  return null;
}
var Uu = class {
    setOffset(n) {}
    getScrollPosition() {
      return [0, 0];
    }
    scrollToPosition(n) {}
    scrollToAnchor(n) {}
    setHistoryScrollRestoration(n) {}
  },
  fa = class {};
var Yu = class extends ua {
    constructor() {
      (super(...arguments), (this.supportsDOMEvents = !0));
    }
  },
  Ju = class e extends Yu {
    static makeCurrent() {
      $g(new e());
    }
    onAndCancel(n, t, r) {
      return (
        n.addEventListener(t, r),
        () => {
          n.removeEventListener(t, r);
        }
      );
    }
    dispatchEvent(n, t) {
      n.dispatchEvent(t);
    }
    remove(n) {
      n.remove();
    }
    createElement(n, t) {
      return ((t = t || this.getDefaultDocument()), t.createElement(n));
    }
    createHtmlDocument() {
      return document.implementation.createHTMLDocument("fakeTitle");
    }
    getDefaultDocument() {
      return document;
    }
    isElementNode(n) {
      return n.nodeType === Node.ELEMENT_NODE;
    }
    isShadowRoot(n) {
      return n instanceof DocumentFragment;
    }
    getGlobalEventTarget(n, t) {
      return t === "window"
        ? window
        : t === "document"
          ? n
          : t === "body"
            ? n.body
            : null;
    }
    getBaseHref(n) {
      let t = Hw();
      return t == null ? null : Uw(t);
    }
    resetBaseElement() {
      qi = null;
    }
    getUserAgent() {
      return window.navigator.userAgent;
    }
    getCookie(n) {
      return Kg(document.cookie, n);
    }
  },
  qi = null;
function Hw() {
  return (
    (qi = qi || document.querySelector("base")),
    qi ? qi.getAttribute("href") : null
  );
}
function Uw(e) {
  return new URL(e, document.baseURI).pathname;
}
var zw = (() => {
    class e {
      build() {
        return new XMLHttpRequest();
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac });
      }
    }
    return e;
  })(),
  Xu = new P(""),
  e0 = (() => {
    class e {
      constructor(t, r) {
        ((this._zone = r),
          (this._eventNameToPlugin = new Map()),
          t.forEach((i) => {
            i.manager = this;
          }),
          (this._plugins = t.slice().reverse()));
      }
      addEventListener(t, r, i) {
        return this._findPluginFor(r).addEventListener(t, r, i);
      }
      getZone() {
        return this._zone;
      }
      _findPluginFor(t) {
        let r = this._eventNameToPlugin.get(t);
        if (r) return r;
        if (((r = this._plugins.find((o) => o.supports(t))), !r))
          throw new _(5101, !1);
        return (this._eventNameToPlugin.set(t, r), r);
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(B(Xu), B(ye));
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac });
      }
    }
    return e;
  })(),
  ha = class {
    constructor(n) {
      this._doc = n;
    }
  },
  Qu = "ng-app-id",
  t0 = (() => {
    class e {
      constructor(t, r, i, o = {}) {
        ((this.doc = t),
          (this.appId = r),
          (this.nonce = i),
          (this.platformId = o),
          (this.styleRef = new Map()),
          (this.hostNodes = new Set()),
          (this.styleNodesInDOM = this.collectServerRenderedStyles()),
          (this.platformIsServer = Ku(o)),
          this.resetHostNodes());
      }
      addStyles(t) {
        for (let r of t)
          this.changeUsageCount(r, 1) === 1 && this.onStyleAdded(r);
      }
      removeStyles(t) {
        for (let r of t)
          this.changeUsageCount(r, -1) <= 0 && this.onStyleRemoved(r);
      }
      ngOnDestroy() {
        let t = this.styleNodesInDOM;
        t && (t.forEach((r) => r.remove()), t.clear());
        for (let r of this.getAllStyles()) this.onStyleRemoved(r);
        this.resetHostNodes();
      }
      addHost(t) {
        this.hostNodes.add(t);
        for (let r of this.getAllStyles()) this.addStyleToHost(t, r);
      }
      removeHost(t) {
        this.hostNodes.delete(t);
      }
      getAllStyles() {
        return this.styleRef.keys();
      }
      onStyleAdded(t) {
        for (let r of this.hostNodes) this.addStyleToHost(r, t);
      }
      onStyleRemoved(t) {
        let r = this.styleRef;
        (r.get(t)?.elements?.forEach((i) => i.remove()), r.delete(t));
      }
      collectServerRenderedStyles() {
        let t = this.doc.head?.querySelectorAll(`style[${Qu}="${this.appId}"]`);
        if (t?.length) {
          let r = new Map();
          return (
            t.forEach((i) => {
              i.textContent != null && r.set(i.textContent, i);
            }),
            r
          );
        }
        return null;
      }
      changeUsageCount(t, r) {
        let i = this.styleRef;
        if (i.has(t)) {
          let o = i.get(t);
          return ((o.usage += r), o.usage);
        }
        return (i.set(t, { usage: r, elements: [] }), r);
      }
      getStyleElement(t, r) {
        let i = this.styleNodesInDOM,
          o = i?.get(r);
        if (o?.parentNode === t) return (i.delete(r), o.removeAttribute(Qu), o);
        {
          let s = this.doc.createElement("style");
          return (
            this.nonce && s.setAttribute("nonce", this.nonce),
            (s.textContent = r),
            this.platformIsServer && s.setAttribute(Qu, this.appId),
            t.appendChild(s),
            s
          );
        }
      }
      addStyleToHost(t, r) {
        let i = this.getStyleElement(t, r),
          o = this.styleRef,
          s = o.get(r)?.elements;
        s ? s.push(i) : o.set(r, { elements: [i], usage: 1 });
      }
      resetHostNodes() {
        let t = this.hostNodes;
        (t.clear(), t.add(this.doc.head));
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(B($e), B(cu), B(du, 8), B(Xn));
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac });
      }
    }
    return e;
  })(),
  Zu = {
    svg: "http://www.w3.org/2000/svg",
    xhtml: "http://www.w3.org/1999/xhtml",
    xlink: "http://www.w3.org/1999/xlink",
    xml: "http://www.w3.org/XML/1998/namespace",
    xmlns: "http://www.w3.org/2000/xmlns/",
    math: "http://www.w3.org/1998/Math/MathML",
  },
  td = /%COMP%/g,
  n0 = "%COMP%",
  qw = `_nghost-${n0}`,
  Gw = `_ngcontent-${n0}`,
  Ww = !0,
  Kw = new P("", { providedIn: "root", factory: () => Ww });
function Qw(e) {
  return Gw.replace(td, e);
}
function Zw(e) {
  return qw.replace(td, e);
}
function r0(e, n) {
  return n.map((t) => t.replace(td, e));
}
var pa = (() => {
    class e {
      constructor(t, r, i, o, s, a, c, l = null) {
        ((this.eventManager = t),
          (this.sharedStylesHost = r),
          (this.appId = i),
          (this.removeStylesOnCompDestroy = o),
          (this.doc = s),
          (this.platformId = a),
          (this.ngZone = c),
          (this.nonce = l),
          (this.rendererByCompId = new Map()),
          (this.platformIsServer = Ku(a)),
          (this.defaultRenderer = new Gi(t, s, c, this.platformIsServer)));
      }
      createRenderer(t, r) {
        if (!t || !r) return this.defaultRenderer;
        this.platformIsServer &&
          r.encapsulation === Dt.ShadowDom &&
          (r = z(b({}, r), { encapsulation: Dt.Emulated }));
        let i = this.getOrCreateRenderer(t, r);
        return (
          i instanceof ma
            ? i.applyToHost(t)
            : i instanceof Wi && i.applyStyles(),
          i
        );
      }
      getOrCreateRenderer(t, r) {
        let i = this.rendererByCompId,
          o = i.get(r.id);
        if (!o) {
          let s = this.doc,
            a = this.ngZone,
            c = this.eventManager,
            l = this.sharedStylesHost,
            u = this.removeStylesOnCompDestroy,
            d = this.platformIsServer;
          switch (r.encapsulation) {
            case Dt.Emulated:
              o = new ma(c, l, r, this.appId, u, s, a, d);
              break;
            case Dt.ShadowDom:
              return new ed(c, l, t, r, s, a, this.nonce, d);
            default:
              o = new Wi(c, l, r, u, s, a, d);
              break;
          }
          i.set(r.id, o);
        }
        return o;
      }
      ngOnDestroy() {
        this.rendererByCompId.clear();
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(
            B(e0),
            B(t0),
            B(cu),
            B(Kw),
            B($e),
            B(Xn),
            B(ye),
            B(du),
          );
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac });
      }
    }
    return e;
  })(),
  Gi = class {
    constructor(n, t, r, i) {
      ((this.eventManager = n),
        (this.doc = t),
        (this.ngZone = r),
        (this.platformIsServer = i),
        (this.data = Object.create(null)),
        (this.throwOnSyntheticProps = !0),
        (this.destroyNode = null));
    }
    destroy() {}
    createElement(n, t) {
      return t
        ? this.doc.createElementNS(Zu[t] || t, n)
        : this.doc.createElement(n);
    }
    createComment(n) {
      return this.doc.createComment(n);
    }
    createText(n) {
      return this.doc.createTextNode(n);
    }
    appendChild(n, t) {
      (Jg(n) ? n.content : n).appendChild(t);
    }
    insertBefore(n, t, r) {
      n && (Jg(n) ? n.content : n).insertBefore(t, r);
    }
    removeChild(n, t) {
      t.remove();
    }
    selectRootElement(n, t) {
      let r = typeof n == "string" ? this.doc.querySelector(n) : n;
      if (!r) throw new _(-5104, !1);
      return (t || (r.textContent = ""), r);
    }
    parentNode(n) {
      return n.parentNode;
    }
    nextSibling(n) {
      return n.nextSibling;
    }
    setAttribute(n, t, r, i) {
      if (i) {
        t = i + ":" + t;
        let o = Zu[i];
        o ? n.setAttributeNS(o, t, r) : n.setAttribute(t, r);
      } else n.setAttribute(t, r);
    }
    removeAttribute(n, t, r) {
      if (r) {
        let i = Zu[r];
        i ? n.removeAttributeNS(i, t) : n.removeAttribute(`${r}:${t}`);
      } else n.removeAttribute(t);
    }
    addClass(n, t) {
      n.classList.add(t);
    }
    removeClass(n, t) {
      n.classList.remove(t);
    }
    setStyle(n, t, r, i) {
      i & (Ht.DashCase | Ht.Important)
        ? n.style.setProperty(t, r, i & Ht.Important ? "important" : "")
        : (n.style[t] = r);
    }
    removeStyle(n, t, r) {
      r & Ht.DashCase ? n.style.removeProperty(t) : (n.style[t] = "");
    }
    setProperty(n, t, r) {
      n != null && (n[t] = r);
    }
    setValue(n, t) {
      n.nodeValue = t;
    }
    listen(n, t, r) {
      if (
        typeof n == "string" &&
        ((n = Yt().getGlobalEventTarget(this.doc, n)), !n)
      )
        throw new Error(`Unsupported event target ${n} for event ${t}`);
      return this.eventManager.addEventListener(
        n,
        t,
        this.decoratePreventDefault(r),
      );
    }
    decoratePreventDefault(n) {
      return (t) => {
        if (t === "__ngUnwrap__") return n;
        (this.platformIsServer ? this.ngZone.runGuarded(() => n(t)) : n(t)) ===
          !1 && t.preventDefault();
      };
    }
  };
function Jg(e) {
  return e.tagName === "TEMPLATE" && e.content !== void 0;
}
var ed = class extends Gi {
    constructor(n, t, r, i, o, s, a, c) {
      (super(n, o, s, c),
        (this.sharedStylesHost = t),
        (this.hostEl = r),
        (this.shadowRoot = r.attachShadow({ mode: "open" })),
        this.sharedStylesHost.addHost(this.shadowRoot));
      let l = r0(i.id, i.styles);
      for (let u of l) {
        let d = document.createElement("style");
        (a && d.setAttribute("nonce", a),
          (d.textContent = u),
          this.shadowRoot.appendChild(d));
      }
    }
    nodeOrShadowRoot(n) {
      return n === this.hostEl ? this.shadowRoot : n;
    }
    appendChild(n, t) {
      return super.appendChild(this.nodeOrShadowRoot(n), t);
    }
    insertBefore(n, t, r) {
      return super.insertBefore(this.nodeOrShadowRoot(n), t, r);
    }
    removeChild(n, t) {
      return super.removeChild(null, t);
    }
    parentNode(n) {
      return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)));
    }
    destroy() {
      this.sharedStylesHost.removeHost(this.shadowRoot);
    }
  },
  Wi = class extends Gi {
    constructor(n, t, r, i, o, s, a, c) {
      (super(n, o, s, a),
        (this.sharedStylesHost = t),
        (this.removeStylesOnCompDestroy = i),
        (this.styles = c ? r0(c, r.styles) : r.styles));
    }
    applyStyles() {
      this.sharedStylesHost.addStyles(this.styles);
    }
    destroy() {
      this.removeStylesOnCompDestroy &&
        this.sharedStylesHost.removeStyles(this.styles);
    }
  },
  ma = class extends Wi {
    constructor(n, t, r, i, o, s, a, c) {
      let l = i + "-" + r.id;
      (super(n, t, r, o, s, a, c, l),
        (this.contentAttr = Qw(l)),
        (this.hostAttr = Zw(l)));
    }
    applyToHost(n) {
      (this.applyStyles(), this.setAttribute(n, this.hostAttr, ""));
    }
    createElement(n, t) {
      let r = super.createElement(n, t);
      return (super.setAttribute(r, this.contentAttr, ""), r);
    }
  },
  Yw = (() => {
    class e extends ha {
      constructor(t) {
        super(t);
      }
      supports(t) {
        return !0;
      }
      addEventListener(t, r, i) {
        return (
          t.addEventListener(r, i, !1),
          () => this.removeEventListener(t, r, i)
        );
      }
      removeEventListener(t, r, i) {
        return t.removeEventListener(r, i);
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(B($e));
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac });
      }
    }
    return e;
  })(),
  Xg = ["alt", "control", "meta", "shift"],
  Jw = {
    "\b": "Backspace",
    "	": "Tab",
    "\x7F": "Delete",
    "\x1B": "Escape",
    Del: "Delete",
    Esc: "Escape",
    Left: "ArrowLeft",
    Right: "ArrowRight",
    Up: "ArrowUp",
    Down: "ArrowDown",
    Menu: "ContextMenu",
    Scroll: "ScrollLock",
    Win: "OS",
  },
  Xw = {
    alt: (e) => e.altKey,
    control: (e) => e.ctrlKey,
    meta: (e) => e.metaKey,
    shift: (e) => e.shiftKey,
  },
  eS = (() => {
    class e extends ha {
      constructor(t) {
        super(t);
      }
      supports(t) {
        return e.parseEventName(t) != null;
      }
      addEventListener(t, r, i) {
        let o = e.parseEventName(r),
          s = e.eventCallback(o.fullKey, i, this.manager.getZone());
        return this.manager
          .getZone()
          .runOutsideAngular(() => Yt().onAndCancel(t, o.domEventName, s));
      }
      static parseEventName(t) {
        let r = t.toLowerCase().split("."),
          i = r.shift();
        if (r.length === 0 || !(i === "keydown" || i === "keyup")) return null;
        let o = e._normalizeKey(r.pop()),
          s = "",
          a = r.indexOf("code");
        if (
          (a > -1 && (r.splice(a, 1), (s = "code.")),
          Xg.forEach((l) => {
            let u = r.indexOf(l);
            u > -1 && (r.splice(u, 1), (s += l + "."));
          }),
          (s += o),
          r.length != 0 || o.length === 0)
        )
          return null;
        let c = {};
        return ((c.domEventName = i), (c.fullKey = s), c);
      }
      static matchEventFullKeyCode(t, r) {
        let i = Jw[t.key] || t.key,
          o = "";
        return (
          r.indexOf("code.") > -1 && ((i = t.code), (o = "code.")),
          i == null || !i
            ? !1
            : ((i = i.toLowerCase()),
              i === " " ? (i = "space") : i === "." && (i = "dot"),
              Xg.forEach((s) => {
                if (s !== i) {
                  let a = Xw[s];
                  a(t) && (o += s + ".");
                }
              }),
              (o += i),
              o === r)
        );
      }
      static eventCallback(t, r, i) {
        return (o) => {
          e.matchEventFullKeyCode(o, t) && i.runGuarded(() => r(o));
        };
      }
      static _normalizeKey(t) {
        return t === "esc" ? "escape" : t;
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(B($e));
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac });
      }
    }
    return e;
  })();
function i0(e, n, t) {
  return Pg(b({ rootComponent: e, platformRef: t?.platformRef }, tS(n)));
}
function tS(e) {
  return {
    appProviders: [...sS, ...(e?.providers ?? [])],
    platformProviders: oS,
  };
}
function nS() {
  Ju.makeCurrent();
}
function rS() {
  return new $t();
}
function iS() {
  return (Sm(document), document);
}
var oS = [
  { provide: Xn, useValue: Wu },
  { provide: lu, useValue: nS, multi: !0 },
  { provide: $e, useFactory: iS, deps: [] },
];
var sS = [
  { provide: $s, useValue: "root" },
  { provide: $t, useFactory: rS, deps: [] },
  { provide: Xu, useClass: Yw, multi: !0, deps: [$e, ye, Xn] },
  { provide: Xu, useClass: eS, multi: !0, deps: [$e] },
  pa,
  t0,
  e0,
  { provide: pn, useExisting: pa },
  { provide: fa, useClass: zw, deps: [] },
  [],
];
var o0 = (() => {
  class e {
    constructor(t) {
      this._doc = t;
    }
    getTitle() {
      return this._doc.title;
    }
    setTitle(t) {
      this._doc.title = t || "";
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(B($e));
      };
    }
    static {
      this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
    }
  }
  return e;
})();
var $ = "primary",
  co = Symbol("RouteTitle"),
  sd = class {
    constructor(n) {
      this.params = n || {};
    }
    has(n) {
      return Object.prototype.hasOwnProperty.call(this.params, n);
    }
    get(n) {
      if (this.has(n)) {
        let t = this.params[n];
        return Array.isArray(t) ? t[0] : t;
      }
      return null;
    }
    getAll(n) {
      if (this.has(n)) {
        let t = this.params[n];
        return Array.isArray(t) ? t : [t];
      }
      return [];
    }
    get keys() {
      return Object.keys(this.params);
    }
  };
function oi(e) {
  return new sd(e);
}
function cS(e, n, t) {
  let r = t.path.split("/");
  if (
    r.length > e.length ||
    (t.pathMatch === "full" && (n.hasChildren() || r.length < e.length))
  )
    return null;
  let i = {};
  for (let o = 0; o < r.length; o++) {
    let s = r[o],
      a = e[o];
    if (s[0] === ":") i[s.substring(1)] = a;
    else if (s !== a.path) return null;
  }
  return { consumed: e.slice(0, r.length), posParams: i };
}
function lS(e, n) {
  if (e.length !== n.length) return !1;
  for (let t = 0; t < e.length; ++t) if (!Pt(e[t], n[t])) return !1;
  return !0;
}
function Pt(e, n) {
  let t = e ? ad(e) : void 0,
    r = n ? ad(n) : void 0;
  if (!t || !r || t.length != r.length) return !1;
  let i;
  for (let o = 0; o < t.length; o++)
    if (((i = t[o]), !h0(e[i], n[i]))) return !1;
  return !0;
}
function ad(e) {
  return [...Object.keys(e), ...Object.getOwnPropertySymbols(e)];
}
function h0(e, n) {
  if (Array.isArray(e) && Array.isArray(n)) {
    if (e.length !== n.length) return !1;
    let t = [...e].sort(),
      r = [...n].sort();
    return t.every((i, o) => r[o] === i);
  } else return e === n;
}
function p0(e) {
  return e.length > 0 ? e[e.length - 1] : null;
}
function Sn(e) {
  return xc(e) ? e : tr(e) ? ge(Promise.resolve(e)) : F(e);
}
var uS = { exact: g0, subset: y0 },
  m0 = { exact: dS, subset: fS, ignored: () => !0 };
function s0(e, n, t) {
  return (
    uS[t.paths](e.root, n.root, t.matrixParams) &&
    m0[t.queryParams](e.queryParams, n.queryParams) &&
    !(t.fragment === "exact" && e.fragment !== n.fragment)
  );
}
function dS(e, n) {
  return Pt(e, n);
}
function g0(e, n, t) {
  if (
    !or(e.segments, n.segments) ||
    !va(e.segments, n.segments, t) ||
    e.numberOfChildren !== n.numberOfChildren
  )
    return !1;
  for (let r in n.children)
    if (!e.children[r] || !g0(e.children[r], n.children[r], t)) return !1;
  return !0;
}
function fS(e, n) {
  return (
    Object.keys(n).length <= Object.keys(e).length &&
    Object.keys(n).every((t) => h0(e[t], n[t]))
  );
}
function y0(e, n, t) {
  return v0(e, n, n.segments, t);
}
function v0(e, n, t, r) {
  if (e.segments.length > t.length) {
    let i = e.segments.slice(0, t.length);
    return !(!or(i, t) || n.hasChildren() || !va(i, t, r));
  } else if (e.segments.length === t.length) {
    if (!or(e.segments, t) || !va(e.segments, t, r)) return !1;
    for (let i in n.children)
      if (!e.children[i] || !y0(e.children[i], n.children[i], r)) return !1;
    return !0;
  } else {
    let i = t.slice(0, e.segments.length),
      o = t.slice(e.segments.length);
    return !or(e.segments, i) || !va(e.segments, i, r) || !e.children[$]
      ? !1
      : v0(e.children[$], n, o, r);
  }
}
function va(e, n, t) {
  return n.every((r, i) => m0[t](e[i].parameters, r.parameters));
}
var Xt = class {
    constructor(n = new se([], {}), t = {}, r = null) {
      ((this.root = n), (this.queryParams = t), (this.fragment = r));
    }
    get queryParamMap() {
      return (
        (this._queryParamMap ??= oi(this.queryParams)),
        this._queryParamMap
      );
    }
    toString() {
      return mS.serialize(this);
    }
  },
  se = class {
    constructor(n, t) {
      ((this.segments = n),
        (this.children = t),
        (this.parent = null),
        Object.values(t).forEach((r) => (r.parent = this)));
    }
    hasChildren() {
      return this.numberOfChildren > 0;
    }
    get numberOfChildren() {
      return Object.keys(this.children).length;
    }
    toString() {
      return Ca(this);
    }
  },
  ir = class {
    constructor(n, t) {
      ((this.path = n), (this.parameters = t));
    }
    get parameterMap() {
      return ((this._parameterMap ??= oi(this.parameters)), this._parameterMap);
    }
    toString() {
      return _0(this);
    }
  };
function hS(e, n) {
  return or(e, n) && e.every((t, r) => Pt(t.parameters, n[r].parameters));
}
function or(e, n) {
  return e.length !== n.length ? !1 : e.every((t, r) => t.path === n[r].path);
}
function pS(e, n) {
  let t = [];
  return (
    Object.entries(e.children).forEach(([r, i]) => {
      r === $ && (t = t.concat(n(i, r)));
    }),
    Object.entries(e.children).forEach(([r, i]) => {
      r !== $ && (t = t.concat(n(i, r)));
    }),
    t
  );
}
var Pa = (() => {
    class e {
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({
          token: e,
          factory: () => new eo(),
          providedIn: "root",
        });
      }
    }
    return e;
  })(),
  eo = class {
    parse(n) {
      let t = new ld(n);
      return new Xt(
        t.parseRootSegment(),
        t.parseQueryParams(),
        t.parseFragment(),
      );
    }
    serialize(n) {
      let t = `/${Ki(n.root, !0)}`,
        r = vS(n.queryParams),
        i = typeof n.fragment == "string" ? `#${gS(n.fragment)}` : "";
      return `${t}${r}${i}`;
    }
  },
  mS = new eo();
function Ca(e) {
  return e.segments.map((n) => _0(n)).join("/");
}
function Ki(e, n) {
  if (!e.hasChildren()) return Ca(e);
  if (n) {
    let t = e.children[$] ? Ki(e.children[$], !1) : "",
      r = [];
    return (
      Object.entries(e.children).forEach(([i, o]) => {
        i !== $ && r.push(`${i}:${Ki(o, !1)}`);
      }),
      r.length > 0 ? `${t}(${r.join("//")})` : t
    );
  } else {
    let t = pS(e, (r, i) =>
      i === $ ? [Ki(e.children[$], !1)] : [`${i}:${Ki(r, !1)}`],
    );
    return Object.keys(e.children).length === 1 && e.children[$] != null
      ? `${Ca(e)}/${t[0]}`
      : `${Ca(e)}/(${t.join("//")})`;
  }
}
function C0(e) {
  return encodeURIComponent(e)
    .replace(/%40/g, "@")
    .replace(/%3A/gi, ":")
    .replace(/%24/g, "$")
    .replace(/%2C/gi, ",");
}
function ga(e) {
  return C0(e).replace(/%3B/gi, ";");
}
function gS(e) {
  return encodeURI(e);
}
function cd(e) {
  return C0(e)
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29")
    .replace(/%26/gi, "&");
}
function _a(e) {
  return decodeURIComponent(e);
}
function a0(e) {
  return _a(e.replace(/\+/g, "%20"));
}
function _0(e) {
  return `${cd(e.path)}${yS(e.parameters)}`;
}
function yS(e) {
  return Object.entries(e)
    .map(([n, t]) => `;${cd(n)}=${cd(t)}`)
    .join("");
}
function vS(e) {
  let n = Object.entries(e)
    .map(([t, r]) =>
      Array.isArray(r)
        ? r.map((i) => `${ga(t)}=${ga(i)}`).join("&")
        : `${ga(t)}=${ga(r)}`,
    )
    .filter((t) => t);
  return n.length ? `?${n.join("&")}` : "";
}
var CS = /^[^\/()?;#]+/;
function nd(e) {
  let n = e.match(CS);
  return n ? n[0] : "";
}
var _S = /^[^\/()?;=#]+/;
function ES(e) {
  let n = e.match(_S);
  return n ? n[0] : "";
}
var bS = /^[^=?&#]+/;
function DS(e) {
  let n = e.match(bS);
  return n ? n[0] : "";
}
var wS = /^[^&#]+/;
function SS(e) {
  let n = e.match(wS);
  return n ? n[0] : "";
}
var ld = class {
  constructor(n) {
    ((this.url = n), (this.remaining = n));
  }
  parseRootSegment() {
    return (
      this.consumeOptional("/"),
      this.remaining === "" ||
      this.peekStartsWith("?") ||
      this.peekStartsWith("#")
        ? new se([], {})
        : new se([], this.parseChildren())
    );
  }
  parseQueryParams() {
    let n = {};
    if (this.consumeOptional("?"))
      do this.parseQueryParam(n);
      while (this.consumeOptional("&"));
    return n;
  }
  parseFragment() {
    return this.consumeOptional("#")
      ? decodeURIComponent(this.remaining)
      : null;
  }
  parseChildren() {
    if (this.remaining === "") return {};
    this.consumeOptional("/");
    let n = [];
    for (
      this.peekStartsWith("(") || n.push(this.parseSegment());
      this.peekStartsWith("/") &&
      !this.peekStartsWith("//") &&
      !this.peekStartsWith("/(");
    )
      (this.capture("/"), n.push(this.parseSegment()));
    let t = {};
    this.peekStartsWith("/(") &&
      (this.capture("/"), (t = this.parseParens(!0)));
    let r = {};
    return (
      this.peekStartsWith("(") && (r = this.parseParens(!1)),
      (n.length > 0 || Object.keys(t).length > 0) && (r[$] = new se(n, t)),
      r
    );
  }
  parseSegment() {
    let n = nd(this.remaining);
    if (n === "" && this.peekStartsWith(";")) throw new _(4009, !1);
    return (this.capture(n), new ir(_a(n), this.parseMatrixParams()));
  }
  parseMatrixParams() {
    let n = {};
    for (; this.consumeOptional(";"); ) this.parseParam(n);
    return n;
  }
  parseParam(n) {
    let t = ES(this.remaining);
    if (!t) return;
    this.capture(t);
    let r = "";
    if (this.consumeOptional("=")) {
      let i = nd(this.remaining);
      i && ((r = i), this.capture(r));
    }
    n[_a(t)] = _a(r);
  }
  parseQueryParam(n) {
    let t = DS(this.remaining);
    if (!t) return;
    this.capture(t);
    let r = "";
    if (this.consumeOptional("=")) {
      let s = SS(this.remaining);
      s && ((r = s), this.capture(r));
    }
    let i = a0(t),
      o = a0(r);
    if (n.hasOwnProperty(i)) {
      let s = n[i];
      (Array.isArray(s) || ((s = [s]), (n[i] = s)), s.push(o));
    } else n[i] = o;
  }
  parseParens(n) {
    let t = {};
    for (
      this.capture("(");
      !this.consumeOptional(")") && this.remaining.length > 0;
    ) {
      let r = nd(this.remaining),
        i = this.remaining[r.length];
      if (i !== "/" && i !== ")" && i !== ";") throw new _(4010, !1);
      let o;
      r.indexOf(":") > -1
        ? ((o = r.slice(0, r.indexOf(":"))), this.capture(o), this.capture(":"))
        : n && (o = $);
      let s = this.parseChildren();
      ((t[o] = Object.keys(s).length === 1 ? s[$] : new se([], s)),
        this.consumeOptional("//"));
    }
    return t;
  }
  peekStartsWith(n) {
    return this.remaining.startsWith(n);
  }
  consumeOptional(n) {
    return this.peekStartsWith(n)
      ? ((this.remaining = this.remaining.substring(n.length)), !0)
      : !1;
  }
  capture(n) {
    if (!this.consumeOptional(n)) throw new _(4011, !1);
  }
};
function E0(e) {
  return e.segments.length > 0 ? new se([], { [$]: e }) : e;
}
function b0(e) {
  let n = {};
  for (let [r, i] of Object.entries(e.children)) {
    let o = b0(i);
    if (r === $ && o.segments.length === 0 && o.hasChildren())
      for (let [s, a] of Object.entries(o.children)) n[s] = a;
    else (o.segments.length > 0 || o.hasChildren()) && (n[r] = o);
  }
  let t = new se(e.segments, n);
  return MS(t);
}
function MS(e) {
  if (e.numberOfChildren === 1 && e.children[$]) {
    let n = e.children[$];
    return new se(e.segments.concat(n.segments), n.children);
  }
  return e;
}
function sr(e) {
  return e instanceof Xt;
}
function IS(e, n, t = null, r = null) {
  let i = D0(e);
  return w0(i, n, t, r);
}
function D0(e) {
  let n;
  function t(o) {
    let s = {};
    for (let c of o.children) {
      let l = t(c);
      s[c.outlet] = l;
    }
    let a = new se(o.url, s);
    return (o === e && (n = a), a);
  }
  let r = t(e.root),
    i = E0(r);
  return n ?? i;
}
function w0(e, n, t, r) {
  let i = e;
  for (; i.parent; ) i = i.parent;
  if (n.length === 0) return rd(i, i, i, t, r);
  let o = xS(n);
  if (o.toRoot()) return rd(i, i, new se([], {}), t, r);
  let s = AS(o, i, e),
    a = s.processChildren
      ? Yi(s.segmentGroup, s.index, o.commands)
      : M0(s.segmentGroup, s.index, o.commands);
  return rd(i, s.segmentGroup, a, t, r);
}
function Ea(e) {
  return typeof e == "object" && e != null && !e.outlets && !e.segmentPath;
}
function to(e) {
  return typeof e == "object" && e != null && e.outlets;
}
function rd(e, n, t, r, i) {
  let o = {};
  r &&
    Object.entries(r).forEach(([c, l]) => {
      o[c] = Array.isArray(l) ? l.map((u) => `${u}`) : `${l}`;
    });
  let s;
  e === n ? (s = t) : (s = S0(e, n, t));
  let a = E0(b0(s));
  return new Xt(a, o, i);
}
function S0(e, n, t) {
  let r = {};
  return (
    Object.entries(e.children).forEach(([i, o]) => {
      o === n ? (r[i] = t) : (r[i] = S0(o, n, t));
    }),
    new se(e.segments, r)
  );
}
var ba = class {
  constructor(n, t, r) {
    if (
      ((this.isAbsolute = n),
      (this.numberOfDoubleDots = t),
      (this.commands = r),
      n && r.length > 0 && Ea(r[0]))
    )
      throw new _(4003, !1);
    let i = r.find(to);
    if (i && i !== p0(r)) throw new _(4004, !1);
  }
  toRoot() {
    return (
      this.isAbsolute && this.commands.length === 1 && this.commands[0] == "/"
    );
  }
};
function xS(e) {
  if (typeof e[0] == "string" && e.length === 1 && e[0] === "/")
    return new ba(!0, 0, e);
  let n = 0,
    t = !1,
    r = e.reduce((i, o, s) => {
      if (typeof o == "object" && o != null) {
        if (o.outlets) {
          let a = {};
          return (
            Object.entries(o.outlets).forEach(([c, l]) => {
              a[c] = typeof l == "string" ? l.split("/") : l;
            }),
            [...i, { outlets: a }]
          );
        }
        if (o.segmentPath) return [...i, o.segmentPath];
      }
      return typeof o != "string"
        ? [...i, o]
        : s === 0
          ? (o.split("/").forEach((a, c) => {
              (c == 0 && a === ".") ||
                (c == 0 && a === ""
                  ? (t = !0)
                  : a === ".."
                    ? n++
                    : a != "" && i.push(a));
            }),
            i)
          : [...i, o];
    }, []);
  return new ba(t, n, r);
}
var ni = class {
  constructor(n, t, r) {
    ((this.segmentGroup = n), (this.processChildren = t), (this.index = r));
  }
};
function AS(e, n, t) {
  if (e.isAbsolute) return new ni(n, !0, 0);
  if (!t) return new ni(n, !1, NaN);
  if (t.parent === null) return new ni(t, !0, 0);
  let r = Ea(e.commands[0]) ? 0 : 1,
    i = t.segments.length - 1 + r;
  return TS(t, i, e.numberOfDoubleDots);
}
function TS(e, n, t) {
  let r = e,
    i = n,
    o = t;
  for (; o > i; ) {
    if (((o -= i), (r = r.parent), !r)) throw new _(4005, !1);
    i = r.segments.length;
  }
  return new ni(r, !1, i - o);
}
function OS(e) {
  return to(e[0]) ? e[0].outlets : { [$]: e };
}
function M0(e, n, t) {
  if (((e ??= new se([], {})), e.segments.length === 0 && e.hasChildren()))
    return Yi(e, n, t);
  let r = PS(e, n, t),
    i = t.slice(r.commandIndex);
  if (r.match && r.pathIndex < e.segments.length) {
    let o = new se(e.segments.slice(0, r.pathIndex), {});
    return (
      (o.children[$] = new se(e.segments.slice(r.pathIndex), e.children)),
      Yi(o, 0, i)
    );
  } else
    return r.match && i.length === 0
      ? new se(e.segments, {})
      : r.match && !e.hasChildren()
        ? ud(e, n, t)
        : r.match
          ? Yi(e, 0, i)
          : ud(e, n, t);
}
function Yi(e, n, t) {
  if (t.length === 0) return new se(e.segments, {});
  {
    let r = OS(t),
      i = {};
    if (
      Object.keys(r).some((o) => o !== $) &&
      e.children[$] &&
      e.numberOfChildren === 1 &&
      e.children[$].segments.length === 0
    ) {
      let o = Yi(e.children[$], n, t);
      return new se(e.segments, o.children);
    }
    return (
      Object.entries(r).forEach(([o, s]) => {
        (typeof s == "string" && (s = [s]),
          s !== null && (i[o] = M0(e.children[o], n, s)));
      }),
      Object.entries(e.children).forEach(([o, s]) => {
        r[o] === void 0 && (i[o] = s);
      }),
      new se(e.segments, i)
    );
  }
}
function PS(e, n, t) {
  let r = 0,
    i = n,
    o = { match: !1, pathIndex: 0, commandIndex: 0 };
  for (; i < e.segments.length; ) {
    if (r >= t.length) return o;
    let s = e.segments[i],
      a = t[r];
    if (to(a)) break;
    let c = `${a}`,
      l = r < t.length - 1 ? t[r + 1] : null;
    if (i > 0 && c === void 0) break;
    if (c && l && typeof l == "object" && l.outlets === void 0) {
      if (!l0(c, l, s)) return o;
      r += 2;
    } else {
      if (!l0(c, {}, s)) return o;
      r++;
    }
    i++;
  }
  return { match: !0, pathIndex: i, commandIndex: r };
}
function ud(e, n, t) {
  let r = e.segments.slice(0, n),
    i = 0;
  for (; i < t.length; ) {
    let o = t[i];
    if (to(o)) {
      let c = NS(o.outlets);
      return new se(r, c);
    }
    if (i === 0 && Ea(t[0])) {
      let c = e.segments[n];
      (r.push(new ir(c.path, c0(t[0]))), i++);
      continue;
    }
    let s = to(o) ? o.outlets[$] : `${o}`,
      a = i < t.length - 1 ? t[i + 1] : null;
    s && a && Ea(a)
      ? (r.push(new ir(s, c0(a))), (i += 2))
      : (r.push(new ir(s, {})), i++);
  }
  return new se(r, {});
}
function NS(e) {
  let n = {};
  return (
    Object.entries(e).forEach(([t, r]) => {
      (typeof r == "string" && (r = [r]),
        r !== null && (n[t] = ud(new se([], {}), 0, r)));
    }),
    n
  );
}
function c0(e) {
  let n = {};
  return (Object.entries(e).forEach(([t, r]) => (n[t] = `${r}`)), n);
}
function l0(e, n, t) {
  return e == t.path && Pt(n, t.parameters);
}
var Ji = "imperative",
  Pe = (function (e) {
    return (
      (e[(e.NavigationStart = 0)] = "NavigationStart"),
      (e[(e.NavigationEnd = 1)] = "NavigationEnd"),
      (e[(e.NavigationCancel = 2)] = "NavigationCancel"),
      (e[(e.NavigationError = 3)] = "NavigationError"),
      (e[(e.RoutesRecognized = 4)] = "RoutesRecognized"),
      (e[(e.ResolveStart = 5)] = "ResolveStart"),
      (e[(e.ResolveEnd = 6)] = "ResolveEnd"),
      (e[(e.GuardsCheckStart = 7)] = "GuardsCheckStart"),
      (e[(e.GuardsCheckEnd = 8)] = "GuardsCheckEnd"),
      (e[(e.RouteConfigLoadStart = 9)] = "RouteConfigLoadStart"),
      (e[(e.RouteConfigLoadEnd = 10)] = "RouteConfigLoadEnd"),
      (e[(e.ChildActivationStart = 11)] = "ChildActivationStart"),
      (e[(e.ChildActivationEnd = 12)] = "ChildActivationEnd"),
      (e[(e.ActivationStart = 13)] = "ActivationStart"),
      (e[(e.ActivationEnd = 14)] = "ActivationEnd"),
      (e[(e.Scroll = 15)] = "Scroll"),
      (e[(e.NavigationSkipped = 16)] = "NavigationSkipped"),
      e
    );
  })(Pe || {}),
  st = class {
    constructor(n, t) {
      ((this.id = n), (this.url = t));
    }
  },
  si = class extends st {
    constructor(n, t, r = "imperative", i = null) {
      (super(n, t),
        (this.type = Pe.NavigationStart),
        (this.navigationTrigger = r),
        (this.restoredState = i));
    }
    toString() {
      return `NavigationStart(id: ${this.id}, url: '${this.url}')`;
    }
  },
  Nt = class extends st {
    constructor(n, t, r) {
      (super(n, t),
        (this.urlAfterRedirects = r),
        (this.type = Pe.NavigationEnd));
    }
    toString() {
      return `NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`;
    }
  },
  Je = (function (e) {
    return (
      (e[(e.Redirect = 0)] = "Redirect"),
      (e[(e.SupersededByNewNavigation = 1)] = "SupersededByNewNavigation"),
      (e[(e.NoDataFromResolver = 2)] = "NoDataFromResolver"),
      (e[(e.GuardRejected = 3)] = "GuardRejected"),
      e
    );
  })(Je || {}),
  Da = (function (e) {
    return (
      (e[(e.IgnoredSameUrlNavigation = 0)] = "IgnoredSameUrlNavigation"),
      (e[(e.IgnoredByUrlHandlingStrategy = 1)] =
        "IgnoredByUrlHandlingStrategy"),
      e
    );
  })(Da || {}),
  Jt = class extends st {
    constructor(n, t, r, i) {
      (super(n, t),
        (this.reason = r),
        (this.code = i),
        (this.type = Pe.NavigationCancel));
    }
    toString() {
      return `NavigationCancel(id: ${this.id}, url: '${this.url}')`;
    }
  },
  wn = class extends st {
    constructor(n, t, r, i) {
      (super(n, t),
        (this.reason = r),
        (this.code = i),
        (this.type = Pe.NavigationSkipped));
    }
  },
  no = class extends st {
    constructor(n, t, r, i) {
      (super(n, t),
        (this.error = r),
        (this.target = i),
        (this.type = Pe.NavigationError));
    }
    toString() {
      return `NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`;
    }
  },
  wa = class extends st {
    constructor(n, t, r, i) {
      (super(n, t),
        (this.urlAfterRedirects = r),
        (this.state = i),
        (this.type = Pe.RoutesRecognized));
    }
    toString() {
      return `RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
    }
  },
  dd = class extends st {
    constructor(n, t, r, i) {
      (super(n, t),
        (this.urlAfterRedirects = r),
        (this.state = i),
        (this.type = Pe.GuardsCheckStart));
    }
    toString() {
      return `GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
    }
  },
  fd = class extends st {
    constructor(n, t, r, i, o) {
      (super(n, t),
        (this.urlAfterRedirects = r),
        (this.state = i),
        (this.shouldActivate = o),
        (this.type = Pe.GuardsCheckEnd));
    }
    toString() {
      return `GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`;
    }
  },
  hd = class extends st {
    constructor(n, t, r, i) {
      (super(n, t),
        (this.urlAfterRedirects = r),
        (this.state = i),
        (this.type = Pe.ResolveStart));
    }
    toString() {
      return `ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
    }
  },
  pd = class extends st {
    constructor(n, t, r, i) {
      (super(n, t),
        (this.urlAfterRedirects = r),
        (this.state = i),
        (this.type = Pe.ResolveEnd));
    }
    toString() {
      return `ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
    }
  },
  md = class {
    constructor(n) {
      ((this.route = n), (this.type = Pe.RouteConfigLoadStart));
    }
    toString() {
      return `RouteConfigLoadStart(path: ${this.route.path})`;
    }
  },
  gd = class {
    constructor(n) {
      ((this.route = n), (this.type = Pe.RouteConfigLoadEnd));
    }
    toString() {
      return `RouteConfigLoadEnd(path: ${this.route.path})`;
    }
  },
  yd = class {
    constructor(n) {
      ((this.snapshot = n), (this.type = Pe.ChildActivationStart));
    }
    toString() {
      return `ChildActivationStart(path: '${(this.snapshot.routeConfig && this.snapshot.routeConfig.path) || ""}')`;
    }
  },
  vd = class {
    constructor(n) {
      ((this.snapshot = n), (this.type = Pe.ChildActivationEnd));
    }
    toString() {
      return `ChildActivationEnd(path: '${(this.snapshot.routeConfig && this.snapshot.routeConfig.path) || ""}')`;
    }
  },
  Cd = class {
    constructor(n) {
      ((this.snapshot = n), (this.type = Pe.ActivationStart));
    }
    toString() {
      return `ActivationStart(path: '${(this.snapshot.routeConfig && this.snapshot.routeConfig.path) || ""}')`;
    }
  },
  _d = class {
    constructor(n) {
      ((this.snapshot = n), (this.type = Pe.ActivationEnd));
    }
    toString() {
      return `ActivationEnd(path: '${(this.snapshot.routeConfig && this.snapshot.routeConfig.path) || ""}')`;
    }
  },
  Sa = class {
    constructor(n, t, r) {
      ((this.routerEvent = n),
        (this.position = t),
        (this.anchor = r),
        (this.type = Pe.Scroll));
    }
    toString() {
      let n = this.position ? `${this.position[0]}, ${this.position[1]}` : null;
      return `Scroll(anchor: '${this.anchor}', position: '${n}')`;
    }
  },
  ro = class {},
  ai = class {
    constructor(n, t) {
      ((this.url = n), (this.navigationBehaviorOptions = t));
    }
  };
function kS(e, n) {
  return (
    e.providers &&
      !e._injector &&
      (e._injector = xu(e.providers, n, `Route: ${e.path}`)),
    e._injector ?? n
  );
}
function gt(e) {
  return e.outlet || $;
}
function FS(e, n) {
  let t = e.filter((r) => gt(r) === n);
  return (t.push(...e.filter((r) => gt(r) !== n)), t);
}
function lo(e) {
  if (!e) return null;
  if (e.routeConfig?._injector) return e.routeConfig._injector;
  for (let n = e.parent; n; n = n.parent) {
    let t = n.routeConfig;
    if (t?._loadedInjector) return t._loadedInjector;
    if (t?._injector) return t._injector;
  }
  return null;
}
var Ed = class {
    get injector() {
      return lo(this.route?.snapshot) ?? this.rootInjector;
    }
    set injector(n) {}
    constructor(n) {
      ((this.rootInjector = n),
        (this.outlet = null),
        (this.route = null),
        (this.children = new Na(this.rootInjector)),
        (this.attachRef = null));
    }
  },
  Na = (() => {
    class e {
      constructor(t) {
        ((this.rootInjector = t), (this.contexts = new Map()));
      }
      onChildOutletCreated(t, r) {
        let i = this.getOrCreateContext(t);
        ((i.outlet = r), this.contexts.set(t, i));
      }
      onChildOutletDestroyed(t) {
        let r = this.getContext(t);
        r && ((r.outlet = null), (r.attachRef = null));
      }
      onOutletDeactivated() {
        let t = this.contexts;
        return ((this.contexts = new Map()), t);
      }
      onOutletReAttached(t) {
        this.contexts = t;
      }
      getOrCreateContext(t) {
        let r = this.getContext(t);
        return (
          r || ((r = new Ed(this.rootInjector)), this.contexts.set(t, r)),
          r
        );
      }
      getContext(t) {
        return this.contexts.get(t) || null;
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(B(it));
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })(),
  Ma = class {
    constructor(n) {
      this._root = n;
    }
    get root() {
      return this._root.value;
    }
    parent(n) {
      let t = this.pathFromRoot(n);
      return t.length > 1 ? t[t.length - 2] : null;
    }
    children(n) {
      let t = bd(n, this._root);
      return t ? t.children.map((r) => r.value) : [];
    }
    firstChild(n) {
      let t = bd(n, this._root);
      return t && t.children.length > 0 ? t.children[0].value : null;
    }
    siblings(n) {
      let t = Dd(n, this._root);
      return t.length < 2
        ? []
        : t[t.length - 2].children.map((i) => i.value).filter((i) => i !== n);
    }
    pathFromRoot(n) {
      return Dd(n, this._root).map((t) => t.value);
    }
  };
function bd(e, n) {
  if (e === n.value) return n;
  for (let t of n.children) {
    let r = bd(e, t);
    if (r) return r;
  }
  return null;
}
function Dd(e, n) {
  if (e === n.value) return [n];
  for (let t of n.children) {
    let r = Dd(e, t);
    if (r.length) return (r.unshift(n), r);
  }
  return [];
}
var Ye = class {
  constructor(n, t) {
    ((this.value = n), (this.children = t));
  }
  toString() {
    return `TreeNode(${this.value})`;
  }
};
function ti(e) {
  let n = {};
  return (e && e.children.forEach((t) => (n[t.value.outlet] = t)), n);
}
var Ia = class extends Ma {
  constructor(n, t) {
    (super(n), (this.snapshot = t), Pd(this, n));
  }
  toString() {
    return this.snapshot.toString();
  }
};
function I0(e) {
  let n = RS(e),
    t = new he([new ir("", {})]),
    r = new he({}),
    i = new he({}),
    o = new he({}),
    s = new he(""),
    a = new yt(t, r, o, s, i, $, e, n.root);
  return ((a.snapshot = n.root), new Ia(new Ye(a, []), n));
}
function RS(e) {
  let n = {},
    t = {},
    r = {},
    i = "",
    o = new ri([], n, r, i, t, $, e, null, {});
  return new Aa("", new Ye(o, []));
}
var yt = class {
  constructor(n, t, r, i, o, s, a, c) {
    ((this.urlSubject = n),
      (this.paramsSubject = t),
      (this.queryParamsSubject = r),
      (this.fragmentSubject = i),
      (this.dataSubject = o),
      (this.outlet = s),
      (this.component = a),
      (this._futureSnapshot = c),
      (this.title = this.dataSubject?.pipe(U((l) => l[co])) ?? F(void 0)),
      (this.url = n),
      (this.params = t),
      (this.queryParams = r),
      (this.fragment = i),
      (this.data = o));
  }
  get routeConfig() {
    return this._futureSnapshot.routeConfig;
  }
  get root() {
    return this._routerState.root;
  }
  get parent() {
    return this._routerState.parent(this);
  }
  get firstChild() {
    return this._routerState.firstChild(this);
  }
  get children() {
    return this._routerState.children(this);
  }
  get pathFromRoot() {
    return this._routerState.pathFromRoot(this);
  }
  get paramMap() {
    return (
      (this._paramMap ??= this.params.pipe(U((n) => oi(n)))),
      this._paramMap
    );
  }
  get queryParamMap() {
    return (
      (this._queryParamMap ??= this.queryParams.pipe(U((n) => oi(n)))),
      this._queryParamMap
    );
  }
  toString() {
    return this.snapshot
      ? this.snapshot.toString()
      : `Future(${this._futureSnapshot})`;
  }
};
function xa(e, n, t = "emptyOnly") {
  let r,
    { routeConfig: i } = e;
  return (
    n !== null &&
    (t === "always" ||
      i?.path === "" ||
      (!n.component && !n.routeConfig?.loadComponent))
      ? (r = {
          params: b(b({}, n.params), e.params),
          data: b(b({}, n.data), e.data),
          resolve: b(b(b(b({}, e.data), n.data), i?.data), e._resolvedData),
        })
      : (r = {
          params: b({}, e.params),
          data: b({}, e.data),
          resolve: b(b({}, e.data), e._resolvedData ?? {}),
        }),
    i && A0(i) && (r.resolve[co] = i.title),
    r
  );
}
var ri = class {
    get title() {
      return this.data?.[co];
    }
    constructor(n, t, r, i, o, s, a, c, l) {
      ((this.url = n),
        (this.params = t),
        (this.queryParams = r),
        (this.fragment = i),
        (this.data = o),
        (this.outlet = s),
        (this.component = a),
        (this.routeConfig = c),
        (this._resolve = l));
    }
    get root() {
      return this._routerState.root;
    }
    get parent() {
      return this._routerState.parent(this);
    }
    get firstChild() {
      return this._routerState.firstChild(this);
    }
    get children() {
      return this._routerState.children(this);
    }
    get pathFromRoot() {
      return this._routerState.pathFromRoot(this);
    }
    get paramMap() {
      return ((this._paramMap ??= oi(this.params)), this._paramMap);
    }
    get queryParamMap() {
      return (
        (this._queryParamMap ??= oi(this.queryParams)),
        this._queryParamMap
      );
    }
    toString() {
      let n = this.url.map((r) => r.toString()).join("/"),
        t = this.routeConfig ? this.routeConfig.path : "";
      return `Route(url:'${n}', path:'${t}')`;
    }
  },
  Aa = class extends Ma {
    constructor(n, t) {
      (super(t), (this.url = n), Pd(this, t));
    }
    toString() {
      return x0(this._root);
    }
  };
function Pd(e, n) {
  ((n.value._routerState = e), n.children.forEach((t) => Pd(e, t)));
}
function x0(e) {
  let n = e.children.length > 0 ? ` { ${e.children.map(x0).join(", ")} } ` : "";
  return `${e.value}${n}`;
}
function id(e) {
  if (e.snapshot) {
    let n = e.snapshot,
      t = e._futureSnapshot;
    ((e.snapshot = t),
      Pt(n.queryParams, t.queryParams) ||
        e.queryParamsSubject.next(t.queryParams),
      n.fragment !== t.fragment && e.fragmentSubject.next(t.fragment),
      Pt(n.params, t.params) || e.paramsSubject.next(t.params),
      lS(n.url, t.url) || e.urlSubject.next(t.url),
      Pt(n.data, t.data) || e.dataSubject.next(t.data));
  } else
    ((e.snapshot = e._futureSnapshot),
      e.dataSubject.next(e._futureSnapshot.data));
}
function wd(e, n) {
  let t = Pt(e.params, n.params) && hS(e.url, n.url),
    r = !e.parent != !n.parent;
  return t && !r && (!e.parent || wd(e.parent, n.parent));
}
function A0(e) {
  return typeof e.title == "string" || e.title === null;
}
var Nd = (() => {
    class e {
      constructor() {
        ((this.activated = null),
          (this._activatedRoute = null),
          (this.name = $),
          (this.activateEvents = new Ce()),
          (this.deactivateEvents = new Ce()),
          (this.attachEvents = new Ce()),
          (this.detachEvents = new Ce()),
          (this.parentContexts = D(Na)),
          (this.location = D(vn)),
          (this.changeDetector = D(En)),
          (this.inputBinder = D(kd, { optional: !0 })),
          (this.supportsBindingToComponentInputs = !0));
      }
      get activatedComponentRef() {
        return this.activated;
      }
      ngOnChanges(t) {
        if (t.name) {
          let { firstChange: r, previousValue: i } = t.name;
          if (r) return;
          (this.isTrackedInParentContexts(i) &&
            (this.deactivate(), this.parentContexts.onChildOutletDestroyed(i)),
            this.initializeOutletWithName());
        }
      }
      ngOnDestroy() {
        (this.isTrackedInParentContexts(this.name) &&
          this.parentContexts.onChildOutletDestroyed(this.name),
          this.inputBinder?.unsubscribeFromRouteData(this));
      }
      isTrackedInParentContexts(t) {
        return this.parentContexts.getContext(t)?.outlet === this;
      }
      ngOnInit() {
        this.initializeOutletWithName();
      }
      initializeOutletWithName() {
        if (
          (this.parentContexts.onChildOutletCreated(this.name, this),
          this.activated)
        )
          return;
        let t = this.parentContexts.getContext(this.name);
        t?.route &&
          (t.attachRef
            ? this.attach(t.attachRef, t.route)
            : this.activateWith(t.route, t.injector));
      }
      get isActivated() {
        return !!this.activated;
      }
      get component() {
        if (!this.activated) throw new _(4012, !1);
        return this.activated.instance;
      }
      get activatedRoute() {
        if (!this.activated) throw new _(4012, !1);
        return this._activatedRoute;
      }
      get activatedRouteData() {
        return this._activatedRoute ? this._activatedRoute.snapshot.data : {};
      }
      detach() {
        if (!this.activated) throw new _(4012, !1);
        this.location.detach();
        let t = this.activated;
        return (
          (this.activated = null),
          (this._activatedRoute = null),
          this.detachEvents.emit(t.instance),
          t
        );
      }
      attach(t, r) {
        ((this.activated = t),
          (this._activatedRoute = r),
          this.location.insert(t.hostView),
          this.inputBinder?.bindActivatedRouteToOutletComponent(this),
          this.attachEvents.emit(t.instance));
      }
      deactivate() {
        if (this.activated) {
          let t = this.component;
          (this.activated.destroy(),
            (this.activated = null),
            (this._activatedRoute = null),
            this.deactivateEvents.emit(t));
        }
      }
      activateWith(t, r) {
        if (this.isActivated) throw new _(4013, !1);
        this._activatedRoute = t;
        let i = this.location,
          s = t.snapshot.component,
          a = this.parentContexts.getOrCreateContext(this.name).children,
          c = new Sd(t, a, i.injector);
        ((this.activated = i.createComponent(s, {
          index: i.length,
          injector: c,
          environmentInjector: r,
        })),
          this.changeDetector.markForCheck(),
          this.inputBinder?.bindActivatedRouteToOutletComponent(this),
          this.activateEvents.emit(this.activated.instance));
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [["router-outlet"]],
          inputs: { name: "name" },
          outputs: {
            activateEvents: "activate",
            deactivateEvents: "deactivate",
            attachEvents: "attach",
            detachEvents: "detach",
          },
          exportAs: ["outlet"],
          standalone: !0,
          features: [gn],
        });
      }
    }
    return e;
  })(),
  Sd = class e {
    __ngOutletInjector(n) {
      return new e(this.route, this.childContexts, n);
    }
    constructor(n, t, r) {
      ((this.route = n), (this.childContexts = t), (this.parent = r));
    }
    get(n, t) {
      return n === yt
        ? this.route
        : n === Na
          ? this.childContexts
          : this.parent.get(n, t);
    }
  },
  kd = new P("");
function LS(e, n, t) {
  let r = io(e, n._root, t ? t._root : void 0);
  return new Ia(r, n);
}
function io(e, n, t) {
  if (t && e.shouldReuseRoute(n.value, t.value.snapshot)) {
    let r = t.value;
    r._futureSnapshot = n.value;
    let i = VS(e, n, t);
    return new Ye(r, i);
  } else {
    if (e.shouldAttach(n.value)) {
      let o = e.retrieve(n.value);
      if (o !== null) {
        let s = o.route;
        return (
          (s.value._futureSnapshot = n.value),
          (s.children = n.children.map((a) => io(e, a))),
          s
        );
      }
    }
    let r = jS(n.value),
      i = n.children.map((o) => io(e, o));
    return new Ye(r, i);
  }
}
function VS(e, n, t) {
  return n.children.map((r) => {
    for (let i of t.children)
      if (e.shouldReuseRoute(r.value, i.value.snapshot)) return io(e, r, i);
    return io(e, r);
  });
}
function jS(e) {
  return new yt(
    new he(e.url),
    new he(e.params),
    new he(e.queryParams),
    new he(e.fragment),
    new he(e.data),
    e.outlet,
    e.component,
    e,
  );
}
var oo = class {
    constructor(n, t) {
      ((this.redirectTo = n), (this.navigationBehaviorOptions = t));
    }
  },
  T0 = "ngNavigationCancelingError";
function Ta(e, n) {
  let { redirectTo: t, navigationBehaviorOptions: r } = sr(n)
      ? { redirectTo: n, navigationBehaviorOptions: void 0 }
      : n,
    i = O0(!1, Je.Redirect);
  return ((i.url = t), (i.navigationBehaviorOptions = r), i);
}
function O0(e, n) {
  let t = new Error(`NavigationCancelingError: ${e || ""}`);
  return ((t[T0] = !0), (t.cancellationCode = n), t);
}
function BS(e) {
  return P0(e) && sr(e.url);
}
function P0(e) {
  return !!e && e[T0];
}
var $S = (e, n, t, r) =>
    U(
      (i) => (
        new Md(n, i.targetRouterState, i.currentRouterState, t, r).activate(e),
        i
      ),
    ),
  Md = class {
    constructor(n, t, r, i, o) {
      ((this.routeReuseStrategy = n),
        (this.futureState = t),
        (this.currState = r),
        (this.forwardEvent = i),
        (this.inputBindingEnabled = o));
    }
    activate(n) {
      let t = this.futureState._root,
        r = this.currState ? this.currState._root : null;
      (this.deactivateChildRoutes(t, r, n),
        id(this.futureState.root),
        this.activateChildRoutes(t, r, n));
    }
    deactivateChildRoutes(n, t, r) {
      let i = ti(t);
      (n.children.forEach((o) => {
        let s = o.value.outlet;
        (this.deactivateRoutes(o, i[s], r), delete i[s]);
      }),
        Object.values(i).forEach((o) => {
          this.deactivateRouteAndItsChildren(o, r);
        }));
    }
    deactivateRoutes(n, t, r) {
      let i = n.value,
        o = t ? t.value : null;
      if (i === o)
        if (i.component) {
          let s = r.getContext(i.outlet);
          s && this.deactivateChildRoutes(n, t, s.children);
        } else this.deactivateChildRoutes(n, t, r);
      else o && this.deactivateRouteAndItsChildren(t, r);
    }
    deactivateRouteAndItsChildren(n, t) {
      n.value.component &&
      this.routeReuseStrategy.shouldDetach(n.value.snapshot)
        ? this.detachAndStoreRouteSubtree(n, t)
        : this.deactivateRouteAndOutlet(n, t);
    }
    detachAndStoreRouteSubtree(n, t) {
      let r = t.getContext(n.value.outlet),
        i = r && n.value.component ? r.children : t,
        o = ti(n);
      for (let s of Object.values(o)) this.deactivateRouteAndItsChildren(s, i);
      if (r && r.outlet) {
        let s = r.outlet.detach(),
          a = r.children.onOutletDeactivated();
        this.routeReuseStrategy.store(n.value.snapshot, {
          componentRef: s,
          route: n,
          contexts: a,
        });
      }
    }
    deactivateRouteAndOutlet(n, t) {
      let r = t.getContext(n.value.outlet),
        i = r && n.value.component ? r.children : t,
        o = ti(n);
      for (let s of Object.values(o)) this.deactivateRouteAndItsChildren(s, i);
      r &&
        (r.outlet && (r.outlet.deactivate(), r.children.onOutletDeactivated()),
        (r.attachRef = null),
        (r.route = null));
    }
    activateChildRoutes(n, t, r) {
      let i = ti(t);
      (n.children.forEach((o) => {
        (this.activateRoutes(o, i[o.value.outlet], r),
          this.forwardEvent(new _d(o.value.snapshot)));
      }),
        n.children.length && this.forwardEvent(new vd(n.value.snapshot)));
    }
    activateRoutes(n, t, r) {
      let i = n.value,
        o = t ? t.value : null;
      if ((id(i), i === o))
        if (i.component) {
          let s = r.getOrCreateContext(i.outlet);
          this.activateChildRoutes(n, t, s.children);
        } else this.activateChildRoutes(n, t, r);
      else if (i.component) {
        let s = r.getOrCreateContext(i.outlet);
        if (this.routeReuseStrategy.shouldAttach(i.snapshot)) {
          let a = this.routeReuseStrategy.retrieve(i.snapshot);
          (this.routeReuseStrategy.store(i.snapshot, null),
            s.children.onOutletReAttached(a.contexts),
            (s.attachRef = a.componentRef),
            (s.route = a.route.value),
            s.outlet && s.outlet.attach(a.componentRef, a.route.value),
            id(a.route.value),
            this.activateChildRoutes(n, null, s.children));
        } else
          ((s.attachRef = null),
            (s.route = i),
            s.outlet && s.outlet.activateWith(i, s.injector),
            this.activateChildRoutes(n, null, s.children));
      } else this.activateChildRoutes(n, null, r);
    }
  },
  Oa = class {
    constructor(n) {
      ((this.path = n), (this.route = this.path[this.path.length - 1]));
    }
  },
  ii = class {
    constructor(n, t) {
      ((this.component = n), (this.route = t));
    }
  };
function HS(e, n, t) {
  let r = e._root,
    i = n ? n._root : null;
  return Qi(r, i, t, [r.value]);
}
function US(e) {
  let n = e.routeConfig ? e.routeConfig.canActivateChild : null;
  return !n || n.length === 0 ? null : { node: e, guards: n };
}
function li(e, n) {
  let t = Symbol(),
    r = n.get(e, t);
  return r === t ? (typeof e == "function" && !up(e) ? e : n.get(e)) : r;
}
function Qi(
  e,
  n,
  t,
  r,
  i = { canDeactivateChecks: [], canActivateChecks: [] },
) {
  let o = ti(n);
  return (
    e.children.forEach((s) => {
      (zS(s, o[s.value.outlet], t, r.concat([s.value]), i),
        delete o[s.value.outlet]);
    }),
    Object.entries(o).forEach(([s, a]) => Xi(a, t.getContext(s), i)),
    i
  );
}
function zS(
  e,
  n,
  t,
  r,
  i = { canDeactivateChecks: [], canActivateChecks: [] },
) {
  let o = e.value,
    s = n ? n.value : null,
    a = t ? t.getContext(e.value.outlet) : null;
  if (s && o.routeConfig === s.routeConfig) {
    let c = qS(s, o, o.routeConfig.runGuardsAndResolvers);
    (c
      ? i.canActivateChecks.push(new Oa(r))
      : ((o.data = s.data), (o._resolvedData = s._resolvedData)),
      o.component ? Qi(e, n, a ? a.children : null, r, i) : Qi(e, n, t, r, i),
      c &&
        a &&
        a.outlet &&
        a.outlet.isActivated &&
        i.canDeactivateChecks.push(new ii(a.outlet.component, s)));
  } else
    (s && Xi(n, a, i),
      i.canActivateChecks.push(new Oa(r)),
      o.component
        ? Qi(e, null, a ? a.children : null, r, i)
        : Qi(e, null, t, r, i));
  return i;
}
function qS(e, n, t) {
  if (typeof t == "function") return t(e, n);
  switch (t) {
    case "pathParamsChange":
      return !or(e.url, n.url);
    case "pathParamsOrQueryParamsChange":
      return !or(e.url, n.url) || !Pt(e.queryParams, n.queryParams);
    case "always":
      return !0;
    case "paramsOrQueryParamsChange":
      return !wd(e, n) || !Pt(e.queryParams, n.queryParams);
    case "paramsChange":
    default:
      return !wd(e, n);
  }
}
function Xi(e, n, t) {
  let r = ti(e),
    i = e.value;
  (Object.entries(r).forEach(([o, s]) => {
    i.component
      ? n
        ? Xi(s, n.children.getContext(o), t)
        : Xi(s, null, t)
      : Xi(s, n, t);
  }),
    i.component
      ? n && n.outlet && n.outlet.isActivated
        ? t.canDeactivateChecks.push(new ii(n.outlet.component, i))
        : t.canDeactivateChecks.push(new ii(null, i))
      : t.canDeactivateChecks.push(new ii(null, i)));
}
function uo(e) {
  return typeof e == "function";
}
function GS(e) {
  return typeof e == "boolean";
}
function WS(e) {
  return e && uo(e.canLoad);
}
function KS(e) {
  return e && uo(e.canActivate);
}
function QS(e) {
  return e && uo(e.canActivateChild);
}
function ZS(e) {
  return e && uo(e.canDeactivate);
}
function YS(e) {
  return e && uo(e.canMatch);
}
function N0(e) {
  return e instanceof Vt || e?.name === "EmptyError";
}
var ya = Symbol("INITIAL_VALUE");
function ci() {
  return ut((e) =>
    es(e.map((n) => n.pipe(jt(1), Nc(ya)))).pipe(
      U((n) => {
        for (let t of n)
          if (t !== !0) {
            if (t === ya) return ya;
            if (t === !1 || JS(t)) return t;
          }
        return !0;
      }),
      lt((n) => n !== ya),
      jt(1),
    ),
  );
}
function JS(e) {
  return sr(e) || e instanceof oo;
}
function XS(e, n) {
  return Me((t) => {
    let {
      targetSnapshot: r,
      currentSnapshot: i,
      guards: { canActivateChecks: o, canDeactivateChecks: s },
    } = t;
    return s.length === 0 && o.length === 0
      ? F(z(b({}, t), { guardsResult: !0 }))
      : eM(s, r, i, e).pipe(
          Me((a) => (a && GS(a) ? tM(r, o, e, n) : F(a))),
          U((a) => z(b({}, t), { guardsResult: a })),
        );
  });
}
function eM(e, n, t, r) {
  return ge(e).pipe(
    Me((i) => sM(i.component, i.route, t, n, r)),
    _t((i) => i !== !0, !0),
  );
}
function tM(e, n, t, r) {
  return ge(n).pipe(
    Dr((i) =>
      br(
        rM(i.route.parent, r),
        nM(i.route, r),
        oM(e, i.path, t),
        iM(e, i.route, t),
      ),
    ),
    _t((i) => i !== !0, !0),
  );
}
function nM(e, n) {
  return (e !== null && n && n(new Cd(e)), F(!0));
}
function rM(e, n) {
  return (e !== null && n && n(new yd(e)), F(!0));
}
function iM(e, n, t) {
  let r = n.routeConfig ? n.routeConfig.canActivate : null;
  if (!r || r.length === 0) return F(!0);
  let i = r.map((o) =>
    ts(() => {
      let s = lo(n) ?? t,
        a = li(o, s),
        c = KS(a) ? a.canActivate(n, e) : qt(s, () => a(n, e));
      return Sn(c).pipe(_t());
    }),
  );
  return F(i).pipe(ci());
}
function oM(e, n, t) {
  let r = n[n.length - 1],
    o = n
      .slice(0, n.length - 1)
      .reverse()
      .map((s) => US(s))
      .filter((s) => s !== null)
      .map((s) =>
        ts(() => {
          let a = s.guards.map((c) => {
            let l = lo(s.node) ?? t,
              u = li(c, l),
              d = QS(u) ? u.canActivateChild(r, e) : qt(l, () => u(r, e));
            return Sn(d).pipe(_t());
          });
          return F(a).pipe(ci());
        }),
      );
  return F(o).pipe(ci());
}
function sM(e, n, t, r, i) {
  let o = n && n.routeConfig ? n.routeConfig.canDeactivate : null;
  if (!o || o.length === 0) return F(!0);
  let s = o.map((a) => {
    let c = lo(n) ?? i,
      l = li(a, c),
      u = ZS(l) ? l.canDeactivate(e, n, t, r) : qt(c, () => l(e, n, t, r));
    return Sn(u).pipe(_t());
  });
  return F(s).pipe(ci());
}
function aM(e, n, t, r) {
  let i = n.canLoad;
  if (i === void 0 || i.length === 0) return F(!0);
  let o = i.map((s) => {
    let a = li(s, e),
      c = WS(a) ? a.canLoad(n, t) : qt(e, () => a(n, t));
    return Sn(c);
  });
  return F(o).pipe(ci(), k0(r));
}
function k0(e) {
  return wc(
    Ne((n) => {
      if (typeof n != "boolean") throw Ta(e, n);
    }),
    U((n) => n === !0),
  );
}
function cM(e, n, t, r) {
  let i = n.canMatch;
  if (!i || i.length === 0) return F(!0);
  let o = i.map((s) => {
    let a = li(s, e),
      c = YS(a) ? a.canMatch(n, t) : qt(e, () => a(n, t));
    return Sn(c);
  });
  return F(o).pipe(ci(), k0(r));
}
var so = class {
    constructor(n) {
      this.segmentGroup = n || null;
    }
  },
  ao = class extends Error {
    constructor(n) {
      (super(), (this.urlTree = n));
    }
  };
function ei(e) {
  return _r(new so(e));
}
function lM(e) {
  return _r(new _(4e3, !1));
}
function uM(e) {
  return _r(O0(!1, Je.GuardRejected));
}
var Id = class {
    constructor(n, t) {
      ((this.urlSerializer = n), (this.urlTree = t));
    }
    lineralizeSegments(n, t) {
      let r = [],
        i = t.root;
      for (;;) {
        if (((r = r.concat(i.segments)), i.numberOfChildren === 0)) return F(r);
        if (i.numberOfChildren > 1 || !i.children[$])
          return lM(`${n.redirectTo}`);
        i = i.children[$];
      }
    }
    applyRedirectCommands(n, t, r, i, o) {
      if (typeof t != "string") {
        let a = t,
          {
            queryParams: c,
            fragment: l,
            routeConfig: u,
            url: d,
            outlet: g,
            params: m,
            data: y,
            title: C,
          } = i,
          I = qt(o, () =>
            a({
              params: m,
              data: y,
              queryParams: c,
              fragment: l,
              routeConfig: u,
              url: d,
              outlet: g,
              title: C,
            }),
          );
        if (I instanceof Xt) throw new ao(I);
        t = I;
      }
      let s = this.applyRedirectCreateUrlTree(
        t,
        this.urlSerializer.parse(t),
        n,
        r,
      );
      if (t[0] === "/") throw new ao(s);
      return s;
    }
    applyRedirectCreateUrlTree(n, t, r, i) {
      let o = this.createSegmentGroup(n, t.root, r, i);
      return new Xt(
        o,
        this.createQueryParams(t.queryParams, this.urlTree.queryParams),
        t.fragment,
      );
    }
    createQueryParams(n, t) {
      let r = {};
      return (
        Object.entries(n).forEach(([i, o]) => {
          if (typeof o == "string" && o[0] === ":") {
            let a = o.substring(1);
            r[i] = t[a];
          } else r[i] = o;
        }),
        r
      );
    }
    createSegmentGroup(n, t, r, i) {
      let o = this.createSegments(n, t.segments, r, i),
        s = {};
      return (
        Object.entries(t.children).forEach(([a, c]) => {
          s[a] = this.createSegmentGroup(n, c, r, i);
        }),
        new se(o, s)
      );
    }
    createSegments(n, t, r, i) {
      return t.map((o) =>
        o.path[0] === ":"
          ? this.findPosParam(n, o, i)
          : this.findOrReturn(o, r),
      );
    }
    findPosParam(n, t, r) {
      let i = r[t.path.substring(1)];
      if (!i) throw new _(4001, !1);
      return i;
    }
    findOrReturn(n, t) {
      let r = 0;
      for (let i of t) {
        if (i.path === n.path) return (t.splice(r), i);
        r++;
      }
      return n;
    }
  },
  xd = {
    matched: !1,
    consumedSegments: [],
    remainingSegments: [],
    parameters: {},
    positionalParamSegments: {},
  };
function dM(e, n, t, r, i) {
  let o = F0(e, n, t);
  return o.matched
    ? ((r = kS(n, r)),
      cM(r, n, t, i).pipe(U((s) => (s === !0 ? o : b({}, xd)))))
    : F(o);
}
function F0(e, n, t) {
  if (n.path === "**") return fM(t);
  if (n.path === "")
    return n.pathMatch === "full" && (e.hasChildren() || t.length > 0)
      ? b({}, xd)
      : {
          matched: !0,
          consumedSegments: [],
          remainingSegments: t,
          parameters: {},
          positionalParamSegments: {},
        };
  let i = (n.matcher || cS)(t, e, n);
  if (!i) return b({}, xd);
  let o = {};
  Object.entries(i.posParams ?? {}).forEach(([a, c]) => {
    o[a] = c.path;
  });
  let s =
    i.consumed.length > 0
      ? b(b({}, o), i.consumed[i.consumed.length - 1].parameters)
      : o;
  return {
    matched: !0,
    consumedSegments: i.consumed,
    remainingSegments: t.slice(i.consumed.length),
    parameters: s,
    positionalParamSegments: i.posParams ?? {},
  };
}
function fM(e) {
  return {
    matched: !0,
    parameters: e.length > 0 ? p0(e).parameters : {},
    consumedSegments: e,
    remainingSegments: [],
    positionalParamSegments: {},
  };
}
function u0(e, n, t, r) {
  return t.length > 0 && mM(e, t, r)
    ? {
        segmentGroup: new se(n, pM(r, new se(t, e.children))),
        slicedSegments: [],
      }
    : t.length === 0 && gM(e, t, r)
      ? {
          segmentGroup: new se(e.segments, hM(e, t, r, e.children)),
          slicedSegments: t,
        }
      : { segmentGroup: new se(e.segments, e.children), slicedSegments: t };
}
function hM(e, n, t, r) {
  let i = {};
  for (let o of t)
    if (ka(e, n, o) && !r[gt(o)]) {
      let s = new se([], {});
      i[gt(o)] = s;
    }
  return b(b({}, r), i);
}
function pM(e, n) {
  let t = {};
  t[$] = n;
  for (let r of e)
    if (r.path === "" && gt(r) !== $) {
      let i = new se([], {});
      t[gt(r)] = i;
    }
  return t;
}
function mM(e, n, t) {
  return t.some((r) => ka(e, n, r) && gt(r) !== $);
}
function gM(e, n, t) {
  return t.some((r) => ka(e, n, r));
}
function ka(e, n, t) {
  return (e.hasChildren() || n.length > 0) && t.pathMatch === "full"
    ? !1
    : t.path === "";
}
function yM(e, n, t) {
  return n.length === 0 && !e.children[t];
}
var Ad = class {};
function vM(e, n, t, r, i, o, s = "emptyOnly") {
  return new Td(e, n, t, r, i, s, o).recognize();
}
var CM = 31,
  Td = class {
    constructor(n, t, r, i, o, s, a) {
      ((this.injector = n),
        (this.configLoader = t),
        (this.rootComponentType = r),
        (this.config = i),
        (this.urlTree = o),
        (this.paramsInheritanceStrategy = s),
        (this.urlSerializer = a),
        (this.applyRedirects = new Id(this.urlSerializer, this.urlTree)),
        (this.absoluteRedirectCount = 0),
        (this.allowRedirects = !0));
    }
    noMatchError(n) {
      return new _(4002, `'${n.segmentGroup}'`);
    }
    recognize() {
      let n = u0(this.urlTree.root, [], [], this.config).segmentGroup;
      return this.match(n).pipe(
        U(({ children: t, rootSnapshot: r }) => {
          let i = new Ye(r, t),
            o = new Aa("", i),
            s = IS(r, [], this.urlTree.queryParams, this.urlTree.fragment);
          return (
            (s.queryParams = this.urlTree.queryParams),
            (o.url = this.urlSerializer.serialize(s)),
            { state: o, tree: s }
          );
        }),
      );
    }
    match(n) {
      let t = new ri(
        [],
        Object.freeze({}),
        Object.freeze(b({}, this.urlTree.queryParams)),
        this.urlTree.fragment,
        Object.freeze({}),
        $,
        this.rootComponentType,
        null,
        {},
      );
      return this.processSegmentGroup(this.injector, this.config, n, $, t).pipe(
        U((r) => ({ children: r, rootSnapshot: t })),
        on((r) => {
          if (r instanceof ao)
            return ((this.urlTree = r.urlTree), this.match(r.urlTree.root));
          throw r instanceof so ? this.noMatchError(r) : r;
        }),
      );
    }
    processSegmentGroup(n, t, r, i, o) {
      return r.segments.length === 0 && r.hasChildren()
        ? this.processChildren(n, t, r, o)
        : this.processSegment(n, t, r, r.segments, i, !0, o).pipe(
            U((s) => (s instanceof Ye ? [s] : [])),
          );
    }
    processChildren(n, t, r, i) {
      let o = [];
      for (let s of Object.keys(r.children))
        s === "primary" ? o.unshift(s) : o.push(s);
      return ge(o).pipe(
        Dr((s) => {
          let a = r.children[s],
            c = FS(t, s);
          return this.processSegmentGroup(n, c, a, s, i);
        }),
        Pc((s, a) => (s.push(...a), s)),
        sn(null),
        Oc(),
        Me((s) => {
          if (s === null) return ei(r);
          let a = R0(s);
          return (_M(a), F(a));
        }),
      );
    }
    processSegment(n, t, r, i, o, s, a) {
      return ge(t).pipe(
        Dr((c) =>
          this.processSegmentAgainstRoute(
            c._injector ?? n,
            t,
            c,
            r,
            i,
            o,
            s,
            a,
          ).pipe(
            on((l) => {
              if (l instanceof so) return F(null);
              throw l;
            }),
          ),
        ),
        _t((c) => !!c),
        on((c) => {
          if (N0(c)) return yM(r, i, o) ? F(new Ad()) : ei(r);
          throw c;
        }),
      );
    }
    processSegmentAgainstRoute(n, t, r, i, o, s, a, c) {
      return gt(r) !== s && (s === $ || !ka(i, o, r))
        ? ei(i)
        : r.redirectTo === void 0
          ? this.matchSegmentAgainstRoute(n, i, r, o, s, c)
          : this.allowRedirects && a
            ? this.expandSegmentAgainstRouteUsingRedirect(n, i, t, r, o, s, c)
            : ei(i);
    }
    expandSegmentAgainstRouteUsingRedirect(n, t, r, i, o, s, a) {
      let {
        matched: c,
        parameters: l,
        consumedSegments: u,
        positionalParamSegments: d,
        remainingSegments: g,
      } = F0(t, i, o);
      if (!c) return ei(t);
      typeof i.redirectTo == "string" &&
        i.redirectTo[0] === "/" &&
        (this.absoluteRedirectCount++,
        this.absoluteRedirectCount > CM && (this.allowRedirects = !1));
      let m = new ri(
          o,
          l,
          Object.freeze(b({}, this.urlTree.queryParams)),
          this.urlTree.fragment,
          d0(i),
          gt(i),
          i.component ?? i._loadedComponent ?? null,
          i,
          f0(i),
        ),
        y = xa(m, a, this.paramsInheritanceStrategy);
      ((m.params = Object.freeze(y.params)), (m.data = Object.freeze(y.data)));
      let C = this.applyRedirects.applyRedirectCommands(
        u,
        i.redirectTo,
        d,
        m,
        n,
      );
      return this.applyRedirects
        .lineralizeSegments(i, C)
        .pipe(Me((I) => this.processSegment(n, r, t, I.concat(g), s, !1, a)));
    }
    matchSegmentAgainstRoute(n, t, r, i, o, s) {
      let a = dM(t, r, i, n, this.urlSerializer);
      return (
        r.path === "**" && (t.children = {}),
        a.pipe(
          ut((c) =>
            c.matched
              ? ((n = r._injector ?? n),
                this.getChildConfig(n, r, i).pipe(
                  ut(({ routes: l }) => {
                    let u = r._loadedInjector ?? n,
                      {
                        parameters: d,
                        consumedSegments: g,
                        remainingSegments: m,
                      } = c,
                      y = new ri(
                        g,
                        d,
                        Object.freeze(b({}, this.urlTree.queryParams)),
                        this.urlTree.fragment,
                        d0(r),
                        gt(r),
                        r.component ?? r._loadedComponent ?? null,
                        r,
                        f0(r),
                      ),
                      C = xa(y, s, this.paramsInheritanceStrategy);
                    ((y.params = Object.freeze(C.params)),
                      (y.data = Object.freeze(C.data)));
                    let { segmentGroup: I, slicedSegments: A } = u0(t, g, m, l);
                    if (A.length === 0 && I.hasChildren())
                      return this.processChildren(u, l, I, y).pipe(
                        U((Y) => new Ye(y, Y)),
                      );
                    if (l.length === 0 && A.length === 0)
                      return F(new Ye(y, []));
                    let H = gt(r) === o;
                    return this.processSegment(
                      u,
                      l,
                      I,
                      A,
                      H ? $ : o,
                      !0,
                      y,
                    ).pipe(U((Y) => new Ye(y, Y instanceof Ye ? [Y] : [])));
                  }),
                ))
              : ei(t),
          ),
        )
      );
    }
    getChildConfig(n, t, r) {
      return t.children
        ? F({ routes: t.children, injector: n })
        : t.loadChildren
          ? t._loadedRoutes !== void 0
            ? F({ routes: t._loadedRoutes, injector: t._loadedInjector })
            : aM(n, t, r, this.urlSerializer).pipe(
                Me((i) =>
                  i
                    ? this.configLoader.loadChildren(n, t).pipe(
                        Ne((o) => {
                          ((t._loadedRoutes = o.routes),
                            (t._loadedInjector = o.injector));
                        }),
                      )
                    : uM(t),
                ),
              )
          : F({ routes: [], injector: n });
    }
  };
function _M(e) {
  e.sort((n, t) =>
    n.value.outlet === $
      ? -1
      : t.value.outlet === $
        ? 1
        : n.value.outlet.localeCompare(t.value.outlet),
  );
}
function EM(e) {
  let n = e.value.routeConfig;
  return n && n.path === "";
}
function R0(e) {
  let n = [],
    t = new Set();
  for (let r of e) {
    if (!EM(r)) {
      n.push(r);
      continue;
    }
    let i = n.find((o) => r.value.routeConfig === o.value.routeConfig);
    i !== void 0 ? (i.children.push(...r.children), t.add(i)) : n.push(r);
  }
  for (let r of t) {
    let i = R0(r.children);
    n.push(new Ye(r.value, i));
  }
  return n.filter((r) => !t.has(r));
}
function d0(e) {
  return e.data || {};
}
function f0(e) {
  return e.resolve || {};
}
function bM(e, n, t, r, i, o) {
  return Me((s) =>
    vM(e, n, t, r, s.extractedUrl, i, o).pipe(
      U(({ state: a, tree: c }) =>
        z(b({}, s), { targetSnapshot: a, urlAfterRedirects: c }),
      ),
    ),
  );
}
function DM(e, n) {
  return Me((t) => {
    let {
      targetSnapshot: r,
      guards: { canActivateChecks: i },
    } = t;
    if (!i.length) return F(t);
    let o = new Set(i.map((c) => c.route)),
      s = new Set();
    for (let c of o) if (!s.has(c)) for (let l of L0(c)) s.add(l);
    let a = 0;
    return ge(s).pipe(
      Dr((c) =>
        o.has(c)
          ? wM(c, r, e, n)
          : ((c.data = xa(c, c.parent, e).resolve), F(void 0)),
      ),
      Ne(() => a++),
      wr(1),
      Me((c) => (a === s.size ? F(t) : We)),
    );
  });
}
function L0(e) {
  let n = e.children.map((t) => L0(t)).flat();
  return [e, ...n];
}
function wM(e, n, t, r) {
  let i = e.routeConfig,
    o = e._resolve;
  return (
    i?.title !== void 0 && !A0(i) && (o[co] = i.title),
    SM(o, e, n, r).pipe(
      U(
        (s) => (
          (e._resolvedData = s),
          (e.data = xa(e, e.parent, t).resolve),
          null
        ),
      ),
    )
  );
}
function SM(e, n, t, r) {
  let i = ad(e);
  if (i.length === 0) return F({});
  let o = {};
  return ge(i).pipe(
    Me((s) =>
      MM(e[s], n, t, r).pipe(
        _t(),
        Ne((a) => {
          if (a instanceof oo) throw Ta(new eo(), a);
          o[s] = a;
        }),
      ),
    ),
    wr(1),
    Tc(o),
    on((s) => (N0(s) ? We : _r(s))),
  );
}
function MM(e, n, t, r) {
  let i = lo(n) ?? r,
    o = li(e, i),
    s = o.resolve ? o.resolve(n, t) : qt(i, () => o(n, t));
  return Sn(s);
}
function od(e) {
  return ut((n) => {
    let t = e(n);
    return t ? ge(t).pipe(U(() => n)) : F(n);
  });
}
var V0 = (() => {
    class e {
      buildTitle(t) {
        let r,
          i = t.root;
        for (; i !== void 0; )
          ((r = this.getResolvedTitleForRoute(i) ?? r),
            (i = i.children.find((o) => o.outlet === $)));
        return r;
      }
      getResolvedTitleForRoute(t) {
        return t.data[co];
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: () => D(IM), providedIn: "root" });
      }
    }
    return e;
  })(),
  IM = (() => {
    class e extends V0 {
      constructor(t) {
        (super(), (this.title = t));
      }
      updateTitle(t) {
        let r = this.buildTitle(t);
        r !== void 0 && this.title.setTitle(r);
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(B(o0));
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })(),
  Fd = new P("", { providedIn: "root", factory: () => ({}) }),
  xM = (() => {
    class e {
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵcmp = te({
          type: e,
          selectors: [["ng-component"]],
          standalone: !0,
          features: [ie],
          decls: 1,
          vars: 0,
          template: function (r, i) {
            r & 1 && L(0, "router-outlet");
          },
          dependencies: [Nd],
          encapsulation: 2,
        });
      }
    }
    return e;
  })();
function Rd(e) {
  let n = e.children && e.children.map(Rd),
    t = n ? z(b({}, e), { children: n }) : b({}, e);
  return (
    !t.component &&
      !t.loadComponent &&
      (n || t.loadChildren) &&
      t.outlet &&
      t.outlet !== $ &&
      (t.component = xM),
    t
  );
}
var Ld = new P(""),
  AM = (() => {
    class e {
      constructor() {
        ((this.componentLoaders = new WeakMap()),
          (this.childrenLoaders = new WeakMap()),
          (this.compiler = D(Fu)));
      }
      loadComponent(t) {
        if (this.componentLoaders.get(t)) return this.componentLoaders.get(t);
        if (t._loadedComponent) return F(t._loadedComponent);
        this.onLoadStartListener && this.onLoadStartListener(t);
        let r = Sn(t.loadComponent()).pipe(
            U(j0),
            Ne((o) => {
              (this.onLoadEndListener && this.onLoadEndListener(t),
                (t._loadedComponent = o));
            }),
            Di(() => {
              this.componentLoaders.delete(t);
            }),
          ),
          i = new Cr(r, () => new Te()).pipe(vr());
        return (this.componentLoaders.set(t, i), i);
      }
      loadChildren(t, r) {
        if (this.childrenLoaders.get(r)) return this.childrenLoaders.get(r);
        if (r._loadedRoutes)
          return F({ routes: r._loadedRoutes, injector: r._loadedInjector });
        this.onLoadStartListener && this.onLoadStartListener(r);
        let o = TM(r, this.compiler, t, this.onLoadEndListener).pipe(
            Di(() => {
              this.childrenLoaders.delete(r);
            }),
          ),
          s = new Cr(o, () => new Te()).pipe(vr());
        return (this.childrenLoaders.set(r, s), s);
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })();
function TM(e, n, t, r) {
  return Sn(e.loadChildren()).pipe(
    U(j0),
    Me((i) =>
      i instanceof Ni || Array.isArray(i) ? F(i) : ge(n.compileModuleAsync(i)),
    ),
    U((i) => {
      r && r(e);
      let o,
        s,
        a = !1;
      return (
        Array.isArray(i)
          ? ((s = i), (a = !0))
          : ((o = i.create(t).injector),
            (s = o.get(Ld, [], { optional: !0, self: !0 }).flat())),
        { routes: s.map(Rd), injector: o }
      );
    }),
  );
}
function OM(e) {
  return e && typeof e == "object" && "default" in e;
}
function j0(e) {
  return OM(e) ? e.default : e;
}
var Vd = (() => {
    class e {
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: () => D(PM), providedIn: "root" });
      }
    }
    return e;
  })(),
  PM = (() => {
    class e {
      shouldProcessUrl(t) {
        return !0;
      }
      extract(t) {
        return t;
      }
      merge(t, r) {
        return t;
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })(),
  NM = new P("");
var kM = new P(""),
  B0 = (() => {
    class e {
      get hasRequestedNavigation() {
        return this.navigationId !== 0;
      }
      constructor() {
        ((this.currentNavigation = null),
          (this.currentTransition = null),
          (this.lastSuccessfulNavigation = null),
          (this.events = new Te()),
          (this.transitionAbortSubject = new Te()),
          (this.configLoader = D(AM)),
          (this.environmentInjector = D(it)),
          (this.urlSerializer = D(Pa)),
          (this.rootContexts = D(Na)),
          (this.location = D(pe)),
          (this.inputBindingEnabled = D(kd, { optional: !0 }) !== null),
          (this.titleStrategy = D(V0)),
          (this.options = D(Fd, { optional: !0 }) || {}),
          (this.paramsInheritanceStrategy =
            this.options.paramsInheritanceStrategy || "emptyOnly"),
          (this.urlHandlingStrategy = D(Vd)),
          (this.createViewTransition = D(NM, { optional: !0 })),
          (this.navigationErrorHandler = D(kM, { optional: !0 })),
          (this.navigationId = 0),
          (this.afterPreactivation = () => F(void 0)),
          (this.rootComponentType = null));
        let t = (i) => this.events.next(new md(i)),
          r = (i) => this.events.next(new gd(i));
        ((this.configLoader.onLoadEndListener = r),
          (this.configLoader.onLoadStartListener = t));
      }
      complete() {
        this.transitions?.complete();
      }
      handleNavigationRequest(t) {
        let r = ++this.navigationId;
        this.transitions?.next(
          z(b(b({}, this.transitions.value), t), { id: r }),
        );
      }
      setupNavigations(t, r, i) {
        return (
          (this.transitions = new he({
            id: 0,
            currentUrlTree: r,
            currentRawUrl: r,
            extractedUrl: this.urlHandlingStrategy.extract(r),
            urlAfterRedirects: this.urlHandlingStrategy.extract(r),
            rawUrl: r,
            extras: {},
            resolve: () => {},
            reject: () => {},
            promise: Promise.resolve(!0),
            source: Ji,
            restoredState: null,
            currentSnapshot: i.snapshot,
            targetSnapshot: null,
            currentRouterState: i,
            targetRouterState: null,
            guards: { canActivateChecks: [], canDeactivateChecks: [] },
            guardsResult: null,
          })),
          this.transitions.pipe(
            lt((o) => o.id !== 0),
            U((o) =>
              z(b({}, o), {
                extractedUrl: this.urlHandlingStrategy.extract(o.rawUrl),
              }),
            ),
            ut((o) => {
              let s = !1,
                a = !1;
              return F(o).pipe(
                ut((c) => {
                  if (this.navigationId > o.id)
                    return (
                      this.cancelNavigationTransition(
                        o,
                        "",
                        Je.SupersededByNewNavigation,
                      ),
                      We
                    );
                  ((this.currentTransition = o),
                    (this.currentNavigation = {
                      id: c.id,
                      initialUrl: c.rawUrl,
                      extractedUrl: c.extractedUrl,
                      targetBrowserUrl:
                        typeof c.extras.browserUrl == "string"
                          ? this.urlSerializer.parse(c.extras.browserUrl)
                          : c.extras.browserUrl,
                      trigger: c.source,
                      extras: c.extras,
                      previousNavigation: this.lastSuccessfulNavigation
                        ? z(b({}, this.lastSuccessfulNavigation), {
                            previousNavigation: null,
                          })
                        : null,
                    }));
                  let l =
                      !t.navigated ||
                      this.isUpdatingInternalState() ||
                      this.isUpdatedBrowserUrl(),
                    u = c.extras.onSameUrlNavigation ?? t.onSameUrlNavigation;
                  if (!l && u !== "reload") {
                    let d = "";
                    return (
                      this.events.next(
                        new wn(
                          c.id,
                          this.urlSerializer.serialize(c.rawUrl),
                          d,
                          Da.IgnoredSameUrlNavigation,
                        ),
                      ),
                      c.resolve(!1),
                      We
                    );
                  }
                  if (this.urlHandlingStrategy.shouldProcessUrl(c.rawUrl))
                    return F(c).pipe(
                      ut((d) => {
                        let g = this.transitions?.getValue();
                        return (
                          this.events.next(
                            new si(
                              d.id,
                              this.urlSerializer.serialize(d.extractedUrl),
                              d.source,
                              d.restoredState,
                            ),
                          ),
                          g !== this.transitions?.getValue()
                            ? We
                            : Promise.resolve(d)
                        );
                      }),
                      bM(
                        this.environmentInjector,
                        this.configLoader,
                        this.rootComponentType,
                        t.config,
                        this.urlSerializer,
                        this.paramsInheritanceStrategy,
                      ),
                      Ne((d) => {
                        ((o.targetSnapshot = d.targetSnapshot),
                          (o.urlAfterRedirects = d.urlAfterRedirects),
                          (this.currentNavigation = z(
                            b({}, this.currentNavigation),
                            { finalUrl: d.urlAfterRedirects },
                          )));
                        let g = new wa(
                          d.id,
                          this.urlSerializer.serialize(d.extractedUrl),
                          this.urlSerializer.serialize(d.urlAfterRedirects),
                          d.targetSnapshot,
                        );
                        this.events.next(g);
                      }),
                    );
                  if (
                    l &&
                    this.urlHandlingStrategy.shouldProcessUrl(c.currentRawUrl)
                  ) {
                    let {
                        id: d,
                        extractedUrl: g,
                        source: m,
                        restoredState: y,
                        extras: C,
                      } = c,
                      I = new si(d, this.urlSerializer.serialize(g), m, y);
                    this.events.next(I);
                    let A = I0(this.rootComponentType).snapshot;
                    return (
                      (this.currentTransition = o =
                        z(b({}, c), {
                          targetSnapshot: A,
                          urlAfterRedirects: g,
                          extras: z(b({}, C), {
                            skipLocationChange: !1,
                            replaceUrl: !1,
                          }),
                        })),
                      (this.currentNavigation.finalUrl = g),
                      F(o)
                    );
                  } else {
                    let d = "";
                    return (
                      this.events.next(
                        new wn(
                          c.id,
                          this.urlSerializer.serialize(c.extractedUrl),
                          d,
                          Da.IgnoredByUrlHandlingStrategy,
                        ),
                      ),
                      c.resolve(!1),
                      We
                    );
                  }
                }),
                Ne((c) => {
                  let l = new dd(
                    c.id,
                    this.urlSerializer.serialize(c.extractedUrl),
                    this.urlSerializer.serialize(c.urlAfterRedirects),
                    c.targetSnapshot,
                  );
                  this.events.next(l);
                }),
                U(
                  (c) => (
                    (this.currentTransition = o =
                      z(b({}, c), {
                        guards: HS(
                          c.targetSnapshot,
                          c.currentSnapshot,
                          this.rootContexts,
                        ),
                      })),
                    o
                  ),
                ),
                XS(this.environmentInjector, (c) => this.events.next(c)),
                Ne((c) => {
                  if (
                    ((o.guardsResult = c.guardsResult),
                    c.guardsResult && typeof c.guardsResult != "boolean")
                  )
                    throw Ta(this.urlSerializer, c.guardsResult);
                  let l = new fd(
                    c.id,
                    this.urlSerializer.serialize(c.extractedUrl),
                    this.urlSerializer.serialize(c.urlAfterRedirects),
                    c.targetSnapshot,
                    !!c.guardsResult,
                  );
                  this.events.next(l);
                }),
                lt((c) =>
                  c.guardsResult
                    ? !0
                    : (this.cancelNavigationTransition(c, "", Je.GuardRejected),
                      !1),
                ),
                od((c) => {
                  if (c.guards.canActivateChecks.length)
                    return F(c).pipe(
                      Ne((l) => {
                        let u = new hd(
                          l.id,
                          this.urlSerializer.serialize(l.extractedUrl),
                          this.urlSerializer.serialize(l.urlAfterRedirects),
                          l.targetSnapshot,
                        );
                        this.events.next(u);
                      }),
                      ut((l) => {
                        let u = !1;
                        return F(l).pipe(
                          DM(
                            this.paramsInheritanceStrategy,
                            this.environmentInjector,
                          ),
                          Ne({
                            next: () => (u = !0),
                            complete: () => {
                              u ||
                                this.cancelNavigationTransition(
                                  l,
                                  "",
                                  Je.NoDataFromResolver,
                                );
                            },
                          }),
                        );
                      }),
                      Ne((l) => {
                        let u = new pd(
                          l.id,
                          this.urlSerializer.serialize(l.extractedUrl),
                          this.urlSerializer.serialize(l.urlAfterRedirects),
                          l.targetSnapshot,
                        );
                        this.events.next(u);
                      }),
                    );
                }),
                od((c) => {
                  let l = (u) => {
                    let d = [];
                    u.routeConfig?.loadComponent &&
                      !u.routeConfig._loadedComponent &&
                      d.push(
                        this.configLoader.loadComponent(u.routeConfig).pipe(
                          Ne((g) => {
                            u.component = g;
                          }),
                          U(() => {}),
                        ),
                      );
                    for (let g of u.children) d.push(...l(g));
                    return d;
                  };
                  return es(l(c.targetSnapshot.root)).pipe(sn(null), jt(1));
                }),
                od(() => this.afterPreactivation()),
                ut(() => {
                  let { currentSnapshot: c, targetSnapshot: l } = o,
                    u = this.createViewTransition?.(
                      this.environmentInjector,
                      c.root,
                      l.root,
                    );
                  return u ? ge(u).pipe(U(() => o)) : F(o);
                }),
                U((c) => {
                  let l = LS(
                    t.routeReuseStrategy,
                    c.targetSnapshot,
                    c.currentRouterState,
                  );
                  return (
                    (this.currentTransition = o =
                      z(b({}, c), { targetRouterState: l })),
                    (this.currentNavigation.targetRouterState = l),
                    o
                  );
                }),
                Ne(() => {
                  this.events.next(new ro());
                }),
                $S(
                  this.rootContexts,
                  t.routeReuseStrategy,
                  (c) => this.events.next(c),
                  this.inputBindingEnabled,
                ),
                jt(1),
                Ne({
                  next: (c) => {
                    ((s = !0),
                      (this.lastSuccessfulNavigation = this.currentNavigation),
                      this.events.next(
                        new Nt(
                          c.id,
                          this.urlSerializer.serialize(c.extractedUrl),
                          this.urlSerializer.serialize(c.urlAfterRedirects),
                        ),
                      ),
                      this.titleStrategy?.updateTitle(
                        c.targetRouterState.snapshot,
                      ),
                      c.resolve(!0));
                  },
                  complete: () => {
                    s = !0;
                  },
                }),
                kc(
                  this.transitionAbortSubject.pipe(
                    Ne((c) => {
                      throw c;
                    }),
                  ),
                ),
                Di(() => {
                  (!s &&
                    !a &&
                    this.cancelNavigationTransition(
                      o,
                      "",
                      Je.SupersededByNewNavigation,
                    ),
                    this.currentTransition?.id === o.id &&
                      ((this.currentNavigation = null),
                      (this.currentTransition = null)));
                }),
                on((c) => {
                  if (((a = !0), P0(c)))
                    (this.events.next(
                      new Jt(
                        o.id,
                        this.urlSerializer.serialize(o.extractedUrl),
                        c.message,
                        c.cancellationCode,
                      ),
                    ),
                      BS(c)
                        ? this.events.next(
                            new ai(c.url, c.navigationBehaviorOptions),
                          )
                        : o.resolve(!1));
                  else {
                    let l = new no(
                      o.id,
                      this.urlSerializer.serialize(o.extractedUrl),
                      c,
                      o.targetSnapshot ?? void 0,
                    );
                    try {
                      let u = qt(this.environmentInjector, () =>
                        this.navigationErrorHandler?.(l),
                      );
                      if (u instanceof oo) {
                        let { message: d, cancellationCode: g } = Ta(
                          this.urlSerializer,
                          u,
                        );
                        (this.events.next(
                          new Jt(
                            o.id,
                            this.urlSerializer.serialize(o.extractedUrl),
                            d,
                            g,
                          ),
                        ),
                          this.events.next(
                            new ai(u.redirectTo, u.navigationBehaviorOptions),
                          ));
                      } else {
                        this.events.next(l);
                        let d = t.errorHandler(c);
                        o.resolve(!!d);
                      }
                    } catch (u) {
                      this.options.resolveNavigationPromiseOnError
                        ? o.resolve(!1)
                        : o.reject(u);
                    }
                  }
                  return We;
                }),
              );
            }),
          )
        );
      }
      cancelNavigationTransition(t, r, i) {
        let o = new Jt(
          t.id,
          this.urlSerializer.serialize(t.extractedUrl),
          r,
          i,
        );
        (this.events.next(o), t.resolve(!1));
      }
      isUpdatingInternalState() {
        return (
          this.currentTransition?.extractedUrl.toString() !==
          this.currentTransition?.currentUrlTree.toString()
        );
      }
      isUpdatedBrowserUrl() {
        let t = this.urlHandlingStrategy.extract(
            this.urlSerializer.parse(this.location.path(!0)),
          ),
          r =
            this.currentNavigation?.targetBrowserUrl ??
            this.currentNavigation?.extractedUrl;
        return (
          t.toString() !== r?.toString() &&
          !this.currentNavigation?.extras.skipLocationChange
        );
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })();
function FM(e) {
  return e !== Ji;
}
var RM = (() => {
    class e {
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: () => D(LM), providedIn: "root" });
      }
    }
    return e;
  })(),
  Od = class {
    shouldDetach(n) {
      return !1;
    }
    store(n, t) {}
    shouldAttach(n) {
      return !1;
    }
    retrieve(n) {
      return null;
    }
    shouldReuseRoute(n, t) {
      return n.routeConfig === t.routeConfig;
    }
  },
  LM = (() => {
    class e extends Od {
      static {
        this.ɵfac = (() => {
          let t;
          return function (i) {
            return (t || (t = Jn(e)))(i || e);
          };
        })();
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })(),
  $0 = (() => {
    class e {
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: () => D(VM), providedIn: "root" });
      }
    }
    return e;
  })(),
  VM = (() => {
    class e extends $0 {
      constructor() {
        (super(...arguments),
          (this.location = D(pe)),
          (this.urlSerializer = D(Pa)),
          (this.options = D(Fd, { optional: !0 }) || {}),
          (this.canceledNavigationResolution =
            this.options.canceledNavigationResolution || "replace"),
          (this.urlHandlingStrategy = D(Vd)),
          (this.urlUpdateStrategy =
            this.options.urlUpdateStrategy || "deferred"),
          (this.currentUrlTree = new Xt()),
          (this.rawUrlTree = this.currentUrlTree),
          (this.currentPageId = 0),
          (this.lastSuccessfulId = -1),
          (this.routerState = I0(null)),
          (this.stateMemento = this.createStateMemento()));
      }
      getCurrentUrlTree() {
        return this.currentUrlTree;
      }
      getRawUrlTree() {
        return this.rawUrlTree;
      }
      restoredState() {
        return this.location.getState();
      }
      get browserPageId() {
        return this.canceledNavigationResolution !== "computed"
          ? this.currentPageId
          : (this.restoredState()?.ɵrouterPageId ?? this.currentPageId);
      }
      getRouterState() {
        return this.routerState;
      }
      createStateMemento() {
        return {
          rawUrlTree: this.rawUrlTree,
          currentUrlTree: this.currentUrlTree,
          routerState: this.routerState,
        };
      }
      registerNonRouterCurrentEntryChangeListener(t) {
        return this.location.subscribe((r) => {
          r.type === "popstate" && t(r.url, r.state);
        });
      }
      handleRouterEvent(t, r) {
        if (t instanceof si) this.stateMemento = this.createStateMemento();
        else if (t instanceof wn) this.rawUrlTree = r.initialUrl;
        else if (t instanceof wa) {
          if (
            this.urlUpdateStrategy === "eager" &&
            !r.extras.skipLocationChange
          ) {
            let i = this.urlHandlingStrategy.merge(r.finalUrl, r.initialUrl);
            this.setBrowserUrl(r.targetBrowserUrl ?? i, r);
          }
        } else
          t instanceof ro
            ? ((this.currentUrlTree = r.finalUrl),
              (this.rawUrlTree = this.urlHandlingStrategy.merge(
                r.finalUrl,
                r.initialUrl,
              )),
              (this.routerState = r.targetRouterState),
              this.urlUpdateStrategy === "deferred" &&
                !r.extras.skipLocationChange &&
                this.setBrowserUrl(r.targetBrowserUrl ?? this.rawUrlTree, r))
            : t instanceof Jt &&
                (t.code === Je.GuardRejected ||
                  t.code === Je.NoDataFromResolver)
              ? this.restoreHistory(r)
              : t instanceof no
                ? this.restoreHistory(r, !0)
                : t instanceof Nt &&
                  ((this.lastSuccessfulId = t.id),
                  (this.currentPageId = this.browserPageId));
      }
      setBrowserUrl(t, r) {
        let i = t instanceof Xt ? this.urlSerializer.serialize(t) : t;
        if (this.location.isCurrentPathEqualTo(i) || r.extras.replaceUrl) {
          let o = this.browserPageId,
            s = b(b({}, r.extras.state), this.generateNgRouterState(r.id, o));
          this.location.replaceState(i, "", s);
        } else {
          let o = b(
            b({}, r.extras.state),
            this.generateNgRouterState(r.id, this.browserPageId + 1),
          );
          this.location.go(i, "", o);
        }
      }
      restoreHistory(t, r = !1) {
        if (this.canceledNavigationResolution === "computed") {
          let i = this.browserPageId,
            o = this.currentPageId - i;
          o !== 0
            ? this.location.historyGo(o)
            : this.currentUrlTree === t.finalUrl &&
              o === 0 &&
              (this.resetState(t), this.resetUrlToCurrentUrlTree());
        } else
          this.canceledNavigationResolution === "replace" &&
            (r && this.resetState(t), this.resetUrlToCurrentUrlTree());
      }
      resetState(t) {
        ((this.routerState = this.stateMemento.routerState),
          (this.currentUrlTree = this.stateMemento.currentUrlTree),
          (this.rawUrlTree = this.urlHandlingStrategy.merge(
            this.currentUrlTree,
            t.finalUrl ?? this.rawUrlTree,
          )));
      }
      resetUrlToCurrentUrlTree() {
        this.location.replaceState(
          this.urlSerializer.serialize(this.rawUrlTree),
          "",
          this.generateNgRouterState(this.lastSuccessfulId, this.currentPageId),
        );
      }
      generateNgRouterState(t, r) {
        return this.canceledNavigationResolution === "computed"
          ? { navigationId: t, ɵrouterPageId: r }
          : { navigationId: t };
      }
      static {
        this.ɵfac = (() => {
          let t;
          return function (i) {
            return (t || (t = Jn(e)))(i || e);
          };
        })();
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })(),
  Zi = (function (e) {
    return (
      (e[(e.COMPLETE = 0)] = "COMPLETE"),
      (e[(e.FAILED = 1)] = "FAILED"),
      (e[(e.REDIRECTING = 2)] = "REDIRECTING"),
      e
    );
  })(Zi || {});
function jM(e, n) {
  e.events
    .pipe(
      lt(
        (t) =>
          t instanceof Nt ||
          t instanceof Jt ||
          t instanceof no ||
          t instanceof wn,
      ),
      U((t) =>
        t instanceof Nt || t instanceof wn
          ? Zi.COMPLETE
          : (
                t instanceof Jt
                  ? t.code === Je.Redirect ||
                    t.code === Je.SupersededByNewNavigation
                  : !1
              )
            ? Zi.REDIRECTING
            : Zi.FAILED,
      ),
      lt((t) => t !== Zi.REDIRECTING),
      jt(1),
    )
    .subscribe(() => {
      n();
    });
}
function BM(e) {
  throw e;
}
var $M = {
    paths: "exact",
    fragment: "ignored",
    matrixParams: "ignored",
    queryParams: "exact",
  },
  HM = {
    paths: "subset",
    fragment: "ignored",
    matrixParams: "ignored",
    queryParams: "subset",
  },
  ve = (() => {
    class e {
      get currentUrlTree() {
        return this.stateManager.getCurrentUrlTree();
      }
      get rawUrlTree() {
        return this.stateManager.getRawUrlTree();
      }
      get events() {
        return this._events;
      }
      get routerState() {
        return this.stateManager.getRouterState();
      }
      constructor() {
        ((this.disposed = !1),
          (this.console = D(ca)),
          (this.stateManager = D($0)),
          (this.options = D(Fd, { optional: !0 }) || {}),
          (this.pendingTasks = D(Ur)),
          (this.urlUpdateStrategy =
            this.options.urlUpdateStrategy || "deferred"),
          (this.navigationTransitions = D(B0)),
          (this.urlSerializer = D(Pa)),
          (this.location = D(pe)),
          (this.urlHandlingStrategy = D(Vd)),
          (this._events = new Te()),
          (this.errorHandler = this.options.errorHandler || BM),
          (this.navigated = !1),
          (this.routeReuseStrategy = D(RM)),
          (this.onSameUrlNavigation =
            this.options.onSameUrlNavigation || "ignore"),
          (this.config = D(Ld, { optional: !0 })?.flat() ?? []),
          (this.componentInputBindingEnabled = !!D(kd, { optional: !0 })),
          (this.eventsSubscription = new _e()),
          this.resetConfig(this.config),
          this.navigationTransitions
            .setupNavigations(this, this.currentUrlTree, this.routerState)
            .subscribe({
              error: (t) => {
                this.console.warn(t);
              },
            }),
          this.subscribeToNavigationEvents());
      }
      subscribeToNavigationEvents() {
        let t = this.navigationTransitions.events.subscribe((r) => {
          try {
            let i = this.navigationTransitions.currentTransition,
              o = this.navigationTransitions.currentNavigation;
            if (i !== null && o !== null) {
              if (
                (this.stateManager.handleRouterEvent(r, o),
                r instanceof Jt &&
                  r.code !== Je.Redirect &&
                  r.code !== Je.SupersededByNewNavigation)
              )
                this.navigated = !0;
              else if (r instanceof Nt) this.navigated = !0;
              else if (r instanceof ai) {
                let s = r.navigationBehaviorOptions,
                  a = this.urlHandlingStrategy.merge(r.url, i.currentRawUrl),
                  c = b(
                    {
                      browserUrl: i.extras.browserUrl,
                      info: i.extras.info,
                      skipLocationChange: i.extras.skipLocationChange,
                      replaceUrl:
                        i.extras.replaceUrl ||
                        this.urlUpdateStrategy === "eager" ||
                        FM(i.source),
                    },
                    s,
                  );
                this.scheduleNavigation(a, Ji, null, c, {
                  resolve: i.resolve,
                  reject: i.reject,
                  promise: i.promise,
                });
              }
            }
            zM(r) && this._events.next(r);
          } catch (i) {
            this.navigationTransitions.transitionAbortSubject.next(i);
          }
        });
        this.eventsSubscription.add(t);
      }
      resetRootComponentType(t) {
        ((this.routerState.root.component = t),
          (this.navigationTransitions.rootComponentType = t));
      }
      initialNavigation() {
        (this.setUpLocationChangeListener(),
          this.navigationTransitions.hasRequestedNavigation ||
            this.navigateToSyncWithBrowser(
              this.location.path(!0),
              Ji,
              this.stateManager.restoredState(),
            ));
      }
      setUpLocationChangeListener() {
        this.nonRouterCurrentEntryChangeSubscription ??=
          this.stateManager.registerNonRouterCurrentEntryChangeListener(
            (t, r) => {
              setTimeout(() => {
                this.navigateToSyncWithBrowser(t, "popstate", r);
              }, 0);
            },
          );
      }
      navigateToSyncWithBrowser(t, r, i) {
        let o = { replaceUrl: !0 },
          s = i?.navigationId ? i : null;
        if (i) {
          let c = b({}, i);
          (delete c.navigationId,
            delete c.ɵrouterPageId,
            Object.keys(c).length !== 0 && (o.state = c));
        }
        let a = this.parseUrl(t);
        this.scheduleNavigation(a, r, s, o);
      }
      get url() {
        return this.serializeUrl(this.currentUrlTree);
      }
      getCurrentNavigation() {
        return this.navigationTransitions.currentNavigation;
      }
      get lastSuccessfulNavigation() {
        return this.navigationTransitions.lastSuccessfulNavigation;
      }
      resetConfig(t) {
        ((this.config = t.map(Rd)), (this.navigated = !1));
      }
      ngOnDestroy() {
        this.dispose();
      }
      dispose() {
        (this.navigationTransitions.complete(),
          this.nonRouterCurrentEntryChangeSubscription &&
            (this.nonRouterCurrentEntryChangeSubscription.unsubscribe(),
            (this.nonRouterCurrentEntryChangeSubscription = void 0)),
          (this.disposed = !0),
          this.eventsSubscription.unsubscribe());
      }
      createUrlTree(t, r = {}) {
        let {
            relativeTo: i,
            queryParams: o,
            fragment: s,
            queryParamsHandling: a,
            preserveFragment: c,
          } = r,
          l = c ? this.currentUrlTree.fragment : s,
          u = null;
        switch (a ?? this.options.defaultQueryParamsHandling) {
          case "merge":
            u = b(b({}, this.currentUrlTree.queryParams), o);
            break;
          case "preserve":
            u = this.currentUrlTree.queryParams;
            break;
          default:
            u = o || null;
        }
        u !== null && (u = this.removeEmptyProps(u));
        let d;
        try {
          let g = i ? i.snapshot : this.routerState.snapshot.root;
          d = D0(g);
        } catch {
          ((typeof t[0] != "string" || t[0][0] !== "/") && (t = []),
            (d = this.currentUrlTree.root));
        }
        return w0(d, t, u, l ?? null);
      }
      navigateByUrl(t, r = { skipLocationChange: !1 }) {
        let i = sr(t) ? t : this.parseUrl(t),
          o = this.urlHandlingStrategy.merge(i, this.rawUrlTree);
        return this.scheduleNavigation(o, Ji, null, r);
      }
      navigate(t, r = { skipLocationChange: !1 }) {
        return (UM(t), this.navigateByUrl(this.createUrlTree(t, r), r));
      }
      serializeUrl(t) {
        return this.urlSerializer.serialize(t);
      }
      parseUrl(t) {
        try {
          return this.urlSerializer.parse(t);
        } catch {
          return this.urlSerializer.parse("/");
        }
      }
      isActive(t, r) {
        let i;
        if (
          (r === !0 ? (i = b({}, $M)) : r === !1 ? (i = b({}, HM)) : (i = r),
          sr(t))
        )
          return s0(this.currentUrlTree, t, i);
        let o = this.parseUrl(t);
        return s0(this.currentUrlTree, o, i);
      }
      removeEmptyProps(t) {
        return Object.entries(t).reduce(
          (r, [i, o]) => (o != null && (r[i] = o), r),
          {},
        );
      }
      scheduleNavigation(t, r, i, o, s) {
        if (this.disposed) return Promise.resolve(!1);
        let a, c, l;
        s
          ? ((a = s.resolve), (c = s.reject), (l = s.promise))
          : (l = new Promise((d, g) => {
              ((a = d), (c = g));
            }));
        let u = this.pendingTasks.add();
        return (
          jM(this, () => {
            queueMicrotask(() => this.pendingTasks.remove(u));
          }),
          this.navigationTransitions.handleNavigationRequest({
            source: r,
            restoredState: i,
            currentUrlTree: this.currentUrlTree,
            currentRawUrl: this.currentUrlTree,
            rawUrl: t,
            extras: o,
            resolve: a,
            reject: c,
            promise: l,
            currentSnapshot: this.routerState.snapshot,
            currentRouterState: this.routerState,
          }),
          l.catch((d) => Promise.reject(d))
        );
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })();
function UM(e) {
  for (let n = 0; n < e.length; n++) if (e[n] == null) throw new _(4008, !1);
}
function zM(e) {
  return !(e instanceof ro) && !(e instanceof ai);
}
var ze = (() => {
    class e {
      constructor(t, r, i, o, s, a) {
        ((this.router = t),
          (this.route = r),
          (this.tabIndexAttribute = i),
          (this.renderer = o),
          (this.el = s),
          (this.locationStrategy = a),
          (this.href = null),
          (this.onChanges = new Te()),
          (this.preserveFragment = !1),
          (this.skipLocationChange = !1),
          (this.replaceUrl = !1),
          (this.routerLinkInput = null));
        let c = s.nativeElement.tagName?.toLowerCase();
        ((this.isAnchorElement = c === "a" || c === "area"),
          this.isAnchorElement
            ? (this.subscription = t.events.subscribe((l) => {
                l instanceof Nt && this.updateHref();
              }))
            : this.setTabIndexIfNotOnNativeEl("0"));
      }
      setTabIndexIfNotOnNativeEl(t) {
        this.tabIndexAttribute != null ||
          this.isAnchorElement ||
          this.applyAttributeValue("tabindex", t);
      }
      ngOnChanges(t) {
        (this.isAnchorElement && this.updateHref(), this.onChanges.next(this));
      }
      set routerLink(t) {
        t == null
          ? ((this.routerLinkInput = null),
            this.setTabIndexIfNotOnNativeEl(null))
          : (sr(t)
              ? (this.routerLinkInput = t)
              : (this.routerLinkInput = Array.isArray(t) ? t : [t]),
            this.setTabIndexIfNotOnNativeEl("0"));
      }
      onClick(t, r, i, o, s) {
        let a = this.urlTree;
        if (
          a === null ||
          (this.isAnchorElement &&
            (t !== 0 ||
              r ||
              i ||
              o ||
              s ||
              (typeof this.target == "string" && this.target != "_self")))
        )
          return !0;
        let c = {
          skipLocationChange: this.skipLocationChange,
          replaceUrl: this.replaceUrl,
          state: this.state,
          info: this.info,
        };
        return (this.router.navigateByUrl(a, c), !this.isAnchorElement);
      }
      ngOnDestroy() {
        this.subscription?.unsubscribe();
      }
      updateHref() {
        let t = this.urlTree;
        this.href =
          t !== null && this.locationStrategy
            ? this.locationStrategy?.prepareExternalUrl(
                this.router.serializeUrl(t),
              )
            : null;
        let r =
          this.href === null
            ? null
            : xm(
                this.href,
                this.el.nativeElement.tagName.toLowerCase(),
                "href",
              );
        this.applyAttributeValue("href", r);
      }
      applyAttributeValue(t, r) {
        let i = this.renderer,
          o = this.el.nativeElement;
        r !== null ? i.setAttribute(o, t, r) : i.removeAttribute(o, t);
      }
      get urlTree() {
        return this.routerLinkInput === null
          ? null
          : sr(this.routerLinkInput)
            ? this.routerLinkInput
            : this.router.createUrlTree(this.routerLinkInput, {
                relativeTo:
                  this.relativeTo !== void 0 ? this.relativeTo : this.route,
                queryParams: this.queryParams,
                fragment: this.fragment,
                queryParamsHandling: this.queryParamsHandling,
                preserveFragment: this.preserveFragment,
              });
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(
            E(ve),
            E(yt),
            ou("tabindex"),
            E(mt),
            E(Be),
            E(Dn),
          );
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [["", "routerLink", ""]],
          hostVars: 1,
          hostBindings: function (r, i) {
            (r & 1 &&
              S("click", function (s) {
                return i.onClick(
                  s.button,
                  s.ctrlKey,
                  s.shiftKey,
                  s.altKey,
                  s.metaKey,
                );
              }),
              r & 2 && Kt("target", i.target));
          },
          inputs: {
            target: "target",
            queryParams: "queryParams",
            fragment: "fragment",
            queryParamsHandling: "queryParamsHandling",
            state: "state",
            info: "info",
            relativeTo: "relativeTo",
            preserveFragment: [2, "preserveFragment", "preserveFragment", rr],
            skipLocationChange: [
              2,
              "skipLocationChange",
              "skipLocationChange",
              rr,
            ],
            replaceUrl: [2, "replaceUrl", "replaceUrl", rr],
            routerLink: "routerLink",
          },
          standalone: !0,
          features: [Iu, gn],
        });
      }
    }
    return e;
  })(),
  H0 = (() => {
    class e {
      get isActive() {
        return this._isActive;
      }
      constructor(t, r, i, o, s) {
        ((this.router = t),
          (this.element = r),
          (this.renderer = i),
          (this.cdr = o),
          (this.link = s),
          (this.classes = []),
          (this._isActive = !1),
          (this.routerLinkActiveOptions = { exact: !1 }),
          (this.isActiveChange = new Ce()),
          (this.routerEventsSubscription = t.events.subscribe((a) => {
            a instanceof Nt && this.update();
          })));
      }
      ngAfterContentInit() {
        F(this.links.changes, F(null))
          .pipe(Er())
          .subscribe((t) => {
            (this.update(), this.subscribeToEachLinkOnChanges());
          });
      }
      subscribeToEachLinkOnChanges() {
        this.linkInputChangesSubscription?.unsubscribe();
        let t = [...this.links.toArray(), this.link]
          .filter((r) => !!r)
          .map((r) => r.onChanges);
        this.linkInputChangesSubscription = ge(t)
          .pipe(Er())
          .subscribe((r) => {
            this._isActive !== this.isLinkActive(this.router)(r) &&
              this.update();
          });
      }
      set routerLinkActive(t) {
        let r = Array.isArray(t) ? t : t.split(" ");
        this.classes = r.filter((i) => !!i);
      }
      ngOnChanges(t) {
        this.update();
      }
      ngOnDestroy() {
        (this.routerEventsSubscription.unsubscribe(),
          this.linkInputChangesSubscription?.unsubscribe());
      }
      update() {
        !this.links ||
          !this.router.navigated ||
          queueMicrotask(() => {
            let t = this.hasActiveLinks();
            (this.classes.forEach((r) => {
              t
                ? this.renderer.addClass(this.element.nativeElement, r)
                : this.renderer.removeClass(this.element.nativeElement, r);
            }),
              t && this.ariaCurrentWhenActive !== void 0
                ? this.renderer.setAttribute(
                    this.element.nativeElement,
                    "aria-current",
                    this.ariaCurrentWhenActive.toString(),
                  )
                : this.renderer.removeAttribute(
                    this.element.nativeElement,
                    "aria-current",
                  ),
              this._isActive !== t &&
                ((this._isActive = t),
                this.cdr.markForCheck(),
                this.isActiveChange.emit(t)));
          });
      }
      isLinkActive(t) {
        let r = qM(this.routerLinkActiveOptions)
          ? this.routerLinkActiveOptions
          : this.routerLinkActiveOptions.exact || !1;
        return (i) => {
          let o = i.urlTree;
          return o ? t.isActive(o, r) : !1;
        };
      }
      hasActiveLinks() {
        let t = this.isLinkActive(this.router);
        return (this.link && t(this.link)) || this.links.some(t);
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(E(ve), E(Be), E(mt), E(En), E(ze, 8));
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [["", "routerLinkActive", ""]],
          contentQueries: function (r, i, o) {
            if ((r & 1 && _g(o, ze, 5), r & 2)) {
              let s;
              sa((s = aa())) && (i.links = s);
            }
          },
          inputs: {
            routerLinkActiveOptions: "routerLinkActiveOptions",
            ariaCurrentWhenActive: "ariaCurrentWhenActive",
            routerLinkActive: "routerLinkActive",
          },
          outputs: { isActiveChange: "isActiveChange" },
          exportAs: ["routerLinkActive"],
          standalone: !0,
          features: [gn],
        });
      }
    }
    return e;
  })();
function qM(e) {
  return !!e.paths;
}
var U0 = new P(""),
  GM = (() => {
    class e {
      constructor(t, r, i, o, s = {}) {
        ((this.urlSerializer = t),
          (this.transitions = r),
          (this.viewportScroller = i),
          (this.zone = o),
          (this.options = s),
          (this.lastId = 0),
          (this.lastSource = "imperative"),
          (this.restoredId = 0),
          (this.store = {}),
          (s.scrollPositionRestoration ||= "disabled"),
          (s.anchorScrolling ||= "disabled"));
      }
      init() {
        (this.options.scrollPositionRestoration !== "disabled" &&
          this.viewportScroller.setHistoryScrollRestoration("manual"),
          (this.routerEventsSubscription = this.createScrollEvents()),
          (this.scrollEventsSubscription = this.consumeScrollEvents()));
      }
      createScrollEvents() {
        return this.transitions.events.subscribe((t) => {
          t instanceof si
            ? ((this.store[this.lastId] =
                this.viewportScroller.getScrollPosition()),
              (this.lastSource = t.navigationTrigger),
              (this.restoredId = t.restoredState
                ? t.restoredState.navigationId
                : 0))
            : t instanceof Nt
              ? ((this.lastId = t.id),
                this.scheduleScrollEvent(
                  t,
                  this.urlSerializer.parse(t.urlAfterRedirects).fragment,
                ))
              : t instanceof wn &&
                t.code === Da.IgnoredSameUrlNavigation &&
                ((this.lastSource = void 0),
                (this.restoredId = 0),
                this.scheduleScrollEvent(
                  t,
                  this.urlSerializer.parse(t.url).fragment,
                ));
        });
      }
      consumeScrollEvents() {
        return this.transitions.events.subscribe((t) => {
          t instanceof Sa &&
            (t.position
              ? this.options.scrollPositionRestoration === "top"
                ? this.viewportScroller.scrollToPosition([0, 0])
                : this.options.scrollPositionRestoration === "enabled" &&
                  this.viewportScroller.scrollToPosition(t.position)
              : t.anchor && this.options.anchorScrolling === "enabled"
                ? this.viewportScroller.scrollToAnchor(t.anchor)
                : this.options.scrollPositionRestoration !== "disabled" &&
                  this.viewportScroller.scrollToPosition([0, 0]));
        });
      }
      scheduleScrollEvent(t, r) {
        this.zone.runOutsideAngular(() => {
          setTimeout(() => {
            this.zone.run(() => {
              this.transitions.events.next(
                new Sa(
                  t,
                  this.lastSource === "popstate"
                    ? this.store[this.restoredId]
                    : null,
                  r,
                ),
              );
            });
          }, 0);
        });
      }
      ngOnDestroy() {
        (this.routerEventsSubscription?.unsubscribe(),
          this.scrollEventsSubscription?.unsubscribe());
      }
      static {
        this.ɵfac = function (r) {
          $m();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac });
      }
    }
    return e;
  })();
function z0(e, ...n) {
  return Wl([
    { provide: Ld, multi: !0, useValue: e },
    [],
    { provide: yt, useFactory: WM, deps: [ve] },
    { provide: ku, multi: !0, useFactory: KM },
    n.map((t) => t.ɵproviders),
  ]);
}
function WM(e) {
  return e.routerState.root;
}
function q0(e, n) {
  return { ɵkind: e, ɵproviders: n };
}
function G0(e = {}) {
  return q0(4, [
    {
      provide: U0,
      useFactory: () => {
        let t = D(Yg),
          r = D(ye),
          i = D(B0),
          o = D(Pa);
        return new GM(o, i, t, r, e);
      },
    },
  ]);
}
function KM() {
  let e = D(fn);
  return (n) => {
    let t = e.get(nr);
    if (n !== t.components[0]) return;
    let r = e.get(ve),
      i = e.get(QM);
    (e.get(ZM) === 1 && r.initialNavigation(),
      e.get(YM, null, q.Optional)?.setUpPreloading(),
      e.get(U0, null, q.Optional)?.init(),
      r.resetRootComponentType(t.componentTypes[0]),
      i.closed || (i.next(), i.complete(), i.unsubscribe()));
  };
}
var QM = new P("", { factory: () => new Te() }),
  ZM = new P("", { providedIn: "root", factory: () => 1 });
var YM = new P("");
function W0() {
  return q0(6, [{ provide: Dn, useClass: zg }]);
}
var G = (function (e) {
    return (
      (e[(e.State = 0)] = "State"),
      (e[(e.Transition = 1)] = "Transition"),
      (e[(e.Sequence = 2)] = "Sequence"),
      (e[(e.Group = 3)] = "Group"),
      (e[(e.Animate = 4)] = "Animate"),
      (e[(e.Keyframes = 5)] = "Keyframes"),
      (e[(e.Style = 6)] = "Style"),
      (e[(e.Trigger = 7)] = "Trigger"),
      (e[(e.Reference = 8)] = "Reference"),
      (e[(e.AnimateChild = 9)] = "AnimateChild"),
      (e[(e.AnimateRef = 10)] = "AnimateRef"),
      (e[(e.Query = 11)] = "Query"),
      (e[(e.Stagger = 12)] = "Stagger"),
      e
    );
  })(G || {}),
  kt = "*";
function K0(e, n = null) {
  return { type: G.Sequence, steps: e, options: n };
}
function jd(e) {
  return { type: G.Style, styles: e, offset: null };
}
var Mn = class {
    constructor(n = 0, t = 0) {
      ((this._onDoneFns = []),
        (this._onStartFns = []),
        (this._onDestroyFns = []),
        (this._originalOnDoneFns = []),
        (this._originalOnStartFns = []),
        (this._started = !1),
        (this._destroyed = !1),
        (this._finished = !1),
        (this._position = 0),
        (this.parentPlayer = null),
        (this.totalTime = n + t));
    }
    _onFinish() {
      this._finished ||
        ((this._finished = !0),
        this._onDoneFns.forEach((n) => n()),
        (this._onDoneFns = []));
    }
    onStart(n) {
      (this._originalOnStartFns.push(n), this._onStartFns.push(n));
    }
    onDone(n) {
      (this._originalOnDoneFns.push(n), this._onDoneFns.push(n));
    }
    onDestroy(n) {
      this._onDestroyFns.push(n);
    }
    hasStarted() {
      return this._started;
    }
    init() {}
    play() {
      (this.hasStarted() || (this._onStart(), this.triggerMicrotask()),
        (this._started = !0));
    }
    triggerMicrotask() {
      queueMicrotask(() => this._onFinish());
    }
    _onStart() {
      (this._onStartFns.forEach((n) => n()), (this._onStartFns = []));
    }
    pause() {}
    restart() {}
    finish() {
      this._onFinish();
    }
    destroy() {
      this._destroyed ||
        ((this._destroyed = !0),
        this.hasStarted() || this._onStart(),
        this.finish(),
        this._onDestroyFns.forEach((n) => n()),
        (this._onDestroyFns = []));
    }
    reset() {
      ((this._started = !1),
        (this._finished = !1),
        (this._onStartFns = this._originalOnStartFns),
        (this._onDoneFns = this._originalOnDoneFns));
    }
    setPosition(n) {
      this._position = this.totalTime ? n * this.totalTime : 1;
    }
    getPosition() {
      return this.totalTime ? this._position / this.totalTime : 1;
    }
    triggerCallback(n) {
      let t = n == "start" ? this._onStartFns : this._onDoneFns;
      (t.forEach((r) => r()), (t.length = 0));
    }
  },
  fo = class {
    constructor(n) {
      ((this._onDoneFns = []),
        (this._onStartFns = []),
        (this._finished = !1),
        (this._started = !1),
        (this._destroyed = !1),
        (this._onDestroyFns = []),
        (this.parentPlayer = null),
        (this.totalTime = 0),
        (this.players = n));
      let t = 0,
        r = 0,
        i = 0,
        o = this.players.length;
      (o == 0
        ? queueMicrotask(() => this._onFinish())
        : this.players.forEach((s) => {
            (s.onDone(() => {
              ++t == o && this._onFinish();
            }),
              s.onDestroy(() => {
                ++r == o && this._onDestroy();
              }),
              s.onStart(() => {
                ++i == o && this._onStart();
              }));
          }),
        (this.totalTime = this.players.reduce(
          (s, a) => Math.max(s, a.totalTime),
          0,
        )));
    }
    _onFinish() {
      this._finished ||
        ((this._finished = !0),
        this._onDoneFns.forEach((n) => n()),
        (this._onDoneFns = []));
    }
    init() {
      this.players.forEach((n) => n.init());
    }
    onStart(n) {
      this._onStartFns.push(n);
    }
    _onStart() {
      this.hasStarted() ||
        ((this._started = !0),
        this._onStartFns.forEach((n) => n()),
        (this._onStartFns = []));
    }
    onDone(n) {
      this._onDoneFns.push(n);
    }
    onDestroy(n) {
      this._onDestroyFns.push(n);
    }
    hasStarted() {
      return this._started;
    }
    play() {
      (this.parentPlayer || this.init(),
        this._onStart(),
        this.players.forEach((n) => n.play()));
    }
    pause() {
      this.players.forEach((n) => n.pause());
    }
    restart() {
      this.players.forEach((n) => n.restart());
    }
    finish() {
      (this._onFinish(), this.players.forEach((n) => n.finish()));
    }
    destroy() {
      this._onDestroy();
    }
    _onDestroy() {
      this._destroyed ||
        ((this._destroyed = !0),
        this._onFinish(),
        this.players.forEach((n) => n.destroy()),
        this._onDestroyFns.forEach((n) => n()),
        (this._onDestroyFns = []));
    }
    reset() {
      (this.players.forEach((n) => n.reset()),
        (this._destroyed = !1),
        (this._finished = !1),
        (this._started = !1));
    }
    setPosition(n) {
      let t = n * this.totalTime;
      this.players.forEach((r) => {
        let i = r.totalTime ? Math.min(1, t / r.totalTime) : 1;
        r.setPosition(i);
      });
    }
    getPosition() {
      let n = this.players.reduce(
        (t, r) => (t === null || r.totalTime > t.totalTime ? r : t),
        null,
      );
      return n != null ? n.getPosition() : 0;
    }
    beforeDestroy() {
      this.players.forEach((n) => {
        n.beforeDestroy && n.beforeDestroy();
      });
    }
    triggerCallback(n) {
      let t = n == "start" ? this._onStartFns : this._onDoneFns;
      (t.forEach((r) => r()), (t.length = 0));
    }
  },
  Fa = "!";
function Q0(e) {
  return new _(3e3, !1);
}
function JM() {
  return new _(3100, !1);
}
function XM() {
  return new _(3101, !1);
}
function eI(e) {
  return new _(3001, !1);
}
function tI(e) {
  return new _(3003, !1);
}
function nI(e) {
  return new _(3004, !1);
}
function rI(e, n) {
  return new _(3005, !1);
}
function iI() {
  return new _(3006, !1);
}
function oI() {
  return new _(3007, !1);
}
function sI(e, n) {
  return new _(3008, !1);
}
function aI(e) {
  return new _(3002, !1);
}
function cI(e, n, t, r, i) {
  return new _(3010, !1);
}
function lI() {
  return new _(3011, !1);
}
function uI() {
  return new _(3012, !1);
}
function dI() {
  return new _(3200, !1);
}
function fI() {
  return new _(3202, !1);
}
function hI() {
  return new _(3013, !1);
}
function pI(e) {
  return new _(3014, !1);
}
function mI(e) {
  return new _(3015, !1);
}
function gI(e) {
  return new _(3016, !1);
}
function yI(e, n) {
  return new _(3404, !1);
}
function vI(e) {
  return new _(3502, !1);
}
function CI(e) {
  return new _(3503, !1);
}
function _I() {
  return new _(3300, !1);
}
function EI(e) {
  return new _(3504, !1);
}
function bI(e) {
  return new _(3301, !1);
}
function DI(e, n) {
  return new _(3302, !1);
}
function wI(e) {
  return new _(3303, !1);
}
function SI(e, n) {
  return new _(3400, !1);
}
function MI(e) {
  return new _(3401, !1);
}
function II(e) {
  return new _(3402, !1);
}
function xI(e, n) {
  return new _(3505, !1);
}
function In(e) {
  switch (e.length) {
    case 0:
      return new Mn();
    case 1:
      return e[0];
    default:
      return new fo(e);
  }
}
function ly(e, n, t = new Map(), r = new Map()) {
  let i = [],
    o = [],
    s = -1,
    a = null;
  if (
    (n.forEach((c) => {
      let l = c.get("offset"),
        u = l == s,
        d = (u && a) || new Map();
      (c.forEach((g, m) => {
        let y = m,
          C = g;
        if (m !== "offset")
          switch (((y = e.normalizePropertyName(y, i)), C)) {
            case Fa:
              C = t.get(m);
              break;
            case kt:
              C = r.get(m);
              break;
            default:
              C = e.normalizeStyleValue(m, y, C, i);
              break;
          }
        d.set(y, C);
      }),
        u || o.push(d),
        (a = d),
        (s = l));
    }),
    i.length)
  )
    throw vI(i);
  return o;
}
function lf(e, n, t, r) {
  switch (n) {
    case "start":
      e.onStart(() => r(t && Bd(t, "start", e)));
      break;
    case "done":
      e.onDone(() => r(t && Bd(t, "done", e)));
      break;
    case "destroy":
      e.onDestroy(() => r(t && Bd(t, "destroy", e)));
      break;
  }
}
function Bd(e, n, t) {
  let r = t.totalTime,
    i = !!t.disabled,
    o = uf(
      e.element,
      e.triggerName,
      e.fromState,
      e.toState,
      n || e.phaseName,
      r ?? e.totalTime,
      i,
    ),
    s = e._data;
  return (s != null && (o._data = s), o);
}
function uf(e, n, t, r, i = "", o = 0, s) {
  return {
    element: e,
    triggerName: n,
    fromState: t,
    toState: r,
    phaseName: i,
    totalTime: o,
    disabled: !!s,
  };
}
function et(e, n, t) {
  let r = e.get(n);
  return (r || e.set(n, (r = t)), r);
}
function Z0(e) {
  let n = e.indexOf(":"),
    t = e.substring(1, n),
    r = e.slice(n + 1);
  return [t, r];
}
var AI = typeof document > "u" ? null : document.documentElement;
function df(e) {
  let n = e.parentNode || e.host || null;
  return n === AI ? null : n;
}
function TI(e) {
  return e.substring(1, 6) == "ebkit";
}
var ar = null,
  Y0 = !1;
function OI(e) {
  ar ||
    ((ar = PI() || {}), (Y0 = ar.style ? "WebkitAppearance" in ar.style : !1));
  let n = !0;
  return (
    ar.style &&
      !TI(e) &&
      ((n = e in ar.style),
      !n &&
        Y0 &&
        (n = "Webkit" + e.charAt(0).toUpperCase() + e.slice(1) in ar.style)),
    n
  );
}
function PI() {
  return typeof document < "u" ? document.body : null;
}
function uy(e, n) {
  for (; n; ) {
    if (n === e) return !0;
    n = df(n);
  }
  return !1;
}
function dy(e, n, t) {
  if (t) return Array.from(e.querySelectorAll(n));
  let r = e.querySelector(n);
  return r ? [r] : [];
}
var ff = (() => {
    class e {
      validateStyleProperty(t) {
        return OI(t);
      }
      containsElement(t, r) {
        return uy(t, r);
      }
      getParentElement(t) {
        return df(t);
      }
      query(t, r, i) {
        return dy(t, r, i);
      }
      computeStyle(t, r, i) {
        return i || "";
      }
      animate(t, r, i, o, s, a = [], c) {
        return new Mn(i, o);
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac });
      }
    }
    return e;
  })(),
  ur = class {
    static {
      this.NOOP = new ff();
    }
  },
  dr = class {};
var NI = 1e3,
  fy = "{{",
  kI = "}}",
  hy = "ng-enter",
  Gd = "ng-leave",
  Ra = "ng-trigger",
  $a = ".ng-trigger",
  J0 = "ng-animating",
  Wd = ".ng-animating";
function tn(e) {
  if (typeof e == "number") return e;
  let n = e.match(/^(-?[\.\d]+)(m?s)/);
  return !n || n.length < 2 ? 0 : Kd(parseFloat(n[1]), n[2]);
}
function Kd(e, n) {
  switch (n) {
    case "s":
      return e * NI;
    default:
      return e;
  }
}
function Ha(e, n, t) {
  return e.hasOwnProperty("duration") ? e : FI(e, n, t);
}
function FI(e, n, t) {
  let r =
      /^(-?[\.\d]+)(m?s)(?:\s+(-?[\.\d]+)(m?s))?(?:\s+([-a-z]+(?:\(.+?\))?))?$/i,
    i,
    o = 0,
    s = "";
  if (typeof e == "string") {
    let a = e.match(r);
    if (a === null)
      return (n.push(Q0(e)), { duration: 0, delay: 0, easing: "" });
    i = Kd(parseFloat(a[1]), a[2]);
    let c = a[3];
    c != null && (o = Kd(parseFloat(c), a[4]));
    let l = a[5];
    l && (s = l);
  } else i = e;
  if (!t) {
    let a = !1,
      c = n.length;
    (i < 0 && (n.push(JM()), (a = !0)),
      o < 0 && (n.push(XM()), (a = !0)),
      a && n.splice(c, 0, Q0(e)));
  }
  return { duration: i, delay: o, easing: s };
}
function RI(e) {
  return e.length
    ? e[0] instanceof Map
      ? e
      : e.map((n) => new Map(Object.entries(n)))
    : [];
}
function Ft(e, n, t) {
  n.forEach((r, i) => {
    let o = hf(i);
    (t && !t.has(i) && t.set(i, e.style[o]), (e.style[o] = r));
  });
}
function lr(e, n) {
  n.forEach((t, r) => {
    let i = hf(r);
    e.style[i] = "";
  });
}
function ho(e) {
  return Array.isArray(e) ? (e.length == 1 ? e[0] : K0(e)) : e;
}
function LI(e, n, t) {
  let r = n.params || {},
    i = py(e);
  i.length &&
    i.forEach((o) => {
      r.hasOwnProperty(o) || t.push(eI(o));
    });
}
var Qd = new RegExp(`${fy}\\s*(.+?)\\s*${kI}`, "g");
function py(e) {
  let n = [];
  if (typeof e == "string") {
    let t;
    for (; (t = Qd.exec(e)); ) n.push(t[1]);
    Qd.lastIndex = 0;
  }
  return n;
}
function mo(e, n, t) {
  let r = `${e}`,
    i = r.replace(Qd, (o, s) => {
      let a = n[s];
      return (a == null && (t.push(tI(s)), (a = "")), a.toString());
    });
  return i == r ? e : i;
}
var VI = /-+([a-z0-9])/g;
function hf(e) {
  return e.replace(VI, (...n) => n[1].toUpperCase());
}
function jI(e, n) {
  return e === 0 || n === 0;
}
function BI(e, n, t) {
  if (t.size && n.length) {
    let r = n[0],
      i = [];
    if (
      (t.forEach((o, s) => {
        (r.has(s) || i.push(s), r.set(s, o));
      }),
      i.length)
    )
      for (let o = 1; o < n.length; o++) {
        let s = n[o];
        i.forEach((a) => s.set(a, pf(e, a)));
      }
  }
  return n;
}
function Xe(e, n, t) {
  switch (n.type) {
    case G.Trigger:
      return e.visitTrigger(n, t);
    case G.State:
      return e.visitState(n, t);
    case G.Transition:
      return e.visitTransition(n, t);
    case G.Sequence:
      return e.visitSequence(n, t);
    case G.Group:
      return e.visitGroup(n, t);
    case G.Animate:
      return e.visitAnimate(n, t);
    case G.Keyframes:
      return e.visitKeyframes(n, t);
    case G.Style:
      return e.visitStyle(n, t);
    case G.Reference:
      return e.visitReference(n, t);
    case G.AnimateChild:
      return e.visitAnimateChild(n, t);
    case G.AnimateRef:
      return e.visitAnimateRef(n, t);
    case G.Query:
      return e.visitQuery(n, t);
    case G.Stagger:
      return e.visitStagger(n, t);
    default:
      throw nI(n.type);
  }
}
function pf(e, n) {
  return window.getComputedStyle(e)[n];
}
var $I = new Set([
    "width",
    "height",
    "minWidth",
    "minHeight",
    "maxWidth",
    "maxHeight",
    "left",
    "top",
    "bottom",
    "right",
    "fontSize",
    "outlineWidth",
    "outlineOffset",
    "paddingTop",
    "paddingLeft",
    "paddingBottom",
    "paddingRight",
    "marginTop",
    "marginLeft",
    "marginBottom",
    "marginRight",
    "borderRadius",
    "borderWidth",
    "borderTopWidth",
    "borderLeftWidth",
    "borderRightWidth",
    "borderBottomWidth",
    "textIndent",
    "perspective",
  ]),
  Ua = class extends dr {
    normalizePropertyName(n, t) {
      return hf(n);
    }
    normalizeStyleValue(n, t, r, i) {
      let o = "",
        s = r.toString().trim();
      if ($I.has(t) && r !== 0 && r !== "0")
        if (typeof r == "number") o = "px";
        else {
          let a = r.match(/^[+-]?[\d\.]+([a-z]*)$/);
          a && a[1].length == 0 && i.push(rI(n, r));
        }
      return s + o;
    }
  };
var za = "*";
function HI(e, n) {
  let t = [];
  return (
    typeof e == "string"
      ? e.split(/\s*,\s*/).forEach((r) => UI(r, t, n))
      : t.push(e),
    t
  );
}
function UI(e, n, t) {
  if (e[0] == ":") {
    let c = zI(e, t);
    if (typeof c == "function") {
      n.push(c);
      return;
    }
    e = c;
  }
  let r = e.match(/^(\*|[-\w]+)\s*(<?[=-]>)\s*(\*|[-\w]+)$/);
  if (r == null || r.length < 4) return (t.push(mI(e)), n);
  let i = r[1],
    o = r[2],
    s = r[3];
  n.push(X0(i, s));
  let a = i == za && s == za;
  o[0] == "<" && !a && n.push(X0(s, i));
}
function zI(e, n) {
  switch (e) {
    case ":enter":
      return "void => *";
    case ":leave":
      return "* => void";
    case ":increment":
      return (t, r) => parseFloat(r) > parseFloat(t);
    case ":decrement":
      return (t, r) => parseFloat(r) < parseFloat(t);
    default:
      return (n.push(gI(e)), "* => *");
  }
}
var La = new Set(["true", "1"]),
  Va = new Set(["false", "0"]);
function X0(e, n) {
  let t = La.has(e) || Va.has(e),
    r = La.has(n) || Va.has(n);
  return (i, o) => {
    let s = e == za || e == i,
      a = n == za || n == o;
    return (
      !s && t && typeof i == "boolean" && (s = i ? La.has(e) : Va.has(e)),
      !a && r && typeof o == "boolean" && (a = o ? La.has(n) : Va.has(n)),
      s && a
    );
  };
}
var my = ":self",
  qI = new RegExp(`s*${my}s*,?`, "g");
function gy(e, n, t, r) {
  return new Zd(e).build(n, t, r);
}
var ey = "",
  Zd = class {
    constructor(n) {
      this._driver = n;
    }
    build(n, t, r) {
      let i = new Yd(t);
      return (this._resetContextStyleTimingState(i), Xe(this, ho(n), i));
    }
    _resetContextStyleTimingState(n) {
      ((n.currentQuerySelector = ey),
        (n.collectedStyles = new Map()),
        n.collectedStyles.set(ey, new Map()),
        (n.currentTime = 0));
    }
    visitTrigger(n, t) {
      let r = (t.queryCount = 0),
        i = (t.depCount = 0),
        o = [],
        s = [];
      return (
        n.name.charAt(0) == "@" && t.errors.push(iI()),
        n.definitions.forEach((a) => {
          if ((this._resetContextStyleTimingState(t), a.type == G.State)) {
            let c = a,
              l = c.name;
            (l
              .toString()
              .split(/\s*,\s*/)
              .forEach((u) => {
                ((c.name = u), o.push(this.visitState(c, t)));
              }),
              (c.name = l));
          } else if (a.type == G.Transition) {
            let c = this.visitTransition(a, t);
            ((r += c.queryCount), (i += c.depCount), s.push(c));
          } else t.errors.push(oI());
        }),
        {
          type: G.Trigger,
          name: n.name,
          states: o,
          transitions: s,
          queryCount: r,
          depCount: i,
          options: null,
        }
      );
    }
    visitState(n, t) {
      let r = this.visitStyle(n.styles, t),
        i = (n.options && n.options.params) || null;
      if (r.containsDynamicStyles) {
        let o = new Set(),
          s = i || {};
        (r.styles.forEach((a) => {
          a instanceof Map &&
            a.forEach((c) => {
              py(c).forEach((l) => {
                s.hasOwnProperty(l) || o.add(l);
              });
            });
        }),
          o.size && t.errors.push(sI(n.name, [...o.values()])));
      }
      return {
        type: G.State,
        name: n.name,
        style: r,
        options: i ? { params: i } : null,
      };
    }
    visitTransition(n, t) {
      ((t.queryCount = 0), (t.depCount = 0));
      let r = Xe(this, ho(n.animation), t),
        i = HI(n.expr, t.errors);
      return {
        type: G.Transition,
        matchers: i,
        animation: r,
        queryCount: t.queryCount,
        depCount: t.depCount,
        options: cr(n.options),
      };
    }
    visitSequence(n, t) {
      return {
        type: G.Sequence,
        steps: n.steps.map((r) => Xe(this, r, t)),
        options: cr(n.options),
      };
    }
    visitGroup(n, t) {
      let r = t.currentTime,
        i = 0,
        o = n.steps.map((s) => {
          t.currentTime = r;
          let a = Xe(this, s, t);
          return ((i = Math.max(i, t.currentTime)), a);
        });
      return (
        (t.currentTime = i),
        { type: G.Group, steps: o, options: cr(n.options) }
      );
    }
    visitAnimate(n, t) {
      let r = QI(n.timings, t.errors);
      t.currentAnimateTimings = r;
      let i,
        o = n.styles ? n.styles : jd({});
      if (o.type == G.Keyframes) i = this.visitKeyframes(o, t);
      else {
        let s = n.styles,
          a = !1;
        if (!s) {
          a = !0;
          let l = {};
          (r.easing && (l.easing = r.easing), (s = jd(l)));
        }
        t.currentTime += r.duration + r.delay;
        let c = this.visitStyle(s, t);
        ((c.isEmptyStep = a), (i = c));
      }
      return (
        (t.currentAnimateTimings = null),
        { type: G.Animate, timings: r, style: i, options: null }
      );
    }
    visitStyle(n, t) {
      let r = this._makeStyleAst(n, t);
      return (this._validateStyleAst(r, t), r);
    }
    _makeStyleAst(n, t) {
      let r = [],
        i = Array.isArray(n.styles) ? n.styles : [n.styles];
      for (let a of i)
        typeof a == "string"
          ? a === kt
            ? r.push(a)
            : t.errors.push(aI(a))
          : r.push(new Map(Object.entries(a)));
      let o = !1,
        s = null;
      return (
        r.forEach((a) => {
          if (
            a instanceof Map &&
            (a.has("easing") && ((s = a.get("easing")), a.delete("easing")), !o)
          ) {
            for (let c of a.values())
              if (c.toString().indexOf(fy) >= 0) {
                o = !0;
                break;
              }
          }
        }),
        {
          type: G.Style,
          styles: r,
          easing: s,
          offset: n.offset,
          containsDynamicStyles: o,
          options: null,
        }
      );
    }
    _validateStyleAst(n, t) {
      let r = t.currentAnimateTimings,
        i = t.currentTime,
        o = t.currentTime;
      (r && o > 0 && (o -= r.duration + r.delay),
        n.styles.forEach((s) => {
          typeof s != "string" &&
            s.forEach((a, c) => {
              let l = t.collectedStyles.get(t.currentQuerySelector),
                u = l.get(c),
                d = !0;
              (u &&
                (o != i &&
                  o >= u.startTime &&
                  i <= u.endTime &&
                  (t.errors.push(cI(c, u.startTime, u.endTime, o, i)),
                  (d = !1)),
                (o = u.startTime)),
                d && l.set(c, { startTime: o, endTime: i }),
                t.options && LI(a, t.options, t.errors));
            });
        }));
    }
    visitKeyframes(n, t) {
      let r = { type: G.Keyframes, styles: [], options: null };
      if (!t.currentAnimateTimings) return (t.errors.push(lI()), r);
      let i = 1,
        o = 0,
        s = [],
        a = !1,
        c = !1,
        l = 0,
        u = n.steps.map((A) => {
          let H = this._makeStyleAst(A, t),
            Y = H.offset != null ? H.offset : KI(H.styles),
            J = 0;
          return (
            Y != null && (o++, (J = H.offset = Y)),
            (c = c || J < 0 || J > 1),
            (a = a || J < l),
            (l = J),
            s.push(J),
            H
          );
        });
      (c && t.errors.push(uI()), a && t.errors.push(dI()));
      let d = n.steps.length,
        g = 0;
      o > 0 && o < d ? t.errors.push(fI()) : o == 0 && (g = i / (d - 1));
      let m = d - 1,
        y = t.currentTime,
        C = t.currentAnimateTimings,
        I = C.duration;
      return (
        u.forEach((A, H) => {
          let Y = g > 0 ? (H == m ? 1 : g * H) : s[H],
            J = Y * I;
          ((t.currentTime = y + C.delay + J),
            (C.duration = J),
            this._validateStyleAst(A, t),
            (A.offset = Y),
            r.styles.push(A));
        }),
        r
      );
    }
    visitReference(n, t) {
      return {
        type: G.Reference,
        animation: Xe(this, ho(n.animation), t),
        options: cr(n.options),
      };
    }
    visitAnimateChild(n, t) {
      return (t.depCount++, { type: G.AnimateChild, options: cr(n.options) });
    }
    visitAnimateRef(n, t) {
      return {
        type: G.AnimateRef,
        animation: this.visitReference(n.animation, t),
        options: cr(n.options),
      };
    }
    visitQuery(n, t) {
      let r = t.currentQuerySelector,
        i = n.options || {};
      (t.queryCount++, (t.currentQuery = n));
      let [o, s] = GI(n.selector);
      ((t.currentQuerySelector = r.length ? r + " " + o : o),
        et(t.collectedStyles, t.currentQuerySelector, new Map()));
      let a = Xe(this, ho(n.animation), t);
      return (
        (t.currentQuery = null),
        (t.currentQuerySelector = r),
        {
          type: G.Query,
          selector: o,
          limit: i.limit || 0,
          optional: !!i.optional,
          includeSelf: s,
          animation: a,
          originalSelector: n.selector,
          options: cr(n.options),
        }
      );
    }
    visitStagger(n, t) {
      t.currentQuery || t.errors.push(hI());
      let r =
        n.timings === "full"
          ? { duration: 0, delay: 0, easing: "full" }
          : Ha(n.timings, t.errors, !0);
      return {
        type: G.Stagger,
        animation: Xe(this, ho(n.animation), t),
        timings: r,
        options: null,
      };
    }
  };
function GI(e) {
  let n = !!e.split(/\s*,\s*/).find((t) => t == my);
  return (
    n && (e = e.replace(qI, "")),
    (e = e
      .replace(/@\*/g, $a)
      .replace(/@\w+/g, (t) => $a + "-" + t.slice(1))
      .replace(/:animating/g, Wd)),
    [e, n]
  );
}
function WI(e) {
  return e ? b({}, e) : null;
}
var Yd = class {
  constructor(n) {
    ((this.errors = n),
      (this.queryCount = 0),
      (this.depCount = 0),
      (this.currentTransition = null),
      (this.currentQuery = null),
      (this.currentQuerySelector = null),
      (this.currentAnimateTimings = null),
      (this.currentTime = 0),
      (this.collectedStyles = new Map()),
      (this.options = null),
      (this.unsupportedCSSPropertiesFound = new Set()));
  }
};
function KI(e) {
  if (typeof e == "string") return null;
  let n = null;
  if (Array.isArray(e))
    e.forEach((t) => {
      if (t instanceof Map && t.has("offset")) {
        let r = t;
        ((n = parseFloat(r.get("offset"))), r.delete("offset"));
      }
    });
  else if (e instanceof Map && e.has("offset")) {
    let t = e;
    ((n = parseFloat(t.get("offset"))), t.delete("offset"));
  }
  return n;
}
function QI(e, n) {
  if (e.hasOwnProperty("duration")) return e;
  if (typeof e == "number") {
    let o = Ha(e, n).duration;
    return $d(o, 0, "");
  }
  let t = e;
  if (t.split(/\s+/).some((o) => o.charAt(0) == "{" && o.charAt(1) == "{")) {
    let o = $d(0, 0, "");
    return ((o.dynamic = !0), (o.strValue = t), o);
  }
  let i = Ha(t, n);
  return $d(i.duration, i.delay, i.easing);
}
function cr(e) {
  return (
    e ? ((e = b({}, e)), e.params && (e.params = WI(e.params))) : (e = {}),
    e
  );
}
function $d(e, n, t) {
  return { duration: e, delay: n, easing: t };
}
function mf(e, n, t, r, i, o, s = null, a = !1) {
  return {
    type: 1,
    element: e,
    keyframes: n,
    preStyleProps: t,
    postStyleProps: r,
    duration: i,
    delay: o,
    totalTime: i + o,
    easing: s,
    subTimeline: a,
  };
}
var go = class {
    constructor() {
      this._map = new Map();
    }
    get(n) {
      return this._map.get(n) || [];
    }
    append(n, t) {
      let r = this._map.get(n);
      (r || this._map.set(n, (r = [])), r.push(...t));
    }
    has(n) {
      return this._map.has(n);
    }
    clear() {
      this._map.clear();
    }
  },
  ZI = 1,
  YI = ":enter",
  JI = new RegExp(YI, "g"),
  XI = ":leave",
  e1 = new RegExp(XI, "g");
function yy(e, n, t, r, i, o = new Map(), s = new Map(), a, c, l = []) {
  return new Jd().buildKeyframes(e, n, t, r, i, o, s, a, c, l);
}
var Jd = class {
    buildKeyframes(n, t, r, i, o, s, a, c, l, u = []) {
      l = l || new go();
      let d = new Xd(n, t, l, i, o, u, []);
      d.options = c;
      let g = c.delay ? tn(c.delay) : 0;
      (d.currentTimeline.delayNextStep(g),
        d.currentTimeline.setStyles([s], null, d.errors, c),
        Xe(this, r, d));
      let m = d.timelines.filter((y) => y.containsAnimation());
      if (m.length && a.size) {
        let y;
        for (let C = m.length - 1; C >= 0; C--) {
          let I = m[C];
          if (I.element === t) {
            y = I;
            break;
          }
        }
        y &&
          !y.allowOnlyTimelineStyles() &&
          y.setStyles([a], null, d.errors, c);
      }
      return m.length
        ? m.map((y) => y.buildKeyframes())
        : [mf(t, [], [], [], 0, g, "", !1)];
    }
    visitTrigger(n, t) {}
    visitState(n, t) {}
    visitTransition(n, t) {}
    visitAnimateChild(n, t) {
      let r = t.subInstructions.get(t.element);
      if (r) {
        let i = t.createSubContext(n.options),
          o = t.currentTimeline.currentTime,
          s = this._visitSubInstructions(r, i, i.options);
        o != s && t.transformIntoNewTimeline(s);
      }
      t.previousNode = n;
    }
    visitAnimateRef(n, t) {
      let r = t.createSubContext(n.options);
      (r.transformIntoNewTimeline(),
        this._applyAnimationRefDelays([n.options, n.animation.options], t, r),
        this.visitReference(n.animation, r),
        t.transformIntoNewTimeline(r.currentTimeline.currentTime),
        (t.previousNode = n));
    }
    _applyAnimationRefDelays(n, t, r) {
      for (let i of n) {
        let o = i?.delay;
        if (o) {
          let s =
            typeof o == "number" ? o : tn(mo(o, i?.params ?? {}, t.errors));
          r.delayNextStep(s);
        }
      }
    }
    _visitSubInstructions(n, t, r) {
      let o = t.currentTimeline.currentTime,
        s = r.duration != null ? tn(r.duration) : null,
        a = r.delay != null ? tn(r.delay) : null;
      return (
        s !== 0 &&
          n.forEach((c) => {
            let l = t.appendInstructionToTimeline(c, s, a);
            o = Math.max(o, l.duration + l.delay);
          }),
        o
      );
    }
    visitReference(n, t) {
      (t.updateOptions(n.options, !0),
        Xe(this, n.animation, t),
        (t.previousNode = n));
    }
    visitSequence(n, t) {
      let r = t.subContextCount,
        i = t,
        o = n.options;
      if (
        o &&
        (o.params || o.delay) &&
        ((i = t.createSubContext(o)),
        i.transformIntoNewTimeline(),
        o.delay != null)
      ) {
        i.previousNode.type == G.Style &&
          (i.currentTimeline.snapshotCurrentStyles(), (i.previousNode = qa));
        let s = tn(o.delay);
        i.delayNextStep(s);
      }
      (n.steps.length &&
        (n.steps.forEach((s) => Xe(this, s, i)),
        i.currentTimeline.applyStylesToKeyframe(),
        i.subContextCount > r && i.transformIntoNewTimeline()),
        (t.previousNode = n));
    }
    visitGroup(n, t) {
      let r = [],
        i = t.currentTimeline.currentTime,
        o = n.options && n.options.delay ? tn(n.options.delay) : 0;
      (n.steps.forEach((s) => {
        let a = t.createSubContext(n.options);
        (o && a.delayNextStep(o),
          Xe(this, s, a),
          (i = Math.max(i, a.currentTimeline.currentTime)),
          r.push(a.currentTimeline));
      }),
        r.forEach((s) => t.currentTimeline.mergeTimelineCollectedStyles(s)),
        t.transformIntoNewTimeline(i),
        (t.previousNode = n));
    }
    _visitTiming(n, t) {
      if (n.dynamic) {
        let r = n.strValue,
          i = t.params ? mo(r, t.params, t.errors) : r;
        return Ha(i, t.errors);
      } else return { duration: n.duration, delay: n.delay, easing: n.easing };
    }
    visitAnimate(n, t) {
      let r = (t.currentAnimateTimings = this._visitTiming(n.timings, t)),
        i = t.currentTimeline;
      r.delay && (t.incrementTime(r.delay), i.snapshotCurrentStyles());
      let o = n.style;
      (o.type == G.Keyframes
        ? this.visitKeyframes(o, t)
        : (t.incrementTime(r.duration),
          this.visitStyle(o, t),
          i.applyStylesToKeyframe()),
        (t.currentAnimateTimings = null),
        (t.previousNode = n));
    }
    visitStyle(n, t) {
      let r = t.currentTimeline,
        i = t.currentAnimateTimings;
      !i && r.hasCurrentStyleProperties() && r.forwardFrame();
      let o = (i && i.easing) || n.easing;
      (n.isEmptyStep
        ? r.applyEmptyStep(o)
        : r.setStyles(n.styles, o, t.errors, t.options),
        (t.previousNode = n));
    }
    visitKeyframes(n, t) {
      let r = t.currentAnimateTimings,
        i = t.currentTimeline.duration,
        o = r.duration,
        a = t.createSubContext().currentTimeline;
      ((a.easing = r.easing),
        n.styles.forEach((c) => {
          let l = c.offset || 0;
          (a.forwardTime(l * o),
            a.setStyles(c.styles, c.easing, t.errors, t.options),
            a.applyStylesToKeyframe());
        }),
        t.currentTimeline.mergeTimelineCollectedStyles(a),
        t.transformIntoNewTimeline(i + o),
        (t.previousNode = n));
    }
    visitQuery(n, t) {
      let r = t.currentTimeline.currentTime,
        i = n.options || {},
        o = i.delay ? tn(i.delay) : 0;
      o &&
        (t.previousNode.type === G.Style ||
          (r == 0 && t.currentTimeline.hasCurrentStyleProperties())) &&
        (t.currentTimeline.snapshotCurrentStyles(), (t.previousNode = qa));
      let s = r,
        a = t.invokeQuery(
          n.selector,
          n.originalSelector,
          n.limit,
          n.includeSelf,
          !!i.optional,
          t.errors,
        );
      t.currentQueryTotal = a.length;
      let c = null;
      (a.forEach((l, u) => {
        t.currentQueryIndex = u;
        let d = t.createSubContext(n.options, l);
        (o && d.delayNextStep(o),
          l === t.element && (c = d.currentTimeline),
          Xe(this, n.animation, d),
          d.currentTimeline.applyStylesToKeyframe());
        let g = d.currentTimeline.currentTime;
        s = Math.max(s, g);
      }),
        (t.currentQueryIndex = 0),
        (t.currentQueryTotal = 0),
        t.transformIntoNewTimeline(s),
        c &&
          (t.currentTimeline.mergeTimelineCollectedStyles(c),
          t.currentTimeline.snapshotCurrentStyles()),
        (t.previousNode = n));
    }
    visitStagger(n, t) {
      let r = t.parentContext,
        i = t.currentTimeline,
        o = n.timings,
        s = Math.abs(o.duration),
        a = s * (t.currentQueryTotal - 1),
        c = s * t.currentQueryIndex;
      switch (o.duration < 0 ? "reverse" : o.easing) {
        case "reverse":
          c = a - c;
          break;
        case "full":
          c = r.currentStaggerTime;
          break;
      }
      let u = t.currentTimeline;
      c && u.delayNextStep(c);
      let d = u.currentTime;
      (Xe(this, n.animation, t),
        (t.previousNode = n),
        (r.currentStaggerTime =
          i.currentTime - d + (i.startTime - r.currentTimeline.startTime)));
    }
  },
  qa = {},
  Xd = class e {
    constructor(n, t, r, i, o, s, a, c) {
      ((this._driver = n),
        (this.element = t),
        (this.subInstructions = r),
        (this._enterClassName = i),
        (this._leaveClassName = o),
        (this.errors = s),
        (this.timelines = a),
        (this.parentContext = null),
        (this.currentAnimateTimings = null),
        (this.previousNode = qa),
        (this.subContextCount = 0),
        (this.options = {}),
        (this.currentQueryIndex = 0),
        (this.currentQueryTotal = 0),
        (this.currentStaggerTime = 0),
        (this.currentTimeline = c || new Ga(this._driver, t, 0)),
        a.push(this.currentTimeline));
    }
    get params() {
      return this.options.params;
    }
    updateOptions(n, t) {
      if (!n) return;
      let r = n,
        i = this.options;
      (r.duration != null && (i.duration = tn(r.duration)),
        r.delay != null && (i.delay = tn(r.delay)));
      let o = r.params;
      if (o) {
        let s = i.params;
        (s || (s = this.options.params = {}),
          Object.keys(o).forEach((a) => {
            (!t || !s.hasOwnProperty(a)) && (s[a] = mo(o[a], s, this.errors));
          }));
      }
    }
    _copyOptions() {
      let n = {};
      if (this.options) {
        let t = this.options.params;
        if (t) {
          let r = (n.params = {});
          Object.keys(t).forEach((i) => {
            r[i] = t[i];
          });
        }
      }
      return n;
    }
    createSubContext(n = null, t, r) {
      let i = t || this.element,
        o = new e(
          this._driver,
          i,
          this.subInstructions,
          this._enterClassName,
          this._leaveClassName,
          this.errors,
          this.timelines,
          this.currentTimeline.fork(i, r || 0),
        );
      return (
        (o.previousNode = this.previousNode),
        (o.currentAnimateTimings = this.currentAnimateTimings),
        (o.options = this._copyOptions()),
        o.updateOptions(n),
        (o.currentQueryIndex = this.currentQueryIndex),
        (o.currentQueryTotal = this.currentQueryTotal),
        (o.parentContext = this),
        this.subContextCount++,
        o
      );
    }
    transformIntoNewTimeline(n) {
      return (
        (this.previousNode = qa),
        (this.currentTimeline = this.currentTimeline.fork(this.element, n)),
        this.timelines.push(this.currentTimeline),
        this.currentTimeline
      );
    }
    appendInstructionToTimeline(n, t, r) {
      let i = {
          duration: t ?? n.duration,
          delay: this.currentTimeline.currentTime + (r ?? 0) + n.delay,
          easing: "",
        },
        o = new ef(
          this._driver,
          n.element,
          n.keyframes,
          n.preStyleProps,
          n.postStyleProps,
          i,
          n.stretchStartingKeyframe,
        );
      return (this.timelines.push(o), i);
    }
    incrementTime(n) {
      this.currentTimeline.forwardTime(this.currentTimeline.duration + n);
    }
    delayNextStep(n) {
      n > 0 && this.currentTimeline.delayNextStep(n);
    }
    invokeQuery(n, t, r, i, o, s) {
      let a = [];
      if ((i && a.push(this.element), n.length > 0)) {
        ((n = n.replace(JI, "." + this._enterClassName)),
          (n = n.replace(e1, "." + this._leaveClassName)));
        let c = r != 1,
          l = this._driver.query(this.element, n, c);
        (r !== 0 &&
          (l = r < 0 ? l.slice(l.length + r, l.length) : l.slice(0, r)),
          a.push(...l));
      }
      return (!o && a.length == 0 && s.push(pI(t)), a);
    }
  },
  Ga = class e {
    constructor(n, t, r, i) {
      ((this._driver = n),
        (this.element = t),
        (this.startTime = r),
        (this._elementTimelineStylesLookup = i),
        (this.duration = 0),
        (this.easing = null),
        (this._previousKeyframe = new Map()),
        (this._currentKeyframe = new Map()),
        (this._keyframes = new Map()),
        (this._styleSummary = new Map()),
        (this._localTimelineStyles = new Map()),
        (this._pendingStyles = new Map()),
        (this._backFill = new Map()),
        (this._currentEmptyStepKeyframe = null),
        this._elementTimelineStylesLookup ||
          (this._elementTimelineStylesLookup = new Map()),
        (this._globalTimelineStyles = this._elementTimelineStylesLookup.get(t)),
        this._globalTimelineStyles ||
          ((this._globalTimelineStyles = this._localTimelineStyles),
          this._elementTimelineStylesLookup.set(t, this._localTimelineStyles)),
        this._loadKeyframe());
    }
    containsAnimation() {
      switch (this._keyframes.size) {
        case 0:
          return !1;
        case 1:
          return this.hasCurrentStyleProperties();
        default:
          return !0;
      }
    }
    hasCurrentStyleProperties() {
      return this._currentKeyframe.size > 0;
    }
    get currentTime() {
      return this.startTime + this.duration;
    }
    delayNextStep(n) {
      let t = this._keyframes.size === 1 && this._pendingStyles.size;
      this.duration || t
        ? (this.forwardTime(this.currentTime + n),
          t && this.snapshotCurrentStyles())
        : (this.startTime += n);
    }
    fork(n, t) {
      return (
        this.applyStylesToKeyframe(),
        new e(
          this._driver,
          n,
          t || this.currentTime,
          this._elementTimelineStylesLookup,
        )
      );
    }
    _loadKeyframe() {
      (this._currentKeyframe &&
        (this._previousKeyframe = this._currentKeyframe),
        (this._currentKeyframe = this._keyframes.get(this.duration)),
        this._currentKeyframe ||
          ((this._currentKeyframe = new Map()),
          this._keyframes.set(this.duration, this._currentKeyframe)));
    }
    forwardFrame() {
      ((this.duration += ZI), this._loadKeyframe());
    }
    forwardTime(n) {
      (this.applyStylesToKeyframe(), (this.duration = n), this._loadKeyframe());
    }
    _updateStyle(n, t) {
      (this._localTimelineStyles.set(n, t),
        this._globalTimelineStyles.set(n, t),
        this._styleSummary.set(n, { time: this.currentTime, value: t }));
    }
    allowOnlyTimelineStyles() {
      return this._currentEmptyStepKeyframe !== this._currentKeyframe;
    }
    applyEmptyStep(n) {
      n && this._previousKeyframe.set("easing", n);
      for (let [t, r] of this._globalTimelineStyles)
        (this._backFill.set(t, r || kt), this._currentKeyframe.set(t, kt));
      this._currentEmptyStepKeyframe = this._currentKeyframe;
    }
    setStyles(n, t, r, i) {
      t && this._previousKeyframe.set("easing", t);
      let o = (i && i.params) || {},
        s = t1(n, this._globalTimelineStyles);
      for (let [a, c] of s) {
        let l = mo(c, o, r);
        (this._pendingStyles.set(a, l),
          this._localTimelineStyles.has(a) ||
            this._backFill.set(a, this._globalTimelineStyles.get(a) ?? kt),
          this._updateStyle(a, l));
      }
    }
    applyStylesToKeyframe() {
      this._pendingStyles.size != 0 &&
        (this._pendingStyles.forEach((n, t) => {
          this._currentKeyframe.set(t, n);
        }),
        this._pendingStyles.clear(),
        this._localTimelineStyles.forEach((n, t) => {
          this._currentKeyframe.has(t) || this._currentKeyframe.set(t, n);
        }));
    }
    snapshotCurrentStyles() {
      for (let [n, t] of this._localTimelineStyles)
        (this._pendingStyles.set(n, t), this._updateStyle(n, t));
    }
    getFinalKeyframe() {
      return this._keyframes.get(this.duration);
    }
    get properties() {
      let n = [];
      for (let t in this._currentKeyframe) n.push(t);
      return n;
    }
    mergeTimelineCollectedStyles(n) {
      n._styleSummary.forEach((t, r) => {
        let i = this._styleSummary.get(r);
        (!i || t.time > i.time) && this._updateStyle(r, t.value);
      });
    }
    buildKeyframes() {
      this.applyStylesToKeyframe();
      let n = new Set(),
        t = new Set(),
        r = this._keyframes.size === 1 && this.duration === 0,
        i = [];
      this._keyframes.forEach((a, c) => {
        let l = new Map([...this._backFill, ...a]);
        (l.forEach((u, d) => {
          u === Fa ? n.add(d) : u === kt && t.add(d);
        }),
          r || l.set("offset", c / this.duration),
          i.push(l));
      });
      let o = [...n.values()],
        s = [...t.values()];
      if (r) {
        let a = i[0],
          c = new Map(a);
        (a.set("offset", 0), c.set("offset", 1), (i = [a, c]));
      }
      return mf(
        this.element,
        i,
        o,
        s,
        this.duration,
        this.startTime,
        this.easing,
        !1,
      );
    }
  },
  ef = class extends Ga {
    constructor(n, t, r, i, o, s, a = !1) {
      (super(n, t, s.delay),
        (this.keyframes = r),
        (this.preStyleProps = i),
        (this.postStyleProps = o),
        (this._stretchStartingKeyframe = a),
        (this.timings = {
          duration: s.duration,
          delay: s.delay,
          easing: s.easing,
        }));
    }
    containsAnimation() {
      return this.keyframes.length > 1;
    }
    buildKeyframes() {
      let n = this.keyframes,
        { delay: t, duration: r, easing: i } = this.timings;
      if (this._stretchStartingKeyframe && t) {
        let o = [],
          s = r + t,
          a = t / s,
          c = new Map(n[0]);
        (c.set("offset", 0), o.push(c));
        let l = new Map(n[0]);
        (l.set("offset", ty(a)), o.push(l));
        let u = n.length - 1;
        for (let d = 1; d <= u; d++) {
          let g = new Map(n[d]),
            m = g.get("offset"),
            y = t + m * r;
          (g.set("offset", ty(y / s)), o.push(g));
        }
        ((r = s), (t = 0), (i = ""), (n = o));
      }
      return mf(
        this.element,
        n,
        this.preStyleProps,
        this.postStyleProps,
        r,
        t,
        i,
        !0,
      );
    }
  };
function ty(e, n = 3) {
  let t = Math.pow(10, n - 1);
  return Math.round(e * t) / t;
}
function t1(e, n) {
  let t = new Map(),
    r;
  return (
    e.forEach((i) => {
      if (i === "*") {
        r ??= n.keys();
        for (let o of r) t.set(o, kt);
      } else for (let [o, s] of i) t.set(o, s);
    }),
    t
  );
}
function ny(e, n, t, r, i, o, s, a, c, l, u, d, g) {
  return {
    type: 0,
    element: e,
    triggerName: n,
    isRemovalTransition: i,
    fromState: t,
    fromStyles: o,
    toState: r,
    toStyles: s,
    timelines: a,
    queriedElements: c,
    preStyleProps: l,
    postStyleProps: u,
    totalTime: d,
    errors: g,
  };
}
var Hd = {},
  Wa = class {
    constructor(n, t, r) {
      ((this._triggerName = n), (this.ast = t), (this._stateStyles = r));
    }
    match(n, t, r, i) {
      return n1(this.ast.matchers, n, t, r, i);
    }
    buildStyles(n, t, r) {
      let i = this._stateStyles.get("*");
      return (
        n !== void 0 && (i = this._stateStyles.get(n?.toString()) || i),
        i ? i.buildStyles(t, r) : new Map()
      );
    }
    build(n, t, r, i, o, s, a, c, l, u) {
      let d = [],
        g = (this.ast.options && this.ast.options.params) || Hd,
        m = (a && a.params) || Hd,
        y = this.buildStyles(r, m, d),
        C = (c && c.params) || Hd,
        I = this.buildStyles(i, C, d),
        A = new Set(),
        H = new Map(),
        Y = new Map(),
        J = i === "void",
        Fe = { params: vy(C, g), delay: this.ast.options?.delay },
        le = u ? [] : yy(n, t, this.ast.animation, o, s, y, I, Fe, l, d),
        me = 0;
      return (
        le.forEach((xe) => {
          me = Math.max(xe.duration + xe.delay, me);
        }),
        d.length
          ? ny(t, this._triggerName, r, i, J, y, I, [], [], H, Y, me, d)
          : (le.forEach((xe) => {
              let Rt = xe.element,
                fr = et(H, Rt, new Set());
              xe.preStyleProps.forEach((xn) => fr.add(xn));
              let xf = et(Y, Rt, new Set());
              (xe.postStyleProps.forEach((xn) => xf.add(xn)),
                Rt !== t && A.add(Rt));
            }),
            ny(
              t,
              this._triggerName,
              r,
              i,
              J,
              y,
              I,
              le,
              [...A.values()],
              H,
              Y,
              me,
            ))
      );
    }
  };
function n1(e, n, t, r, i) {
  return e.some((o) => o(n, t, r, i));
}
function vy(e, n) {
  let t = b({}, n);
  return (
    Object.entries(e).forEach(([r, i]) => {
      i != null && (t[r] = i);
    }),
    t
  );
}
var tf = class {
  constructor(n, t, r) {
    ((this.styles = n), (this.defaultParams = t), (this.normalizer = r));
  }
  buildStyles(n, t) {
    let r = new Map(),
      i = vy(n, this.defaultParams);
    return (
      this.styles.styles.forEach((o) => {
        typeof o != "string" &&
          o.forEach((s, a) => {
            s && (s = mo(s, i, t));
            let c = this.normalizer.normalizePropertyName(a, t);
            ((s = this.normalizer.normalizeStyleValue(a, c, s, t)),
              r.set(a, s));
          });
      }),
      r
    );
  }
};
function r1(e, n, t) {
  return new nf(e, n, t);
}
var nf = class {
  constructor(n, t, r) {
    ((this.name = n),
      (this.ast = t),
      (this._normalizer = r),
      (this.transitionFactories = []),
      (this.states = new Map()),
      t.states.forEach((i) => {
        let o = (i.options && i.options.params) || {};
        this.states.set(i.name, new tf(i.style, o, r));
      }),
      ry(this.states, "true", "1"),
      ry(this.states, "false", "0"),
      t.transitions.forEach((i) => {
        this.transitionFactories.push(new Wa(n, i, this.states));
      }),
      (this.fallbackTransition = i1(n, this.states, this._normalizer)));
  }
  get containsQueries() {
    return this.ast.queryCount > 0;
  }
  matchTransition(n, t, r, i) {
    return this.transitionFactories.find((s) => s.match(n, t, r, i)) || null;
  }
  matchStyles(n, t, r) {
    return this.fallbackTransition.buildStyles(n, t, r);
  }
};
function i1(e, n, t) {
  let r = [(s, a) => !0],
    i = { type: G.Sequence, steps: [], options: null },
    o = {
      type: G.Transition,
      animation: i,
      matchers: r,
      options: null,
      queryCount: 0,
      depCount: 0,
    };
  return new Wa(e, o, n);
}
function ry(e, n, t) {
  e.has(n) ? e.has(t) || e.set(t, e.get(n)) : e.has(t) && e.set(n, e.get(t));
}
var o1 = new go(),
  rf = class {
    constructor(n, t, r) {
      ((this.bodyNode = n),
        (this._driver = t),
        (this._normalizer = r),
        (this._animations = new Map()),
        (this._playersById = new Map()),
        (this.players = []));
    }
    register(n, t) {
      let r = [],
        i = [],
        o = gy(this._driver, t, r, i);
      if (r.length) throw CI(r);
      (i.length && void 0, this._animations.set(n, o));
    }
    _buildPlayer(n, t, r) {
      let i = n.element,
        o = ly(this._normalizer, n.keyframes, t, r);
      return this._driver.animate(i, o, n.duration, n.delay, n.easing, [], !0);
    }
    create(n, t, r = {}) {
      let i = [],
        o = this._animations.get(n),
        s,
        a = new Map();
      if (
        (o
          ? ((s = yy(
              this._driver,
              t,
              o,
              hy,
              Gd,
              new Map(),
              new Map(),
              r,
              o1,
              i,
            )),
            s.forEach((u) => {
              let d = et(a, u.element, new Map());
              u.postStyleProps.forEach((g) => d.set(g, null));
            }))
          : (i.push(_I()), (s = [])),
        i.length)
      )
        throw EI(i);
      a.forEach((u, d) => {
        u.forEach((g, m) => {
          u.set(m, this._driver.computeStyle(d, m, kt));
        });
      });
      let c = s.map((u) => {
          let d = a.get(u.element);
          return this._buildPlayer(u, new Map(), d);
        }),
        l = In(c);
      return (
        this._playersById.set(n, l),
        l.onDestroy(() => this.destroy(n)),
        this.players.push(l),
        l
      );
    }
    destroy(n) {
      let t = this._getPlayer(n);
      (t.destroy(), this._playersById.delete(n));
      let r = this.players.indexOf(t);
      r >= 0 && this.players.splice(r, 1);
    }
    _getPlayer(n) {
      let t = this._playersById.get(n);
      if (!t) throw bI(n);
      return t;
    }
    listen(n, t, r, i) {
      let o = uf(t, "", "", "");
      return (lf(this._getPlayer(n), r, o, i), () => {});
    }
    command(n, t, r, i) {
      if (r == "register") {
        this.register(n, i[0]);
        return;
      }
      if (r == "create") {
        let s = i[0] || {};
        this.create(n, t, s);
        return;
      }
      let o = this._getPlayer(n);
      switch (r) {
        case "play":
          o.play();
          break;
        case "pause":
          o.pause();
          break;
        case "reset":
          o.reset();
          break;
        case "restart":
          o.restart();
          break;
        case "finish":
          o.finish();
          break;
        case "init":
          o.init();
          break;
        case "setPosition":
          o.setPosition(parseFloat(i[0]));
          break;
        case "destroy":
          this.destroy(n);
          break;
      }
    }
  },
  iy = "ng-animate-queued",
  s1 = ".ng-animate-queued",
  Ud = "ng-animate-disabled",
  a1 = ".ng-animate-disabled",
  c1 = "ng-star-inserted",
  l1 = ".ng-star-inserted",
  u1 = [],
  Cy = {
    namespaceId: "",
    setForRemoval: !1,
    setForMove: !1,
    hasAnimation: !1,
    removedBeforeQueried: !1,
  },
  d1 = {
    namespaceId: "",
    setForMove: !1,
    setForRemoval: !1,
    hasAnimation: !1,
    removedBeforeQueried: !0,
  },
  vt = "__ng_removed",
  yo = class {
    get params() {
      return this.options.params;
    }
    constructor(n, t = "") {
      this.namespaceId = t;
      let r = n && n.hasOwnProperty("value"),
        i = r ? n.value : n;
      if (((this.value = h1(i)), r)) {
        let o = n,
          { value: s } = o,
          a = Ff(o, ["value"]);
        this.options = a;
      } else this.options = {};
      this.options.params || (this.options.params = {});
    }
    absorbOptions(n) {
      let t = n.params;
      if (t) {
        let r = this.options.params;
        Object.keys(t).forEach((i) => {
          r[i] == null && (r[i] = t[i]);
        });
      }
    }
  },
  po = "void",
  zd = new yo(po),
  of = class {
    constructor(n, t, r) {
      ((this.id = n),
        (this.hostElement = t),
        (this._engine = r),
        (this.players = []),
        (this._triggers = new Map()),
        (this._queue = []),
        (this._elementListeners = new Map()),
        (this._hostClassName = "ng-tns-" + n),
        at(t, this._hostClassName));
    }
    listen(n, t, r, i) {
      if (!this._triggers.has(t)) throw DI(r, t);
      if (r == null || r.length == 0) throw wI(t);
      if (!p1(r)) throw SI(r, t);
      let o = et(this._elementListeners, n, []),
        s = { name: t, phase: r, callback: i };
      o.push(s);
      let a = et(this._engine.statesByElement, n, new Map());
      return (
        a.has(t) || (at(n, Ra), at(n, Ra + "-" + t), a.set(t, zd)),
        () => {
          this._engine.afterFlush(() => {
            let c = o.indexOf(s);
            (c >= 0 && o.splice(c, 1), this._triggers.has(t) || a.delete(t));
          });
        }
      );
    }
    register(n, t) {
      return this._triggers.has(n) ? !1 : (this._triggers.set(n, t), !0);
    }
    _getTrigger(n) {
      let t = this._triggers.get(n);
      if (!t) throw MI(n);
      return t;
    }
    trigger(n, t, r, i = !0) {
      let o = this._getTrigger(t),
        s = new vo(this.id, t, n),
        a = this._engine.statesByElement.get(n);
      a ||
        (at(n, Ra),
        at(n, Ra + "-" + t),
        this._engine.statesByElement.set(n, (a = new Map())));
      let c = a.get(t),
        l = new yo(r, this.id);
      if (
        (!(r && r.hasOwnProperty("value")) && c && l.absorbOptions(c.options),
        a.set(t, l),
        c || (c = zd),
        !(l.value === po) && c.value === l.value)
      ) {
        if (!y1(c.params, l.params)) {
          let C = [],
            I = o.matchStyles(c.value, c.params, C),
            A = o.matchStyles(l.value, l.params, C);
          C.length
            ? this._engine.reportError(C)
            : this._engine.afterFlush(() => {
                (lr(n, I), Ft(n, A));
              });
        }
        return;
      }
      let g = et(this._engine.playersByElement, n, []);
      g.forEach((C) => {
        C.namespaceId == this.id &&
          C.triggerName == t &&
          C.queued &&
          C.destroy();
      });
      let m = o.matchTransition(c.value, l.value, n, l.params),
        y = !1;
      if (!m) {
        if (!i) return;
        ((m = o.fallbackTransition), (y = !0));
      }
      return (
        this._engine.totalQueuedPlayers++,
        this._queue.push({
          element: n,
          triggerName: t,
          transition: m,
          fromState: c,
          toState: l,
          player: s,
          isFallbackTransition: y,
        }),
        y ||
          (at(n, iy),
          s.onStart(() => {
            ui(n, iy);
          })),
        s.onDone(() => {
          let C = this.players.indexOf(s);
          C >= 0 && this.players.splice(C, 1);
          let I = this._engine.playersByElement.get(n);
          if (I) {
            let A = I.indexOf(s);
            A >= 0 && I.splice(A, 1);
          }
        }),
        this.players.push(s),
        g.push(s),
        s
      );
    }
    deregister(n) {
      (this._triggers.delete(n),
        this._engine.statesByElement.forEach((t) => t.delete(n)),
        this._elementListeners.forEach((t, r) => {
          this._elementListeners.set(
            r,
            t.filter((i) => i.name != n),
          );
        }));
    }
    clearElementCache(n) {
      (this._engine.statesByElement.delete(n),
        this._elementListeners.delete(n));
      let t = this._engine.playersByElement.get(n);
      t &&
        (t.forEach((r) => r.destroy()),
        this._engine.playersByElement.delete(n));
    }
    _signalRemovalForInnerTriggers(n, t) {
      let r = this._engine.driver.query(n, $a, !0);
      (r.forEach((i) => {
        if (i[vt]) return;
        let o = this._engine.fetchNamespacesByElement(i);
        o.size
          ? o.forEach((s) => s.triggerLeaveAnimation(i, t, !1, !0))
          : this.clearElementCache(i);
      }),
        this._engine.afterFlushAnimationsDone(() =>
          r.forEach((i) => this.clearElementCache(i)),
        ));
    }
    triggerLeaveAnimation(n, t, r, i) {
      let o = this._engine.statesByElement.get(n),
        s = new Map();
      if (o) {
        let a = [];
        if (
          (o.forEach((c, l) => {
            if ((s.set(l, c.value), this._triggers.has(l))) {
              let u = this.trigger(n, l, po, i);
              u && a.push(u);
            }
          }),
          a.length)
        )
          return (
            this._engine.markElementAsRemoved(this.id, n, !0, t, s),
            r && In(a).onDone(() => this._engine.processLeaveNode(n)),
            !0
          );
      }
      return !1;
    }
    prepareLeaveAnimationListeners(n) {
      let t = this._elementListeners.get(n),
        r = this._engine.statesByElement.get(n);
      if (t && r) {
        let i = new Set();
        t.forEach((o) => {
          let s = o.name;
          if (i.has(s)) return;
          i.add(s);
          let c = this._triggers.get(s).fallbackTransition,
            l = r.get(s) || zd,
            u = new yo(po),
            d = new vo(this.id, s, n);
          (this._engine.totalQueuedPlayers++,
            this._queue.push({
              element: n,
              triggerName: s,
              transition: c,
              fromState: l,
              toState: u,
              player: d,
              isFallbackTransition: !0,
            }));
        });
      }
    }
    removeNode(n, t) {
      let r = this._engine;
      if (
        (n.childElementCount && this._signalRemovalForInnerTriggers(n, t),
        this.triggerLeaveAnimation(n, t, !0))
      )
        return;
      let i = !1;
      if (r.totalAnimations) {
        let o = r.players.length ? r.playersByQueriedElement.get(n) : [];
        if (o && o.length) i = !0;
        else {
          let s = n;
          for (; (s = s.parentNode); )
            if (r.statesByElement.get(s)) {
              i = !0;
              break;
            }
        }
      }
      if ((this.prepareLeaveAnimationListeners(n), i))
        r.markElementAsRemoved(this.id, n, !1, t);
      else {
        let o = n[vt];
        (!o || o === Cy) &&
          (r.afterFlush(() => this.clearElementCache(n)),
          r.destroyInnerAnimations(n),
          r._onRemovalComplete(n, t));
      }
    }
    insertNode(n, t) {
      at(n, this._hostClassName);
    }
    drainQueuedTransitions(n) {
      let t = [];
      return (
        this._queue.forEach((r) => {
          let i = r.player;
          if (i.destroyed) return;
          let o = r.element,
            s = this._elementListeners.get(o);
          (s &&
            s.forEach((a) => {
              if (a.name == r.triggerName) {
                let c = uf(
                  o,
                  r.triggerName,
                  r.fromState.value,
                  r.toState.value,
                );
                ((c._data = n), lf(r.player, a.phase, c, a.callback));
              }
            }),
            i.markedForDestroy
              ? this._engine.afterFlush(() => {
                  i.destroy();
                })
              : t.push(r));
        }),
        (this._queue = []),
        t.sort((r, i) => {
          let o = r.transition.ast.depCount,
            s = i.transition.ast.depCount;
          return o == 0 || s == 0
            ? o - s
            : this._engine.driver.containsElement(r.element, i.element)
              ? 1
              : -1;
        })
      );
    }
    destroy(n) {
      (this.players.forEach((t) => t.destroy()),
        this._signalRemovalForInnerTriggers(this.hostElement, n));
    }
  },
  sf = class {
    _onRemovalComplete(n, t) {
      this.onRemovalComplete(n, t);
    }
    constructor(n, t, r) {
      ((this.bodyNode = n),
        (this.driver = t),
        (this._normalizer = r),
        (this.players = []),
        (this.newHostElements = new Map()),
        (this.playersByElement = new Map()),
        (this.playersByQueriedElement = new Map()),
        (this.statesByElement = new Map()),
        (this.disabledNodes = new Set()),
        (this.totalAnimations = 0),
        (this.totalQueuedPlayers = 0),
        (this._namespaceLookup = {}),
        (this._namespaceList = []),
        (this._flushFns = []),
        (this._whenQuietFns = []),
        (this.namespacesByHostElement = new Map()),
        (this.collectedEnterElements = []),
        (this.collectedLeaveElements = []),
        (this.onRemovalComplete = (i, o) => {}));
    }
    get queuedPlayers() {
      let n = [];
      return (
        this._namespaceList.forEach((t) => {
          t.players.forEach((r) => {
            r.queued && n.push(r);
          });
        }),
        n
      );
    }
    createNamespace(n, t) {
      let r = new of(n, t, this);
      return (
        this.bodyNode && this.driver.containsElement(this.bodyNode, t)
          ? this._balanceNamespaceList(r, t)
          : (this.newHostElements.set(t, r), this.collectEnterElement(t)),
        (this._namespaceLookup[n] = r)
      );
    }
    _balanceNamespaceList(n, t) {
      let r = this._namespaceList,
        i = this.namespacesByHostElement;
      if (r.length - 1 >= 0) {
        let s = !1,
          a = this.driver.getParentElement(t);
        for (; a; ) {
          let c = i.get(a);
          if (c) {
            let l = r.indexOf(c);
            (r.splice(l + 1, 0, n), (s = !0));
            break;
          }
          a = this.driver.getParentElement(a);
        }
        s || r.unshift(n);
      } else r.push(n);
      return (i.set(t, n), n);
    }
    register(n, t) {
      let r = this._namespaceLookup[n];
      return (r || (r = this.createNamespace(n, t)), r);
    }
    registerTrigger(n, t, r) {
      let i = this._namespaceLookup[n];
      i && i.register(t, r) && this.totalAnimations++;
    }
    destroy(n, t) {
      n &&
        (this.afterFlush(() => {}),
        this.afterFlushAnimationsDone(() => {
          let r = this._fetchNamespace(n);
          this.namespacesByHostElement.delete(r.hostElement);
          let i = this._namespaceList.indexOf(r);
          (i >= 0 && this._namespaceList.splice(i, 1),
            r.destroy(t),
            delete this._namespaceLookup[n]);
        }));
    }
    _fetchNamespace(n) {
      return this._namespaceLookup[n];
    }
    fetchNamespacesByElement(n) {
      let t = new Set(),
        r = this.statesByElement.get(n);
      if (r) {
        for (let i of r.values())
          if (i.namespaceId) {
            let o = this._fetchNamespace(i.namespaceId);
            o && t.add(o);
          }
      }
      return t;
    }
    trigger(n, t, r, i) {
      if (ja(t)) {
        let o = this._fetchNamespace(n);
        if (o) return (o.trigger(t, r, i), !0);
      }
      return !1;
    }
    insertNode(n, t, r, i) {
      if (!ja(t)) return;
      let o = t[vt];
      if (o && o.setForRemoval) {
        ((o.setForRemoval = !1), (o.setForMove = !0));
        let s = this.collectedLeaveElements.indexOf(t);
        s >= 0 && this.collectedLeaveElements.splice(s, 1);
      }
      if (n) {
        let s = this._fetchNamespace(n);
        s && s.insertNode(t, r);
      }
      i && this.collectEnterElement(t);
    }
    collectEnterElement(n) {
      this.collectedEnterElements.push(n);
    }
    markElementAsDisabled(n, t) {
      t
        ? this.disabledNodes.has(n) || (this.disabledNodes.add(n), at(n, Ud))
        : this.disabledNodes.has(n) &&
          (this.disabledNodes.delete(n), ui(n, Ud));
    }
    removeNode(n, t, r) {
      if (ja(t)) {
        let i = n ? this._fetchNamespace(n) : null;
        i ? i.removeNode(t, r) : this.markElementAsRemoved(n, t, !1, r);
        let o = this.namespacesByHostElement.get(t);
        o && o.id !== n && o.removeNode(t, r);
      } else this._onRemovalComplete(t, r);
    }
    markElementAsRemoved(n, t, r, i, o) {
      (this.collectedLeaveElements.push(t),
        (t[vt] = {
          namespaceId: n,
          setForRemoval: i,
          hasAnimation: r,
          removedBeforeQueried: !1,
          previousTriggersValues: o,
        }));
    }
    listen(n, t, r, i, o) {
      return ja(t) ? this._fetchNamespace(n).listen(t, r, i, o) : () => {};
    }
    _buildInstruction(n, t, r, i, o) {
      return n.transition.build(
        this.driver,
        n.element,
        n.fromState.value,
        n.toState.value,
        r,
        i,
        n.fromState.options,
        n.toState.options,
        t,
        o,
      );
    }
    destroyInnerAnimations(n) {
      let t = this.driver.query(n, $a, !0);
      (t.forEach((r) => this.destroyActiveAnimationsForElement(r)),
        this.playersByQueriedElement.size != 0 &&
          ((t = this.driver.query(n, Wd, !0)),
          t.forEach((r) => this.finishActiveQueriedAnimationOnElement(r))));
    }
    destroyActiveAnimationsForElement(n) {
      let t = this.playersByElement.get(n);
      t &&
        t.forEach((r) => {
          r.queued ? (r.markedForDestroy = !0) : r.destroy();
        });
    }
    finishActiveQueriedAnimationOnElement(n) {
      let t = this.playersByQueriedElement.get(n);
      t && t.forEach((r) => r.finish());
    }
    whenRenderingDone() {
      return new Promise((n) => {
        if (this.players.length) return In(this.players).onDone(() => n());
        n();
      });
    }
    processLeaveNode(n) {
      let t = n[vt];
      if (t && t.setForRemoval) {
        if (((n[vt] = Cy), t.namespaceId)) {
          this.destroyInnerAnimations(n);
          let r = this._fetchNamespace(t.namespaceId);
          r && r.clearElementCache(n);
        }
        this._onRemovalComplete(n, t.setForRemoval);
      }
      (n.classList?.contains(Ud) && this.markElementAsDisabled(n, !1),
        this.driver.query(n, a1, !0).forEach((r) => {
          this.markElementAsDisabled(r, !1);
        }));
    }
    flush(n = -1) {
      let t = [];
      if (
        (this.newHostElements.size &&
          (this.newHostElements.forEach((r, i) =>
            this._balanceNamespaceList(r, i),
          ),
          this.newHostElements.clear()),
        this.totalAnimations && this.collectedEnterElements.length)
      )
        for (let r = 0; r < this.collectedEnterElements.length; r++) {
          let i = this.collectedEnterElements[r];
          at(i, c1);
        }
      if (
        this._namespaceList.length &&
        (this.totalQueuedPlayers || this.collectedLeaveElements.length)
      ) {
        let r = [];
        try {
          t = this._flushAnimations(r, n);
        } finally {
          for (let i = 0; i < r.length; i++) r[i]();
        }
      } else
        for (let r = 0; r < this.collectedLeaveElements.length; r++) {
          let i = this.collectedLeaveElements[r];
          this.processLeaveNode(i);
        }
      if (
        ((this.totalQueuedPlayers = 0),
        (this.collectedEnterElements.length = 0),
        (this.collectedLeaveElements.length = 0),
        this._flushFns.forEach((r) => r()),
        (this._flushFns = []),
        this._whenQuietFns.length)
      ) {
        let r = this._whenQuietFns;
        ((this._whenQuietFns = []),
          t.length
            ? In(t).onDone(() => {
                r.forEach((i) => i());
              })
            : r.forEach((i) => i()));
      }
    }
    reportError(n) {
      throw II(n);
    }
    _flushAnimations(n, t) {
      let r = new go(),
        i = [],
        o = new Map(),
        s = [],
        a = new Map(),
        c = new Map(),
        l = new Map(),
        u = new Set();
      this.disabledNodes.forEach((M) => {
        u.add(M);
        let T = this.driver.query(M, s1, !0);
        for (let O = 0; O < T.length; O++) u.add(T[O]);
      });
      let d = this.bodyNode,
        g = Array.from(this.statesByElement.keys()),
        m = ay(g, this.collectedEnterElements),
        y = new Map(),
        C = 0;
      m.forEach((M, T) => {
        let O = hy + C++;
        (y.set(T, O), M.forEach((X) => at(X, O)));
      });
      let I = [],
        A = new Set(),
        H = new Set();
      for (let M = 0; M < this.collectedLeaveElements.length; M++) {
        let T = this.collectedLeaveElements[M],
          O = T[vt];
        O &&
          O.setForRemoval &&
          (I.push(T),
          A.add(T),
          O.hasAnimation
            ? this.driver.query(T, l1, !0).forEach((X) => A.add(X))
            : H.add(T));
      }
      let Y = new Map(),
        J = ay(g, Array.from(A));
      (J.forEach((M, T) => {
        let O = Gd + C++;
        (Y.set(T, O), M.forEach((X) => at(X, O)));
      }),
        n.push(() => {
          (m.forEach((M, T) => {
            let O = y.get(T);
            M.forEach((X) => ui(X, O));
          }),
            J.forEach((M, T) => {
              let O = Y.get(T);
              M.forEach((X) => ui(X, O));
            }),
            I.forEach((M) => {
              this.processLeaveNode(M);
            }));
        }));
      let Fe = [],
        le = [];
      for (let M = this._namespaceList.length - 1; M >= 0; M--)
        this._namespaceList[M].drainQueuedTransitions(t).forEach((O) => {
          let X = O.player,
            Ae = O.element;
          if ((Fe.push(X), this.collectedEnterElements.length)) {
            let Re = Ae[vt];
            if (Re && Re.setForMove) {
              if (
                Re.previousTriggersValues &&
                Re.previousTriggersValues.has(O.triggerName)
              ) {
                let An = Re.previousTriggersValues.get(O.triggerName),
                  tt = this.statesByElement.get(O.element);
                if (tt && tt.has(O.triggerName)) {
                  let So = tt.get(O.triggerName);
                  ((So.value = An), tt.set(O.triggerName, So));
                }
              }
              X.destroy();
              return;
            }
          }
          let Ct = !d || !this.driver.containsElement(d, Ae),
            qe = Y.get(Ae),
            nn = y.get(Ae),
            fe = this._buildInstruction(O, r, nn, qe, Ct);
          if (fe.errors && fe.errors.length) {
            le.push(fe);
            return;
          }
          if (Ct) {
            (X.onStart(() => lr(Ae, fe.fromStyles)),
              X.onDestroy(() => Ft(Ae, fe.toStyles)),
              i.push(X));
            return;
          }
          if (O.isFallbackTransition) {
            (X.onStart(() => lr(Ae, fe.fromStyles)),
              X.onDestroy(() => Ft(Ae, fe.toStyles)),
              i.push(X));
            return;
          }
          let Of = [];
          (fe.timelines.forEach((Re) => {
            ((Re.stretchStartingKeyframe = !0),
              this.disabledNodes.has(Re.element) || Of.push(Re));
          }),
            (fe.timelines = Of),
            r.append(Ae, fe.timelines));
          let gv = { instruction: fe, player: X, element: Ae };
          (s.push(gv),
            fe.queriedElements.forEach((Re) => et(a, Re, []).push(X)),
            fe.preStyleProps.forEach((Re, An) => {
              if (Re.size) {
                let tt = c.get(An);
                (tt || c.set(An, (tt = new Set())),
                  Re.forEach((So, dc) => tt.add(dc)));
              }
            }),
            fe.postStyleProps.forEach((Re, An) => {
              let tt = l.get(An);
              (tt || l.set(An, (tt = new Set())),
                Re.forEach((So, dc) => tt.add(dc)));
            }));
        });
      if (le.length) {
        let M = [];
        (le.forEach((T) => {
          M.push(xI(T.triggerName, T.errors));
        }),
          Fe.forEach((T) => T.destroy()),
          this.reportError(M));
      }
      let me = new Map(),
        xe = new Map();
      (s.forEach((M) => {
        let T = M.element;
        r.has(T) &&
          (xe.set(T, T),
          this._beforeAnimationBuild(M.player.namespaceId, M.instruction, me));
      }),
        i.forEach((M) => {
          let T = M.element;
          this._getPreviousPlayers(
            T,
            !1,
            M.namespaceId,
            M.triggerName,
            null,
          ).forEach((X) => {
            (et(me, T, []).push(X), X.destroy());
          });
        }));
      let Rt = I.filter((M) => cy(M, c, l)),
        fr = new Map();
      sy(fr, this.driver, H, l, kt).forEach((M) => {
        cy(M, c, l) && Rt.push(M);
      });
      let xn = new Map();
      (m.forEach((M, T) => {
        sy(xn, this.driver, new Set(M), c, Fa);
      }),
        Rt.forEach((M) => {
          let T = fr.get(M),
            O = xn.get(M);
          fr.set(
            M,
            new Map([...(T?.entries() ?? []), ...(O?.entries() ?? [])]),
          );
        }));
      let uc = [],
        Af = [],
        Tf = {};
      (s.forEach((M) => {
        let { element: T, player: O, instruction: X } = M;
        if (r.has(T)) {
          if (u.has(T)) {
            (O.onDestroy(() => Ft(T, X.toStyles)),
              (O.disabled = !0),
              O.overrideTotalTime(X.totalTime),
              i.push(O));
            return;
          }
          let Ae = Tf;
          if (xe.size > 1) {
            let qe = T,
              nn = [];
            for (; (qe = qe.parentNode); ) {
              let fe = xe.get(qe);
              if (fe) {
                Ae = fe;
                break;
              }
              nn.push(qe);
            }
            nn.forEach((fe) => xe.set(fe, Ae));
          }
          let Ct = this._buildAnimation(O.namespaceId, X, me, o, xn, fr);
          if ((O.setRealPlayer(Ct), Ae === Tf)) uc.push(O);
          else {
            let qe = this.playersByElement.get(Ae);
            (qe && qe.length && (O.parentPlayer = In(qe)), i.push(O));
          }
        } else
          (lr(T, X.fromStyles),
            O.onDestroy(() => Ft(T, X.toStyles)),
            Af.push(O),
            u.has(T) && i.push(O));
      }),
        Af.forEach((M) => {
          let T = o.get(M.element);
          if (T && T.length) {
            let O = In(T);
            M.setRealPlayer(O);
          }
        }),
        i.forEach((M) => {
          M.parentPlayer ? M.syncPlayerEvents(M.parentPlayer) : M.destroy();
        }));
      for (let M = 0; M < I.length; M++) {
        let T = I[M],
          O = T[vt];
        if ((ui(T, Gd), O && O.hasAnimation)) continue;
        let X = [];
        if (a.size) {
          let Ct = a.get(T);
          Ct && Ct.length && X.push(...Ct);
          let qe = this.driver.query(T, Wd, !0);
          for (let nn = 0; nn < qe.length; nn++) {
            let fe = a.get(qe[nn]);
            fe && fe.length && X.push(...fe);
          }
        }
        let Ae = X.filter((Ct) => !Ct.destroyed);
        Ae.length ? m1(this, T, Ae) : this.processLeaveNode(T);
      }
      return (
        (I.length = 0),
        uc.forEach((M) => {
          (this.players.push(M),
            M.onDone(() => {
              M.destroy();
              let T = this.players.indexOf(M);
              this.players.splice(T, 1);
            }),
            M.play());
        }),
        uc
      );
    }
    afterFlush(n) {
      this._flushFns.push(n);
    }
    afterFlushAnimationsDone(n) {
      this._whenQuietFns.push(n);
    }
    _getPreviousPlayers(n, t, r, i, o) {
      let s = [];
      if (t) {
        let a = this.playersByQueriedElement.get(n);
        a && (s = a);
      } else {
        let a = this.playersByElement.get(n);
        if (a) {
          let c = !o || o == po;
          a.forEach((l) => {
            l.queued || (!c && l.triggerName != i) || s.push(l);
          });
        }
      }
      return (
        (r || i) &&
          (s = s.filter(
            (a) => !((r && r != a.namespaceId) || (i && i != a.triggerName)),
          )),
        s
      );
    }
    _beforeAnimationBuild(n, t, r) {
      let i = t.triggerName,
        o = t.element,
        s = t.isRemovalTransition ? void 0 : n,
        a = t.isRemovalTransition ? void 0 : i;
      for (let c of t.timelines) {
        let l = c.element,
          u = l !== o,
          d = et(r, l, []);
        this._getPreviousPlayers(l, u, s, a, t.toState).forEach((m) => {
          let y = m.getRealPlayer();
          (y.beforeDestroy && y.beforeDestroy(), m.destroy(), d.push(m));
        });
      }
      lr(o, t.fromStyles);
    }
    _buildAnimation(n, t, r, i, o, s) {
      let a = t.triggerName,
        c = t.element,
        l = [],
        u = new Set(),
        d = new Set(),
        g = t.timelines.map((y) => {
          let C = y.element;
          u.add(C);
          let I = C[vt];
          if (I && I.removedBeforeQueried) return new Mn(y.duration, y.delay);
          let A = C !== c,
            H = g1((r.get(C) || u1).map((me) => me.getRealPlayer())).filter(
              (me) => {
                let xe = me;
                return xe.element ? xe.element === C : !1;
              },
            ),
            Y = o.get(C),
            J = s.get(C),
            Fe = ly(this._normalizer, y.keyframes, Y, J),
            le = this._buildPlayer(y, Fe, H);
          if ((y.subTimeline && i && d.add(C), A)) {
            let me = new vo(n, a, C);
            (me.setRealPlayer(le), l.push(me));
          }
          return le;
        });
      (l.forEach((y) => {
        (et(this.playersByQueriedElement, y.element, []).push(y),
          y.onDone(() => f1(this.playersByQueriedElement, y.element, y)));
      }),
        u.forEach((y) => at(y, J0)));
      let m = In(g);
      return (
        m.onDestroy(() => {
          (u.forEach((y) => ui(y, J0)), Ft(c, t.toStyles));
        }),
        d.forEach((y) => {
          et(i, y, []).push(m);
        }),
        m
      );
    }
    _buildPlayer(n, t, r) {
      return t.length > 0
        ? this.driver.animate(n.element, t, n.duration, n.delay, n.easing, r)
        : new Mn(n.duration, n.delay);
    }
  },
  vo = class {
    constructor(n, t, r) {
      ((this.namespaceId = n),
        (this.triggerName = t),
        (this.element = r),
        (this._player = new Mn()),
        (this._containsRealPlayer = !1),
        (this._queuedCallbacks = new Map()),
        (this.destroyed = !1),
        (this.parentPlayer = null),
        (this.markedForDestroy = !1),
        (this.disabled = !1),
        (this.queued = !0),
        (this.totalTime = 0));
    }
    setRealPlayer(n) {
      this._containsRealPlayer ||
        ((this._player = n),
        this._queuedCallbacks.forEach((t, r) => {
          t.forEach((i) => lf(n, r, void 0, i));
        }),
        this._queuedCallbacks.clear(),
        (this._containsRealPlayer = !0),
        this.overrideTotalTime(n.totalTime),
        (this.queued = !1));
    }
    getRealPlayer() {
      return this._player;
    }
    overrideTotalTime(n) {
      this.totalTime = n;
    }
    syncPlayerEvents(n) {
      let t = this._player;
      (t.triggerCallback && n.onStart(() => t.triggerCallback("start")),
        n.onDone(() => this.finish()),
        n.onDestroy(() => this.destroy()));
    }
    _queueEvent(n, t) {
      et(this._queuedCallbacks, n, []).push(t);
    }
    onDone(n) {
      (this.queued && this._queueEvent("done", n), this._player.onDone(n));
    }
    onStart(n) {
      (this.queued && this._queueEvent("start", n), this._player.onStart(n));
    }
    onDestroy(n) {
      (this.queued && this._queueEvent("destroy", n),
        this._player.onDestroy(n));
    }
    init() {
      this._player.init();
    }
    hasStarted() {
      return this.queued ? !1 : this._player.hasStarted();
    }
    play() {
      !this.queued && this._player.play();
    }
    pause() {
      !this.queued && this._player.pause();
    }
    restart() {
      !this.queued && this._player.restart();
    }
    finish() {
      this._player.finish();
    }
    destroy() {
      ((this.destroyed = !0), this._player.destroy());
    }
    reset() {
      !this.queued && this._player.reset();
    }
    setPosition(n) {
      this.queued || this._player.setPosition(n);
    }
    getPosition() {
      return this.queued ? 0 : this._player.getPosition();
    }
    triggerCallback(n) {
      let t = this._player;
      t.triggerCallback && t.triggerCallback(n);
    }
  };
function f1(e, n, t) {
  let r = e.get(n);
  if (r) {
    if (r.length) {
      let i = r.indexOf(t);
      r.splice(i, 1);
    }
    r.length == 0 && e.delete(n);
  }
  return r;
}
function h1(e) {
  return e ?? null;
}
function ja(e) {
  return e && e.nodeType === 1;
}
function p1(e) {
  return e == "start" || e == "done";
}
function oy(e, n) {
  let t = e.style.display;
  return ((e.style.display = n ?? "none"), t);
}
function sy(e, n, t, r, i) {
  let o = [];
  t.forEach((c) => o.push(oy(c)));
  let s = [];
  r.forEach((c, l) => {
    let u = new Map();
    (c.forEach((d) => {
      let g = n.computeStyle(l, d, i);
      (u.set(d, g), (!g || g.length == 0) && ((l[vt] = d1), s.push(l)));
    }),
      e.set(l, u));
  });
  let a = 0;
  return (t.forEach((c) => oy(c, o[a++])), s);
}
function ay(e, n) {
  let t = new Map();
  if ((e.forEach((a) => t.set(a, [])), n.length == 0)) return t;
  let r = 1,
    i = new Set(n),
    o = new Map();
  function s(a) {
    if (!a) return r;
    let c = o.get(a);
    if (c) return c;
    let l = a.parentNode;
    return (
      t.has(l) ? (c = l) : i.has(l) ? (c = r) : (c = s(l)),
      o.set(a, c),
      c
    );
  }
  return (
    n.forEach((a) => {
      let c = s(a);
      c !== r && t.get(c).push(a);
    }),
    t
  );
}
function at(e, n) {
  e.classList?.add(n);
}
function ui(e, n) {
  e.classList?.remove(n);
}
function m1(e, n, t) {
  In(t).onDone(() => e.processLeaveNode(n));
}
function g1(e) {
  let n = [];
  return (_y(e, n), n);
}
function _y(e, n) {
  for (let t = 0; t < e.length; t++) {
    let r = e[t];
    r instanceof fo ? _y(r.players, n) : n.push(r);
  }
}
function y1(e, n) {
  let t = Object.keys(e),
    r = Object.keys(n);
  if (t.length != r.length) return !1;
  for (let i = 0; i < t.length; i++) {
    let o = t[i];
    if (!n.hasOwnProperty(o) || e[o] !== n[o]) return !1;
  }
  return !0;
}
function cy(e, n, t) {
  let r = t.get(e);
  if (!r) return !1;
  let i = n.get(e);
  return (i ? r.forEach((o) => i.add(o)) : n.set(e, r), t.delete(e), !0);
}
var di = class {
  constructor(n, t, r) {
    ((this._driver = t),
      (this._normalizer = r),
      (this._triggerCache = {}),
      (this.onRemovalComplete = (i, o) => {}),
      (this._transitionEngine = new sf(n.body, t, r)),
      (this._timelineEngine = new rf(n.body, t, r)),
      (this._transitionEngine.onRemovalComplete = (i, o) =>
        this.onRemovalComplete(i, o)));
  }
  registerTrigger(n, t, r, i, o) {
    let s = n + "-" + i,
      a = this._triggerCache[s];
    if (!a) {
      let c = [],
        l = [],
        u = gy(this._driver, o, c, l);
      if (c.length) throw yI(i, c);
      (l.length && void 0,
        (a = r1(i, u, this._normalizer)),
        (this._triggerCache[s] = a));
    }
    this._transitionEngine.registerTrigger(t, i, a);
  }
  register(n, t) {
    this._transitionEngine.register(n, t);
  }
  destroy(n, t) {
    this._transitionEngine.destroy(n, t);
  }
  onInsert(n, t, r, i) {
    this._transitionEngine.insertNode(n, t, r, i);
  }
  onRemove(n, t, r) {
    this._transitionEngine.removeNode(n, t, r);
  }
  disableAnimations(n, t) {
    this._transitionEngine.markElementAsDisabled(n, t);
  }
  process(n, t, r, i) {
    if (r.charAt(0) == "@") {
      let [o, s] = Z0(r),
        a = i;
      this._timelineEngine.command(o, t, s, a);
    } else this._transitionEngine.trigger(n, t, r, i);
  }
  listen(n, t, r, i, o) {
    if (r.charAt(0) == "@") {
      let [s, a] = Z0(r);
      return this._timelineEngine.listen(s, t, a, o);
    }
    return this._transitionEngine.listen(n, t, r, i, o);
  }
  flush(n = -1) {
    this._transitionEngine.flush(n);
  }
  get players() {
    return [...this._transitionEngine.players, ...this._timelineEngine.players];
  }
  whenRenderingDone() {
    return this._transitionEngine.whenRenderingDone();
  }
  afterFlushAnimationsDone(n) {
    this._transitionEngine.afterFlushAnimationsDone(n);
  }
};
function v1(e, n) {
  let t = null,
    r = null;
  return (
    Array.isArray(n) && n.length
      ? ((t = qd(n[0])), n.length > 1 && (r = qd(n[n.length - 1])))
      : n instanceof Map && (t = qd(n)),
    t || r ? new af(e, t, r) : null
  );
}
var af = class e {
  static {
    this.initialStylesByElement = new WeakMap();
  }
  constructor(n, t, r) {
    ((this._element = n),
      (this._startStyles = t),
      (this._endStyles = r),
      (this._state = 0));
    let i = e.initialStylesByElement.get(n);
    (i || e.initialStylesByElement.set(n, (i = new Map())),
      (this._initialStyles = i));
  }
  start() {
    this._state < 1 &&
      (this._startStyles &&
        Ft(this._element, this._startStyles, this._initialStyles),
      (this._state = 1));
  }
  finish() {
    (this.start(),
      this._state < 2 &&
        (Ft(this._element, this._initialStyles),
        this._endStyles &&
          (Ft(this._element, this._endStyles), (this._endStyles = null)),
        (this._state = 1)));
  }
  destroy() {
    (this.finish(),
      this._state < 3 &&
        (e.initialStylesByElement.delete(this._element),
        this._startStyles &&
          (lr(this._element, this._startStyles), (this._endStyles = null)),
        this._endStyles &&
          (lr(this._element, this._endStyles), (this._endStyles = null)),
        Ft(this._element, this._initialStyles),
        (this._state = 3)));
  }
};
function qd(e) {
  let n = null;
  return (
    e.forEach((t, r) => {
      C1(r) && ((n = n || new Map()), n.set(r, t));
    }),
    n
  );
}
function C1(e) {
  return e === "display" || e === "position";
}
var Ka = class {
    constructor(n, t, r, i) {
      ((this.element = n),
        (this.keyframes = t),
        (this.options = r),
        (this._specialStyles = i),
        (this._onDoneFns = []),
        (this._onStartFns = []),
        (this._onDestroyFns = []),
        (this._initialized = !1),
        (this._finished = !1),
        (this._started = !1),
        (this._destroyed = !1),
        (this._originalOnDoneFns = []),
        (this._originalOnStartFns = []),
        (this.time = 0),
        (this.parentPlayer = null),
        (this.currentSnapshot = new Map()),
        (this._duration = r.duration),
        (this._delay = r.delay || 0),
        (this.time = this._duration + this._delay));
    }
    _onFinish() {
      this._finished ||
        ((this._finished = !0),
        this._onDoneFns.forEach((n) => n()),
        (this._onDoneFns = []));
    }
    init() {
      (this._buildPlayer(), this._preparePlayerBeforeStart());
    }
    _buildPlayer() {
      if (this._initialized) return;
      this._initialized = !0;
      let n = this.keyframes;
      ((this.domPlayer = this._triggerWebAnimation(
        this.element,
        n,
        this.options,
      )),
        (this._finalKeyframe = n.length ? n[n.length - 1] : new Map()));
      let t = () => this._onFinish();
      (this.domPlayer.addEventListener("finish", t),
        this.onDestroy(() => {
          this.domPlayer.removeEventListener("finish", t);
        }));
    }
    _preparePlayerBeforeStart() {
      this._delay ? this._resetDomPlayerState() : this.domPlayer.pause();
    }
    _convertKeyframesToObject(n) {
      let t = [];
      return (
        n.forEach((r) => {
          t.push(Object.fromEntries(r));
        }),
        t
      );
    }
    _triggerWebAnimation(n, t, r) {
      return n.animate(this._convertKeyframesToObject(t), r);
    }
    onStart(n) {
      (this._originalOnStartFns.push(n), this._onStartFns.push(n));
    }
    onDone(n) {
      (this._originalOnDoneFns.push(n), this._onDoneFns.push(n));
    }
    onDestroy(n) {
      this._onDestroyFns.push(n);
    }
    play() {
      (this._buildPlayer(),
        this.hasStarted() ||
          (this._onStartFns.forEach((n) => n()),
          (this._onStartFns = []),
          (this._started = !0),
          this._specialStyles && this._specialStyles.start()),
        this.domPlayer.play());
    }
    pause() {
      (this.init(), this.domPlayer.pause());
    }
    finish() {
      (this.init(),
        this._specialStyles && this._specialStyles.finish(),
        this._onFinish(),
        this.domPlayer.finish());
    }
    reset() {
      (this._resetDomPlayerState(),
        (this._destroyed = !1),
        (this._finished = !1),
        (this._started = !1),
        (this._onStartFns = this._originalOnStartFns),
        (this._onDoneFns = this._originalOnDoneFns));
    }
    _resetDomPlayerState() {
      this.domPlayer && this.domPlayer.cancel();
    }
    restart() {
      (this.reset(), this.play());
    }
    hasStarted() {
      return this._started;
    }
    destroy() {
      this._destroyed ||
        ((this._destroyed = !0),
        this._resetDomPlayerState(),
        this._onFinish(),
        this._specialStyles && this._specialStyles.destroy(),
        this._onDestroyFns.forEach((n) => n()),
        (this._onDestroyFns = []));
    }
    setPosition(n) {
      (this.domPlayer === void 0 && this.init(),
        (this.domPlayer.currentTime = n * this.time));
    }
    getPosition() {
      return +(this.domPlayer.currentTime ?? 0) / this.time;
    }
    get totalTime() {
      return this._delay + this._duration;
    }
    beforeDestroy() {
      let n = new Map();
      (this.hasStarted() &&
        this._finalKeyframe.forEach((r, i) => {
          i !== "offset" && n.set(i, this._finished ? r : pf(this.element, i));
        }),
        (this.currentSnapshot = n));
    }
    triggerCallback(n) {
      let t = n === "start" ? this._onStartFns : this._onDoneFns;
      (t.forEach((r) => r()), (t.length = 0));
    }
  },
  Qa = class {
    validateStyleProperty(n) {
      return !0;
    }
    validateAnimatableStyleProperty(n) {
      return !0;
    }
    containsElement(n, t) {
      return uy(n, t);
    }
    getParentElement(n) {
      return df(n);
    }
    query(n, t, r) {
      return dy(n, t, r);
    }
    computeStyle(n, t, r) {
      return pf(n, t);
    }
    animate(n, t, r, i, o, s = []) {
      let a = i == 0 ? "both" : "forwards",
        c = { duration: r, delay: i, fill: a };
      o && (c.easing = o);
      let l = new Map(),
        u = s.filter((m) => m instanceof Ka);
      jI(r, i) &&
        u.forEach((m) => {
          m.currentSnapshot.forEach((y, C) => l.set(C, y));
        });
      let d = RI(t).map((m) => new Map(m));
      d = BI(n, d, l);
      let g = v1(n, d);
      return new Ka(n, d, c, g);
    }
  };
var Ba = "@",
  Ey = "@.disabled",
  Za = class {
    constructor(n, t, r, i) {
      ((this.namespaceId = n),
        (this.delegate = t),
        (this.engine = r),
        (this._onDestroy = i),
        (this.ɵtype = 0));
    }
    get data() {
      return this.delegate.data;
    }
    destroyNode(n) {
      this.delegate.destroyNode?.(n);
    }
    destroy() {
      (this.engine.destroy(this.namespaceId, this.delegate),
        this.engine.afterFlushAnimationsDone(() => {
          queueMicrotask(() => {
            this.delegate.destroy();
          });
        }),
        this._onDestroy?.());
    }
    createElement(n, t) {
      return this.delegate.createElement(n, t);
    }
    createComment(n) {
      return this.delegate.createComment(n);
    }
    createText(n) {
      return this.delegate.createText(n);
    }
    appendChild(n, t) {
      (this.delegate.appendChild(n, t),
        this.engine.onInsert(this.namespaceId, t, n, !1));
    }
    insertBefore(n, t, r, i = !0) {
      (this.delegate.insertBefore(n, t, r),
        this.engine.onInsert(this.namespaceId, t, n, i));
    }
    removeChild(n, t, r) {
      this.parentNode(t) &&
        this.engine.onRemove(this.namespaceId, t, this.delegate);
    }
    selectRootElement(n, t) {
      return this.delegate.selectRootElement(n, t);
    }
    parentNode(n) {
      return this.delegate.parentNode(n);
    }
    nextSibling(n) {
      return this.delegate.nextSibling(n);
    }
    setAttribute(n, t, r, i) {
      this.delegate.setAttribute(n, t, r, i);
    }
    removeAttribute(n, t, r) {
      this.delegate.removeAttribute(n, t, r);
    }
    addClass(n, t) {
      this.delegate.addClass(n, t);
    }
    removeClass(n, t) {
      this.delegate.removeClass(n, t);
    }
    setStyle(n, t, r, i) {
      this.delegate.setStyle(n, t, r, i);
    }
    removeStyle(n, t, r) {
      this.delegate.removeStyle(n, t, r);
    }
    setProperty(n, t, r) {
      t.charAt(0) == Ba && t == Ey
        ? this.disableAnimations(n, !!r)
        : this.delegate.setProperty(n, t, r);
    }
    setValue(n, t) {
      this.delegate.setValue(n, t);
    }
    listen(n, t, r) {
      return this.delegate.listen(n, t, r);
    }
    disableAnimations(n, t) {
      this.engine.disableAnimations(n, t);
    }
  },
  cf = class extends Za {
    constructor(n, t, r, i, o) {
      (super(t, r, i, o), (this.factory = n), (this.namespaceId = t));
    }
    setProperty(n, t, r) {
      t.charAt(0) == Ba
        ? t.charAt(1) == "." && t == Ey
          ? ((r = r === void 0 ? !0 : !!r), this.disableAnimations(n, r))
          : this.engine.process(this.namespaceId, n, t.slice(1), r)
        : this.delegate.setProperty(n, t, r);
    }
    listen(n, t, r) {
      if (t.charAt(0) == Ba) {
        let i = _1(n),
          o = t.slice(1),
          s = "";
        return (
          o.charAt(0) != Ba && ([o, s] = E1(o)),
          this.engine.listen(this.namespaceId, i, o, s, (a) => {
            let c = a._data || -1;
            this.factory.scheduleListenerCallback(c, r, a);
          })
        );
      }
      return this.delegate.listen(n, t, r);
    }
  };
function _1(e) {
  switch (e) {
    case "body":
      return document.body;
    case "document":
      return document;
    case "window":
      return window;
    default:
      return e;
  }
}
function E1(e) {
  let n = e.indexOf("."),
    t = e.substring(0, n),
    r = e.slice(n + 1);
  return [t, r];
}
var Ya = class {
  constructor(n, t, r) {
    ((this.delegate = n),
      (this.engine = t),
      (this._zone = r),
      (this._currentId = 0),
      (this._microtaskId = 1),
      (this._animationCallbacksBuffer = []),
      (this._rendererCache = new Map()),
      (this._cdRecurDepth = 0),
      (t.onRemovalComplete = (i, o) => {
        o?.removeChild(null, i);
      }));
  }
  createRenderer(n, t) {
    let r = "",
      i = this.delegate.createRenderer(n, t);
    if (!n || !t?.data?.animation) {
      let l = this._rendererCache,
        u = l.get(i);
      if (!u) {
        let d = () => l.delete(i);
        ((u = new Za(r, i, this.engine, d)), l.set(i, u));
      }
      return u;
    }
    let o = t.id,
      s = t.id + "-" + this._currentId;
    (this._currentId++, this.engine.register(s, n));
    let a = (l) => {
      Array.isArray(l)
        ? l.forEach(a)
        : this.engine.registerTrigger(o, s, n, l.name, l);
    };
    return (t.data.animation.forEach(a), new cf(this, s, i, this.engine));
  }
  begin() {
    (this._cdRecurDepth++, this.delegate.begin && this.delegate.begin());
  }
  _scheduleCountTask() {
    queueMicrotask(() => {
      this._microtaskId++;
    });
  }
  scheduleListenerCallback(n, t, r) {
    if (n >= 0 && n < this._microtaskId) {
      this._zone.run(() => t(r));
      return;
    }
    let i = this._animationCallbacksBuffer;
    (i.length == 0 &&
      queueMicrotask(() => {
        this._zone.run(() => {
          (i.forEach((o) => {
            let [s, a] = o;
            s(a);
          }),
            (this._animationCallbacksBuffer = []));
        });
      }),
      i.push([t, r]));
  }
  end() {
    (this._cdRecurDepth--,
      this._cdRecurDepth == 0 &&
        this._zone.runOutsideAngular(() => {
          (this._scheduleCountTask(), this.engine.flush(this._microtaskId));
        }),
      this.delegate.end && this.delegate.end());
  }
  whenRenderingDone() {
    return this.engine.whenRenderingDone();
  }
};
var D1 = (() => {
  class e extends di {
    constructor(t, r, i) {
      super(t, r, i);
    }
    ngOnDestroy() {
      this.flush();
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(B($e), B(ur), B(dr));
      };
    }
    static {
      this.ɵprov = x({ token: e, factory: e.ɵfac });
    }
  }
  return e;
})();
function w1() {
  return new Ua();
}
function S1(e, n, t) {
  return new Ya(e, n, t);
}
var by = [
    { provide: dr, useFactory: w1 },
    { provide: di, useClass: D1 },
    { provide: pn, useFactory: S1, deps: [pa, di, ye] },
  ],
  M1 = [
    { provide: ur, useFactory: () => new Qa() },
    { provide: uu, useValue: "BrowserAnimations" },
    ...by,
  ],
  gR = [
    { provide: ur, useClass: ff },
    { provide: uu, useValue: "NoopAnimations" },
    ...by,
  ];
function Dy() {
  return (qr("NgEagerAnimations"), [...M1]);
}
function I1(e) {
  let n = e,
    t = Math.floor(Math.abs(e)),
    r = e.toString().replace(/^[^.]*\.?/, "").length,
    i = parseInt(e.toString().replace(/^[^e]*(e([-+]?\d+))?/, "$2")) || 0;
  return t === Math.floor(t) && t >= 0 && t <= 1
    ? 1
    : (i === 0 && t !== 0 && t % 1e6 === 0 && r === 0) || !(i >= 0 && i <= 5)
      ? 4
      : 5;
}
var wy = [
  "pt",
  [["AM", "PM"], void 0, void 0],
  void 0,
  [
    ["D", "S", "T", "Q", "Q", "S", "S"],
    ["dom.", "seg.", "ter.", "qua.", "qui.", "sex.", "s\xE1b."],
    [
      "domingo",
      "segunda-feira",
      "ter\xE7a-feira",
      "quarta-feira",
      "quinta-feira",
      "sexta-feira",
      "s\xE1bado",
    ],
    ["dom.", "seg.", "ter.", "qua.", "qui.", "sex.", "s\xE1b."],
  ],
  void 0,
  [
    ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
    [
      "jan.",
      "fev.",
      "mar.",
      "abr.",
      "mai.",
      "jun.",
      "jul.",
      "ago.",
      "set.",
      "out.",
      "nov.",
      "dez.",
    ],
    [
      "janeiro",
      "fevereiro",
      "mar\xE7o",
      "abril",
      "maio",
      "junho",
      "julho",
      "agosto",
      "setembro",
      "outubro",
      "novembro",
      "dezembro",
    ],
  ],
  void 0,
  [["a.C.", "d.C."], void 0, ["antes de Cristo", "depois de Cristo"]],
  0,
  [6, 0],
  [
    "dd/MM/y",
    "d 'de' MMM 'de' y",
    "d 'de' MMMM 'de' y",
    "EEEE, d 'de' MMMM 'de' y",
  ],
  ["HH:mm", "HH:mm:ss", "HH:mm:ss z", "HH:mm:ss zzzz"],
  ["{1} {0}", void 0, void 0, void 0],
  [",", ".", ";", "%", "+", "-", "E", "\xD7", "\u2030", "\u221E", "NaN", ":"],
  ["#,##0.###", "#,##0%", "\xA4\xA0#,##0.00", "#E0"],
  "BRL",
  "R$",
  "Real brasileiro",
  {
    AUD: ["AU$", "$"],
    BYN: [void 0, "\u0440."],
    JPY: ["JP\xA5", "\xA5"],
    PHP: [void 0, "\u20B1"],
    PTE: ["Esc."],
    RON: [void 0, "L"],
    SYP: [void 0, "S\xA3"],
    THB: ["\u0E3F"],
    TWD: ["NT$"],
    USD: ["US$", "$"],
  },
  "ltr",
  I1,
];
var Sy = (e) => ["/produto", e],
  x1 = (e) => [e, "BRL", "symbol", "1.2-2", "pt-BR"];
function A1(e, n) {
  if (
    (e & 1 &&
      (f(0, "article", 1)(1, "a", 2),
      L(2, "img", 3),
      h(),
      f(3, "div", 4)(4, "span", 5),
      p(5),
      h(),
      f(6, "h3"),
      p(7),
      h(),
      f(8, "p", 6),
      p(9),
      h(),
      f(10, "p", 7),
      p(11),
      xt(12, "currency"),
      h(),
      f(13, "a", 8),
      p(14, "Ver mais"),
      h()()()),
    e & 2)
  ) {
    let t = N();
    (v(),
      w("routerLink", ue(16, Sy, t.product.id)),
      Kt("aria-label", "Ver detalhes de " + t.product.name),
      v(),
      w("src", t.product.images[0], Ze)("alt", t.product.name),
      v(3),
      we(t.product.code),
      v(2),
      we(t.product.name),
      v(2),
      _n("", t.product.brand, " \xB7 ", t.product.category, ""),
      v(2),
      we(er(12, 10, ue(18, x1, t.product.price))),
      v(2),
      w("routerLink", ue(20, Sy, t.product.id)));
  }
}
var Ja = (() => {
  class e {
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-product-card"]],
        inputs: { product: "product" },
        standalone: !0,
        features: [ie],
        decls: 1,
        vars: 1,
        consts: [
          ["class", "product-card", 4, "ngIf"],
          [1, "product-card"],
          [1, "image-link", 3, "routerLink"],
          ["loading", "lazy", 3, "src", "alt"],
          [1, "product-info"],
          [1, "product-code"],
          [1, "product-meta"],
          [1, "price"],
          [1, "btn-ver-mais", 3, "routerLink"],
        ],
        template: function (r, i) {
          (r & 1 && K(0, A1, 15, 22, "article", 0),
            r & 2 && w("ngIf", i.product));
        },
        dependencies: [ze, Xr, Tt],
        styles: [
          ".product-card[_ngcontent-%COMP%]{display:flex;flex-direction:column;width:100%;height:620px;border:1px solid #4A035F;border-radius:12px;overflow:hidden;box-sizing:border-box}.image-link[_ngcontent-%COMP%]{display:block}.product-card[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:385px;flex-shrink:0;object-fit:cover}.product-info[_ngcontent-%COMP%]{padding:20px}.product-code[_ngcontent-%COMP%], .product-meta[_ngcontent-%COMP%]{color:#666;display:block;font-size:.82rem;line-height:1.3}.product-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:1rem;line-height:1.4rem;min-height:2.8rem;max-height:2.8rem;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.price[_ngcontent-%COMP%]{color:#4a035f;font-size:1.5rem;font-weight:700;margin:10px 0}.btn-ver-mais[_ngcontent-%COMP%]{background:#4a035f;color:#f7e9cf;display:inline-block;font-size:.9rem;font-weight:500;margin-top:10px;padding:8px 20px;text-decoration:none;transition:.25s ease}.btn-ver-mais[_ngcontent-%COMP%]:hover{background:#f7e9cf;color:#4a035f}",
        ],
      });
    }
  }
  return e;
})();
var fi = [
  {
    id: 1,
    code: "8330",
    name: "Vestido Lorena",
    slug: "vestido-lorena-8330",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Vestido",
    price: 579.9,
    description: "Vestido Lorena \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8330-modelo-1.jpg",
      "assets/kaele/26-10-26/8330-peca.jpg",
    ],
    colors: [{ name: "On\xE7a", hex: "#94725D" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 2,
    code: "8332",
    name: "Regata Frente-\xDAnica Lorena",
    slug: "regata-frente-unica-lorena-8332",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Regata",
    price: 219.9,
    description:
      "Regata Frente-\xDAnica Lorena \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8332-modelo-1.jpg",
      "assets/kaele/26-10-26/8332-peca.jpg",
    ],
    colors: [{ name: "On\xE7a", hex: "#D9D3CB" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 3,
    code: "8507",
    name: "Cal\xE7a C\xF3s Virado Juli",
    slug: "calca-cos-virado-juli-8507",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Cal\xE7a",
    price: 399.9,
    description:
      "Cal\xE7a C\xF3s Virado Juli \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8507-modelo-1.jpg",
      "assets/kaele/26-10-26/8507-peca.jpg",
    ],
    colors: [{ name: "Azul", hex: "#7296C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 4,
    code: "8310",
    name: "Blusa Maya",
    slug: "blusa-maya-8310",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Blusa",
    price: 153.9,
    description: "Blusa Maya \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8310-modelo-1.jpg",
      "assets/kaele/26-10-26/8310-peca.jpg",
    ],
    colors: [
      { name: "Branco", hex: "#fff" },
      { name: "Bege", hex: "#D9D3CB" },
      { name: "Rosa", hex: "#f7a1dd" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 5,
    code: "8308",
    name: "Regata Maya",
    slug: "regata-maya-8308",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Regata",
    price: 193.9,
    description: "Regata Maya \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8308-modelo-1.jpg",
      "assets/kaele/26-10-26/8308-modelo-2.jpg",
      "assets/kaele/26-10-26/8308-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Aveia", hex: "#D6C2A7" },
      { name: "Rosa", hex: "#EAB6C5" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 6,
    code: "8309",
    name: "Saia Maya",
    slug: "saia-maya-8309",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Saia",
    price: 359.9,
    description: "Saia Maya \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8309-modelo-1.jpg",
      "assets/kaele/26-10-26/8309-modelo-2.jpg",
      "assets/kaele/26-10-26/8309-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Aveia", hex: "#D6C2A7" },
      { name: "Rosa", hex: "#EAB6C5" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 7,
    code: "8338",
    name: "Regata Tat\xE1",
    slug: "regata-tata-8338",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Regata",
    price: 359.9,
    description: "Regata Tat\xE1 \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8338-modelo-1.jpg",
      "assets/kaele/26-10-26/8338-peca.jpg",
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 8,
    code: "8339",
    name: "Cal\xE7a Tat\xE1",
    slug: "calca-tata-8339",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Cal\xE7a",
    price: 519.9,
    description: "Cal\xE7a Tat\xE1 \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8339-modelo-1.jpg",
      "assets/kaele/26-10-26/8339-peca.jpg",
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 9,
    code: "8326",
    name: "Vestido Joana",
    slug: "vestido-joana-8326",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Vestido",
    price: 439.9,
    description: "Vestido Joana \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8326-modelo-1.jpg",
      "assets/kaele/26-10-26/8326-modelo-2.jpg",
      "assets/kaele/26-10-26/8326-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Preto", hex: "#161616" },
      { name: "Azul", hex: "#7296C5" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 10,
    code: "8333",
    name: "Vestido Mara",
    slug: "vestido-mara-8333",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Vestido",
    price: 459.9,
    description: "Vestido Mara \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8333-modelo-1.jpg",
      "assets/kaele/26-10-26/8333-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Preto", hex: "#161616" },
      { name: "Azul", hex: "#7296C5" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 11,
    code: "8336",
    name: "Blusa Fef\xEA",
    slug: "blusa-fefe-8336",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Blusa",
    price: 359.9,
    description: "Blusa Fef\xEA \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8336-modelo-1.jpg",
      "assets/kaele/26-10-26/8336-modelo-2.jpg",
      "assets/kaele/26-10-26/8336-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Azul", hex: "#7296C5" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 12,
    code: "8337",
    name: "Cal\xE7a Fef\xEA",
    slug: "calca-fefe-8337",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Cal\xE7a",
    price: 439.9,
    description: "Cal\xE7a Fef\xEA \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8337-modelo-1.jpg",
      "assets/kaele/26-10-26/8337-modelo-2.jpg",
      "assets/kaele/26-10-26/8337-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Azul", hex: "#7296C5" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 13,
    code: "8311",
    name: "Camisa Nat\xE1lia",
    slug: "camisa-natalia-8311",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Camisa",
    price: 359.9,
    description:
      "Camisa Nat\xE1lia \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8311-modelo-1.jpg",
      "assets/kaele/26-10-26/8311-peca.jpg",
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 14,
    code: "8519",
    name: "Bermuda Aurora",
    slug: "bermuda-aurora-8519",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Bermuda",
    price: 339.9,
    description: "Bermuda Aurora \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8519-modelo-1.jpg",
      "assets/kaele/26-10-26/8519-peca.jpg",
    ],
    colors: [
      { name: "Azul", hex: "#7296C5" },
      { name: "Azul Claro", hex: "#AFC9DF" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 15,
    code: "8346",
    name: "Top \xC2ngela",
    slug: "top-angela-8346",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Top",
    price: 299.9,
    description: "Top \xC2ngela \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8346-modelo-1.jpg",
      "assets/kaele/26-10-26/8346-peca.jpg",
    ],
    colors: [{ name: "Conforme cat\xE1logo", hex: "#D9D3CB" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 16,
    code: "8347",
    name: "Saia \xC2ngela",
    slug: "saia-angela-8347",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Saia",
    price: 299.9,
    description: "Saia \xC2ngela \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8347-modelo-1.jpg",
      "assets/kaele/26-10-26/8347-peca.jpg",
    ],
    colors: [{ name: "Conforme cat\xE1logo", hex: "#D9D3CB" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 17,
    code: "8501",
    name: "Cal\xE7a Baloon Darla",
    slug: "calca-baloon-darla-8501",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Cal\xE7a",
    price: 399.9,
    description:
      "Cal\xE7a Baloon Darla \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8501-modelo-1.jpg",
      "assets/kaele/26-10-26/8501-peca.jpg",
    ],
    colors: [{ name: "Azul", hex: "#7296C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 18,
    code: "8325",
    name: "Blusa Joana",
    slug: "blusa-joana-8325",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Blusa",
    price: 279.9,
    description: "Blusa Joana \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8325-modelo-1.jpg",
      "assets/kaele/26-10-26/8325-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#161616" },
      { name: "Azul", hex: "#7296C5" },
      { name: "Creme", hex: "#EFE3D1" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 19,
    code: "8352",
    name: "Vestido Suzana",
    slug: "vestido-suzana-8352",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Vestido",
    price: 559.9,
    description: "Vestido Suzana \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8352-modelo-1.jpg",
      "assets/kaele/26-10-26/8352-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Aveia", hex: "#D6C2A7" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 20,
    code: "8354",
    name: "Top Celina",
    slug: "top-celina-8354",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Top",
    price: 339.9,
    description: "Top Celina \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8354-modelo-1.jpg",
      "assets/kaele/26-10-26/8354-peca.jpg",
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 21,
    code: "8355",
    name: "Saia Celina",
    slug: "saia-celina-8355",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Saia",
    price: 339.9,
    description: "Saia Celina \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8355-modelo-1.jpg",
      "assets/kaele/26-10-26/8355-peca.jpg",
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 22,
    code: "8323",
    name: "Top Vit\xF3ria",
    slug: "top-vitoria-8323",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Top",
    price: 259.9,
    description: "Top Vit\xF3ria \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8323-modelo-1.jpg",
      "assets/kaele/26-10-26/8323-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Preto", hex: "#161616" },
      { name: "Creme", hex: "#EFE3D1" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 23,
    code: "8324",
    name: "Cal\xE7a Vit\xF3ria",
    slug: "calca-vitoria-8324",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Cal\xE7a",
    price: 539.9,
    description:
      "Cal\xE7a Vit\xF3ria \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8324-modelo-1.jpg",
      "assets/kaele/26-10-26/8324-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Preto", hex: "#161616" },
      { name: "Creme", hex: "#EFE3D1" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 24,
    code: "5336",
    name: "Regata Liz",
    slug: "regata-liz-5336",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Regata",
    price: 199.9,
    description: "Regata Liz \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/5336-modelo-1.jpg",
      "assets/kaele/26-10-26/5336-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Aveia", hex: "#D6C2A7" },
      { name: "Ros\xE8", hex: "#DFA4AC" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 25,
    code: "5337",
    name: "Saia Liz",
    slug: "saia-liz-5337",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Saia",
    price: 239.9,
    description: "Saia Liz \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/5337-modelo-1.jpg",
      "assets/kaele/26-10-26/5337-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Aveia", hex: "#D6C2A7" },
      { name: "Ros\xE8", hex: "#DFA4AC" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 26,
    code: "8125",
    name: "Rt-Shirt Belle",
    slug: "rt-shirt-belle-8125",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "T-Shirt",
    price: 239.9,
    description: "Rt-Shirt Belle \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8125-modelo-1.jpg",
      "assets/kaele/26-10-26/8125-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Preto", hex: "#161616" },
      { name: "Choco", hex: "#604032" },
      { name: "Creme", hex: "#EFE3D1" },
      { name: "Ros\xEA", hex: "#DFA4AC" },
      { name: "Rosinha", hex: "#F2CAD2" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 27,
    code: "8327",
    name: "Regata Taylor",
    slug: "regata-taylor-8327",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Regata",
    price: 159.9,
    description: "Regata Taylor \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8327-modelo-1.jpg",
      "assets/kaele/26-10-26/8327-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Marinho", hex: "#263A5D" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 28,
    code: "5270",
    name: "Regata Daisy",
    slug: "regata-daisy-5270",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Regata",
    price: 299.9,
    description: "Regata Daisy \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/5270-modelo-1.jpg",
      "assets/kaele/26-10-26/5270-peca.jpg",
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 29,
    code: "8342",
    name: "Short Eliza",
    slug: "short-eliza-8342",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Short",
    price: 319.9,
    description: "Short Eliza \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8342-modelo-1.jpg",
      "assets/kaele/26-10-26/8342-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Azul", hex: "#7296C5" },
      { name: "Choco", hex: "#604032" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 30,
    code: "8356",
    name: "Vestido D\xE9bora",
    slug: "vestido-debora-8356",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Vestido",
    price: 659.9,
    description:
      "Vestido D\xE9bora \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8356-modelo-1.jpg",
      "assets/kaele/26-10-26/8356-peca.jpg",
    ],
    colors: [{ name: "Preto", hex: "#161616" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 31,
    code: "8253",
    name: "Regata Marina",
    slug: "regata-marina-8253",
    brand: "kaele",
    catalog: "Cat\xE1logo 1",
    category: "Regata",
    price: 99.9,
    description: "Regata Marina \u2014 cole\xE7\xE3o Cat\xE1logo 1 (KAELE).",
    composition: "Conforme cat\xE1logo",
    images: [
      "assets/kaele/26-10-26/8253-modelo-1.jpg",
      "assets/kaele/26-10-26/8253-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#161616" },
      { name: "Choco", hex: "#604032" },
      { name: "Creme", hex: "#EFE3D1" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-10-23",
  },
  {
    id: 32,
    code: "38766",
    name: "Blusa frente \xFAnica algod\xE3o",
    slug: "blusa-frente-unica-algodao-38766",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Blusa",
    price: 199.8,
    description:
      "Blusa frente \xFAnica algod\xE3o \u2014 tecido: algod\xE3o maquinetado. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "55% ALGOD\xC3O 35% VISCOSE 10% LINHO",
    images: [
      "assets/esmeral/the-holiday-closet/38766-modelo-2.jpg",
      "assets/esmeral/the-holiday-closet/38766-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/38766-peca.jpg",
    ],
    colors: [
      { name: "Azul", hex: "#A4C4DF" },
      { name: "Rosa", hex: "#E5A9BE" },
      { name: "Branco", hex: "#FFFFFF" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 33,
    code: "38767",
    name: "Shorts algod\xE3o maquinetado",
    slug: "shorts-algodao-maquinetado-38767",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Short",
    price: 259.8,
    description:
      "Shorts algod\xE3o maquinetado \u2014 tecido: algod\xE3o maquinetado. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "55% ALGOD\xC3O 35% VISCOSE 10% LINHO",
    images: [
      "assets/esmeral/the-holiday-closet/38767-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/38767-modelo-2.jpg",
      "assets/esmeral/the-holiday-closet/38767-peca.jpg",
    ],
    colors: [
      { name: "Azul", hex: "#A4C4DF" },
      { name: "Rosa", hex: "#E5A9BE" },
      { name: "Branco", hex: "#FFFFFF" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 34,
    code: "39846",
    name: "Cal\xE7a pantalona rayon",
    slug: "calca-pantalona-rayon-39846",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Cal\xE7a",
    price: 539.8,
    description:
      "Cal\xE7a pantalona rayon \u2014 tecido: viscose. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "70% VISCOSE 30% POLIAMIDA",
    images: ["assets/esmeral/the-holiday-closet/39846-peca.jpg"],
    colors: [
      { name: "Off White", hex: "#F5F2E9" },
      { name: "Azul", hex: "#A4C4DF" },
      { name: "Amarelo", hex: "#F3E2A3" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 35,
    code: "39809",
    name: "Blusa al\xE7a jacquard",
    slug: "blusa-alca-jacquard-39809",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Blusa",
    price: 239.8,
    description:
      "Blusa al\xE7a jacquard \u2014 tecido: viscose. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "80% VISCOSE 20% POLIAMIDA",
    images: [
      "assets/esmeral/the-holiday-closet/39809-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39809-peca.jpg",
    ],
    colors: [
      { name: "Marrom", hex: "#52362C" },
      { name: "Amarelo", hex: "#F3E2A3" },
      { name: "Vermelho", hex: "#B51F2D" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 36,
    code: "39825",
    name: "Cal\xE7a jacquard",
    slug: "calca-jacquard-39825",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Cal\xE7a",
    price: 439.8,
    description:
      "Cal\xE7a jacquard \u2014 tecido: viscose. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "80% VISCOSE 20% POLIAMIDA",
    images: [
      "assets/esmeral/the-holiday-closet/39825-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39825-peca.jpg",
    ],
    colors: [
      { name: "Marrom", hex: "#52362C" },
      { name: "Amarelo", hex: "#F3E2A3" },
      { name: "Vermelho", hex: "#B51F2D" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 37,
    code: "39869",
    name: "Saia assim\xE9trica cetim",
    slug: "saia-assimetrica-cetim-39869",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Saia",
    price: 319.8,
    description:
      "Saia assim\xE9trica cetim \u2014 tecido: cetim. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "95% POLI\xC9STER 5% ELASTANO",
    images: ["assets/esmeral/the-holiday-closet/39869-peca.jpg"],
    colors: [
      { name: "Amarelo", hex: "#F3E2A3" },
      { name: "Marrom", hex: "#52362C" },
      { name: "Vermelho", hex: "#B51F2D" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 38,
    code: "39879",
    name: "Blusa peplum tricoline",
    slug: "blusa-peplum-tricoline-39879",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Blusa",
    price: 219.8,
    description:
      "Blusa peplum tricoline \u2014 tecido: tricoline. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "100% ALGOD\xC3O",
    images: [
      "assets/esmeral/the-holiday-closet/39879-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39879-peca.jpg",
      "assets/esmeral/the-holiday-closet/39879-peca-2.jpg",
    ],
    colors: [
      { name: "Amarelo", hex: "#F3E2A3" },
      { name: "Vermelho", hex: "#B51F2D" },
      { name: "Marrom", hex: "#52362C" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 39,
    code: "39608",
    name: "Bermuda jeans",
    slug: "bermuda-jeans-39608",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Bermuda",
    price: 459.8,
    description:
      "Bermuda jeans \u2014 tecido: jeans. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "100% ALGOD\xC3O",
    images: [
      "assets/esmeral/the-holiday-closet/39608-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39608-peca.jpg",
    ],
    colors: [{ name: "Azul Escuro", hex: "#263E59" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 40,
    code: "39873",
    name: "Camisa peplum",
    slug: "camisa-peplum-39873",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Camisa",
    price: 319.8,
    description:
      "Camisa peplum \u2014 tecido: tricoline. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "100% ALGOD\xC3O",
    images: [
      "assets/esmeral/the-holiday-closet/39873-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39873-peca.jpg",
    ],
    colors: [
      { name: "Amarelo", hex: "#F3E2A3" },
      { name: "Vermelho", hex: "#B51F2D" },
      { name: "Marrom", hex: "#52362C" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 41,
    code: "39875",
    name: "Vestido crochet + chiffon",
    slug: "vestido-crochet-chiffon-39875",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Vestido",
    price: 479.8,
    description:
      "Vestido crochet + chiffon \u2014 tecido: crochet. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition:
      "89% ALGOD\xC3O 11% POLIAMIDA  | CHIFFON E FORRO: 100% POLI\xC9STER",
    images: [
      "assets/esmeral/the-holiday-closet/39875-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39875-peca.jpg",
    ],
    colors: [
      { name: "Bege", hex: "#D8C7B1" },
      { name: "Marrom", hex: "#52362C" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 42,
    code: "39877",
    name: "Peplum renda crochet",
    slug: "peplum-renda-crochet-39877",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Blusa",
    price: 339.8,
    description:
      "Peplum renda crochet \u2014 tecido: crochet. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "89% ALGOD\xC3O 11% POLIAMIDA",
    images: [
      "assets/esmeral/the-holiday-closet/39877-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39877-peca.jpg",
    ],
    colors: [
      { name: "Bege", hex: "#D8C7B1" },
      { name: "Marrom", hex: "#52362C" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 43,
    code: "39880",
    name: "Saia midi renda crochet",
    slug: "saia-midi-renda-crochet-39880",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Saia",
    price: 459.8,
    description:
      "Saia midi renda crochet \u2014 tecido: crochet. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "89% ALGOD\xC3O 11% POLIAMIDA",
    images: [
      "assets/esmeral/the-holiday-closet/39880-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39880-peca.jpg",
      "assets/esmeral/the-holiday-closet/39880-peca-2.jpg",
    ],
    colors: [
      { name: "Bege", hex: "#D8C7B1" },
      { name: "Marrom", hex: "#52362C" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 44,
    code: "39874",
    name: "Blusa renda crochet",
    slug: "blusa-renda-crochet-39874",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Blusa",
    price: 259.8,
    description:
      "Blusa renda crochet \u2014 tecido: crochet. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "89% ALGOD\xC3O 11% POLIAMIDA",
    images: [
      "assets/esmeral/the-holiday-closet/39874-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39874-peca.jpg",
    ],
    colors: [
      { name: "Bege", hex: "#D8C7B1" },
      { name: "Marrom", hex: "#52362C" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 45,
    code: "39784",
    name: "Cal\xE7a jeans boot cut",
    slug: "calca-jeans-boot-cut-39784",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Cal\xE7a",
    price: 499.8,
    description:
      "Cal\xE7a jeans boot cut \u2014 tecido: jeans. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "100% ALGOD\xC3O",
    images: [
      "assets/esmeral/the-holiday-closet/39784-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39784-peca.jpg",
    ],
    colors: [{ name: "Azul M\xE9dio", hex: "#527BA9" }],
    sizes: ["34", "36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 46,
    code: "39803",
    name: "Vestido longo sem al\xE7as",
    slug: "vestido-longo-sem-alcas-39803",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Vestido",
    price: 519.8,
    description:
      "Vestido longo sem al\xE7as \u2014 tecido: malha. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "96% POLI\xC9STER 4% ELASTANO",
    images: [
      "assets/esmeral/the-holiday-closet/39803-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39803-peca.jpg",
    ],
    colors: [
      { name: "Terracota", hex: "#B45136" },
      { name: "Preto", hex: "#161616" },
      { name: "Verde", hex: "#586B50" },
      { name: "Bege", hex: "#D8C7B1" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 47,
    code: "39835",
    name: "Vestido curto balon\xEA",
    slug: "vestido-curto-balone-39835",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Vestido",
    price: 379.8,
    description:
      "Vestido curto balon\xEA \u2014 tecido: malha. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "87% POLIAMIDA 13% ELASTANO",
    images: ["assets/esmeral/the-holiday-closet/39835-peca.jpg"],
    colors: [{ name: "Marrom", hex: "#52362C" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 48,
    code: "39789",
    name: "Tee com faixa na cintura",
    slug: "tee-com-faixa-na-cintura-39789",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "T-Shirt",
    price: 339.8,
    description:
      "Tee com faixa na cintura \u2014 tecido: canelado. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "91% VISCOSE 9% ELASTANO",
    images: [
      "assets/esmeral/the-holiday-closet/39789-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39789-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#161616" },
      { name: "Vermelho", hex: "#B51F2D" },
      { name: "Marrom", hex: "#52362C" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 49,
    code: "39822",
    name: "Cal\xE7a de renda",
    slug: "calca-de-renda-39822",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Cal\xE7a",
    price: 339.8,
    description:
      "Cal\xE7a de renda \u2014 tecido: renda. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "45% POLIAMIDA 35% ALGOD\xC3O 20% VISCOSE",
    images: [
      "assets/esmeral/the-holiday-closet/39822-modelo-1.jpg",
      "assets/esmeral/the-holiday-closet/39822-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F5F2E9" },
      { name: "Vermelho", hex: "#B51F2D" },
      { name: "Marrom", hex: "#52362C" },
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 50,
    code: "39836",
    name: "Saia evas\xEA acetinada",
    slug: "saia-evase-acetinada-39836",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Saia",
    price: 279.8,
    description:
      "Saia evas\xEA acetinada \u2014 tecido: cetim. Cole\xE7\xE3o The Holiday Closet (ESMERAL).",
    composition: "97% POLI\xC9STER 3% ELASTANO",
    images: ["assets/esmeral/the-holiday-closet/39836-peca.jpg"],
    colors: [{ name: "Vermelho", hex: "#B51F2D" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 51,
    code: "11301",
    name: "Vestido Juliana",
    slug: "vestido-juliana-11301",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Vestido",
    price: 639.8,
    description:
      "Vestido Juliana \u2014 tecido: Chiffon. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "100% Poli\xE9ster",
    images: [
      "assets/mysk/summer-27/11301-modelo-1.jpg",
      "assets/mysk/summer-27/11301-modelo-2.jpg",
      "assets/mysk/summer-27/11301-modelo-3.jpg",
      "assets/mysk/summer-27/11301-modelo-4.jpg",
      "assets/mysk/summer-27/11301-modelo-5.jpg",
      "assets/mysk/summer-27/11301-modelo-6.jpg",
      "assets/mysk/summer-27/11301-modelo-7.jpg",
      "assets/mysk/summer-27/11301-peca.jpg",
    ],
    colors: [
      { name: "Aveia", hex: "#D6C2A7" },
      { name: "Amarelo", hex: "#F4DE87" },
      { name: "Acqua", hex: "#A8DDE1" },
      { name: "Rosa", hex: "#EAB6C5" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 52,
    code: "11317",
    name: "Vestido Beth",
    slug: "vestido-beth-11317",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Vestido",
    price: 579.8,
    description:
      "Vestido Beth \u2014 tecido: Paet\xEA. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "95% Poli\xE9ster; 5% Elastano",
    images: [
      "assets/mysk/summer-27/11317-modelo-1.jpg",
      "assets/mysk/summer-27/11317-modelo-2.jpg",
      "assets/mysk/summer-27/11317-peca.jpg",
    ],
    colors: [{ name: "Prata", hex: "#BFC0C2" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 53,
    code: "11324",
    name: "Vestido Mariana",
    slug: "vestido-mariana-11324",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Vestido",
    price: 419.8,
    description:
      "Vestido Mariana \u2014 tecido: Tule. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "96% Poli\xE9ster; 4% Elastano",
    images: [
      "assets/mysk/summer-27/11324-modelo-1.jpg",
      "assets/mysk/summer-27/11324-modelo-2.jpg",
      "assets/mysk/summer-27/11324-modelo-3.jpg",
      "assets/mysk/summer-27/11324-modelo-4.jpg",
      "assets/mysk/summer-27/11324-modelo-5.jpg",
      "assets/mysk/summer-27/11324-modelo-6.jpg",
      "assets/mysk/summer-27/11324-modelo-7.jpg",
      "assets/mysk/summer-27/11324-modelo-8.jpg",
      "assets/mysk/summer-27/11324-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#161616" },
      { name: "Off", hex: "#F8F5EF" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 54,
    code: "11323",
    name: "Vestido Gabriela",
    slug: "vestido-gabriela-11323",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Vestido",
    price: 439.8,
    description:
      "Vestido Gabriela \u2014 tecido: Tule. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "96% Poli\xE9ster; 4% Elastano",
    images: [
      "assets/mysk/summer-27/11323-modelo-1.jpg",
      "assets/mysk/summer-27/11323-modelo-2.jpg",
      "assets/mysk/summer-27/11323-modelo-3.jpg",
      "assets/mysk/summer-27/11323-modelo-4.jpg",
      "assets/mysk/summer-27/11323-modelo-5.jpg",
      "assets/mysk/summer-27/11323-modelo-6.jpg",
      "assets/mysk/summer-27/11323-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#161616" },
      { name: "Off", hex: "#F8F5EF" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 55,
    code: "11329",
    name: "Regata Angelina",
    slug: "regata-angelina-11329",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Regata",
    price: 299.8,
    description:
      "Regata Angelina \u2014 tecido: Cetim. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "96% Poli\xE9ster; 4% Elastano",
    images: [
      "assets/mysk/summer-27/11329-modelo-1.jpg",
      "assets/mysk/summer-27/11329-modelo-2.jpg",
      "assets/mysk/summer-27/11329-modelo-3.jpg",
      "assets/mysk/summer-27/11329-modelo-4.jpg",
      "assets/mysk/summer-27/11329-modelo-5.jpg",
      "assets/mysk/summer-27/11329-modelo-6.jpg",
      "assets/mysk/summer-27/11329-modelo-7.jpg",
      "assets/mysk/summer-27/11329-modelo-8.jpg",
      "assets/mysk/summer-27/11329-peca.jpg",
    ],
    colors: [
      { name: "Aveia", hex: "#D6C2A7" },
      { name: "Choco", hex: "#604032" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 56,
    code: "11327",
    name: "Saia Angelina",
    slug: "saia-angelina-11327",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Saia",
    price: 379.8,
    description:
      "Saia Angelina \u2014 tecido: Cetim. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "96% Poli\xE9ster; 4% Elastano",
    images: [
      "assets/mysk/summer-27/11327-modelo-1.jpg",
      "assets/mysk/summer-27/11327-modelo-2.jpg",
      "assets/mysk/summer-27/11327-modelo-3.jpg",
      "assets/mysk/summer-27/11327-modelo-4.jpg",
      "assets/mysk/summer-27/11327-modelo-5.jpg",
      "assets/mysk/summer-27/11327-modelo-6.jpg",
      "assets/mysk/summer-27/11327-modelo-7.jpg",
      "assets/mysk/summer-27/11327-modelo-8.jpg",
      "assets/mysk/summer-27/11327-peca.jpg",
    ],
    colors: [
      { name: "Aveia", hex: "#D6C2A7" },
      { name: "Choco", hex: "#604032" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 57,
    code: "11328",
    name: "Vestido Angelina",
    slug: "vestido-angelina-11328",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Vestido",
    price: 599.8,
    description:
      "Vestido Angelina \u2014 tecido: Cetim. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "96% Poli\xE9ster; 4% Elastano",
    images: [
      "assets/mysk/summer-27/11328-modelo-1.jpg",
      "assets/mysk/summer-27/11328-modelo-2.jpg",
      "assets/mysk/summer-27/11328-modelo-3.jpg",
      "assets/mysk/summer-27/11328-modelo-4.jpg",
      "assets/mysk/summer-27/11328-peca.jpg",
    ],
    colors: [
      { name: "Aveia", hex: "#D6C2A7" },
      { name: "Choco", hex: "#604032" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 58,
    code: "11330",
    name: "Vestido Katy",
    slug: "vestido-katy-11330",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Vestido",
    price: 399.8,
    description:
      "Vestido Katy \u2014 tecido: Tricoline. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "100% Algod\xE3o",
    images: [
      "assets/mysk/summer-27/11330-modelo-1.jpg",
      "assets/mysk/summer-27/11330-modelo-2.jpg",
      "assets/mysk/summer-27/11330-modelo-3.jpg",
      "assets/mysk/summer-27/11330-modelo-4.jpg",
      "assets/mysk/summer-27/11330-modelo-5.jpg",
      "assets/mysk/summer-27/11330-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Vermelho", hex: "#B51F2D" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 59,
    code: "11315",
    name: "Vestido Marisa",
    slug: "vestido-marisa-11315",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Vestido",
    price: 479.8,
    description:
      "Vestido Marisa \u2014 tecido: Tricoline. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "100% Algod\xE3o",
    images: [
      "assets/mysk/summer-27/11315-modelo-1.jpg",
      "assets/mysk/summer-27/11315-modelo-2.jpg",
      "assets/mysk/summer-27/11315-modelo-3.jpg",
      "assets/mysk/summer-27/11315-modelo-4.jpg",
      "assets/mysk/summer-27/11315-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Vermelho", hex: "#B51F2D" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 60,
    code: "11313",
    name: "Top Marisa",
    slug: "top-marisa-11313",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Top",
    price: 319.8,
    description:
      "Top Marisa \u2014 tecido: Tricoline. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "100% Algod\xE3o",
    images: [
      "assets/mysk/summer-27/11313-modelo-1.jpg",
      "assets/mysk/summer-27/11313-modelo-2.jpg",
      "assets/mysk/summer-27/11313-modelo-3.jpg",
      "assets/mysk/summer-27/11313-modelo-4.jpg",
      "assets/mysk/summer-27/11313-modelo-5.jpg",
      "assets/mysk/summer-27/11313-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Vermelho", hex: "#B51F2D" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 61,
    code: "11312",
    name: "Saia Marisa",
    slug: "saia-marisa-11312",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Saia",
    price: 379.8,
    description:
      "Saia Marisa \u2014 tecido: Tricoline. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "100% Algod\xE3o",
    images: [
      "assets/mysk/summer-27/11312-modelo-1.jpg",
      "assets/mysk/summer-27/11312-modelo-2.jpg",
      "assets/mysk/summer-27/11312-modelo-3.jpg",
      "assets/mysk/summer-27/11312-modelo-4.jpg",
      "assets/mysk/summer-27/11312-modelo-5.jpg",
      "assets/mysk/summer-27/11312-peca.jpg",
    ],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Vermelho", hex: "#B51F2D" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 62,
    code: "11314",
    name: "Blusa Marisa",
    slug: "blusa-marisa-11314",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Blusa",
    price: 339.8,
    description:
      "Blusa Marisa \u2014 tecido: Tricoline. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "100% Algod\xE3o",
    images: ["assets/mysk/summer-27/11314-peca.jpg"],
    colors: [
      { name: "Off", hex: "#F8F5EF" },
      { name: "Vermelho", hex: "#B51F2D" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 63,
    code: "11320",
    name: "Top Milena",
    slug: "top-milena-11320",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Top",
    price: 339.8,
    description:
      "Top Milena \u2014 tecido: Tecido 1: Tricoline. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition:
      "100% Algod\xE3o; Tecido 2: Renda; 45% Poliamida; 35% Algod\xE3o; 20% Viscose",
    images: [
      "assets/mysk/summer-27/11320-modelo-1.jpg",
      "assets/mysk/summer-27/11320-modelo-2.jpg",
      "assets/mysk/summer-27/11320-modelo-3.jpg",
      "assets/mysk/summer-27/11320-modelo-4.jpg",
      "assets/mysk/summer-27/11320-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#161616" },
      { name: "Off", hex: "#F8F5EF" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 64,
    code: "11321",
    name: "Cal\xE7a Milena",
    slug: "calca-milena-11321",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Cal\xE7a",
    price: 379.8,
    description:
      "Cal\xE7a Milena \u2014 tecido: Tricoline. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "100% Algod\xE3o",
    images: [
      "assets/mysk/summer-27/11321-modelo-1.jpg",
      "assets/mysk/summer-27/11321-modelo-2.jpg",
      "assets/mysk/summer-27/11321-modelo-3.jpg",
      "assets/mysk/summer-27/11321-modelo-4.jpg",
      "assets/mysk/summer-27/11321-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#161616" },
      { name: "Off", hex: "#F8F5EF" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 65,
    code: "11325",
    name: "Vestido Priscila",
    slug: "vestido-priscila-11325",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Vestido",
    price: 339.8,
    description:
      "Vestido Priscila \u2014 tecido: Tule. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "96% Poli\xE9ster; 4% Elastano",
    images: [
      "assets/mysk/summer-27/11325-modelo-1.jpg",
      "assets/mysk/summer-27/11325-modelo-2.jpg",
      "assets/mysk/summer-27/11325-modelo-3.jpg",
      "assets/mysk/summer-27/11325-modelo-4.jpg",
      "assets/mysk/summer-27/11325-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#161616" },
      { name: "Off", hex: "#F8F5EF" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 66,
    code: "11300",
    name: "Vestido Katarina",
    slug: "vestido-katarina-11300",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Vestido",
    price: 399.8,
    description:
      "Vestido Katarina \u2014 tecido: Cetim. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "100% Poli\xE9ster",
    images: [
      "assets/mysk/summer-27/11300-modelo-1.jpg",
      "assets/mysk/summer-27/11300-modelo-2.jpg",
      "assets/mysk/summer-27/11300-modelo-3.jpg",
      "assets/mysk/summer-27/11300-modelo-4.jpg",
      "assets/mysk/summer-27/11300-modelo-5.jpg",
      "assets/mysk/summer-27/11300-modelo-6.jpg",
      "assets/mysk/summer-27/11300-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#161616" },
      { name: "Vermelho", hex: "#B51F2D" },
      { name: "Camel", hex: "#B88B54" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 67,
    code: "11296",
    name: "Regata Katarina",
    slug: "regata-katarina-11296",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Regata",
    price: 279.8,
    description:
      "Regata Katarina \u2014 tecido: Cetim. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "100% Poli\xE9ster",
    images: [
      "assets/mysk/summer-27/11296-modelo-1.jpg",
      "assets/mysk/summer-27/11296-modelo-2.jpg",
      "assets/mysk/summer-27/11296-modelo-3.jpg",
      "assets/mysk/summer-27/11296-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#161616" },
      { name: "Vermelho", hex: "#B51F2D" },
      { name: "Camel", hex: "#B88B54" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
  {
    id: 68,
    code: "11297",
    name: "Cal\xE7a Katarina",
    slug: "calca-katarina-11297",
    brand: "mysk",
    catalog: "Summer 27",
    category: "Cal\xE7a",
    price: 399.8,
    description:
      "Cal\xE7a Katarina \u2014 tecido: Cetim. Cole\xE7\xE3o Summer 27 (MYSK).",
    composition: "100% Poli\xE9ster",
    images: [
      "assets/mysk/summer-27/11297-modelo-1.jpg",
      "assets/mysk/summer-27/11297-modelo-2.jpg",
      "assets/mysk/summer-27/11297-modelo-3.jpg",
      "assets/mysk/summer-27/11297-peca.jpg",
    ],
    colors: [
      { name: "Camel", hex: "#B88B54" },
      { name: "Vermelho", hex: "#B51F2D" },
      { name: "Preto", hex: "#161616" },
    ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: !0,
    createdAt: "2026-11-25",
  },
];
var gf = "lalastorevip_products",
  hi = (() => {
    class e {
      constructor() {
        ((this.productsSubject = new he(this.loadInitialProducts())),
          (this.products$ = this.productsSubject.asObservable()));
      }
      getProducts(t = {}) {
        let r = this.normalize(t.search ?? "");
        return this.productsSubject.value.filter((i) => {
          let o = t.onlyActive === !1 ? !0 : i.isActive,
            s = t.brand
              ? this.normalize(i.brand) === this.normalize(t.brand)
              : !0,
            a = t.catalog
              ? this.normalize(i.catalog) === this.normalize(t.catalog)
              : !0,
            c = t.category
              ? this.normalize(i.category) === this.normalize(t.category)
              : !0,
            l = r
              ? this.normalize(
                  `${i.name} ${i.code} ${i.category} ${i.brand}`,
                ).includes(r)
              : !0,
            u = t.size ? i.sizes.includes(t.size) : !0,
            d = t.color
              ? i.colors.some(
                  (g) =>
                    this.normalize(g.name) === this.normalize(t.color ?? ""),
                )
              : !0;
          return o && s && a && c && l && u && d;
        });
      }
      getProductById(t) {
        return this.productsSubject.value.find((r) => r.id === t);
      }
      getFeaturedProducts(t = 6) {
        return this.getProducts({ onlyActive: !0 }).slice(0, t);
      }
      getCategories() {
        return Array.from(
          new Set(this.productsSubject.value.map((t) => t.category)),
        ).sort();
      }
      createProduct(t) {
        let r = this.productsSubject.value,
          i = r.length ? Math.max(...r.map((s) => s.id)) + 1 : 1,
          o = z(b({}, t), {
            id: i,
            createdAt: new Date().toISOString().slice(0, 10),
          });
        return (this.saveProducts([...r, o]), o);
      }
      updateProduct(t) {
        let r = this.productsSubject.value.map((i) => (i.id === t.id ? t : i));
        this.saveProducts(r);
      }
      deleteProduct(t) {
        let r = this.productsSubject.value.filter((i) => i.id !== t);
        this.saveProducts(r);
      }
      deleteProductsByCatalog(t, r) {
        let i = this.normalize(t),
          o = this.normalize(r),
          s = this.productsSubject.value.filter(
            (a) =>
              !(
                this.normalize(a.brand) === i && this.normalize(a.catalog) === o
              ),
          );
        this.saveProducts(s);
      }
      importProductsFromJson(t) {
        try {
          let r = JSON.parse(t),
            i = Array.isArray(r) ? r : r.products;
          return Array.isArray(i)
            ? (this.saveProducts(
                i.map((o) => this.normalizeImportedProduct(o)),
              ),
              {
                success: !0,
                message: `${i.length} produto(s) importado(s) com sucesso.`,
              })
            : {
                success: !1,
                message:
                  "O JSON precisa ser uma lista de produtos ou um objeto com a propriedade products.",
              };
        } catch {
          return {
            success: !1,
            message: "N\xE3o foi poss\xEDvel ler o JSON informado.",
          };
        }
      }
      resetMock() {
        (localStorage.removeItem(gf), this.productsSubject.next([...fi]));
      }
      loadInitialProducts() {
        let t = localStorage.getItem(gf);
        if (!t) return [...fi];
        try {
          return JSON.parse(t);
        } catch {
          return [...fi];
        }
      }
      saveProducts(t) {
        (localStorage.setItem(gf, JSON.stringify(t)),
          this.productsSubject.next(t));
      }
      normalize(t) {
        return t
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .trim();
      }
      normalizeImportedProduct(t) {
        return z(b({}, t), {
          isActive: t.isActive ?? !0,
          stock: t.stock ?? 0,
          createdAt: t.createdAt ?? new Date().toISOString().slice(0, 10),
          images: t.images?.length
            ? t.images
            : ["assets/index/desktop/teste1.jpg"],
          colors: t.colors?.length ? t.colors : [{ name: "\xDAnica" }],
          sizes: t.sizes?.length ? t.sizes : ["\xDAnico"],
        });
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })();
var vf = "lalastorevip_catalog_state",
  T1 = "admin-brands",
  O1 = "admin-catalogs-by-brand",
  My = {
    brands: ["Esmeral", "Kaele", "Mysk"],
    catalogs: [
      { brand: "Esmeral", catalog: "The Holiday Closet" },
      { brand: "Kaele", catalog: "Cat\xE1logo 1" },
      { brand: "Mysk", catalog: "Summer 27" },
    ],
  },
  Xa = (() => {
    class e {
      constructor() {
        ((this.stateSubject = new he(this.loadInitialState())),
          (this.state$ = this.stateSubject.asObservable()),
          (this.catalogs$ = this.stateSubject.pipe(U((t) => t.catalogs))));
      }
      getState() {
        return {
          brands: [...this.stateSubject.value.brands],
          catalogs: this.stateSubject.value.catalogs.map((t) => b({}, t)),
        };
      }
      getBrands() {
        return [...this.stateSubject.value.brands];
      }
      getCatalogsByBrand(t) {
        let r = this.normalize(t);
        return this.uniqueSorted(
          this.stateSubject.value.catalogs
            .filter((i) => this.normalize(i.brand) === r)
            .map((i) => i.catalog),
        );
      }
      addCatalog(t, r) {
        let i = t.trim(),
          o = r.trim();
        if (!i || !o) return !1;
        let s = this.stateSubject.value;
        if (
          s.catalogs.some(
            (l) =>
              this.normalize(l.brand) === this.normalize(i) &&
              this.normalize(l.catalog) === this.normalize(o),
          )
        )
          return !1;
        let c = {
          brands: this.uniqueSorted([...s.brands, i]),
          catalogs: this.sortCatalogs([
            ...s.catalogs,
            { brand: i, catalog: o },
          ]),
        };
        return (this.saveState(c), !0);
      }
      deleteCatalog(t, r) {
        let i = this.normalize(t),
          o = this.normalize(r),
          s = this.stateSubject.value,
          a = {
            brands: [...s.brands],
            catalogs: s.catalogs.filter(
              (c) =>
                !(
                  this.normalize(c.brand) === i &&
                  this.normalize(c.catalog) === o
                ),
            ),
          };
        this.saveState(a);
      }
      loadInitialState() {
        let t = this.readStoredState();
        if (t) return t;
        let r = this.readLegacyBrands(),
          i = this.readLegacyCatalogs(),
          o = {
            brands: this.uniqueSorted([...My.brands, ...r]),
            catalogs: this.sortCatalogs([...My.catalogs, ...i]),
          };
        return (localStorage.setItem(vf, JSON.stringify(o)), o);
      }
      mergeState(t, r) {
        let i = this.stateSubject.value,
          o = this.uniqueSorted([...i.brands, ...t]),
          s = this.mergeCatalogItems(i.catalogs, r),
          a = JSON.stringify(o) !== JSON.stringify(i.brands),
          c = JSON.stringify(s) !== JSON.stringify(i.catalogs);
        (!a && !c) || this.saveState({ brands: o, catalogs: s });
      }
      saveState(t) {
        let r = {
          brands: this.uniqueSorted(t.brands),
          catalogs: this.sortCatalogs(t.catalogs),
        };
        (localStorage.setItem(vf, JSON.stringify(r)),
          this.stateSubject.next(r));
      }
      readStoredState() {
        try {
          let t = localStorage.getItem(vf);
          if (!t) return null;
          let r = JSON.parse(t),
            i = Array.isArray(r.brands)
              ? r.brands.filter((s) => typeof s == "string")
              : [],
            o = Array.isArray(r.catalogs)
              ? r.catalogs.filter(
                  (s) =>
                    !!s &&
                    typeof s.brand == "string" &&
                    typeof s.catalog == "string",
                )
              : [];
          return {
            brands: this.uniqueSorted(i),
            catalogs: this.sortCatalogs(o),
          };
        } catch {
          return null;
        }
      }
      readLegacyBrands() {
        try {
          let t = localStorage.getItem(T1);
          if (!t) return [];
          let r = JSON.parse(t);
          return Array.isArray(r) ? r.filter((i) => typeof i == "string") : [];
        } catch {
          return [];
        }
      }
      readLegacyCatalogs() {
        try {
          let t = localStorage.getItem(O1);
          if (!t) return [];
          let r = JSON.parse(t);
          if (!r || typeof r != "object" || Array.isArray(r)) return [];
          let i = [];
          return (
            Object.entries(r).forEach(([o, s]) => {
              Array.isArray(s) &&
                s.forEach((a) => {
                  typeof a == "string" &&
                    a.trim() &&
                    i.push({ brand: o, catalog: a });
                });
            }),
            i
          );
        } catch {
          return [];
        }
      }
      mergeCatalogItems(t, r) {
        let i = new Map();
        return (
          [...t, ...r].forEach((o) => {
            let s = o.brand.trim(),
              a = o.catalog.trim();
            if (!s || !a) return;
            let c = `${this.normalize(s)}::${this.normalize(a)}`;
            i.has(c) || i.set(c, { brand: s, catalog: a });
          }),
          this.sortCatalogs(Array.from(i.values()))
        );
      }
      sortCatalogs(t) {
        return this.mergeCatalogItemsWithoutSort(t).sort((r, i) => {
          let o = r.brand.localeCompare(i.brand, "pt-BR", {
            sensitivity: "base",
          });
          return o !== 0
            ? o
            : r.catalog.localeCompare(i.catalog, "pt-BR", {
                sensitivity: "base",
              });
        });
      }
      mergeCatalogItemsWithoutSort(t) {
        let r = new Map();
        return (
          t.forEach((i) => {
            let o = i.brand.trim(),
              s = i.catalog.trim();
            if (!o || !s) return;
            let a = `${this.normalize(o)}::${this.normalize(s)}`;
            r.has(a) || r.set(a, { brand: o, catalog: s });
          }),
          Array.from(r.values())
        );
      }
      uniqueSorted(t) {
        let r = new Map();
        return (
          t.forEach((i) => {
            let o = i.trim();
            if (!o) return;
            let s = this.normalize(o);
            r.has(s) || r.set(s, o);
          }),
          Array.from(r.values()).sort((i, o) =>
            i.localeCompare(o, "pt-BR", { sensitivity: "base" }),
          )
        );
      }
      normalize(t) {
        return t
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .trim();
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })();
localStorage.removeItem("lalastorevip_catalog_state");
var P1 = ["productTrack"],
  Cf = (e) => ({ active: e }),
  N1 = () => ["/catalogo", "kaele", "Mam\xE1 Castilho"],
  k1 = (e, n) => ["/catalogo", e, n];
function F1(e, n) {
  if ((e & 1 && L(0, "a", 28), e & 2)) {
    let t = n.$implicit,
      r = n.index,
      i = N();
    (Gr("--desktop-image", "url(" + t.desktopImage + ")")(
      "--mobile-image",
      "url(" + t.mobileImage + ")",
    ),
      w("ngClass", ue(7, Cf, i.activeSlide === r))("routerLink", t.link),
      Kt("aria-label", t.alt));
  }
}
function R1(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "button", 29),
      S("click", function () {
        let i = ne(t).index,
          o = N();
        return re(o.goToSlide(i));
      }),
      h());
  }
  if (e & 2) {
    let t = n.index,
      r = N();
    (w("ngClass", ue(2, Cf, r.activeSlide === t)),
      Kt("aria-label", "Ir para banner " + (t + 1)));
  }
}
function L1(e, n) {
  if ((e & 1 && L(0, "app-product-card", 30), e & 2)) {
    let t = n.$implicit;
    w("product", t);
  }
}
function V1(e, n) {
  if ((e & 1 && (f(0, "a", 31), L(1, "img", 32), h()), e & 2)) {
    let t = n.$implicit,
      r = n.index;
    (w("routerLink", Dg(3, N1)),
      v(),
      w("src", t, Ze)("alt", "Imagem de cat\xE1logo " + (r + 1)));
  }
}
function j1(e, n) {
  if ((e & 1 && (Tu(0), f(1, "a", 39), p(2), h(), L(3, "br"), Ou()), e & 2)) {
    let t = n.$implicit,
      r = N().$implicit;
    (v(), w("routerLink", Hi(2, k1, r.name, t)), v(), ce(" ", t, " "));
  }
}
function B1(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "div", 33)(1, "button", 34),
      S("click", function () {
        let i = ne(t).$implicit,
          o = N();
        return re(o.toggleAccordion(i.name));
      }),
      f(2, "span"),
      p(3),
      h(),
      $r(),
      f(4, "svg", 35),
      L(5, "polyline", 36),
      h()(),
      Hr(),
      f(6, "div", 37)(7, "p"),
      K(8, j1, 4, 5, "ng-container", 38),
      h()()());
  }
  if (e & 2) {
    let t = n.$implicit,
      r = N();
    (w("ngClass", ue(4, Cf, r.activeAccordion === t.name)),
      v(3),
      we(t.name),
      v(5),
      w("ngForOf", t.catalogs)("ngForTrackBy", r.trackByCatalog));
  }
}
var xy = (() => {
  class e {
    constructor(t, r) {
      ((this.productService = t),
        (this.catalogService = r),
        (this.featuredProducts = []),
        (this.activeSlide = 0),
        (this.activeAccordion = null),
        (this.brands = []),
        (this.slides = [
          {
            desktopImage:
              "assets/esmeral/the-holiday-closet/38767-modelo-2.jpg",
            mobileImage: "assets/esmeral/the-holiday-closet/38767-modelo-2.jpg",
            alt: "Imagem do cat\xE1logo The Holiday Closet",
            link: "/catalogo/esmeral/The Holiday Closet",
          },
          {
            desktopImage: "assets/mysk/summer-27/11320-modelo-1.jpg",
            mobileImage: "assets/mysk/summer-27/11320-modelo-1.jpg",
            alt: "Imagem do cat\xE1lgo da Mysk",
            link: "/catalogo/Mysk/Summer 27",
          },
          {
            desktopImage:
              "assets/esmeral/the-holiday-closet/39874-modelo-1.jpg",
            mobileImage: "assets/esmeral/the-holiday-closet/39874-modelo-1.jpg",
            alt: "Imagem do cat\xE1logo The Holiday Closet",
            link: "/catalogo/esmeral/The Holiday Closet",
          },
        ]),
        (this.heroImages = [
          "assets/esmeral/the-holiday-closet/39784-modelo-1.jpg",
          "assets/esmeral/the-holiday-closet/39875-modelo-1.jpg",
          "assets/esmeral/the-holiday-closet/38766-modelo-1.jpg",
          "assets/esmeral/the-holiday-closet/39803-modelo-1.jpg",
          "assets/mysk/summer-27/11300-modelo-5.jpg",
          "assets/mysk/summer-27/11313-modelo-3.jpg",
          "assets/mysk/summer-27/11317-modelo-1.jpg",
        ]),
        (this.heroSlides = [...this.heroImages, ...this.heroImages]));
    }
    ngOnInit() {
      let t = this.productService.getProducts().filter((o) => o.isActive),
        r = t
          .filter(
            (o) =>
              o.brand?.trim().toLowerCase() === "mysk" &&
              o.catalog?.trim().toLowerCase() === "summer 27" &&
              o.images?.length > 1,
          )
          .slice(0, 5),
        i = t
          .filter(
            (o) =>
              o.brand?.trim().toLowerCase() === "esmeral" &&
              o.catalog?.trim().toLowerCase() === "the holiday closet" &&
              o.images?.length > 1,
          )
          .slice(0, 5);
      ((this.featuredProducts = Array.from({ length: 5 }, (o, s) => [
        r[s],
        i[s],
      ])
        .flat()
        .filter((o) => !!o)
        .slice(0, 10)),
        (this.catalogSubscription = this.catalogService.catalogs$.subscribe(
          (o) => {
            ((this.brands = this.groupCatalogsByBrand(o)),
              this.activeAccordion &&
                !this.brands.some((s) => s.name === this.activeAccordion) &&
                (this.activeAccordion = null));
          },
        )),
        this.startCarousel());
    }
    ngOnDestroy() {
      (this.intervalId && window.clearInterval(this.intervalId),
        this.catalogSubscription?.unsubscribe());
    }
    goToSlide(t) {
      this.activeSlide = t;
    }
    scrollProducts(t) {
      let r = this.productTrack?.nativeElement;
      if (!r) return;
      let i = r.querySelector("app-product-card"),
        o = Number.parseInt(window.getComputedStyle(r).gap || "25", 10) || 25,
        s = (i?.offsetWidth ?? 280) + o;
      r.scrollBy({ left: t === "next" ? s : -s, behavior: "smooth" });
    }
    toggleAccordion(t) {
      this.activeAccordion = this.activeAccordion === t ? null : t;
    }
    trackByProductId(t, r) {
      return r.id;
    }
    trackByHeroImage(t, r) {
      return `${r}-${t}`;
    }
    trackByBrand(t, r) {
      return r.name;
    }
    trackByCatalog(t, r) {
      return r;
    }
    groupCatalogsByBrand(t) {
      let r = new Map();
      return (
        t.forEach((i) => {
          let o = i.brand.trim(),
            s = i.catalog.trim();
          !o || !s || (r.has(o) || r.set(o, new Set()), r.get(o)?.add(s));
        }),
        Array.from(r.entries())
          .map(([i, o]) => ({
            name: i,
            catalogs: Array.from(o).sort((s, a) =>
              s.localeCompare(a, "pt-BR", { sensitivity: "base" }),
            ),
          }))
          .sort((i, o) =>
            i.name.localeCompare(o.name, "pt-BR", { sensitivity: "base" }),
          )
      );
    }
    startCarousel() {
      this.intervalId = window.setInterval(() => {
        this.activeSlide = (this.activeSlide + 1) % this.slides.length;
      }, 4500);
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(hi), E(Xa));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-home"]],
        viewQuery: function (r, i) {
          if ((r & 1 && Eg(P1, 5), r & 2)) {
            let o;
            sa((o = aa())) && (i.productTrack = o.first);
          }
        },
        standalone: !0,
        features: [ie],
        decls: 46,
        vars: 8,
        consts: [
          ["productTrack", ""],
          [1, "carousel-section"],
          [1, "carousel-container"],
          [
            "class",
            "carousel-slide",
            3,
            "ngClass",
            "routerLink",
            "--desktop-image",
            "--mobile-image",
            4,
            "ngFor",
            "ngForOf",
          ],
          ["aria-label", "Controles do carrossel", 1, "carousel-indicators"],
          [
            "type",
            "button",
            "class",
            "indicator",
            3,
            "ngClass",
            "click",
            4,
            "ngFor",
            "ngForOf",
          ],
          [1, "catalog-section"],
          [1, "section-header"],
          [1, "subtitle"],
          ["id", "products-carousel", 1, "products-carousel"],
          [
            "type",
            "button",
            "aria-label",
            "Voltar produtos",
            1,
            "carousel-arrow",
            "prev",
            3,
            "click",
          ],
          [1, "carousel-track"],
          [3, "product", 4, "ngFor", "ngForOf", "ngForTrackBy"],
          [
            "type",
            "button",
            "aria-label",
            "Avan\xE7ar produtos",
            1,
            "carousel-arrow",
            "next",
            3,
            "click",
          ],
          [1, "vip-cta"],
          [1, "cta-container"],
          [1, "cta-text"],
          [
            "href",
            "https://chat.whatsapp.com/K8JwCUEoTKnBaUl7yF53RG?s=cl&p=a&ilr=1",
            "target",
            "_blank",
            "rel",
            "noopener",
            1,
            "btn-whatsapp",
          ],
          ["aria-hidden", "true", 1, "fab", "fa-whatsapp"],
          ["aria-label", "Outras imagens do cat\xE1logo", 1, "hero-carousel"],
          [1, "hero-track"],
          [
            "class",
            "hero-slide",
            3,
            "routerLink",
            4,
            "ngFor",
            "ngForOf",
            "ngForTrackBy",
          ],
          ["id", "quem-somos", 1, "about-brand"],
          [1, "about-brand-content"],
          [
            "src",
            "assets/index/logo_escrita.png",
            "alt",
            "Lala Store VIP",
            1,
            "about-logo",
          ],
          ["id", "catalogos", 1, "info-section"],
          [1, "accordion"],
          [
            "class",
            "accordion-item",
            3,
            "ngClass",
            4,
            "ngFor",
            "ngForOf",
            "ngForTrackBy",
          ],
          [1, "carousel-slide", 3, "ngClass", "routerLink"],
          ["type", "button", 1, "indicator", 3, "click", "ngClass"],
          [3, "product"],
          [1, "hero-slide", 3, "routerLink"],
          [3, "src", "alt"],
          [1, "accordion-item", 3, "ngClass"],
          ["type", "button", 1, "accordion-btn", 3, "click"],
          ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "icon"],
          ["points", "6 9 12 15 18 9"],
          [1, "accordion-content"],
          [4, "ngFor", "ngForOf", "ngForTrackBy"],
          [3, "routerLink"],
        ],
        template: function (r, i) {
          if (r & 1) {
            let o = De();
            (f(0, "main")(1, "section", 1)(2, "div", 2),
              K(3, F1, 1, 9, "a", 3),
              f(4, "div", 4),
              K(5, R1, 1, 4, "button", 5),
              h()()(),
              f(6, "section", 6)(7, "div", 7)(8, "h2"),
              p(9, "Lan\xE7amentos da Semana"),
              h(),
              f(10, "p", 8),
              p(11, "Escolhas da LalaStoreVip pensando em voc\xEA"),
              h()(),
              f(12, "div", 9)(13, "button", 10),
              S("click", function () {
                return (ne(o), re(i.scrollProducts("prev")));
              }),
              p(14, " \u276E "),
              h(),
              f(15, "div", 11, 0),
              K(17, L1, 1, 1, "app-product-card", 12),
              h(),
              f(18, "button", 13),
              S("click", function () {
                return (ne(o), re(i.scrollProducts("next")));
              }),
              p(19, " \u276F "),
              h()()(),
              f(20, "section", 14)(21, "div", 15)(22, "div", 16)(23, "h2"),
              p(
                24,
                "Quer ser uma das primeiras a saber tudo em primeira m\xE3o?",
              ),
              h(),
              f(25, "p"),
              p(
                26,
                "Receba ofertas exclusivas, lan\xE7amentos e descontos especiais diretamente no seu celular!",
              ),
              h(),
              f(27, "a", 17),
              L(28, "i", 18),
              p(29, " Entrar no Grupo VIP "),
              h()()()(),
              f(30, "section", 19)(31, "div", 20),
              K(32, V1, 2, 4, "a", 21),
              h()(),
              f(33, "section", 22)(34, "div", 23),
              L(35, "img", 24),
              f(36, "p"),
              p(37, " Bem-vinda \xE0 "),
              f(38, "strong"),
              p(39, "Lala Store"),
              h(),
              p(
                40,
                ". Aqui voc\xEA encontra uma curadoria exclusiva de moda feminina, reunindo eleg\xE2ncia, qualidade e as principais tend\xEAncias para valorizar o seu estilo. Nossa miss\xE3o \xE9 proporcionar uma experi\xEAncia de compra segura, pr\xE1tica e personalizada, oferecendo pe\xE7as selecionadas para mulheres que buscam sofistica\xE7\xE3o em cada detalhe. ",
              ),
              h()()(),
              f(41, "section", 25)(42, "h1"),
              p(43, "Lojas Parceiras"),
              h(),
              f(44, "div", 26),
              K(45, B1, 9, 6, "div", 27),
              h()()());
          }
          r & 2 &&
            (v(3),
            w("ngForOf", i.slides),
            v(2),
            w("ngForOf", i.slides),
            v(12),
            w("ngForOf", i.featuredProducts)(
              "ngForTrackBy",
              i.trackByProductId,
            ),
            v(15),
            w("ngForOf", i.heroSlides)("ngForTrackBy", i.trackByHeroImage),
            v(13),
            w("ngForOf", i.brands)("ngForTrackBy", i.trackByBrand));
        },
        dependencies: [At, Jr, ze, Ja],
        styles: [
          ".carousel-section[_ngcontent-%COMP%]{background:#4a035f;height:75vh;overflow:hidden;position:relative;width:100%}.carousel-container[_ngcontent-%COMP%]{height:100%;position:relative;width:100%}.carousel-slide[_ngcontent-%COMP%]{background-image:var(--desktop-image);background-position:top;background-repeat:no-repeat;background-size:cover;inset:0;opacity:0;position:absolute;transition:opacity .9s ease-in-out;height:100%;width:100%}.carousel-slide.active[_ngcontent-%COMP%]{opacity:1;z-index:2}.carousel-indicators[_ngcontent-%COMP%]{bottom:10px;display:flex;gap:5px;left:50%;position:absolute;transform:translate(-50%);z-index:10}.indicator[_ngcontent-%COMP%]{background-color:#fff9;border:0;border-radius:50%;cursor:pointer;height:6px;transition:all .3s;width:6px}.indicator.active[_ngcontent-%COMP%]{background-color:#fff;transform:scale(1.3)}@media (max-width: 768px){.carousel-slide[_ngcontent-%COMP%]{background-image:var(--mobile-image);background-position:top center}}.catalog-section[_ngcontent-%COMP%]{background-color:#fff;padding:50px 5% 4.5%}.section-header[_ngcontent-%COMP%]{margin-bottom:50px}.section-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:#4a035f;font-size:2rem}.subtitle[_ngcontent-%COMP%]{color:#666;font-size:1.4rem;font-style:italic}.products-carousel[_ngcontent-%COMP%]{margin:0 auto;max-width:1500px;position:relative;width:100%}.carousel-track[_ngcontent-%COMP%]{display:flex;gap:25px;overflow-x:auto;padding:10px 0;scroll-behavior:smooth;scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;margin-top:-10px}.carousel-track[_ngcontent-%COMP%]   app-product-card[_ngcontent-%COMP%]{flex:0 0 260px;gap:25px;width:290px;min-width:290px;max-width:290px}.carousel-track[_ngcontent-%COMP%]::-webkit-scrollbar{display:none}.carousel-arrow[_ngcontent-%COMP%]{background:none;border:none;color:#4a035f;cursor:pointer;display:none;font-size:2.1rem;height:48px;opacity:.75;position:absolute;top:45%;transform:translateY(-50%);transition:all .3s;width:48px;z-index:10}.carousel-arrow[_ngcontent-%COMP%]:hover{color:#6b1a7e;opacity:1;transform:translateY(-50%) scale(1.2)}.prev[_ngcontent-%COMP%]{left:-70px}.next[_ngcontent-%COMP%]{right:-70px}.vip-cta[_ngcontent-%COMP%]{background:linear-gradient(135deg,var(--primary-purple),var(--light-purple));color:var(--text-light);padding:50px 5%;text-align:center}.cta-container[_ngcontent-%COMP%]{align-items:center;display:flex;flex-wrap:wrap;gap:60px;justify-content:center;margin:0 auto;max-width:1100px}.cta-text[_ngcontent-%COMP%]{max-width:500px}.cta-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:1.8rem;margin-bottom:20px}.cta-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:1.2rem;margin-bottom:30px;opacity:.95}.btn-whatsapp[_ngcontent-%COMP%]{align-items:center;background-color:#25d366;border:1px solid #F7E9CF;border-radius:50px;color:#fff;cursor:pointer;display:inline-flex;font-family:Segoe UI,Tahoma,Geneva,Verdana,sans-serif;font-size:1rem;font-weight:600;gap:12px;justify-content:center;padding:12px 24px;text-decoration:none;transition:all .35s ease}.btn-whatsapp[_ngcontent-%COMP%]:hover{filter:brightness(.95);transform:translateY(-2px)}.btn-whatsapp[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.8rem}.hero-carousel[_ngcontent-%COMP%]{background:#fff;box-sizing:border-box;overflow:hidden;padding:85px 0 24px;width:100%}.hero-track[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_heroScroll 38s linear infinite;display:flex;gap:22px;width:max-content;will-change:transform}.hero-track[_ngcontent-%COMP%]:hover{animation-play-state:paused}.hero-slide[_ngcontent-%COMP%]{aspect-ratio:9 / 16;border-radius:6px;display:block;flex:0 0 auto;overflow:hidden;width:340px}.hero-slide[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{display:block;height:100%;object-fit:cover;transition:transform .4s;width:100%}.hero-slide[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%]{transform:scale(1.03)}@keyframes _ngcontent-%COMP%_heroScroll{0%{transform:translate(0)}to{transform:translate(-50%)}}.about-brand[_ngcontent-%COMP%]{background:#fff;padding:15px 30px 30px}.about-brand-content[_ngcontent-%COMP%]{margin:0 auto;max-width:700px;text-align:center}.about-logo[_ngcontent-%COMP%]{width:220px}.about-brand[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#000;font-size:1.3rem;font-weight:300;line-height:1.8;max-width:760px;margin-top:-20px}.info-section[_ngcontent-%COMP%]{background-color:#fff;padding:20px 0 100px;align-items:center}.info-section[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{color:#4a035f;font-size:1.5rem;font-style:italic;text-align:center;padding:0 0 10px}.accordion[_ngcontent-%COMP%]{margin:auto;max-width:1600px}.accordion-item[_ngcontent-%COMP%]{background:#fff;border:1.5px solid #F7E9CF;overflow:hidden;transition:.35s}.accordion-btn[_ngcontent-%COMP%]{align-items:center;background:#fff;border:none;cursor:pointer;display:flex;justify-content:space-between;padding:20px;width:100%}.accordion-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#4a035f;font-family:Segoe UI,Tahoma,Geneva,Verdana,sans-serif;font-size:20px;font-weight:700}.icon[_ngcontent-%COMP%]{fill:none;height:32px;stroke:#d8a956;stroke-linecap:round;stroke-linejoin:round;stroke-width:2;transition:.35s;width:32px}.accordion-content[_ngcontent-%COMP%]{background:#fff;max-height:0;overflow:hidden;transition:max-height .35s ease}.accordion-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#666;font-size:16px;line-height:1.8;padding:0 42px 30px}.accordion-content[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:#666}.accordion-item.active[_ngcontent-%COMP%]   .accordion-content[_ngcontent-%COMP%]{max-height:250px}.accordion-item.active[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{transform:rotate(180deg)}@media (min-width: 769px){.carousel-arrow[_ngcontent-%COMP%]{align-items:center;display:flex;justify-content:center}.prev[_ngcontent-%COMP%]{left:-60px}.next[_ngcontent-%COMP%]{right:-60px}}@media (max-width: 768px){.carousel-section[_ngcontent-%COMP%]{height:380px}.products-carousel[_ngcontent-%COMP%]{padding:0 10px}.carousel-track[_ngcontent-%COMP%]{padding-bottom:50px;margin-top:-30px}.carousel-track[_ngcontent-%COMP%]   app-product-card[_ngcontent-%COMP%]{width:280px}.hero-carousel[_ngcontent-%COMP%]{padding:70px 0 20px}.hero-track[_ngcontent-%COMP%]{gap:0}.hero-slide[_ngcontent-%COMP%]{border-radius:0;width:100vw}.about-brand[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:1.05rem;margin-top:-25px}.section-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:1.7rem;font-style:italic;font-weight:700}.subtitle[_ngcontent-%COMP%]{font-size:1.2rem;max-width:300px}}@media (max-width: 480px){.carousel-section[_ngcontent-%COMP%]{height:460px}}",
        ],
      });
    }
  }
  return e;
})();
var Ly = (() => {
    class e {
      constructor(t, r) {
        ((this._renderer = t),
          (this._elementRef = r),
          (this.onChange = (i) => {}),
          (this.onTouched = () => {}));
      }
      setProperty(t, r) {
        this._renderer.setProperty(this._elementRef.nativeElement, t, r);
      }
      registerOnTouched(t) {
        this.onTouched = t;
      }
      registerOnChange(t) {
        this.onChange = t;
      }
      setDisabledState(t) {
        this.setProperty("disabled", t);
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(E(mt), E(Be));
        };
      }
      static {
        this.ɵdir = Oe({ type: e });
      }
    }
    return e;
  })(),
  wf = (() => {
    class e extends Ly {
      static {
        this.ɵfac = (() => {
          let t;
          return function (i) {
            return (t || (t = Jn(e)))(i || e);
          };
        })();
      }
      static {
        this.ɵdir = Oe({ type: e, features: [Cn] });
      }
    }
    return e;
  })(),
  ic = new P("");
var $1 = { provide: ic, useExisting: Wn(() => yi), multi: !0 };
function H1() {
  let e = Yt() ? Yt().getUserAgent() : "";
  return /android (\d+)/.test(e.toLowerCase());
}
var U1 = new P(""),
  yi = (() => {
    class e extends Ly {
      constructor(t, r, i) {
        (super(t, r),
          (this._compositionMode = i),
          (this._composing = !1),
          this._compositionMode == null && (this._compositionMode = !H1()));
      }
      writeValue(t) {
        let r = t ?? "";
        this.setProperty("value", r);
      }
      _handleInput(t) {
        (!this._compositionMode ||
          (this._compositionMode && !this._composing)) &&
          this.onChange(t);
      }
      _compositionStart() {
        this._composing = !0;
      }
      _compositionEnd(t) {
        ((this._composing = !1), this._compositionMode && this.onChange(t));
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(E(mt), E(Be), E(U1, 8));
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [
            ["input", "formControlName", "", 3, "type", "checkbox"],
            ["textarea", "formControlName", ""],
            ["input", "formControl", "", 3, "type", "checkbox"],
            ["textarea", "formControl", ""],
            ["input", "ngModel", "", 3, "type", "checkbox"],
            ["textarea", "ngModel", ""],
            ["", "ngDefaultControl", ""],
          ],
          hostBindings: function (r, i) {
            r & 1 &&
              S("input", function (s) {
                return i._handleInput(s.target.value);
              })("blur", function () {
                return i.onTouched();
              })("compositionstart", function () {
                return i._compositionStart();
              })("compositionend", function (s) {
                return i._compositionEnd(s.target.value);
              });
          },
          features: [$i([$1]), Cn],
        });
      }
    }
    return e;
  })();
var z1 = new P(""),
  q1 = new P("");
function Vy(e) {
  return e != null;
}
function jy(e) {
  return tr(e) ? ge(e) : e;
}
function By(e) {
  let n = {};
  return (
    e.forEach((t) => {
      n = t != null ? b(b({}, n), t) : n;
    }),
    Object.keys(n).length === 0 ? null : n
  );
}
function $y(e, n) {
  return n.map((t) => t(e));
}
function G1(e) {
  return !e.validate;
}
function Hy(e) {
  return e.map((n) => (G1(n) ? n : (t) => n.validate(t)));
}
function W1(e) {
  if (!e) return null;
  let n = e.filter(Vy);
  return n.length == 0
    ? null
    : function (t) {
        return By($y(t, n));
      };
}
function Uy(e) {
  return e != null ? W1(Hy(e)) : null;
}
function K1(e) {
  if (!e) return null;
  let n = e.filter(Vy);
  return n.length == 0
    ? null
    : function (t) {
        let r = $y(t, n).map(jy);
        return Ac(r).pipe(U(By));
      };
}
function zy(e) {
  return e != null ? K1(Hy(e)) : null;
}
function Ay(e, n) {
  return e === null ? [n] : Array.isArray(e) ? [...e, n] : [e, n];
}
function Q1(e) {
  return e._rawValidators;
}
function Z1(e) {
  return e._rawAsyncValidators;
}
function _f(e) {
  return e ? (Array.isArray(e) ? e : [e]) : [];
}
function tc(e, n) {
  return Array.isArray(e) ? e.includes(n) : e === n;
}
function Ty(e, n) {
  let t = _f(n);
  return (
    _f(e).forEach((i) => {
      tc(t, i) || t.push(i);
    }),
    t
  );
}
function Oy(e, n) {
  return _f(n).filter((t) => !tc(e, t));
}
var nc = class {
    constructor() {
      ((this._rawValidators = []),
        (this._rawAsyncValidators = []),
        (this._onDestroyCallbacks = []));
    }
    get value() {
      return this.control ? this.control.value : null;
    }
    get valid() {
      return this.control ? this.control.valid : null;
    }
    get invalid() {
      return this.control ? this.control.invalid : null;
    }
    get pending() {
      return this.control ? this.control.pending : null;
    }
    get disabled() {
      return this.control ? this.control.disabled : null;
    }
    get enabled() {
      return this.control ? this.control.enabled : null;
    }
    get errors() {
      return this.control ? this.control.errors : null;
    }
    get pristine() {
      return this.control ? this.control.pristine : null;
    }
    get dirty() {
      return this.control ? this.control.dirty : null;
    }
    get touched() {
      return this.control ? this.control.touched : null;
    }
    get status() {
      return this.control ? this.control.status : null;
    }
    get untouched() {
      return this.control ? this.control.untouched : null;
    }
    get statusChanges() {
      return this.control ? this.control.statusChanges : null;
    }
    get valueChanges() {
      return this.control ? this.control.valueChanges : null;
    }
    get path() {
      return null;
    }
    _setValidators(n) {
      ((this._rawValidators = n || []),
        (this._composedValidatorFn = Uy(this._rawValidators)));
    }
    _setAsyncValidators(n) {
      ((this._rawAsyncValidators = n || []),
        (this._composedAsyncValidatorFn = zy(this._rawAsyncValidators)));
    }
    get validator() {
      return this._composedValidatorFn || null;
    }
    get asyncValidator() {
      return this._composedAsyncValidatorFn || null;
    }
    _registerOnDestroy(n) {
      this._onDestroyCallbacks.push(n);
    }
    _invokeOnDestroyCallbacks() {
      (this._onDestroyCallbacks.forEach((n) => n()),
        (this._onDestroyCallbacks = []));
    }
    reset(n = void 0) {
      this.control && this.control.reset(n);
    }
    hasError(n, t) {
      return this.control ? this.control.hasError(n, t) : !1;
    }
    getError(n, t) {
      return this.control ? this.control.getError(n, t) : null;
    }
  },
  Ef = class extends nc {
    get formDirective() {
      return null;
    }
    get path() {
      return null;
    }
  },
  Do = class extends nc {
    constructor() {
      (super(...arguments),
        (this._parent = null),
        (this.name = null),
        (this.valueAccessor = null));
    }
  },
  bf = class {
    constructor(n) {
      this._cd = n;
    }
    get isTouched() {
      return (this._cd?.control?._touched?.(), !!this._cd?.control?.touched);
    }
    get isUntouched() {
      return !!this._cd?.control?.untouched;
    }
    get isPristine() {
      return (this._cd?.control?._pristine?.(), !!this._cd?.control?.pristine);
    }
    get isDirty() {
      return !!this._cd?.control?.dirty;
    }
    get isValid() {
      return (this._cd?.control?._status?.(), !!this._cd?.control?.valid);
    }
    get isInvalid() {
      return !!this._cd?.control?.invalid;
    }
    get isPending() {
      return !!this._cd?.control?.pending;
    }
    get isSubmitted() {
      return (this._cd?._submitted?.(), !!this._cd?.submitted);
    }
  },
  Y1 = {
    "[class.ng-untouched]": "isUntouched",
    "[class.ng-touched]": "isTouched",
    "[class.ng-pristine]": "isPristine",
    "[class.ng-dirty]": "isDirty",
    "[class.ng-valid]": "isValid",
    "[class.ng-invalid]": "isInvalid",
    "[class.ng-pending]": "isPending",
  },
  KR = z(b({}, Y1), { "[class.ng-submitted]": "isSubmitted" }),
  oc = (() => {
    class e extends bf {
      constructor(t) {
        super(t);
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(E(Do, 2));
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [
            ["", "formControlName", ""],
            ["", "ngModel", ""],
            ["", "formControl", ""],
          ],
          hostVars: 14,
          hostBindings: function (r, i) {
            r & 2 &&
              Au("ng-untouched", i.isUntouched)("ng-touched", i.isTouched)(
                "ng-pristine",
                i.isPristine,
              )("ng-dirty", i.isDirty)("ng-valid", i.isValid)(
                "ng-invalid",
                i.isInvalid,
              )("ng-pending", i.isPending);
          },
          features: [Cn],
        });
      }
    }
    return e;
  })();
var Co = "VALID",
  ec = "INVALID",
  pi = "PENDING",
  _o = "DISABLED",
  gi = class {},
  rc = class extends gi {
    constructor(n, t) {
      (super(), (this.value = n), (this.source = t));
    }
  },
  Eo = class extends gi {
    constructor(n, t) {
      (super(), (this.pristine = n), (this.source = t));
    }
  },
  bo = class extends gi {
    constructor(n, t) {
      (super(), (this.touched = n), (this.source = t));
    }
  },
  mi = class extends gi {
    constructor(n, t) {
      (super(), (this.status = n), (this.source = t));
    }
  };
function J1(e) {
  return (sc(e) ? e.validators : e) || null;
}
function X1(e) {
  return Array.isArray(e) ? Uy(e) : e || null;
}
function ex(e, n) {
  return (sc(n) ? n.asyncValidators : e) || null;
}
function tx(e) {
  return Array.isArray(e) ? zy(e) : e || null;
}
function sc(e) {
  return e != null && !Array.isArray(e) && typeof e == "object";
}
var Df = class {
  constructor(n, t) {
    ((this._pendingDirty = !1),
      (this._hasOwnPendingAsyncValidator = null),
      (this._pendingTouched = !1),
      (this._onCollectionChange = () => {}),
      (this._parent = null),
      (this._status = la(() => this.statusReactive())),
      (this.statusReactive = ra(void 0)),
      (this._pristine = la(() => this.pristineReactive())),
      (this.pristineReactive = ra(!0)),
      (this._touched = la(() => this.touchedReactive())),
      (this.touchedReactive = ra(!1)),
      (this._events = new Te()),
      (this.events = this._events.asObservable()),
      (this._onDisabledChange = []),
      this._assignValidators(n),
      this._assignAsyncValidators(t));
  }
  get validator() {
    return this._composedValidatorFn;
  }
  set validator(n) {
    this._rawValidators = this._composedValidatorFn = n;
  }
  get asyncValidator() {
    return this._composedAsyncValidatorFn;
  }
  set asyncValidator(n) {
    this._rawAsyncValidators = this._composedAsyncValidatorFn = n;
  }
  get parent() {
    return this._parent;
  }
  get status() {
    return bn(this.statusReactive);
  }
  set status(n) {
    bn(() => this.statusReactive.set(n));
  }
  get valid() {
    return this.status === Co;
  }
  get invalid() {
    return this.status === ec;
  }
  get pending() {
    return this.status == pi;
  }
  get disabled() {
    return this.status === _o;
  }
  get enabled() {
    return this.status !== _o;
  }
  get pristine() {
    return bn(this.pristineReactive);
  }
  set pristine(n) {
    bn(() => this.pristineReactive.set(n));
  }
  get dirty() {
    return !this.pristine;
  }
  get touched() {
    return bn(this.touchedReactive);
  }
  set touched(n) {
    bn(() => this.touchedReactive.set(n));
  }
  get untouched() {
    return !this.touched;
  }
  get updateOn() {
    return this._updateOn
      ? this._updateOn
      : this.parent
        ? this.parent.updateOn
        : "change";
  }
  setValidators(n) {
    this._assignValidators(n);
  }
  setAsyncValidators(n) {
    this._assignAsyncValidators(n);
  }
  addValidators(n) {
    this.setValidators(Ty(n, this._rawValidators));
  }
  addAsyncValidators(n) {
    this.setAsyncValidators(Ty(n, this._rawAsyncValidators));
  }
  removeValidators(n) {
    this.setValidators(Oy(n, this._rawValidators));
  }
  removeAsyncValidators(n) {
    this.setAsyncValidators(Oy(n, this._rawAsyncValidators));
  }
  hasValidator(n) {
    return tc(this._rawValidators, n);
  }
  hasAsyncValidator(n) {
    return tc(this._rawAsyncValidators, n);
  }
  clearValidators() {
    this.validator = null;
  }
  clearAsyncValidators() {
    this.asyncValidator = null;
  }
  markAsTouched(n = {}) {
    let t = this.touched === !1;
    this.touched = !0;
    let r = n.sourceControl ?? this;
    (this._parent &&
      !n.onlySelf &&
      this._parent.markAsTouched(z(b({}, n), { sourceControl: r })),
      t && n.emitEvent !== !1 && this._events.next(new bo(!0, r)));
  }
  markAllAsTouched(n = {}) {
    (this.markAsTouched({
      onlySelf: !0,
      emitEvent: n.emitEvent,
      sourceControl: this,
    }),
      this._forEachChild((t) => t.markAllAsTouched(n)));
  }
  markAsUntouched(n = {}) {
    let t = this.touched === !0;
    ((this.touched = !1), (this._pendingTouched = !1));
    let r = n.sourceControl ?? this;
    (this._forEachChild((i) => {
      i.markAsUntouched({
        onlySelf: !0,
        emitEvent: n.emitEvent,
        sourceControl: r,
      });
    }),
      this._parent && !n.onlySelf && this._parent._updateTouched(n, r),
      t && n.emitEvent !== !1 && this._events.next(new bo(!1, r)));
  }
  markAsDirty(n = {}) {
    let t = this.pristine === !0;
    this.pristine = !1;
    let r = n.sourceControl ?? this;
    (this._parent &&
      !n.onlySelf &&
      this._parent.markAsDirty(z(b({}, n), { sourceControl: r })),
      t && n.emitEvent !== !1 && this._events.next(new Eo(!1, r)));
  }
  markAsPristine(n = {}) {
    let t = this.pristine === !1;
    ((this.pristine = !0), (this._pendingDirty = !1));
    let r = n.sourceControl ?? this;
    (this._forEachChild((i) => {
      i.markAsPristine({ onlySelf: !0, emitEvent: n.emitEvent });
    }),
      this._parent && !n.onlySelf && this._parent._updatePristine(n, r),
      t && n.emitEvent !== !1 && this._events.next(new Eo(!0, r)));
  }
  markAsPending(n = {}) {
    this.status = pi;
    let t = n.sourceControl ?? this;
    (n.emitEvent !== !1 &&
      (this._events.next(new mi(this.status, t)),
      this.statusChanges.emit(this.status)),
      this._parent &&
        !n.onlySelf &&
        this._parent.markAsPending(z(b({}, n), { sourceControl: t })));
  }
  disable(n = {}) {
    let t = this._parentMarkedDirty(n.onlySelf);
    ((this.status = _o),
      (this.errors = null),
      this._forEachChild((i) => {
        i.disable(z(b({}, n), { onlySelf: !0 }));
      }),
      this._updateValue());
    let r = n.sourceControl ?? this;
    (n.emitEvent !== !1 &&
      (this._events.next(new rc(this.value, r)),
      this._events.next(new mi(this.status, r)),
      this.valueChanges.emit(this.value),
      this.statusChanges.emit(this.status)),
      this._updateAncestors(z(b({}, n), { skipPristineCheck: t }), this),
      this._onDisabledChange.forEach((i) => i(!0)));
  }
  enable(n = {}) {
    let t = this._parentMarkedDirty(n.onlySelf);
    ((this.status = Co),
      this._forEachChild((r) => {
        r.enable(z(b({}, n), { onlySelf: !0 }));
      }),
      this.updateValueAndValidity({ onlySelf: !0, emitEvent: n.emitEvent }),
      this._updateAncestors(z(b({}, n), { skipPristineCheck: t }), this),
      this._onDisabledChange.forEach((r) => r(!1)));
  }
  _updateAncestors(n, t) {
    this._parent &&
      !n.onlySelf &&
      (this._parent.updateValueAndValidity(n),
      n.skipPristineCheck || this._parent._updatePristine({}, t),
      this._parent._updateTouched({}, t));
  }
  setParent(n) {
    this._parent = n;
  }
  getRawValue() {
    return this.value;
  }
  updateValueAndValidity(n = {}) {
    if ((this._setInitialStatus(), this._updateValue(), this.enabled)) {
      let r = this._cancelExistingSubscription();
      ((this.errors = this._runValidator()),
        (this.status = this._calculateStatus()),
        (this.status === Co || this.status === pi) &&
          this._runAsyncValidator(r, n.emitEvent));
    }
    let t = n.sourceControl ?? this;
    (n.emitEvent !== !1 &&
      (this._events.next(new rc(this.value, t)),
      this._events.next(new mi(this.status, t)),
      this.valueChanges.emit(this.value),
      this.statusChanges.emit(this.status)),
      this._parent &&
        !n.onlySelf &&
        this._parent.updateValueAndValidity(z(b({}, n), { sourceControl: t })));
  }
  _updateTreeValidity(n = { emitEvent: !0 }) {
    (this._forEachChild((t) => t._updateTreeValidity(n)),
      this.updateValueAndValidity({ onlySelf: !0, emitEvent: n.emitEvent }));
  }
  _setInitialStatus() {
    this.status = this._allControlsDisabled() ? _o : Co;
  }
  _runValidator() {
    return this.validator ? this.validator(this) : null;
  }
  _runAsyncValidator(n, t) {
    if (this.asyncValidator) {
      ((this.status = pi),
        (this._hasOwnPendingAsyncValidator = { emitEvent: t !== !1 }));
      let r = jy(this.asyncValidator(this));
      this._asyncValidationSubscription = r.subscribe((i) => {
        ((this._hasOwnPendingAsyncValidator = null),
          this.setErrors(i, { emitEvent: t, shouldHaveEmitted: n }));
      });
    }
  }
  _cancelExistingSubscription() {
    if (this._asyncValidationSubscription) {
      this._asyncValidationSubscription.unsubscribe();
      let n = this._hasOwnPendingAsyncValidator?.emitEvent ?? !1;
      return ((this._hasOwnPendingAsyncValidator = null), n);
    }
    return !1;
  }
  setErrors(n, t = {}) {
    ((this.errors = n),
      this._updateControlsErrors(
        t.emitEvent !== !1,
        this,
        t.shouldHaveEmitted,
      ));
  }
  get(n) {
    let t = n;
    return t == null || (Array.isArray(t) || (t = t.split(".")), t.length === 0)
      ? null
      : t.reduce((r, i) => r && r._find(i), this);
  }
  getError(n, t) {
    let r = t ? this.get(t) : this;
    return r && r.errors ? r.errors[n] : null;
  }
  hasError(n, t) {
    return !!this.getError(n, t);
  }
  get root() {
    let n = this;
    for (; n._parent; ) n = n._parent;
    return n;
  }
  _updateControlsErrors(n, t, r) {
    ((this.status = this._calculateStatus()),
      n && this.statusChanges.emit(this.status),
      (n || r) && this._events.next(new mi(this.status, t)),
      this._parent && this._parent._updateControlsErrors(n, t, r));
  }
  _initObservables() {
    ((this.valueChanges = new Ce()), (this.statusChanges = new Ce()));
  }
  _calculateStatus() {
    return this._allControlsDisabled()
      ? _o
      : this.errors
        ? ec
        : this._hasOwnPendingAsyncValidator || this._anyControlsHaveStatus(pi)
          ? pi
          : this._anyControlsHaveStatus(ec)
            ? ec
            : Co;
  }
  _anyControlsHaveStatus(n) {
    return this._anyControls((t) => t.status === n);
  }
  _anyControlsDirty() {
    return this._anyControls((n) => n.dirty);
  }
  _anyControlsTouched() {
    return this._anyControls((n) => n.touched);
  }
  _updatePristine(n, t) {
    let r = !this._anyControlsDirty(),
      i = this.pristine !== r;
    ((this.pristine = r),
      this._parent && !n.onlySelf && this._parent._updatePristine(n, t),
      i && this._events.next(new Eo(this.pristine, t)));
  }
  _updateTouched(n = {}, t) {
    ((this.touched = this._anyControlsTouched()),
      this._events.next(new bo(this.touched, t)),
      this._parent && !n.onlySelf && this._parent._updateTouched(n, t));
  }
  _registerOnCollectionChange(n) {
    this._onCollectionChange = n;
  }
  _setUpdateStrategy(n) {
    sc(n) && n.updateOn != null && (this._updateOn = n.updateOn);
  }
  _parentMarkedDirty(n) {
    let t = this._parent && this._parent.dirty;
    return !n && !!t && !this._parent._anyControlsDirty();
  }
  _find(n) {
    return null;
  }
  _assignValidators(n) {
    ((this._rawValidators = Array.isArray(n) ? n.slice() : n),
      (this._composedValidatorFn = X1(this._rawValidators)));
  }
  _assignAsyncValidators(n) {
    ((this._rawAsyncValidators = Array.isArray(n) ? n.slice() : n),
      (this._composedAsyncValidatorFn = tx(this._rawAsyncValidators)));
  }
};
var qy = new P("CallSetDisabledState", {
    providedIn: "root",
    factory: () => Sf,
  }),
  Sf = "always";
function nx(e, n) {
  return [...n.path, e];
}
function rx(e, n, t = Sf) {
  (ox(e, n),
    n.valueAccessor.writeValue(e.value),
    (e.disabled || t === "always") &&
      n.valueAccessor.setDisabledState?.(e.disabled),
    sx(e, n),
    cx(e, n),
    ax(e, n),
    ix(e, n));
}
function Py(e, n) {
  e.forEach((t) => {
    t.registerOnValidatorChange && t.registerOnValidatorChange(n);
  });
}
function ix(e, n) {
  if (n.valueAccessor.setDisabledState) {
    let t = (r) => {
      n.valueAccessor.setDisabledState(r);
    };
    (e.registerOnDisabledChange(t),
      n._registerOnDestroy(() => {
        e._unregisterOnDisabledChange(t);
      }));
  }
}
function ox(e, n) {
  let t = Q1(e);
  n.validator !== null
    ? e.setValidators(Ay(t, n.validator))
    : typeof t == "function" && e.setValidators([t]);
  let r = Z1(e);
  n.asyncValidator !== null
    ? e.setAsyncValidators(Ay(r, n.asyncValidator))
    : typeof r == "function" && e.setAsyncValidators([r]);
  let i = () => e.updateValueAndValidity();
  (Py(n._rawValidators, i), Py(n._rawAsyncValidators, i));
}
function sx(e, n) {
  n.valueAccessor.registerOnChange((t) => {
    ((e._pendingValue = t),
      (e._pendingChange = !0),
      (e._pendingDirty = !0),
      e.updateOn === "change" && Gy(e, n));
  });
}
function ax(e, n) {
  n.valueAccessor.registerOnTouched(() => {
    ((e._pendingTouched = !0),
      e.updateOn === "blur" && e._pendingChange && Gy(e, n),
      e.updateOn !== "submit" && e.markAsTouched());
  });
}
function Gy(e, n) {
  (e._pendingDirty && e.markAsDirty(),
    e.setValue(e._pendingValue, { emitModelToViewChange: !1 }),
    n.viewToModelUpdate(e._pendingValue),
    (e._pendingChange = !1));
}
function cx(e, n) {
  let t = (r, i) => {
    (n.valueAccessor.writeValue(r), i && n.viewToModelUpdate(r));
  };
  (e.registerOnChange(t),
    n._registerOnDestroy(() => {
      e._unregisterOnChange(t);
    }));
}
function lx(e, n) {
  if (!e.hasOwnProperty("model")) return !1;
  let t = e.model;
  return t.isFirstChange() ? !0 : !Object.is(n, t.currentValue);
}
function ux(e) {
  return Object.getPrototypeOf(e.constructor) === wf;
}
function dx(e, n) {
  if (!n) return null;
  Array.isArray(n);
  let t, r, i;
  return (
    n.forEach((o) => {
      o.constructor === yi ? (t = o) : ux(o) ? (r = o) : (i = o);
    }),
    i || r || t || null
  );
}
function Ny(e, n) {
  let t = e.indexOf(n);
  t > -1 && e.splice(t, 1);
}
function ky(e) {
  return (
    typeof e == "object" &&
    e !== null &&
    Object.keys(e).length === 2 &&
    "value" in e &&
    "disabled" in e
  );
}
var fx = class extends Df {
  constructor(n = null, t, r) {
    (super(J1(t), ex(r, t)),
      (this.defaultValue = null),
      (this._onChange = []),
      (this._pendingChange = !1),
      this._applyFormState(n),
      this._setUpdateStrategy(t),
      this._initObservables(),
      this.updateValueAndValidity({
        onlySelf: !0,
        emitEvent: !!this.asyncValidator,
      }),
      sc(t) &&
        (t.nonNullable || t.initialValueIsDefault) &&
        (ky(n) ? (this.defaultValue = n.value) : (this.defaultValue = n)));
  }
  setValue(n, t = {}) {
    ((this.value = this._pendingValue = n),
      this._onChange.length &&
        t.emitModelToViewChange !== !1 &&
        this._onChange.forEach((r) =>
          r(this.value, t.emitViewToModelChange !== !1),
        ),
      this.updateValueAndValidity(t));
  }
  patchValue(n, t = {}) {
    this.setValue(n, t);
  }
  reset(n = this.defaultValue, t = {}) {
    (this._applyFormState(n),
      this.markAsPristine(t),
      this.markAsUntouched(t),
      this.setValue(this.value, t),
      (this._pendingChange = !1));
  }
  _updateValue() {}
  _anyControls(n) {
    return !1;
  }
  _allControlsDisabled() {
    return this.disabled;
  }
  registerOnChange(n) {
    this._onChange.push(n);
  }
  _unregisterOnChange(n) {
    Ny(this._onChange, n);
  }
  registerOnDisabledChange(n) {
    this._onDisabledChange.push(n);
  }
  _unregisterOnDisabledChange(n) {
    Ny(this._onDisabledChange, n);
  }
  _forEachChild(n) {}
  _syncPendingControls() {
    return this.updateOn === "submit" &&
      (this._pendingDirty && this.markAsDirty(),
      this._pendingTouched && this.markAsTouched(),
      this._pendingChange)
      ? (this.setValue(this._pendingValue, {
          onlySelf: !0,
          emitModelToViewChange: !1,
        }),
        !0)
      : !1;
  }
  _applyFormState(n) {
    ky(n)
      ? ((this.value = this._pendingValue = n.value),
        n.disabled
          ? this.disable({ onlySelf: !0, emitEvent: !1 })
          : this.enable({ onlySelf: !0, emitEvent: !1 }))
      : (this.value = this._pendingValue = n);
  }
};
var hx = { provide: Do, useExisting: Wn(() => wo) },
  Fy = Promise.resolve(),
  wo = (() => {
    class e extends Do {
      constructor(t, r, i, o, s, a) {
        (super(),
          (this._changeDetectorRef = s),
          (this.callSetDisabledState = a),
          (this.control = new fx()),
          (this._registered = !1),
          (this.name = ""),
          (this.update = new Ce()),
          (this._parent = t),
          this._setValidators(r),
          this._setAsyncValidators(i),
          (this.valueAccessor = dx(this, o)));
      }
      ngOnChanges(t) {
        if ((this._checkForErrors(), !this._registered || "name" in t)) {
          if (this._registered && (this._checkName(), this.formDirective)) {
            let r = t.name.previousValue;
            this.formDirective.removeControl({
              name: r,
              path: this._getPath(r),
            });
          }
          this._setUpControl();
        }
        ("isDisabled" in t && this._updateDisabled(t),
          lx(t, this.viewModel) &&
            (this._updateValue(this.model), (this.viewModel = this.model)));
      }
      ngOnDestroy() {
        this.formDirective && this.formDirective.removeControl(this);
      }
      get path() {
        return this._getPath(this.name);
      }
      get formDirective() {
        return this._parent ? this._parent.formDirective : null;
      }
      viewToModelUpdate(t) {
        ((this.viewModel = t), this.update.emit(t));
      }
      _setUpControl() {
        (this._setUpdateStrategy(),
          this._isStandalone()
            ? this._setUpStandalone()
            : this.formDirective.addControl(this),
          (this._registered = !0));
      }
      _setUpdateStrategy() {
        this.options &&
          this.options.updateOn != null &&
          (this.control._updateOn = this.options.updateOn);
      }
      _isStandalone() {
        return !this._parent || !!(this.options && this.options.standalone);
      }
      _setUpStandalone() {
        (rx(this.control, this, this.callSetDisabledState),
          this.control.updateValueAndValidity({ emitEvent: !1 }));
      }
      _checkForErrors() {
        (this._isStandalone() || this._checkParentType(), this._checkName());
      }
      _checkParentType() {}
      _checkName() {
        (this.options && this.options.name && (this.name = this.options.name),
          !this._isStandalone() && this.name);
      }
      _updateValue(t) {
        Fy.then(() => {
          (this.control.setValue(t, { emitViewToModelChange: !1 }),
            this._changeDetectorRef?.markForCheck());
        });
      }
      _updateDisabled(t) {
        let r = t.isDisabled.currentValue,
          i = r !== 0 && rr(r);
        Fy.then(() => {
          (i && !this.control.disabled
            ? this.control.disable()
            : !i && this.control.disabled && this.control.enable(),
            this._changeDetectorRef?.markForCheck());
        });
      }
      _getPath(t) {
        return this._parent ? nx(t, this._parent) : [t];
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(
            E(Ef, 9),
            E(z1, 10),
            E(q1, 10),
            E(ic, 10),
            E(En, 8),
            E(qy, 8),
          );
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [
            ["", "ngModel", "", 3, "formControlName", "", 3, "formControl", ""],
          ],
          inputs: {
            name: "name",
            isDisabled: [0, "disabled", "isDisabled"],
            model: [0, "ngModel", "model"],
            options: [0, "ngModelOptions", "options"],
          },
          outputs: { update: "ngModelChange" },
          exportAs: ["ngModel"],
          features: [$i([hx]), Cn, gn],
        });
      }
    }
    return e;
  })();
var px = { provide: ic, useExisting: Wn(() => ac), multi: !0 };
function Wy(e, n) {
  return e == null
    ? `${n}`
    : (n && typeof n == "object" && (n = "Object"), `${e}: ${n}`.slice(0, 50));
}
function mx(e) {
  return e.split(":")[0];
}
var ac = (() => {
    class e extends wf {
      constructor() {
        (super(...arguments),
          (this._optionMap = new Map()),
          (this._idCounter = 0),
          (this._compareWith = Object.is));
      }
      set compareWith(t) {
        this._compareWith = t;
      }
      writeValue(t) {
        this.value = t;
        let r = this._getOptionId(t),
          i = Wy(r, t);
        this.setProperty("value", i);
      }
      registerOnChange(t) {
        this.onChange = (r) => {
          ((this.value = this._getOptionValue(r)), t(this.value));
        };
      }
      _registerOption() {
        return (this._idCounter++).toString();
      }
      _getOptionId(t) {
        for (let r of this._optionMap.keys())
          if (this._compareWith(this._optionMap.get(r), t)) return r;
        return null;
      }
      _getOptionValue(t) {
        let r = mx(t);
        return this._optionMap.has(r) ? this._optionMap.get(r) : t;
      }
      static {
        this.ɵfac = (() => {
          let t;
          return function (i) {
            return (t || (t = Jn(e)))(i || e);
          };
        })();
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [
            ["select", "formControlName", "", 3, "multiple", ""],
            ["select", "formControl", "", 3, "multiple", ""],
            ["select", "ngModel", "", 3, "multiple", ""],
          ],
          hostBindings: function (r, i) {
            r & 1 &&
              S("change", function (s) {
                return i.onChange(s.target.value);
              })("blur", function () {
                return i.onTouched();
              });
          },
          inputs: { compareWith: "compareWith" },
          features: [$i([px]), Cn],
        });
      }
    }
    return e;
  })(),
  Ky = (() => {
    class e {
      constructor(t, r, i) {
        ((this._element = t),
          (this._renderer = r),
          (this._select = i),
          this._select && (this.id = this._select._registerOption()));
      }
      set ngValue(t) {
        this._select != null &&
          (this._select._optionMap.set(this.id, t),
          this._setElementValue(Wy(this.id, t)),
          this._select.writeValue(this._select.value));
      }
      set value(t) {
        (this._setElementValue(t),
          this._select && this._select.writeValue(this._select.value));
      }
      _setElementValue(t) {
        this._renderer.setProperty(this._element.nativeElement, "value", t);
      }
      ngOnDestroy() {
        this._select &&
          (this._select._optionMap.delete(this.id),
          this._select.writeValue(this._select.value));
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(E(Be), E(mt), E(ac, 9));
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [["option"]],
          inputs: { ngValue: "ngValue", value: "value" },
        });
      }
    }
    return e;
  })(),
  gx = { provide: ic, useExisting: Wn(() => Qy), multi: !0 };
function Ry(e, n) {
  return e == null
    ? `${n}`
    : (typeof n == "string" && (n = `'${n}'`),
      n && typeof n == "object" && (n = "Object"),
      `${e}: ${n}`.slice(0, 50));
}
function yx(e) {
  return e.split(":")[0];
}
var Qy = (() => {
    class e extends wf {
      constructor() {
        (super(...arguments),
          (this._optionMap = new Map()),
          (this._idCounter = 0),
          (this._compareWith = Object.is));
      }
      set compareWith(t) {
        this._compareWith = t;
      }
      writeValue(t) {
        this.value = t;
        let r;
        if (Array.isArray(t)) {
          let i = t.map((o) => this._getOptionId(o));
          r = (o, s) => {
            o._setSelected(i.indexOf(s.toString()) > -1);
          };
        } else
          r = (i, o) => {
            i._setSelected(!1);
          };
        this._optionMap.forEach(r);
      }
      registerOnChange(t) {
        this.onChange = (r) => {
          let i = [],
            o = r.selectedOptions;
          if (o !== void 0) {
            let s = o;
            for (let a = 0; a < s.length; a++) {
              let c = s[a],
                l = this._getOptionValue(c.value);
              i.push(l);
            }
          } else {
            let s = r.options;
            for (let a = 0; a < s.length; a++) {
              let c = s[a];
              if (c.selected) {
                let l = this._getOptionValue(c.value);
                i.push(l);
              }
            }
          }
          ((this.value = i), t(i));
        };
      }
      _registerOption(t) {
        let r = (this._idCounter++).toString();
        return (this._optionMap.set(r, t), r);
      }
      _getOptionId(t) {
        for (let r of this._optionMap.keys())
          if (this._compareWith(this._optionMap.get(r)._value, t)) return r;
        return null;
      }
      _getOptionValue(t) {
        let r = yx(t);
        return this._optionMap.has(r) ? this._optionMap.get(r)._value : t;
      }
      static {
        this.ɵfac = (() => {
          let t;
          return function (i) {
            return (t || (t = Jn(e)))(i || e);
          };
        })();
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [
            ["select", "multiple", "", "formControlName", ""],
            ["select", "multiple", "", "formControl", ""],
            ["select", "multiple", "", "ngModel", ""],
          ],
          hostBindings: function (r, i) {
            r & 1 &&
              S("change", function (s) {
                return i.onChange(s.target);
              })("blur", function () {
                return i.onTouched();
              });
          },
          inputs: { compareWith: "compareWith" },
          features: [$i([gx]), Cn],
        });
      }
    }
    return e;
  })(),
  Zy = (() => {
    class e {
      constructor(t, r, i) {
        ((this._element = t),
          (this._renderer = r),
          (this._select = i),
          this._select && (this.id = this._select._registerOption(this)));
      }
      set ngValue(t) {
        this._select != null &&
          ((this._value = t),
          this._setElementValue(Ry(this.id, t)),
          this._select.writeValue(this._select.value));
      }
      set value(t) {
        this._select
          ? ((this._value = t),
            this._setElementValue(Ry(this.id, t)),
            this._select.writeValue(this._select.value))
          : this._setElementValue(t);
      }
      _setElementValue(t) {
        this._renderer.setProperty(this._element.nativeElement, "value", t);
      }
      _setSelected(t) {
        this._renderer.setProperty(this._element.nativeElement, "selected", t);
      }
      ngOnDestroy() {
        this._select &&
          (this._select._optionMap.delete(this.id),
          this._select.writeValue(this._select.value));
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)(E(Be), E(mt), E(Qy, 9));
        };
      }
      static {
        this.ɵdir = Oe({
          type: e,
          selectors: [["option"]],
          inputs: { ngValue: "ngValue", value: "value" },
        });
      }
    }
    return e;
  })();
var vx = (() => {
  class e {
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵmod = Qn({ type: e });
    }
    static {
      this.ɵinj = Kn({});
    }
  }
  return e;
})();
var cc = (() => {
  class e {
    static withConfig(t) {
      return {
        ngModule: e,
        providers: [{ provide: qy, useValue: t.callSetDisabledState ?? Sf }],
      };
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵmod = Qn({ type: e });
    }
    static {
      this.ɵinj = Kn({ imports: [vx] });
    }
  }
  return e;
})();
function Cx(e, n) {
  if ((e & 1 && (f(0, "option", 12), p(1), h()), e & 2)) {
    let t = n.$implicit;
    (w("value", t), v(), we(t));
  }
}
function _x(e, n) {
  if ((e & 1 && L(0, "app-product-card", 15), e & 2)) {
    let t = n.$implicit;
    w("product", t);
  }
}
function Ex(e, n) {
  if (
    (e & 1 &&
      (f(0, "section", 13), K(1, _x, 1, 1, "app-product-card", 14), h()),
    e & 2)
  ) {
    let t = N();
    (v(), w("ngForOf", t.products)("ngForTrackBy", t.trackByProductId));
  }
}
function bx(e, n) {
  e & 1 &&
    (f(0, "section", 16)(1, "h2"), p(2, "Nenhum produto encontrado"), h()());
}
var Jy = (() => {
  class e {
    constructor(t, r, i, o) {
      ((this.route = t),
        (this.location = r),
        (this.router = i),
        (this.productService = o),
        (this.brand = ""),
        (this.catalog = ""),
        (this.searchTerm = ""),
        (this.selectedCategory = ""),
        (this.products = []),
        (this.categories = []));
    }
    goToPreviousPage() {
      if (window.history.length > 1) {
        this.location.back();
        return;
      }
      this.router.navigateByUrl("/");
    }
    ngOnInit() {
      ((this.categories = this.productService.getCategories()),
        (this.routeSubscription = this.route.paramMap.subscribe((t) => {
          ((this.brand = t.get("brand") ?? ""),
            (this.catalog = t.get("catalog") ?? ""),
            this.applyFilters());
        })));
    }
    ngOnDestroy() {
      this.routeSubscription?.unsubscribe();
    }
    applyFilters() {
      this.products = this.productService.getProducts({
        brand: this.brand,
        catalog: this.catalog,
        search: this.searchTerm,
        category: this.selectedCategory,
        onlyActive: !0,
      });
    }
    clearFilters() {
      ((this.searchTerm = ""),
        (this.selectedCategory = ""),
        this.applyFilters());
    }
    trackByProductId(t, r) {
      return r.id;
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(yt), E(pe), E(ve), E(hi));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-catalog"]],
        standalone: !0,
        features: [ie],
        decls: 26,
        vars: 13,
        consts: [
          ["emptyCatalog", ""],
          [1, "catalog-top"],
          [1, "catalog-top-inner"],
          [1, "breadcrumb"],
          ["type", "button", 1, "breadcrumb-link", 3, "click"],
          ["aria-label", "Filtros do cat\xE1logo", 1, "filters"],
          [
            "type",
            "search",
            "placeholder",
            "Ex.: vestido, JH62131",
            3,
            "ngModelChange",
            "input",
            "ngModel",
          ],
          [3, "ngModelChange", "change", "ngModel"],
          ["value", ""],
          [3, "value", 4, "ngFor", "ngForOf"],
          ["type", "button", 3, "click"],
          ["class", "catalog-grid", 4, "ngIf", "ngIfElse"],
          [3, "value"],
          [1, "catalog-grid"],
          [3, "product", 4, "ngFor", "ngForOf", "ngForTrackBy"],
          [3, "product"],
          [1, "empty-state"],
        ],
        template: function (r, i) {
          if (r & 1) {
            let o = De();
            (f(0, "main")(1, "section", 1)(2, "div", 2)(3, "p", 3)(
              4,
              "button",
              4,
            ),
              S("click", function () {
                return (ne(o), re(i.goToPreviousPage()));
              }),
              p(5, " Voltar "),
              h(),
              p(6),
              xt(7, "titlecase"),
              h(),
              f(8, "h1"),
              p(9),
              xt(10, "titlecase"),
              h()()(),
              f(11, "section", 5)(12, "label"),
              p(13, " Buscar por nome, c\xF3digo ou marca "),
              f(14, "input", 6),
              Qr("ngModelChange", function (a) {
                return (
                  ne(o),
                  Bi(i.searchTerm, a) || (i.searchTerm = a),
                  re(a)
                );
              }),
              S("input", function () {
                return (ne(o), re(i.applyFilters()));
              }),
              h()(),
              f(15, "label"),
              p(16, " Categoria "),
              f(17, "select", 7),
              Qr("ngModelChange", function (a) {
                return (
                  ne(o),
                  Bi(i.selectedCategory, a) || (i.selectedCategory = a),
                  re(a)
                );
              }),
              S("change", function () {
                return (ne(o), re(i.applyFilters()));
              }),
              f(18, "option", 8),
              p(19, "Todas"),
              h(),
              K(20, Cx, 2, 2, "option", 9),
              h()(),
              f(21, "button", 10),
              S("click", function () {
                return (ne(o), re(i.clearFilters()));
              }),
              p(22, "Limpar Filtros"),
              h()(),
              K(23, Ex, 2, 2, "section", 11)(
                24,
                bx,
                3,
                0,
                "ng-template",
                null,
                0,
                Zr,
              ),
              h());
          }
          if (r & 2) {
            let o = Wr(25);
            (v(6),
              _n(" > ", Nu(7, 9, i.brand), " > ", i.catalog, " "),
              v(3),
              _n("", Nu(10, 11, i.brand), " - ", i.catalog, ""),
              v(5),
              Kr("ngModel", i.searchTerm),
              v(3),
              Kr("ngModel", i.selectedCategory),
              v(3),
              w("ngForOf", i.categories),
              v(3),
              w("ngIf", i.products.length > 0)("ngIfElse", o));
          }
        },
        dependencies: [At, Tt, cc, Ky, Zy, yi, ac, oc, wo, Zg, Ja],
        styles: [
          ".catalog-top[_ngcontent-%COMP%]{background:#f7e9cf;padding:2rem 5%}.catalog-top-inner[_ngcontent-%COMP%]{margin:0 auto;max-width:1200px}.breadcrumb[_ngcontent-%COMP%]{color:#777;margin-bottom:.6rem}.breadcrumb-link[_ngcontent-%COMP%]{background:none;border:0;color:#4a035f;cursor:pointer;font:inherit;padding:0;text-decoration:none}.breadcrumb-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.catalog-top[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{color:var(--primary-purple);font-size:clamp(1.8rem,4vw,3rem);text-transform:capitalize;font-style:italic}.filters[_ngcontent-%COMP%]{align-items:end;display:grid;gap:1rem;grid-template-columns:2fr 1fr auto;margin:1.5rem auto;max-width:1200px;padding:10px 5% 5px}.filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{color:#555;display:grid;font-size:.9rem;gap:.4rem}.filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{background:#fff;border:1px solid rgba(74,3,95,.18);box-sizing:border-box;font:inherit;padding:.8rem .9rem;border-radius:12px}.filters[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .empty-state[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{background:var(--primary-purple);border:0;border-radius:6px;color:var(--text-light);cursor:pointer;font-size:.8rem;font-weight:600;padding:1rem .7rem;text-decoration:none;margin-top:15px}.catalog-grid[_ngcontent-%COMP%]{display:grid;gap:2.3rem;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin:0 auto;max-width:1200px;padding:0 0 60px}.empty-state[_ngcontent-%COMP%]{background:#fff;margin:2rem auto 4rem;max-width:760px;padding:3rem 2rem;text-align:center}.empty-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--primary-purple)}.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:.6rem 0 1.4rem}@media (max-width: 800px){.filters[_ngcontent-%COMP%]{grid-template-columns:1fr}.filters[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-top:5px}.catalog-grid[_ngcontent-%COMP%]{max-width:90%}}@media (max-width: 1200px){.catalog-grid[_ngcontent-%COMP%]{max-width:80%}}",
        ],
      });
    }
  }
  return e;
})();
var Xy = "lalastorevip_cart",
  vi = (() => {
    class e {
      constructor() {
        ((this.cartSubject = new he(this.loadCart())),
          (this.cart$ = this.cartSubject.asObservable()));
      }
      get items() {
        return this.cartSubject.value;
      }
      get totalItems() {
        return this.items.reduce((t, r) => t + r.quantity, 0);
      }
      get totalPrice() {
        return this.items.reduce((t, r) => t + r.product.price * r.quantity, 0);
      }
      addToCart(t, r, i) {
        let o = [...this.items],
          s = o.find(
            (a) =>
              a.product.id === t.id &&
              a.selectedColor === r &&
              a.selectedSize === i,
          );
        (s
          ? (s.quantity += 1)
          : o.push({
              product: t,
              quantity: 1,
              selectedColor: r,
              selectedSize: i,
            }),
          this.saveCart(o));
      }
      updateQuantity(t, r) {
        let i = [...this.items];
        i[t] &&
          (r <= 0 ? i.splice(t, 1) : (i[t] = z(b({}, i[t]), { quantity: r })),
          this.saveCart(i));
      }
      removeItem(t) {
        let r = [...this.items];
        (r.splice(t, 1), this.saveCart(r));
      }
      clearCart() {
        this.saveCart([]);
      }
      loadCart() {
        let t = localStorage.getItem(Xy);
        if (!t) return [];
        try {
          return JSON.parse(t);
        } catch {
          return [];
        }
      }
      saveCart(t) {
        (localStorage.setItem(Xy, JSON.stringify(t)), this.cartSubject.next(t));
      }
      static {
        this.ɵfac = function (r) {
          return new (r || e)();
        };
      }
      static {
        this.ɵprov = x({ token: e, factory: e.ɵfac, providedIn: "root" });
      }
    }
    return e;
  })();
var Dx = (e) => [e, "BRL", "symbol", "1.2-2", "pt-BR"],
  wx = (e) => ({ "is-added": e }),
  If = (e) => ({ active: e });
function Sx(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "button", 19),
      S("click", function () {
        let i = ne(t).$implicit,
          o = N(3);
        return re((o.selectedImage = i));
      }),
      L(1, "img", 7),
      h());
  }
  if (e & 2) {
    let t = n.$implicit,
      r = N(2).ngIf,
      i = N();
    (w("ngClass", ue(3, If, i.selectedImage === t)),
      v(),
      w("src", t, Ze)("alt", r.name));
  }
}
function Mx(e, n) {
  if ((e & 1 && (f(0, "div", 18), K(1, Sx, 2, 5, "button", 16), h()), e & 2)) {
    let t = N().ngIf;
    (v(), w("ngForOf", t.images));
  }
}
function Ix(e, n) {
  if (
    (e & 1 &&
      (f(0, "p", 20)(1, "strong"), p(2, "Composi\xE7\xE3o:"), h(), p(3), h()),
    e & 2)
  ) {
    let t = N().ngIf;
    (v(3), ce(" ", t.composition, " "));
  }
}
function xx(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "button", 19),
      S("click", function () {
        let i = ne(t).$implicit,
          o = N(2);
        return re((o.selectedColor = i.name));
      }),
      L(1, "span", 21),
      p(2),
      h());
  }
  if (e & 2) {
    let t = n.$implicit,
      r = N(2);
    (w("ngClass", ue(4, If, r.selectedColor === t.name)),
      v(),
      Gr("background", t.hex || "#ddd"),
      v(),
      ce(" ", t.name, " "));
  }
}
function Ax(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "button", 19),
      S("click", function () {
        let i = ne(t).$implicit,
          o = N(2);
        return re((o.selectedSize = i));
      }),
      p(1),
      h());
  }
  if (e & 2) {
    let t = n.$implicit,
      r = N(2);
    (w("ngClass", ue(2, If, r.selectedSize === t)), v(), ce(" ", t, " "));
  }
}
function Tx(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "section", 2)(1, "p", 3)(2, "button", 4),
      S("click", function () {
        ne(t);
        let i = N();
        return re(i.goToPreviousPage());
      }),
      p(3, " Voltar "),
      h(),
      p(4),
      h(),
      f(5, "div", 5)(6, "div", 6),
      L(7, "img", 7),
      h(),
      K(8, Mx, 2, 1, "div", 8),
      h(),
      f(9, "div", 9)(10, "span", 10),
      p(11),
      h(),
      f(12, "h1"),
      p(13),
      h(),
      f(14, "p", 11),
      p(15),
      xt(16, "currency"),
      h(),
      f(17, "p", 12),
      p(18),
      h(),
      K(19, Ix, 4, 1, "p", 13),
      f(20, "div", 14)(21, "label"),
      p(22, "Cor"),
      h(),
      f(23, "div", 15),
      K(24, xx, 3, 6, "button", 16),
      h(),
      f(25, "label"),
      p(26, "Tamanho"),
      h(),
      f(27, "div", 15),
      K(28, Ax, 2, 4, "button", 16),
      h()(),
      f(29, "button", 17),
      S("click", function () {
        ne(t);
        let i = N();
        return re(i.addToCart());
      }),
      p(30),
      h()()());
  }
  if (e & 2) {
    let t = n.ngIf,
      r = N();
    (v(4),
      ce(" > ", t.name, " "),
      v(3),
      w("src", r.selectedImage, Ze)("alt", t.name),
      v(),
      w("ngIf", t.images.length > 1),
      v(3),
      we(t.code),
      v(2),
      we(t.name),
      v(2),
      ce(" ", er(16, 13, ue(19, Dx, t.price)), " "),
      v(3),
      ce(" ", t.description, " "),
      v(),
      w("ngIf", t.composition),
      v(5),
      w("ngForOf", t.colors),
      v(4),
      w("ngForOf", t.sizes),
      v(),
      w("ngClass", ue(21, wx, r.isAddedToCart)),
      v(),
      ce(
        " ",
        r.isAddedToCart ? "Adicionado \xE0 sacola" : "Adicionar \xE0 Sacola",
        " ",
      ));
  }
}
function Ox(e, n) {
  e & 1 &&
    (f(0, "section", 22)(1, "h1"),
    p(2, "Produto n\xE3o encontrado"),
    h(),
    f(3, "p"),
    p(4, " O produto pode ter sido removido ou ainda n\xE3o foi cadastrado. "),
    h(),
    f(5, "a", 23),
    p(6, "Voltar para o in\xEDcio"),
    h()());
}
var ev = (() => {
  class e {
    constructor(t, r, i, o, s) {
      ((this.route = t),
        (this.productService = r),
        (this.cartService = i),
        (this.location = o),
        (this.router = s),
        (this.selectedImage = ""),
        (this.selectedColor = ""),
        (this.selectedSize = ""),
        (this.isAddedToCart = !1));
    }
    goToPreviousPage() {
      if (window.history.length > 1) {
        this.location.back();
        return;
      }
      this.router.navigateByUrl("/");
    }
    ngOnInit() {
      this.route.paramMap.subscribe((t) => {
        let r = Number(t.get("id"));
        ((this.product = this.productService.getProductById(r)),
          this.product
            ? ((this.selectedImage = this.product.images[0]),
              (this.selectedColor = this.product.colors[0]?.name ?? ""),
              (this.selectedSize = this.product.sizes[0] ?? ""),
              (this.isAddedToCart = !1))
            : ((this.selectedImage = ""),
              (this.selectedColor = ""),
              (this.selectedSize = "")),
          window.scrollTo({ top: 0, behavior: "smooth" }));
      });
    }
    addToCart() {
      this.product &&
        (this.cartService.addToCart(
          this.product,
          this.selectedColor,
          this.selectedSize,
        ),
        (this.isAddedToCart = !0),
        this.addToCartTimeout && window.clearTimeout(this.addToCartTimeout),
        (this.addToCartTimeout = window.setTimeout(() => {
          this.isAddedToCart = !1;
        }, 2200)));
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(yt), E(hi), E(vi), E(pe), E(ve));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-product-detail"]],
        standalone: !0,
        features: [ie],
        decls: 4,
        vars: 2,
        consts: [
          ["notFound", ""],
          ["class", "product-detail", 4, "ngIf", "ngIfElse"],
          [1, "product-detail"],
          [1, "breadcrumb"],
          ["type", "button", 1, "breadcrumb-link", 3, "click"],
          [1, "gallery"],
          [1, "main-image"],
          [3, "src", "alt"],
          ["class", "thumbs", 4, "ngIf"],
          [1, "product-info"],
          [1, "product-code"],
          [1, "price"],
          [1, "description"],
          ["class", "composition", 4, "ngIf"],
          [1, "form-group"],
          [1, "options"],
          ["type", "button", 3, "ngClass", "click", 4, "ngFor", "ngForOf"],
          ["type", "button", 1, "btn-add-cart", 3, "click", "ngClass"],
          [1, "thumbs"],
          ["type", "button", 3, "click", "ngClass"],
          [1, "composition"],
          [1, "color-dot"],
          [1, "not-found"],
          ["routerLink", "/"],
        ],
        template: function (r, i) {
          if (
            (r & 1 &&
              (f(0, "main"),
              K(1, Tx, 31, 23, "section", 1)(
                2,
                Ox,
                7,
                0,
                "ng-template",
                null,
                0,
                Zr,
              ),
              h()),
            r & 2)
          ) {
            let o = Wr(3);
            (v(), w("ngIf", i.product)("ngIfElse", o));
          }
        },
        dependencies: [Tt, At, Jr, ze, Xr],
        styles: [
          ".breadcrumb[_ngcontent-%COMP%]{color:#777;font-size:1.1rem;margin-bottom:1.5rem}.breadcrumb-link[_ngcontent-%COMP%]{background:none;border:0;color:#4a035f;cursor:pointer;font:inherit;padding:0;text-decoration:none}.breadcrumb-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.product-detail[_ngcontent-%COMP%]{--main-image-height: 680px;align-items:start;display:grid;gap:1.5rem 3rem;grid-template-columns:minmax(0,1.1fr) minmax(320px,.9fr);margin:0 auto;max-width:1180px;padding:2.5rem 2rem 10rem}.product-detail[_ngcontent-%COMP%] > .breadcrumb[_ngcontent-%COMP%]{grid-column:1 / -1;margin:0}.product-detail[_ngcontent-%COMP%] > .gallery[_ngcontent-%COMP%]{grid-column:1}.product-detail[_ngcontent-%COMP%] > .product-info[_ngcontent-%COMP%]{grid-column:2}.gallery[_ngcontent-%COMP%]{display:grid;gap:1rem}.main-image[_ngcontent-%COMP%]{height:var(--main-image-height);overflow:hidden;width:100%}.main-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{display:block;height:100%;object-fit:cover;object-position:top;width:100%;border:2px solid #4A035F;border-radius:12px}.thumbs[_ngcontent-%COMP%]{display:flex;gap:.75rem;overflow-x:auto}.thumbs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border:2px solid transparent;border-radius:14px;cursor:pointer;flex:0 0 92px;overflow:hidden;padding:0}.thumbs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{border-color:var(--primary-purple)}.thumbs[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{aspect-ratio:1;display:block;object-fit:cover;width:100%}.product-info[_ngcontent-%COMP%]{background:#fff;border-radius:12px;box-sizing:border-box;display:flex;flex-direction:column;height:var(--main-image-height);overflow-y:auto;justify-content:center;padding:3rem}.back-link[_ngcontent-%COMP%]{color:var(--primary-purple);display:inline-block;font-weight:700;margin-bottom:1rem;text-decoration:none}.product-code[_ngcontent-%COMP%]{color:#777;font-size:.9rem}.product-info[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{color:var(--primary-purple);font-size:2rem;margin:.2rem 0 .7rem}.price[_ngcontent-%COMP%]{color:var(--primary-purple);font-size:1.45rem;font-weight:600;margin-bottom:1rem}.description[_ngcontent-%COMP%], .composition[_ngcontent-%COMP%]{color:#555;margin-bottom:.5rem}.form-group[_ngcontent-%COMP%]{display:grid;gap:.5rem;padding:.5rem 0 1.5rem}.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{color:var(--primary-purple);font-weight:500;margin-top:10px}.options[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.6rem}.options[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{align-items:center;background:#fff;border:1px solid #4A035F;border-radius:12px;cursor:pointer;display:inline-flex;gap:.45rem;padding:.7rem .95rem}.options[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{background:var(--primary-purple);color:var(--text-light)}.color-dot[_ngcontent-%COMP%]{border:1px solid rgba(0,0,0,.12);border-radius:50%;display:inline-block;height:16px;width:16px}.btn-add-cart[_ngcontent-%COMP%]{background:var(--primary-purple);border:0;border-radius:12px;color:var(--text-light);cursor:pointer;display:inline-flex;font-size:.9rem;font-weight:500;justify-content:center;padding:1rem 1.2rem;text-decoration:none;transition:.3s ease;width:100%}.btn-add-cart[_ngcontent-%COMP%]:hover{background:var(--text-light);color:var(--primary-purple)}.btn-add-cart.is-added[_ngcontent-%COMP%]{background:#25d366;color:#fff}.not-found[_ngcontent-%COMP%]{margin:4rem auto;max-width:720px;padding:0 5%;text-align:center}.not-found[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{color:var(--primary-purple)}@media (max-width: 850px){.product-detail[_ngcontent-%COMP%]{--main-image-height: clamp(420px, 120vw, 560px);gap:1.5rem;grid-template-columns:1fr;padding:3rem 5%}.product-detail[_ngcontent-%COMP%] > .breadcrumb[_ngcontent-%COMP%], .product-detail[_ngcontent-%COMP%] > .gallery[_ngcontent-%COMP%], .product-detail[_ngcontent-%COMP%] > .product-info[_ngcontent-%COMP%]{grid-column:1}.product-info[_ngcontent-%COMP%]{height:auto;justify-content:flex-start;overflow:visible;padding:1.5rem 3rem 3rem}}",
        ],
      });
    }
  }
  return e;
})();
var tv = (e) => [e, "BRL", "symbol", "1.2-2", "pt-BR"];
function Px(e, n) {
  if ((e & 1 && (f(0, "p"), p(1), h()), e & 2)) {
    let t = N().$implicit;
    (v(), ce("Cor: ", t.selectedColor, ""));
  }
}
function Nx(e, n) {
  if ((e & 1 && (f(0, "p"), p(1), h()), e & 2)) {
    let t = N().$implicit;
    (v(), ce("Tamanho: ", t.selectedSize, ""));
  }
}
function kx(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "article", 19),
      L(1, "img", 20),
      f(2, "div", 21)(3, "h2"),
      p(4),
      h(),
      f(5, "p"),
      p(6),
      h(),
      K(7, Px, 2, 1, "p", 22)(8, Nx, 2, 1, "p", 22),
      f(9, "strong"),
      p(10),
      xt(11, "currency"),
      h()(),
      f(12, "div", 23)(13, "button", 24),
      S("click", function () {
        let i = ne(t),
          o = i.$implicit,
          s = i.index,
          a = N(2);
        return re(a.updateQuantity(s, o.quantity - 1));
      }),
      p(14, "\u2212"),
      h(),
      f(15, "span"),
      p(16),
      h(),
      f(17, "button", 24),
      S("click", function () {
        let i = ne(t),
          o = i.$implicit,
          s = i.index,
          a = N(2);
        return re(a.updateQuantity(s, o.quantity + 1));
      }),
      p(18, "+"),
      h()(),
      f(19, "button", 25),
      S("click", function () {
        let i = ne(t).index,
          o = N(2);
        return re(o.removeItem(i));
      }),
      p(20, "Remover"),
      h()());
  }
  if (e & 2) {
    let t = n.$implicit;
    (v(),
      w("src", t.product.images[0], Ze)("alt", t.product.name),
      v(3),
      we(t.product.name),
      v(2),
      we(t.product.code),
      v(),
      w("ngIf", t.selectedColor),
      v(),
      w("ngIf", t.selectedSize),
      v(2),
      we(er(11, 8, ue(14, tv, t.product.price))),
      v(6),
      we(t.quantity));
  }
}
function Fx(e, n) {
  e & 1 &&
    (f(0, "p", 26),
    p(1, " Cupom aplicado! Voc\xEA ganhou 5% de desconto. "),
    h());
}
function Rx(e, n) {
  e & 1 && (f(0, "p", 27), p(1, " Cupom inv\xE1lido. "), h());
}
function Lx(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "section", 6)(1, "div", 7),
      K(2, kx, 21, 16, "article", 8),
      h(),
      f(3, "div", 9)(4, "div", 10)(5, "label", 11),
      p(6, "Possui um cupom de desconto?"),
      h(),
      f(7, "div", 12)(8, "input", 13),
      S("input", function (i) {
        ne(t);
        let o = N();
        return re(o.updateDiscountCode(i));
      })("keyup.enter", function () {
        ne(t);
        let i = N();
        return re(i.verifyDiscountCode());
      }),
      h(),
      f(9, "button", 14),
      S("click", function () {
        ne(t);
        let i = N();
        return re(i.verifyDiscountCode());
      }),
      p(10, " Verificar "),
      h()(),
      K(11, Fx, 2, 0, "p", 15)(12, Rx, 2, 0, "p", 16),
      h(),
      f(13, "p"),
      p(14),
      h(),
      f(15, "p", 17),
      p(16),
      xt(17, "currency"),
      h(),
      f(18, "a", 18),
      S("click", function () {
        ne(t);
        let i = N();
        return re(i.clearCartAfterCheckout());
      }),
      p(19, " Finalizar compra pelo WhatsApp "),
      h()()());
  }
  if (e & 2) {
    let t = N();
    (v(2),
      w("ngForOf", t.items),
      v(6),
      w("value", t.discountCode),
      v(3),
      w("ngIf", t.discountChecked && t.discountValid),
      v(),
      w("ngIf", t.discountChecked && !t.discountValid),
      v(2),
      ce(" Itens: ", t.cartService.totalItems, " "),
      v(2),
      ce(" Total: ", er(17, 7, ue(13, tv, t.finalTotalPrice)), " "),
      v(2),
      w("href", t.checkoutWhatsappUrl, Ze));
  }
}
function Vx(e, n) {
  e & 1 &&
    (f(0, "section", 28)(1, "h2"),
    p(2, "Sua sacola est\xE1 vazia"),
    h(),
    f(3, "p"),
    p(4, "Experimente nossas pe\xE7as e adicione-as na sacola!"),
    h(),
    f(5, "a", 29),
    p(6, "Voltar P\xE1gina Inicial"),
    h()());
}
var nv = (() => {
  class e {
    constructor(t, r, i) {
      ((this.cartService = t),
        (this.location = r),
        (this.router = i),
        (this.items = []),
        (this.discountCode = ""),
        (this.discountChecked = !1),
        (this.discountValid = !1),
        (this.validDiscountCode = "PRIMEIRACOMPRA"));
    }
    goToPreviousPage() {
      if (window.history.length > 1) {
        this.location.back();
        return;
      }
      this.router.navigateByUrl("/");
    }
    ngOnInit() {
      this.subscription = this.cartService.cart$.subscribe((t) => {
        this.items = t;
      });
    }
    ngOnDestroy() {
      this.subscription?.unsubscribe();
    }
    updateQuantity(t, r) {
      this.cartService.updateQuantity(t, r);
    }
    removeItem(t) {
      this.cartService.removeItem(t);
    }
    updateDiscountCode(t) {
      let r = t.target;
      ((this.discountCode = r.value),
        (this.discountChecked = !1),
        (this.discountValid = !1));
    }
    verifyDiscountCode() {
      ((this.discountChecked = !0),
        (this.discountValid =
          this.discountCode.trim().toUpperCase() === this.validDiscountCode));
    }
    get hasDiscount() {
      return this.discountChecked && this.discountValid;
    }
    get finalTotalPrice() {
      return this.hasDiscount
        ? this.cartService.totalPrice * 0.95
        : this.cartService.totalPrice;
    }
    get checkoutWhatsappUrl() {
      let t = "5511976234592",
        i = `
Ol\xE1! Gostaria de finalizar meu pedido:

${this.items.map((o, s) => {
  let a = o.product;
  return [
    `${s + 1}. ${a.name}`,
    `C\xF3digo: ${a.code}`,
    `Marca: ${a.brand}`,
    `Cat\xE1logo: ${a.catalog}`,
    o.selectedColor ? `Cor: ${o.selectedColor}` : null,
    o.selectedSize ? `Tamanho: ${o.selectedSize}` : null,
    `Quantidade: ${o.quantity}`,
    `Valor unit\xE1rio: ${this.formatCurrency(a.price)}`,
  ].filter(Boolean).join(`
`);
}).join(`

`)}

Itens: ${this.cartService.totalItems}
Subtotal: ${this.formatCurrency(this.cartService.totalPrice * this.cartService.totalItems)}
${
  this.hasDiscount
    ? `
Cupom ${this.validDiscountCode} aplicado: 5% de desconto.
`
    : ""
}Total: ${this.formatCurrency(this.finalTotalPrice)}
  `.trim();
      return `https://wa.me/${t}?text=${encodeURIComponent(i)}`;
    }
    formatCurrency(t) {
      return t.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    }
    clearCartAfterCheckout() {
      setTimeout(() => {
        this.cartService.clearCart();
      }, 300);
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(vi), E(pe), E(ve));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-cart"]],
        standalone: !0,
        features: [ie],
        decls: 11,
        vars: 2,
        consts: [
          ["emptyCart", ""],
          [1, "cart-page"],
          [1, "cart-header"],
          [1, "breadcrumb"],
          ["type", "button", 1, "breadcrumb-link", 3, "click"],
          ["class", "cart-layout", 4, "ngIf", "ngIfElse"],
          [1, "cart-layout"],
          [1, "cart-items"],
          ["class", "cart-item", 4, "ngFor", "ngForOf"],
          [1, "cart-summary-inline"],
          [1, "discount-options"],
          ["for", "discountCode", 1, "discount-label"],
          [1, "discount-input-group"],
          [
            "id",
            "discountCode",
            "type",
            "text",
            "placeholder",
            "Digite seu cupom",
            "autocomplete",
            "off",
            1,
            "discount-input",
            3,
            "input",
            "keyup.enter",
            "value",
          ],
          ["type", "button", 1, "discount-button", 3, "click"],
          ["class", "discount-success", 4, "ngIf"],
          ["class", "discount-error", 4, "ngIf"],
          [1, "cart-total"],
          [
            "target",
            "_blank",
            "rel",
            "noopener",
            1,
            "checkout-whatsapp",
            3,
            "click",
            "href",
          ],
          [1, "cart-item"],
          [3, "src", "alt"],
          [1, "cart-info"],
          [4, "ngIf"],
          [1, "quantity-controls"],
          ["type", "button", 3, "click"],
          ["type", "button", 1, "remove", 3, "click"],
          [1, "discount-success"],
          [1, "discount-error"],
          [1, "empty-cart"],
          ["routerLink", "/"],
        ],
        template: function (r, i) {
          if (r & 1) {
            let o = De();
            (f(0, "main", 1)(1, "section", 2)(2, "p", 3)(3, "button", 4),
              S("click", function () {
                return (ne(o), re(i.goToPreviousPage()));
              }),
              p(4, " Voltar "),
              h(),
              p(5, " > Sacola "),
              h(),
              f(6, "h1"),
              p(7, "Sacola"),
              h()(),
              K(8, Lx, 20, 15, "section", 5)(
                9,
                Vx,
                7,
                0,
                "ng-template",
                null,
                0,
                Zr,
              ),
              h());
          }
          if (r & 2) {
            let o = Wr(10);
            (v(8), w("ngIf", i.items.length > 0)("ngIfElse", o));
          }
        },
        dependencies: [Tt, At, Xr, ze],
        styles: [
          ".cart-page[_ngcontent-%COMP%]{padding:3rem 5% 6rem}.cart-header[_ngcontent-%COMP%], .cart-layout[_ngcontent-%COMP%], .empty-cart[_ngcontent-%COMP%]{margin:0 auto;max-width:1100px}.breadcrumb[_ngcontent-%COMP%]{color:#777;font-size:1rem;margin-bottom:1rem;margin-top:-20px}.breadcrumb-link[_ngcontent-%COMP%]{background:none;border:0;color:#4a035f;cursor:pointer;font:inherit;padding:0;text-decoration:none}.breadcrumb-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.cart-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], .empty-cart[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--primary-purple);font-size:2rem;text-align:center}.cart-layout[_ngcontent-%COMP%]{display:block}.cart-items[_ngcontent-%COMP%]{display:grid;gap:1.5rem;padding:15px 0 0}.cart-item[_ngcontent-%COMP%]{align-items:center;background:transparent;border:2px solid #4A035F;border-radius:12px;display:grid;gap:1rem;padding:.5rem;grid-template-columns:110px 1fr auto auto}.cart-item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{border-radius:12px;height:130px;object-fit:cover;width:100%}.cart-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--primary-purple);font-size:1.1rem;font-weight:500}.quantity-controls[_ngcontent-%COMP%]{align-items:center;display:flex;gap:.7rem}.quantity-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .remove[_ngcontent-%COMP%]{background:#fff;border:1px solid #4A035F;border-radius:12px;cursor:pointer;font-weight:800;padding:.5rem .8rem;color:#4a035f}.remove[_ngcontent-%COMP%]{color:#9c1f2e;font-weight:500}.cart-summary-inline[_ngcontent-%COMP%]{align-items:flex-start;display:flex;flex-direction:column;margin-top:25px;padding:0}.cart-summary-inline[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#333;font-size:1.2rem;margin:0}.cart-summary-inline[_ngcontent-%COMP%]   .cart-total[_ngcontent-%COMP%]{color:#4a035f;font-size:1.15rem;font-weight:700}.checkout-whatsapp[_ngcontent-%COMP%]{background-color:#4a035f;color:#f7e9cf;display:inline-block;border-radius:6px;font-size:.95rem;font-weight:600;margin-top:8px;padding:12px 22px;text-decoration:none;transition:.3s ease}.checkout-whatsapp[_ngcontent-%COMP%]:hover{background:#f7e9cf;color:#4a035f}.empty-cart[_ngcontent-%COMP%]{background:transparent;border-radius:20px;padding:1.5rem}.summary[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--primary-purple)}.total[_ngcontent-%COMP%]{color:var(--primary-purple);font-size:1.35rem;font-weight:900;margin:1rem 0}.empty-cart[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{background:var(--primary-purple);border:0;color:var(--text-light);cursor:pointer;font-weight:500;text-decoration:none;justify-content:center;padding:.8rem}.empty-cart[_ngcontent-%COMP%]{margin-top:1rem;text-align:center}.empty-cart[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:.6rem 0 2.5rem}.empty-cart[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:#000}@media (max-width: 900px){.cart-layout[_ngcontent-%COMP%], .cart-item[_ngcontent-%COMP%]{grid-template-columns:1fr}.cart-item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{height:auto}}@media (max-width: 468px){.empty-cart[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:2rem}}.discount-options[_ngcontent-%COMP%]{margin:0rem 0 1.5rem;width:100%;max-width:420px}.discount-label[_ngcontent-%COMP%]{color:#333;display:block;font-size:1rem;font-weight:600;margin-bottom:.45rem}.discount-input-group[_ngcontent-%COMP%]{display:flex;width:100%}.discount-input[_ngcontent-%COMP%]{border:1px solid #4A035F;border-radius:6px;box-sizing:border-box;font-size:1rem;outline:none;padding:.7rem .85rem;width:100%}.discount-input[_ngcontent-%COMP%]:focus{box-shadow:0 0 0 2px #4a035f26}.discount-success[_ngcontent-%COMP%]{color:#257a3e!important;font-size:1rem!important;font-weight:700;margin:.6rem 0 .75rem!important}.discount-input-group[_ngcontent-%COMP%]{display:flex;gap:.5rem;margin-top:.45rem}.discount-input[_ngcontent-%COMP%]{border:1px solid #4A035F;padding:.7rem .8rem;font-size:1rem;min-width:220px}.discount-button[_ngcontent-%COMP%]{background-color:#4a035f;border:1px solid #4A035F;border-radius:6px;color:#f7e9cf;cursor:pointer;font-size:.95rem;font-weight:600;padding:.7rem 1rem}.discount-button[_ngcontent-%COMP%]:hover{background-color:#f7e9cf;color:#4a035f}.discount-error[_ngcontent-%COMP%]{color:#9c1f2e!important;font-size:1rem!important;font-weight:700;margin:.5rem 0 .75rem!important}@media (max-width: 468px){.discount-input-group[_ngcontent-%COMP%]{align-items:stretch;flex-direction:column}.discount-input[_ngcontent-%COMP%], .discount-button[_ngcontent-%COMP%]{box-sizing:border-box;width:100%}}",
        ],
      });
    }
  }
  return e;
})();
var rv = (() => {
  class e {
    constructor(t, r) {
      ((this.location = t), (this.router = r));
    }
    goToPreviousPage() {
      if (window.history.length > 1) {
        this.location.back();
        return;
      }
      this.router.navigateByUrl("/");
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(pe), E(ve));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-troca-devolucao"]],
        standalone: !0,
        features: [ie],
        decls: 16,
        vars: 0,
        consts: [
          [1, "policy-page"],
          [1, "policy-content"],
          [1, "breadcrumb"],
          ["type", "button", 1, "breadcrumb-link", 3, "click"],
          [1, "main-title"],
        ],
        template: function (r, i) {
          r & 1 &&
            (f(0, "main", 0)(1, "section", 1)(2, "p", 2)(3, "button", 3),
            S("click", function () {
              return i.goToPreviousPage();
            }),
            p(4, " Voltar "),
            h(),
            p(5, " > Troca e Devolu\xE7\xE3o "),
            h(),
            f(6, "h1", 4),
            p(7, "Trocas e Devolu\xE7\xF5es"),
            h(),
            f(8, "p"),
            p(
              9,
              "Para realizar a sua troca \xE9 necess\xE1rio entrar em contato conosco atrav\xE9s do WhatsApp informando o ocorrido e a motiva\xE7\xE3o da troca. Respondemos apenas em dias \xFAteis. A primeira troca \xE9 gratuita independente do motivo da devolu\xE7\xE3o. Trocamos apenas tamanho e cor. No caso de pe\xE7as que tenham defeito a troca \xE9 de nossa responsabilidade e enviamos o c\xF3digo reverso que possui a validade de sete dias \xFAteis, sendo assim v\xE1 at\xE9 a ag\xEAncia dos Correios mais pr\xF3xima. Caso a pe\xE7a n\xE3o tenha sido enviada no prazo de sete dias, n\xE3o enviaremos outro c\xF3digo reverso e o envio dever\xE1 ser feito pelo cliente. Em casos de arrependimento fora a primeira troca que \xE9 gratuita, n\xE3o arcamos com o valor de devolu\xE7\xF5es futuras. As pe\xE7as devem ser enviadas em at\xE9 30 dias ap\xF3s o recebimento. Temos um prazo de sete dias para an\xE1lise das pe\xE7as ap\xF3s a devolu\xE7\xE3o. Se durante a an\xE1lise for constatado que o produto foi usado, lavado ou estiver sem a tag o mesmo ser\xE1 devolvido e a troca ser\xE1 cancelada. A troca ocorrer\xE1 apenas se todas as regras forem atendidas. N\xE3o trocamos pe\xE7as de promo\xE7\xF5es!",
            ),
            L(10, "br")(11, "br"),
            p(
              12,
              " Caso ainda haja d\xFAvidas nos contate atrav\xE9s do n\xFAmero de WhatsApp:",
            ),
            f(13, "strong"),
            L(14, "br"),
            p(15, "11 97623-4592"),
            h()()()());
        },
        styles: [
          ".breadcrumb-link[_ngcontent-%COMP%]{background:none;border:0;color:#4a035f;cursor:pointer;font:inherit;padding:0;text-decoration:none}.breadcrumb-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.policy-page[_ngcontent-%COMP%]{background:#fff;color:#222;min-height:70vh}.policy-content[_ngcontent-%COMP%]{margin:0 auto;max-width:900px;padding:50px 5%}.main-title[_ngcontent-%COMP%]{font-size:1.6rem;color:#4a035f;text-align:center;padding:40px 0 20px}.policy-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#444;font-size:1.1rem;line-height:1.8}",
        ],
      });
    }
  }
  return e;
})();
var iv = (() => {
  class e {
    constructor(t, r) {
      ((this.location = t), (this.router = r));
    }
    goToPreviousPage() {
      if (window.history.length > 1) {
        this.location.back();
        return;
      }
      this.router.navigateByUrl("/");
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(pe), E(ve));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-frete"]],
        standalone: !0,
        features: [ie],
        decls: 16,
        vars: 0,
        consts: [
          [1, "policy-page"],
          [1, "policy-content"],
          [1, "breadcrumb"],
          ["type", "button", 1, "breadcrumb-link", 3, "click"],
          [1, "main-title"],
        ],
        template: function (r, i) {
          r & 1 &&
            (f(0, "main", 0)(1, "section", 1)(2, "p", 2)(3, "button", 3),
            S("click", function () {
              return i.goToPreviousPage();
            }),
            p(4, " Voltar "),
            h(),
            p(5, " > Entrega e Frete "),
            h(),
            f(6, "h1", 4),
            p(7, "Entrega e Frete"),
            h(),
            f(8, "p"),
            p(
              9,
              " As entregas s\xE3o realizadas conforme a disponibilidade dos Correios ou transportadora respons\xE1vel pela regi\xE3o informada no pedido. O prazo de entrega come\xE7a a contar ap\xF3s a confirma\xE7\xE3o do pagamento e separa\xE7\xE3o do produto. Em per\xEDodos de grande volume de pedidos, o prazo poder\xE1 sofrer pequenas altera\xE7\xF5es. \xC9 responsabilidade do cliente informar corretamente o endere\xE7o de entrega. Caso o pedido retorne por endere\xE7o incorreto, aus\xEAncia do destinat\xE1rio ou impossibilidade de entrega, um novo envio poder\xE1 gerar cobran\xE7a adicional de frete. Ap\xF3s o envio do pedido, o cliente receber\xE1 as informa\xE7\xF5es de rastreamento, quando dispon\xEDveis.",
            ),
            L(10, "br")(11, "br"),
            p(
              12,
              " Em caso de d\xFAvidas sobre o envio, entre em contato conosco pelo WhatsApp: ",
            ),
            f(13, "strong"),
            L(14, "br"),
            p(15, "11 97623-4592"),
            h()()()());
        },
        styles: [
          ".breadcrumb-link[_ngcontent-%COMP%]{background:none;border:0;color:#4a035f;cursor:pointer;font:inherit;padding:0;text-decoration:none}.breadcrumb-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.policy-page[_ngcontent-%COMP%]{background:#fff;color:#222;min-height:70vh}.policy-content[_ngcontent-%COMP%]{margin:0 auto;max-width:900px;padding:50px 5%}.main-title[_ngcontent-%COMP%]{color:#4a035f;font-size:1.6rem;padding:40px 0 20px;text-align:center}.policy-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#444;font-size:1.1rem;line-height:1.8}",
        ],
      });
    }
  }
  return e;
})();
var ov = (() => {
  class e {
    constructor(t, r) {
      ((this.location = t), (this.router = r));
    }
    goToPreviousPage() {
      if (window.history.length > 1) {
        this.location.back();
        return;
      }
      this.router.navigateByUrl("/");
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(pe), E(ve));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-pagamento"]],
        standalone: !0,
        features: [ie],
        decls: 16,
        vars: 0,
        consts: [
          [1, "policy-page"],
          [1, "policy-content"],
          [1, "breadcrumb"],
          ["type", "button", 1, "breadcrumb-link", 3, "click"],
          [1, "main-title"],
        ],
        template: function (r, i) {
          r & 1 &&
            (f(0, "main", 0)(1, "section", 1)(2, "p", 2)(3, "button", 3),
            S("click", function () {
              return i.goToPreviousPage();
            }),
            p(4, " Voltar "),
            h(),
            p(5, " > Pagamento "),
            h(),
            f(6, "h1", 4),
            p(7, "Pagamento"),
            h(),
            f(8, "p"),
            p(
              9,
              " Os pagamentos podem ser realizados conforme as formas dispon\xEDveis no momento da compra. Ap\xF3s a escolha das pe\xE7as, o pedido ser\xE1 finalizado pelo WhatsApp, onde nossa equipe confirmar\xE1 os produtos selecionados, tamanhos, cores, disponibilidade em estoque, valor total e forma de pagamento. O pedido ser\xE1 reservado somente ap\xF3s a confirma\xE7\xE3o do pagamento ou conforme orienta\xE7\xE3o enviada pela nossa equipe. Em caso de pagamento n\xE3o identificado, dados incorretos ou aus\xEAncia de confirma\xE7\xE3o, o pedido poder\xE1 ser cancelado. ",
            ),
            L(10, "br")(11, "br"),
            p(
              12,
              "Caso tenha qualquer d\xFAvida sobre valores, formas de pagamento ou confirma\xE7\xE3o do pedido, entre em contato conosco pelo WhatsApp: ",
            ),
            f(13, "strong"),
            L(14, "br"),
            p(15, "11 97623-4592"),
            h()()()());
        },
        styles: [
          ".breadcrumb[_ngcontent-%COMP%]{color:#777;font-size:1.1rem}.breadcrumb-link[_ngcontent-%COMP%]{background:none;border:0;color:#4a035f;cursor:pointer;font:inherit;padding:0;text-decoration:none}.breadcrumb-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.policy-page[_ngcontent-%COMP%]{background:#fff;color:#222;min-height:70vh}.policy-content[_ngcontent-%COMP%]{margin:0 auto;max-width:900px;padding:50px 5%}.main-title[_ngcontent-%COMP%]{color:#4a035f;font-size:1.6rem;padding:40px 0 20px;text-align:center}.policy-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#444;font-size:1.1rem;line-height:1.8}",
        ],
      });
    }
  }
  return e;
})();
var sv = (() => {
  class e {
    constructor(t, r) {
      ((this.location = t), (this.router = r));
    }
    goToPreviousPage() {
      if (window.history.length > 1) {
        this.location.back();
        return;
      }
      this.router.navigateByUrl("/");
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(pe), E(ve));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-termosuso"]],
        standalone: !0,
        features: [ie],
        decls: 129,
        vars: 0,
        consts: [
          [1, "policy-page"],
          [1, "policy-content"],
          [1, "breadcrumb"],
          ["type", "button", 1, "breadcrumb-link", 3, "click"],
          [1, "main-title"],
          [
            "href",
            "https://lalastorevip.com.br",
            "target",
            "_blank",
            "rel",
            "noopener",
          ],
        ],
        template: function (r, i) {
          r & 1 &&
            (f(0, "main", 0)(1, "section", 1)(2, "p", 2)(3, "button", 3),
            S("click", function () {
              return i.goToPreviousPage();
            }),
            p(4, " Voltar "),
            h(),
            p(5, " > Termos De Uso "),
            h(),
            f(6, "h1", 4),
            p(7, "Termos de Uso"),
            h(),
            f(8, "p"),
            p(
              9,
              " Os presentes Termos de Uso regulam as condi\xE7\xF5es gerais de utiliza\xE7\xE3o dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip, em conformidade com a Lei 12.965/2014, Marco Civil da Internet. ",
            ),
            h(),
            f(10, "p"),
            p(
              11,
              " Ao utilizar os sites, plataformas ou aplica\xE7\xF5es de Internet da Lala Store Vip, voc\xEA concorda expressa e integralmente com os presentes Termos de Uso. Recomendamos aos usu\xE1rios que, previamente \xE0 utiliza\xE7\xE3o dos sites, plataformas ou aplica\xE7\xF5es de Internet da Lala Store Vip, realizem atenta leitura dos presentes Termos de Uso. ",
            ),
            h(),
            f(12, "h2"),
            p(13, "Objeto"),
            h(),
            f(14, "p"),
            p(
              15,
              " Atrav\xE9s dos seus sites, plataformas e aplica\xE7\xF5es de Internet, a Lala Store Vip disponibiliza o acesso a diversos conte\xFAdos e servi\xE7os, permitindo maior intera\xE7\xE3o com seus clientes e possibilitando a realiza\xE7\xE3o de compras online. ",
            ),
            h(),
            f(16, "p"),
            p(
              17,
              " Os presentes Termos de Uso regulam a utiliza\xE7\xE3o desses sites, plataformas e aplica\xE7\xF5es de Internet. ",
            ),
            h(),
            f(18, "h2"),
            p(
              19,
              "Ades\xE3o em conjunto com a Pol\xEDtica de Privacidade e Seguran\xE7a",
            ),
            h(),
            f(20, "p"),
            p(
              21,
              " A utiliza\xE7\xE3o dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip implica na ades\xE3o aos presentes Termos de Uso e \xE0 vers\xE3o mais atual da sua Pol\xEDtica de Privacidade e Seguran\xE7a, dispon\xEDvel em ",
            ),
            f(22, "a", 5),
            p(23, " https://lalastorevip.com.br"),
            h(),
            p(24, ". "),
            h(),
            f(25, "h2"),
            p(
              26,
              "Condi\xE7\xF5es de acesso e uso dos sites, plataformas ou aplica\xE7\xF5es de Internet da Lala Store Vip",
            ),
            h(),
            f(27, "p"),
            p(
              28,
              " Em geral, o acesso aos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip tem car\xE1ter gratuito para todos os usu\xE1rios e n\xE3o exige pr\xE9via inscri\xE7\xE3o ou registro. Contudo, para usufruir de algumas funcionalidades dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip, o usu\xE1rio eventualmente precisar\xE1 cadastrar-se, criando uma Conta de Usu\xE1rio, com login e senha pr\xF3prios, al\xE9m de outros dados a seu respeito. ",
            ),
            h(),
            f(29, "p"),
            p(
              30,
              " \xC9 responsabilidade do usu\xE1rio prestar unicamente informa\xE7\xF5es corretas, verdadeiras, aut\xEAnticas, completas e atualizadas, bem como zelar pelo sigilo de sua senha, n\xE3o divulgando-a a terceiros. ",
            ),
            h(),
            f(31, "p"),
            p(
              32,
              " Cada usu\xE1rio \xE9 respons\xE1vel exclusivo pelos seus atos no contexto dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip, especialmente quando utilizado o seu login e senha. ",
            ),
            h(),
            f(33, "p"),
            p(
              34,
              " A Lala Store Vip n\xE3o se responsabiliza pelo conte\xFAdo, corre\xE7\xE3o, veracidade, autenticidade, completude ou atualiza\xE7\xE3o dos dados prestados por seus usu\xE1rios, nem mesmo pelo eventual uso indevido de informa\xE7\xF5es publicadas por usu\xE1rios ou por fraudes decorrentes da viola\xE7\xE3o de senhas. ",
            ),
            h(),
            f(35, "p"),
            p(
              36,
              " A Lala Store Vip n\xE3o pactua com a publica\xE7\xE3o de conte\xFAdos que infrinjam direitos de autor, segredos de neg\xF3cio ou quaisquer outros direitos de terceiros, ou ainda que tenham natureza discriminat\xF3ria, ofensiva ou il\xEDcita. ",
            ),
            h(),
            f(37, "p"),
            p(
              38,
              " O usu\xE1rio obriga-se a utilizar os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip de forma a n\xE3o causar preju\xEDzos a quaisquer direitos ou interesses de terceiros, ou de qualquer forma que possa vir a causar dano, sobrecarregar, inutilizar ou impedir o seu regular funcionamento. ",
            ),
            h(),
            f(39, "p"),
            p(
              40,
              " \xC9 especialmente vedado ao usu\xE1rio dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip publicar materiais que contenham v\xEDrus ou outros programas de computador maliciosos, que possam causar danos aos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip, ou ainda a outros usu\xE1rios. ",
            ),
            h(),
            f(41, "p"),
            p(
              42,
              " A publica\xE7\xE3o de quaisquer conte\xFAdos pelo usu\xE1rio dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store, incluindo mensagens e coment\xE1rios, implica em licen\xE7a n\xE3o-exclusiva, irrevog\xE1vel e irretrat\xE1vel para sua utiliza\xE7\xE3o, reprodu\xE7\xE3o e publica\xE7\xE3o pela Lala Store Vip, nos seus sites, plataformas e aplica\xE7\xF5es de Internet, ou ainda em outras plataformas, sem qualquer limita\xE7\xE3o. ",
            ),
            h(),
            f(43, "p"),
            p(
              44,
              " Os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip mant\xEAm um canal de atendimento aos usu\xE1rios e para den\xFAncia de perfis ou dados falsos atrav\xE9s do endere\xE7o eletr\xF4nico contato@lalastorevip.com.br ou pelo telefone 11 3337-2594. Nesse canal tamb\xE9m poder\xE3o ser encaminhadas quaisquer outras den\xFAncias. ",
            ),
            h(),
            f(45, "p"),
            p(
              46,
              " Os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip se reservam o direito de, sem qualquer aviso pr\xE9vio, cancelar Contas de Usu\xE1rio e bloquear o acesso a seus servi\xE7os caso tenham fundada suspeita de falsidade de dados, ou, ainda, em qualquer caso de utiliza\xE7\xE3o dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip em desconformidade com a lei, com os presentes Termos de Uso ou com a sua Pol\xEDtica de Privacidade e Seguran\xE7a. ",
            ),
            h(),
            f(47, "p"),
            p(
              48,
              " Os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip tamb\xE9m se reservam o direito de editar ou mesmo excluir quaisquer conte\xFAdos publicados por usu\xE1rios que n\xE3o estejam em conformidade com a lei, com os presentes Termos de Uso ou com a sua Pol\xEDtica de Privacidade e Seguran\xE7a. ",
            ),
            h(),
            f(49, "h2"),
            p(
              50,
              "Inexist\xEAncia de garantia de continuidade dos servi\xE7os e suscetibilidade a falhas t\xE9cnicas",
            ),
            h(),
            f(51, "p"),
            p(
              52,
              " Em decorr\xEAncia de quest\xF5es t\xE9cnicas e operacionais, os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip n\xE3o garantem disponibilidade permanente dos seus servi\xE7os e funcionalidades, bem como se reservam o direito de cancelar qualquer destes servi\xE7os, plataformas ou funcionalidades, a qualquer tempo. ",
            ),
            h(),
            f(53, "p"),
            p(
              54,
              " A Lala Store Vip n\xE3o se responsabiliza por quaisquer danos indiretos decorrentes do uso de suas plataformas ou por danos diretos ou indiretos decorrentes de caso fortuito ou for\xE7a maior, do uso inadequado da plataforma, ou, ainda, por eventuais paralisa\xE7\xF5es transit\xF3rias. ",
            ),
            h(),
            f(55, "p"),
            p(
              56,
              " Quando for razoavelmente poss\xEDvel, os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip informar\xE3o previamente as interrup\xE7\xF5es do funcionamento dos seus servi\xE7os, plataformas e funcionalidades. ",
            ),
            h(),
            f(57, "p"),
            p(
              58,
              " Os conte\xFAdos disponibilizados nos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip poder\xE3o eventualmente conter erros ou falhas t\xE9cnicas. Colabore nos informando esses problemas atrav\xE9s do e-mail contato@lalastorevip.com.br. ",
            ),
            h(),
            f(59, "h2"),
            p(
              60,
              "Privacidade de dados dos usu\xE1rios, spam e responsabilidade por fraudes",
            ),
            h(),
            f(61, "p"),
            p(
              62,
              " A Lala Store Vip zela pela privacidade dos dados de seus usu\xE1rios, nos termos da Pol\xEDtica de Privacidade e Seguran\xE7a dispon\xEDvel em ",
            ),
            f(63, "a", 5),
            p(64, " https://lalastorevip.com.br"),
            h(),
            p(
              65,
              " e veda a utiliza\xE7\xE3o dos seus sites, plataformas e aplica\xE7\xF5es de Internet para o envio de mensagens n\xE3o solicitadas de qualquer natureza, via correio eletr\xF4nico. ",
            ),
            h(),
            f(66, "p"),
            p(
              67,
              " Contudo, o usu\xE1rio deve ter ci\xEAncia de que diversos fraudadores tentam se valer de marcas famosas para obter informa\xE7\xF5es pessoais como senhas e dados de cart\xF5es de cr\xE9dito. ",
            ),
            h(),
            f(68, "p"),
            p(
              69,
              " A Lala Store Vip nunca ir\xE1 solicitar sua senha, nome de usu\xE1rio, dados de cart\xE3o de cr\xE9dito ou outras informa\xE7\xF5es pessoais atrav\xE9s de e-mail ou contato telef\xF4nico. ",
            ),
            h(),
            f(70, "p"),
            p(
              71,
              " Caso voc\xEA receba qualquer e-mail n\xE3o solicitado ou potencialmente invasivo em nome da Lala Store Vip, colabore enviando den\xFAncia para contato@lalastorevip.com.br. ",
            ),
            h(),
            f(72, "h2"),
            p(73, "Propriedade intelectual"),
            h(),
            f(74, "p"),
            p(
              75,
              " Os conte\xFAdos acessados mediante os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip, incluindo, sem limita\xE7\xE3o, textos em geral, apresenta\xE7\xF5es, tabelas, bases de dados, fotografias, ilustra\xE7\xF5es, gr\xE1ficos, v\xEDdeos, softwares ou quaisquer outros tipos de obras intelectuais, bem como as informa\xE7\xF5es e os dados em geral obtidos atrav\xE9s dos seus servi\xE7os, plataformas e funcionalidades, s\xE3o protegidos por direitos de propriedade intelectual, como direitos autorais, marcas, desenhos industriais, patentes, dentre outros. ",
            ),
            h(),
            f(76, "p"),
            p(
              77,
              " O acesso aos conte\xFAdos atrav\xE9s dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip n\xE3o implica em qualquer cess\xE3o de direitos ou licen\xE7a adicional ao mero uso no contexto dos respectivos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip. ",
            ),
            h(),
            f(78, "p"),
            p(
              79,
              " Sempre que os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip oferecerem meios diretos de compartilhamento dos seus conte\xFAdos, mediante ferramentas ou \xEDcones de redes sociais ou de outros sites, plataformas ou aplica\xE7\xF5es de Internet, fica autorizado o compartilhamento desses conte\xFAdos, de acordo com os termos de uso de cada ferramenta, condicionado \xE0 devida indica\xE7\xE3o de proced\xEAncia do conte\xFAdo e desde que o compartilhamento n\xE3o tenha finalidade comercial e n\xE3o concorra com os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip. ",
            ),
            h(),
            f(80, "p"),
            p(
              81,
              "Em quaisquer outros casos, salvo mediante permiss\xE3o expressa, \xE9 vedado:",
            ),
            h(),
            f(82, "ul")(83, "li"),
            p(
              84,
              " Realizar reprodu\xE7\xF5es adicionais ao mero acesso \xE0s obras intelectuais, aos conte\xFAdos e \xE0s informa\xE7\xF5es disponibilizados nos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip. ",
            ),
            h(),
            f(85, "li"),
            p(
              86,
              " Transmitir, distribuir, divulgar ou de qualquer forma comunicar as obras intelectuais, os conte\xFAdos e as informa\xE7\xF5es disponibilizados nos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip a terceiros. ",
            ),
            h(),
            f(87, "li"),
            p(
              88,
              " Utilizar artif\xEDcios t\xE9cnicos para quebra de senhas ou da codifica\xE7\xE3o dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip, para acesso e interpreta\xE7\xE3o do seu c\xF3digo-fonte, bem como para tradu\xE7\xE3o para diversa linguagem computacional. ",
            ),
            h(),
            f(89, "li"),
            p(
              90,
              " Realizar transmiss\xE3o eletr\xF4nica dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip ou de seus conte\xFAdos de um computador para outro atrav\xE9s de rede, n\xE3o se incluindo nessa restri\xE7\xE3o a mera utiliza\xE7\xE3o dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip em rede. ",
            ),
            h(),
            f(91, "li"),
            p(
              92,
              " Permitir o uso de plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip por terceiros ou por qualquer outra pessoa diversa daquela originalmente autorizada ou licenciada. ",
            ),
            h()(),
            f(93, "h2"),
            p(94, "Conex\xF5es e links a outros sites"),
            h(),
            f(95, "p"),
            p(
              96,
              " Os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip podem conter conex\xF5es e links para outros sites na Internet. A disponibiliza\xE7\xE3o desses links tem como finalidade facilitar a busca de informa\xE7\xF5es dispon\xEDveis na Internet, n\xE3o existindo qualquer tipo de vincula\xE7\xE3o ou associa\xE7\xE3o entre a Lala Store Vip e os propriet\xE1rios das p\xE1ginas externas. ",
            ),
            h(),
            f(97, "p"),
            p(
              98,
              " A Lala Store Vip n\xE3o avalia previamente, nem controla ou aprova, os servi\xE7os, informa\xE7\xF5es, dados, arquivos, produtos e qualquer tipo de material existente nessas p\xE1ginas externas, nem assume qualquer tipo de responsabilidade pelos danos, preju\xEDzos ou lucros cessantes de qualquer tipo que possam decorrer da qualidade, utilidade, disponibilidade, confiabilidade e legalidade dos servi\xE7os, informa\xE7\xF5es, dados, arquivos, produtos ou qualquer tipo de material existente nas p\xE1ginas externas. ",
            ),
            h(),
            f(99, "h2"),
            p(
              100,
              "Informa\xE7\xF5es sobre produtos, caracter\xEDsticas t\xE9cnicas e orienta\xE7\xF5es de uso",
            ),
            h(),
            f(101, "p"),
            p(
              102,
              " As informa\xE7\xF5es e caracter\xEDsticas t\xE9cnicas sobre os produtos comercializados nos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip n\xE3o induzem a dispensa de contrata\xE7\xE3o de suporte t\xE9cnico competente e habilitado, quando necess\xE1rio. ",
            ),
            h(),
            f(103, "p"),
            p(
              104,
              " Os produtos anunciados nos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip podem apresentar pequenas diferen\xE7as em rela\xE7\xE3o \xE0s imagens visualizadas na sua tela. Monitores e telas apresentam diferentes calibragens de cor, podendo tamb\xE9m causar diferen\xE7as nas tonalidades das cores, se comparadas com a pe\xE7a f\xEDsica. ",
            ),
            h(),
            f(105, "h2"),
            p(
              106,
              "Servi\xE7os prestados por terceiros, v\xEDrus, requisitos de seguran\xE7a e atualiza\xE7\xE3o",
            ),
            h(),
            f(107, "p"),
            p(
              108,
              " Algumas opera\xE7\xF5es financeiras realizadas nos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip s\xE3o conclu\xEDdas em sites, plataformas ou aplica\xE7\xF5es de Internet de terceiros, inclusive para assegurar a seguran\xE7a dos seus dados financeiros. ",
            ),
            h(),
            f(109, "p"),
            p(
              110,
              " Nesses casos, a Lala Store Vip exime-se de responsabilidade pelos danos, preju\xEDzos ou lucros cessantes de qualquer natureza que possam advir dos servi\xE7os prestados por terceiros ou no ambiente de seus sites, plataformas e aplica\xE7\xF5es de Internet. ",
            ),
            h(),
            f(111, "p"),
            p(
              112,
              " A Lala Store Vip exime-se de responsabilidade pelos danos, preju\xEDzos ou lucros cessantes de qualquer natureza que possam advir em decorr\xEAncia da exist\xEAncia de v\xEDrus ou de outros elementos nocivos no computador, smartphone ou tablet utilizado para acessar os seus sites, plataformas e aplica\xE7\xF5es de Internet, ou ainda nos sites, plataformas e aplica\xE7\xF5es de Internet de terceiros. ",
            ),
            h(),
            f(113, "p"),
            p(
              114,
              " Voc\xEA \xE9 o respons\xE1vel exclusivo por manter o seu computador, smartphone ou tablet livre de v\xEDrus e atualizado com a mais recente vers\xE3o do sistema operacional e dos softwares utilizados para acessar os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip, bem como por eventuais preju\xEDzos decorrentes do n\xE3o atendimento dessas obriga\xE7\xF5es ou das melhores pr\xE1ticas de seguran\xE7a no acesso \xE0 Internet. ",
            ),
            h(),
            f(115, "h2"),
            p(116, "Prazo e altera\xE7\xF5es"),
            h(),
            f(117, "p"),
            p(
              118,
              " O funcionamento dos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip se d\xE1 por prazo indeterminado. ",
            ),
            h(),
            f(119, "p"),
            p(
              120,
              " Os sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip, no todo ou em cada uma das suas se\xE7\xF5es, podem ser encerrados, suspensos ou interrompidos unilateralmente pela Lala Store Vip, a qualquer momento e sem necessidade de pr\xE9vio aviso. ",
            ),
            h(),
            f(121, "p"),
            p(
              122,
              " Os presentes Termos de Uso tamb\xE9m podem ser alterados a qualquer tempo. As altera\xE7\xF5es destes Termos de Uso ser\xE3o informadas com destaque nos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip. ",
            ),
            h(),
            f(123, "h2"),
            p(124, "Lei aplic\xE1vel e foro competente"),
            h(),
            f(125, "p"),
            p(
              126,
              " Na interpreta\xE7\xE3o da presente Pol\xEDtica de Privacidade e Seguran\xE7a, aplica-se a legisla\xE7\xE3o brasileira. Quaisquer lit\xEDgios relacionados a esta Pol\xEDtica de Privacidade e Seguran\xE7a ser\xE3o da compet\xEAncia exclusiva do Foro Central de S\xE3o Paulo, SP, Brasil. ",
            ),
            h(),
            f(127, "p"),
            p(
              128,
              " Todos os conte\xFAdos e informa\xE7\xF5es contidos nos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip t\xEAm prote\xE7\xE3o assegurada pelas leis que regulamentam direitos autorais, marcas e outros sinais distintivos. N\xE3o \xE9 permitida a reprodu\xE7\xE3o total ou parcial dos conte\xFAdos e informa\xE7\xF5es contidas nos sites, plataformas e aplica\xE7\xF5es de Internet da Lala Store Vip. ",
            ),
            h()()());
        },
        styles: [
          ".policy-page[_ngcontent-%COMP%]{background:#fff;color:#222;min-height:70vh}.breadcrumb[_ngcontent-%COMP%]{color:#777;font-size:.9rem}.breadcrumb-link[_ngcontent-%COMP%]{background:none;border:0;color:#4a035f;cursor:pointer;font:inherit;padding:0;text-decoration:none}.breadcrumb-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.policy-content[_ngcontent-%COMP%]{margin:0 auto;max-width:900px;padding:50px 5%}.main-title[_ngcontent-%COMP%]{color:#4a035f;font-size:1.6rem;padding:40px 0 20px;text-align:center}.policy-content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:#4a035f;font-size:1.15rem;margin:32px 0 12px;text-transform:uppercase}.policy-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .policy-content[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{color:#444;font-size:1rem;line-height:1.8;text-align:left}.policy-content[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{margin:12px 0 0;padding-left:24px}.policy-content[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{text-decoration:underline}",
        ],
      });
    }
  }
  return e;
})();
var av = (() => {
  class e {
    constructor(t, r) {
      ((this.location = t), (this.router = r));
    }
    goToPreviousPage() {
      if (window.history.length > 1) {
        this.location.back();
        return;
      }
      this.router.navigateByUrl("/");
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(pe), E(ve));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-perguntas"]],
        standalone: !0,
        features: [ie],
        decls: 27,
        vars: 0,
        consts: [
          [1, "policy-page"],
          [1, "policy-content"],
          [1, "breadcrumb"],
          ["type", "button", 1, "breadcrumb-link", 3, "click"],
          [1, "main-title"],
          [1, "faq-list"],
          [1, "faq-item"],
          ["routerLink", "/frete"],
        ],
        template: function (r, i) {
          r & 1 &&
            (f(0, "main", 0)(1, "section", 1)(2, "p", 2)(3, "button", 3),
            S("click", function () {
              return i.goToPreviousPage();
            }),
            p(4, " Voltar "),
            h(),
            p(5, " > Perguntas Frequentes "),
            h(),
            f(6, "h1", 4),
            p(7, "Perguntas Frequentes"),
            h(),
            f(8, "div", 5)(9, "article", 6)(10, "h2"),
            p(11, "Como funciona o Grupo VIP?"),
            h(),
            f(12, "p"),
            p(
              13,
              " O Grupo VIP recebe clientes que buscam saber de ofertas, promo\xE7\xF5es e avisos antecipados sobre lan\xE7amento de cat\xE1logos, pe\xE7as e atualiza\xE7\xF5es da loja. ",
            ),
            h()(),
            f(14, "article", 6)(15, "h2"),
            p(16, "Qual \xE9 a minha garantia?"),
            h(),
            f(17, "p"),
            p(
              18,
              " As informa\xE7\xF5es sobre garantia, envio, prazos e responsabilidades est\xE3o dispon\xEDveis na nossa ",
            ),
            f(19, "a", 7),
            p(20, "Pol\xEDtica de Frete"),
            h(),
            p(21, ". "),
            h()(),
            f(22, "article", 6)(23, "h2"),
            p(24, "Por que confiar na Lala Store?"),
            h(),
            f(25, "p"),
            p(
              26,
              " A Lala Store trabalha com curadoria de pe\xE7as selecionadas, atendimento personalizado e comunica\xE7\xE3o direta com as clientes. Nosso objetivo \xE9 oferecer uma experi\xEAncia de compra segura, transparente e cuidadosa, desde a escolha das pe\xE7as at\xE9 o suporte ap\xF3s a compra. ",
            ),
            h()()()()());
        },
        styles: [
          ".policy-page[_ngcontent-%COMP%]{background:#fff;color:#222;min-height:70vh}.policy-content[_ngcontent-%COMP%]{margin:0 auto;max-width:900px;padding:50px 5%}.breadcrumb[_ngcontent-%COMP%]{color:#777;font-size:1.1rem;margin-bottom:1.5rem}.breadcrumb-link[_ngcontent-%COMP%]{background:none;border:0;color:#4a035f;cursor:pointer;font:inherit;padding:0;text-decoration:none}.breadcrumb-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.main-title[_ngcontent-%COMP%]{color:#4a035f;font-size:1.6rem;padding:30px 0 40px;text-align:center}.faq-list[_ngcontent-%COMP%]{display:grid;gap:2rem}.faq-item[_ngcontent-%COMP%]{border-bottom:1px solid rgba(74,3,95,.16);padding-bottom:1.8rem}.faq-item[_ngcontent-%COMP%]:last-child{border-bottom:0}.faq-item[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:#4a035f;font-size:1.15rem;margin:0 0 12px;text-transform:uppercase}.faq-item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#444;font-size:1rem;line-height:1.8;margin:0;text-align:left}.faq-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:#4a035f;font-weight:600;text-decoration:none}.faq-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{text-decoration:underline}@media (max-width: 600px){.policy-content[_ngcontent-%COMP%]{padding:40px 6%}.main-title[_ngcontent-%COMP%]{font-size:1.45rem}.faq-item[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:1.05rem}.faq-item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:.96rem}}",
        ],
      });
    }
  }
  return e;
})();
var cv = (() => {
  class e {
    constructor(t, r) {
      ((this.location = t), (this.router = r));
    }
    goToPreviousPage() {
      if (window.history.length > 1) {
        this.location.back();
        return;
      }
      this.router.navigateByUrl("/");
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(pe), E(ve));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-sobre"]],
        standalone: !0,
        features: [ie],
        decls: 13,
        vars: 0,
        consts: [
          [1, "policy-page"],
          [1, "policy-content"],
          [1, "breadcrumb"],
          ["type", "button", 1, "breadcrumb-link", 3, "click"],
          [1, "main-title"],
        ],
        template: function (r, i) {
          r & 1 &&
            (f(0, "main", 0)(1, "section", 1)(2, "p", 2)(3, "button", 3),
            S("click", function () {
              return i.goToPreviousPage();
            }),
            p(4, " Voltar "),
            h(),
            p(5, " > Sobre "),
            h(),
            f(6, "h1", 4),
            p(7, "Sobre a Lala Store"),
            h(),
            f(8, "p"),
            p(
              9,
              " Caso ainda haja d\xFAvidas nos contate atrav\xE9s do n\xFAmero de WhatsApp:",
            ),
            f(10, "strong"),
            L(11, "br"),
            p(12, "11 97623-4592"),
            h()()()());
        },
        styles: [
          ".breadcrumb-link[_ngcontent-%COMP%]{background:none;border:0;color:#4a035f;cursor:pointer;font:inherit;padding:0;text-decoration:none}.breadcrumb-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.policy-page[_ngcontent-%COMP%]{background:#fff;color:#222;min-height:70vh}.policy-content[_ngcontent-%COMP%]{margin:0 auto;max-width:900px;padding:50px 5%}.main-title[_ngcontent-%COMP%]{font-size:1.6rem;color:#4a035f;text-align:center;padding:40px 0 20px}.policy-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#444;font-size:1.1rem;line-height:1.8}",
        ],
      });
    }
  }
  return e;
})();
var lv = [
  { path: "", component: xy, title: "Lala Store VIP" },
  { path: "catalogo/:brand/:catalog", component: Jy, title: "Lala Store VIP" },
  { path: "produto/:id", component: ev, title: "Lala Store VIP" },
  { path: "carrinho", component: nv, title: "Lala Store VIP" },
  { path: "troca-devolucao", component: rv, title: "Lala Store VIP" },
  { path: "termosuso", component: sv, title: "Lala Store VIP" },
  { path: "frete", component: iv, title: "Lala Store VIP" },
  { path: "pagamento", component: ov, title: "Lala Store VIP" },
  { path: "perguntas", component: av, title: "Lala Store VIP" },
  { path: "sobre", component: cv, title: "Lala Store VIP" },
  { path: "**", redirectTo: "" },
];
Wg(wy);
var uv = {
  providers: [
    z0(
      lv,
      G0({ scrollPositionRestoration: "top", anchorScrolling: "enabled" }),
      W0(),
    ),
    Dy(),
    { provide: Yr, useValue: "pt-BR" },
  ],
};
var jx = (e) => ({ open: e }),
  lc = (e) => ({ active: e }),
  dv = (e, n) => ["/catalogo", e, n],
  Bx = (e) => ["/produto", e];
function $x(e, n) {
  if ((e & 1 && (f(0, "li")(1, "a", 43), p(2), h()()), e & 2)) {
    let t = n.$implicit,
      r = N(2).$implicit;
    (v(), w("routerLink", Hi(2, dv, r.name, t)), v(), ce(" ", t, " "));
  }
}
function Hx(e, n) {
  if ((e & 1 && (f(0, "ul", 41), K(1, $x, 3, 5, "li", 42), h()), e & 2)) {
    let t = N().$implicit;
    (v(), w("ngForOf", t.catalogs));
  }
}
function Ux(e, n) {
  if (
    (e & 1 &&
      (f(0, "li", 39)(1, "span"), p(2), h(), K(3, Hx, 2, 1, "ul", 40), h()),
    e & 2)
  ) {
    let t = n.$implicit;
    (v(2), we(t.name), v(), w("ngIf", t.catalogs.length > 0));
  }
}
function zx(e, n) {
  if ((e & 1 && (f(0, "span", 44), p(1), h()), e & 2)) {
    let t = N();
    (v(), ce(" ", t.cartService.totalItems, " "));
  }
}
function qx(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "a", 49),
      S("click", function () {
        ne(t);
        let i = N(2);
        return re(i.closeSearch());
      }),
      L(1, "img", 50),
      f(2, "div", 51)(3, "strong"),
      p(4),
      h(),
      f(5, "span"),
      p(6),
      h(),
      f(7, "small"),
      p(8),
      h()()());
  }
  if (e & 2) {
    let t = n.$implicit;
    (w("routerLink", ue(7, Bx, t.id)),
      v(),
      w("src", t.images[0], Ze)("alt", t.name),
      v(3),
      we(t.name),
      v(2),
      _n("", t.brand, " \xB7 ", t.catalog, ""),
      v(2),
      ce("C\xF3d. ", t.code, ""));
  }
}
function Gx(e, n) {
  e & 1 && (f(0, "p", 52), p(1, "Nenhum produto encontrado."), h());
}
function Wx(e, n) {
  if (
    (e & 1 &&
      (f(0, "div", 45)(1, "div", 46),
      K(2, qx, 9, 9, "a", 47)(3, Gx, 2, 0, "p", 48),
      h()()),
    e & 2)
  ) {
    let t = N();
    (v(2),
      w("ngForOf", t.searchResults),
      v(),
      w("ngIf", t.searchResults.length === 0));
  }
}
function Kx(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "button", 53),
      S("click", function () {
        ne(t);
        let i = N();
        return re(i.closeMobileMenu());
      }),
      h());
  }
}
function Qx(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "li")(1, "a", 55),
      S("click", function () {
        ne(t);
        let i = N(3);
        return re(i.closeMobileMenu());
      }),
      p(2),
      h()());
  }
  if (e & 2) {
    let t = n.$implicit,
      r = N(2).$implicit;
    (v(), w("routerLink", Hi(2, dv, r.name, t)), v(), ce(" ", t, " "));
  }
}
function Zx(e, n) {
  if ((e & 1 && (f(0, "ul", 32), K(1, Qx, 3, 5, "li", 42), h()), e & 2)) {
    let t = N().$implicit;
    (v(), w("ngForOf", t.catalogs));
  }
}
function Yx(e, n) {
  if (e & 1) {
    let t = De();
    (f(0, "li", 30)(1, "button", 31),
      S("click", function () {
        let i = ne(t).$implicit,
          o = N();
        return re(o.toggleSubmenu(i.name));
      }),
      p(2),
      h(),
      K(3, Zx, 2, 1, "ul", 54),
      h());
  }
  if (e & 2) {
    let t = n.$implicit,
      r = N();
    (w("ngClass", ue(3, lc, r.openSubmenu === t.name)),
      v(2),
      ce(" ", t.name, " "),
      v(),
      w("ngIf", t.catalogs.length > 0));
  }
}
var fv = (() => {
  class e {
    constructor(t, r) {
      ((this.cartService = t),
        (this.catalogService = r),
        (this.isMobileMenuOpen = !1),
        (this.openSubmenu = null),
        (this.brands = []),
        (this.isSearchOpen = !1),
        (this.searchTerm = ""),
        (this.searchResults = []),
        (this.products = fi));
    }
    ngOnInit() {
      this.catalogSubscription = this.catalogService.state$.subscribe((t) => {
        this.brands = this.groupCatalogsByBrand(t.brands, t.catalogs);
      });
    }
    ngOnDestroy() {
      this.catalogSubscription?.unsubscribe();
    }
    toggleSearch(t) {
      (t?.stopPropagation(),
        (this.isSearchOpen = !this.isSearchOpen),
        this.isSearchOpen || this.clearSearch());
    }
    onSearch() {
      let t = this.normalize(this.searchTerm);
      if (!t) {
        this.searchResults = [];
        return;
      }
      this.searchResults = this.products
        .filter((r) =>
          [r.name, r.code, r.brand, r.catalog, r.category]
            .filter(Boolean)
            .map((o) => this.normalize(String(o)))
            .some((o) => o.includes(t)),
        )
        .slice(0, 10);
    }
    clearSearch() {
      ((this.searchTerm = ""), (this.searchResults = []));
    }
    closeSearch() {
      ((this.isSearchOpen = !1), this.clearSearch());
    }
    toggleMobileMenu(t) {
      (t?.stopPropagation(), (this.isMobileMenuOpen = !this.isMobileMenuOpen));
    }
    closeMobileMenu() {
      ((this.isMobileMenuOpen = !1), (this.openSubmenu = null));
    }
    toggleSubmenu(t) {
      this.openSubmenu = this.openSubmenu === t ? null : t;
    }
    groupCatalogsByBrand(t, r) {
      return t
        .map((i) => ({
          name: i,
          catalogs: r
            .filter((o) => this.normalize(o.brand) === this.normalize(i))
            .map((o) => o.catalog)
            .sort((o, s) =>
              o.localeCompare(s, "pt-BR", { sensitivity: "base" }),
            ),
        }))
        .sort((i, o) =>
          i.name.localeCompare(o.name, "pt-BR", { sensitivity: "base" }),
        );
    }
    normalize(t) {
      return t
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)(E(vi), E(Xa));
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-header"]],
        standalone: !0,
        features: [ie],
        decls: 61,
        vars: 18,
        consts: [
          [1, "site-header"],
          [1, "header-container"],
          [
            "routerLink",
            "/",
            "aria-label",
            "Ir para a p\xE1gina inicial",
            1,
            "logo",
            3,
            "click",
          ],
          [
            "src",
            "assets/index/logo.jpeg",
            "alt",
            "Lala Store VIP",
            "id",
            "logo-img",
          ],
          ["aria-label", "Menu principal", 1, "desktop-menu"],
          ["class", "dropdown", 4, "ngFor", "ngForOf"],
          [1, "header-actions"],
          [1, "search-wrapper"],
          [
            "type",
            "button",
            "aria-label",
            "Pesquisar produtos",
            "title",
            "Pesquisar",
            1,
            "search-btn",
            3,
            "click",
          ],
          [
            "width",
            "25",
            "height",
            "25",
            "viewBox",
            "0 0 24 24",
            "fill",
            "none",
            "aria-hidden",
            "true",
            1,
            "search-icon",
          ],
          [
            "cx",
            "11",
            "cy",
            "11",
            "r",
            "7",
            "stroke",
            "currentColor",
            "stroke-width",
            "1.7",
          ],
          [
            "d",
            "M20 20L16.2 16.2",
            "stroke",
            "currentColor",
            "stroke-width",
            "1.7",
            "stroke-linecap",
            "round",
          ],
          [
            "type",
            "button",
            "aria-label",
            "Abrir menu",
            1,
            "hamburger",
            3,
            "click",
          ],
          [
            "routerLink",
            "/carrinho",
            "aria-label",
            "Abrir sacola",
            "title",
            "Sacola",
            1,
            "cart-btn",
            3,
            "click",
          ],
          [
            "width",
            "26",
            "height",
            "26",
            "viewBox",
            "0 0 24 24",
            "fill",
            "none",
            "aria-hidden",
            "true",
            1,
            "cart-icon",
          ],
          [
            "d",
            "M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z",
            "stroke",
            "currentColor",
            "stroke-width",
            "1.7",
          ],
          [
            "d",
            "M17 22C17.5523 22 18 21.5523 18 21C18 20.4477 17.5523 20 17 20C16.4477 20 16 20.4477 16 21C16 21.5523 16.4477 22 17 22Z",
            "stroke",
            "currentColor",
            "stroke-width",
            "1.7",
          ],
          [
            "d",
            "M3 3H6L8.5 17H19L21 7H7",
            "stroke",
            "currentColor",
            "stroke-width",
            "1.7",
            "stroke-linecap",
            "round",
            "stroke-linejoin",
            "round",
          ],
          ["class", "cart-count", 4, "ngIf"],
          [1, "search-overlay", 3, "click", "ngClass"],
          [1, "search-overlay-inner"],
          [1, "search-field"],
          [
            "width",
            "22",
            "height",
            "22",
            "viewBox",
            "0 0 24 24",
            "fill",
            "none",
            "aria-hidden",
            "true",
          ],
          [
            "type",
            "search",
            "placeholder",
            "Buscar por produto, c\xF3digo, marca...",
            "aria-label",
            "Buscar produtos",
            3,
            "ngModelChange",
            "input",
            "ngModel",
          ],
          [
            "type",
            "button",
            "aria-label",
            "Fechar pesquisa",
            1,
            "search-close",
            3,
            "click",
          ],
          ["class", "search-results-bar", 4, "ngIf"],
          [
            "class",
            "mobile-backdrop",
            "type",
            "button",
            "aria-label",
            "Fechar menu",
            3,
            "click",
            4,
            "ngIf",
          ],
          [
            "aria-label",
            "Menu mobile",
            1,
            "mobile-menu",
            3,
            "click",
            "ngClass",
          ],
          [1, "menu-list"],
          [
            "class",
            "menu-item has-submenu",
            3,
            "ngClass",
            4,
            "ngFor",
            "ngForOf",
          ],
          [1, "menu-item", "has-submenu", 3, "ngClass"],
          ["type", "button", 1, "menu-link", 3, "click"],
          [1, "submenu"],
          ["routerLink", "/sobre", 1, "menu-link", 3, "click"],
          ["routerLink", "/perguntas", 1, "menu-link", 3, "click"],
          ["routerLink", "/frete", 1, "menu-link", 3, "click"],
          ["routerLink", "/pagamento", 1, "menu-link", 3, "click"],
          ["routerLink", "/troca-devolucao", 1, "menu-link", 3, "click"],
          ["routerLink", "/termosuso", 1, "menu-link", 3, "click"],
          [1, "dropdown"],
          ["class", "dropdown-menu", 4, "ngIf"],
          [1, "dropdown-menu"],
          [4, "ngFor", "ngForOf"],
          ["routerLinkActive", "active-link", 3, "routerLink"],
          [1, "cart-count"],
          [1, "search-results-bar"],
          [1, "search-results"],
          [
            "class",
            "search-result",
            3,
            "routerLink",
            "click",
            4,
            "ngFor",
            "ngForOf",
          ],
          ["class", "search-empty", 4, "ngIf"],
          [1, "search-result", 3, "click", "routerLink"],
          [3, "src", "alt"],
          [1, "search-result-info"],
          [1, "search-empty"],
          [
            "type",
            "button",
            "aria-label",
            "Fechar menu",
            1,
            "mobile-backdrop",
            3,
            "click",
          ],
          ["class", "submenu", 4, "ngIf"],
          [3, "click", "routerLink"],
        ],
        template: function (r, i) {
          (r & 1 &&
            (f(0, "header", 0)(1, "div", 1)(2, "a", 2),
            S("click", function () {
              return i.closeMobileMenu();
            }),
            L(3, "img", 3),
            h(),
            f(4, "nav", 4)(5, "ul"),
            K(6, Ux, 4, 2, "li", 5),
            h()(),
            f(7, "div", 6)(8, "div", 7)(9, "button", 8),
            S("click", function (s) {
              return i.toggleSearch(s);
            }),
            $r(),
            f(10, "svg", 9),
            L(11, "circle", 10)(12, "path", 11),
            h()()(),
            Hr(),
            f(13, "button", 12),
            S("click", function (s) {
              return i.toggleMobileMenu(s);
            }),
            L(14, "span"),
            h(),
            f(15, "a", 13),
            S("click", function () {
              return i.closeMobileMenu();
            }),
            $r(),
            f(16, "svg", 14),
            L(17, "path", 15)(18, "path", 16)(19, "path", 17),
            h(),
            K(20, zx, 2, 1, "span", 18),
            h()()(),
            Hr(),
            f(21, "div", 19),
            S("click", function (s) {
              return s.stopPropagation();
            }),
            f(22, "div", 20)(23, "div", 21),
            $r(),
            f(24, "svg", 22),
            L(25, "circle", 10)(26, "path", 11),
            h(),
            Hr(),
            f(27, "input", 23),
            Qr("ngModelChange", function (s) {
              return (Bi(i.searchTerm, s) || (i.searchTerm = s), s);
            }),
            S("input", function () {
              return i.onSearch();
            }),
            h(),
            f(28, "button", 24),
            S("click", function () {
              return i.closeSearch();
            }),
            p(29, "\xD7"),
            h()()(),
            K(30, Wx, 4, 2, "div", 25),
            h(),
            K(31, Kx, 1, 0, "button", 26),
            f(32, "nav", 27),
            S("click", function (s) {
              return s.stopPropagation();
            }),
            f(33, "ul", 28),
            K(34, Yx, 4, 5, "li", 29),
            f(35, "li", 30)(36, "button", 31),
            S("click", function () {
              return i.toggleSubmenu("Sobre");
            }),
            p(37, " Sobre "),
            h(),
            f(38, "ul", 32)(39, "li")(40, "a", 33),
            S("click", function () {
              return i.closeMobileMenu();
            }),
            p(41, "Sobre a Lala Store"),
            h()(),
            f(42, "li")(43, "a", 34),
            S("click", function () {
              return i.closeMobileMenu();
            }),
            p(44, "Perguntas Frequentes"),
            h()()()(),
            f(45, "li", 30)(46, "button", 31),
            S("click", function () {
              return i.toggleSubmenu("Pol\xEDtica");
            }),
            p(47, " Pol\xEDtica "),
            h(),
            f(48, "ul", 32)(49, "li")(50, "a", 35),
            S("click", function () {
              return i.closeMobileMenu();
            }),
            p(51, "Entrega e Frete"),
            h()(),
            f(52, "li")(53, "a", 36),
            S("click", function () {
              return i.closeMobileMenu();
            }),
            p(54, "Pagamento"),
            h()(),
            f(55, "li")(56, "a", 37),
            S("click", function () {
              return i.closeMobileMenu();
            }),
            p(57, "Trocas e Devolu\xE7\xF5es"),
            h()(),
            f(58, "li")(59, "a", 38),
            S("click", function () {
              return i.closeMobileMenu();
            }),
            p(60, "Termos de Uso"),
            h()()()()()()()),
            r & 2 &&
              (v(6),
              w("ngForOf", i.brands),
              v(14),
              w("ngIf", i.cartService.totalItems > 0),
              v(),
              w("ngClass", ue(10, jx, i.isSearchOpen)),
              v(6),
              Kr("ngModel", i.searchTerm),
              v(3),
              w("ngIf", i.searchTerm.trim()),
              v(),
              w("ngIf", i.isMobileMenuOpen),
              v(),
              w("ngClass", ue(12, lc, i.isMobileMenuOpen)),
              v(2),
              w("ngForOf", i.brands),
              v(),
              w("ngClass", ue(14, lc, i.openSubmenu === "Sobre")),
              v(10),
              w("ngClass", ue(16, lc, i.openSubmenu === "Pol\xEDtica"))));
        },
        dependencies: [ze, H0, Jr, Tt, At, cc, yi, oc, wo],
        styles: [
          '.site-header[_ngcontent-%COMP%]{background-color:#4a035f;box-shadow:0 2px 10px #00000026;height:78px;position:sticky;top:0;z-index:1000}.header-container[_ngcontent-%COMP%]{align-items:center;display:flex;height:100%;justify-content:space-between;margin:0 auto;max-width:1400px;padding:0 5%}.logo[_ngcontent-%COMP%]{align-items:center;display:flex;text-decoration:none}.logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{height:45px;margin-top:6px;object-fit:contain;width:auto}.desktop-menu[_ngcontent-%COMP%]{align-items:center;display:flex}.desktop-menu[_ngcontent-%COMP%] > ul[_ngcontent-%COMP%]{align-items:center;display:flex;gap:40px;list-style:none;margin:0;padding:0}.desktop-menu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .desktop-menu[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#f7e9cf;cursor:pointer;font-size:15px;font-weight:500;letter-spacing:.3px;position:relative;text-decoration:none;transition:.3s}.dropdown[_ngcontent-%COMP%]{position:relative}.dropdown-menu[_ngcontent-%COMP%]{background:#4a035f;border-radius:8px;box-shadow:0 10px 25px #00000059;display:none;flex-direction:column;left:50%;list-style:none;margin-top:0;min-width:220px;opacity:0;padding:6px 0;position:absolute;top:calc(100% - 1px);transform:translate(-50%);transition:.3s;visibility:hidden}.dropdown[_ngcontent-%COMP%]:hover   .dropdown-menu[_ngcontent-%COMP%]{display:flex;opacity:1;visibility:visible}.dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{width:100%}.dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:#f7e9cf;display:block;font-size:14px;padding:6px 20px;text-decoration:none;width:100%}.dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a.active-link[_ngcontent-%COMP%]{background:#f7e9cf26}.header-actions[_ngcontent-%COMP%]{align-items:center;display:flex;gap:12px;padding:5%}.cart-btn[_ngcontent-%COMP%]{align-items:center;background:none;border:none;cursor:pointer;display:flex;justify-content:center;padding:8px;position:relative;text-decoration:none;transition:all .3s ease}.cart-icon[_ngcontent-%COMP%]{color:#f7e9cf;stroke-width:1.7;transition:all .3s ease}.cart-count[_ngcontent-%COMP%]{align-items:center;background:#f7e9cf;border-radius:50%;color:#4a035f;display:inline-flex;font-size:.72rem;font-weight:700;justify-content:center;position:absolute;right:-2px;top:-2px;width:17px}.hamburger[_ngcontent-%COMP%]{background:none;border:none;color:#f7e9cf;cursor:pointer;display:none;height:22px;position:relative;width:22px}.hamburger[_ngcontent-%COMP%]:before, .hamburger[_ngcontent-%COMP%]:after, .hamburger[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{background-color:#f7e9cf;border-radius:2px;content:"";height:2px;position:absolute;transition:all .3s ease;width:100%}.hamburger[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{top:50%;transform:translateY(-50%)}.hamburger[_ngcontent-%COMP%]:before{top:4px}.hamburger[_ngcontent-%COMP%]:after{bottom:4px}.hamburger[_ngcontent-%COMP%]:hover:before, .hamburger[_ngcontent-%COMP%]:hover:after, .hamburger[_ngcontent-%COMP%]:hover   span[_ngcontent-%COMP%]{background-color:#e5d4a8}.mobile-backdrop[_ngcontent-%COMP%]{background:#0000002e;border:0;inset:0;position:fixed;z-index:9998}.mobile-menu[_ngcontent-%COMP%]{background-color:#4a035f;box-shadow:4px 0 15px #0000004d;height:100vh;left:-100%;overflow-y:auto;padding-top:80px;position:fixed;top:0;transition:left .4s ease;width:60%;z-index:9999}.mobile-menu.active[_ngcontent-%COMP%]{left:0}.menu-list[_ngcontent-%COMP%]{list-style:none;padding:10px 0}.menu-item[_ngcontent-%COMP%]{border-bottom:1px solid rgba(247,233,207,.15)}.menu-link[_ngcontent-%COMP%]{background:transparent;border:0;color:#f7e9cf;display:block;font-size:1.1rem;font-weight:400;padding:16px 25px;position:relative;text-align:left;text-decoration:none;width:100%}.has-submenu[_ngcontent-%COMP%] > .menu-link[_ngcontent-%COMP%]{padding-right:50px}.has-submenu[_ngcontent-%COMP%] > .menu-link[_ngcontent-%COMP%]:after{content:"\\25bc";font-size:.85rem;position:absolute;right:25px;transition:transform .3s}.has-submenu.active[_ngcontent-%COMP%] > .menu-link[_ngcontent-%COMP%]:after{transform:rotate(180deg)}.submenu[_ngcontent-%COMP%]{background:#0000001f;display:none;list-style:none;padding:0}.has-submenu.active[_ngcontent-%COMP%]   .submenu[_ngcontent-%COMP%]{display:block}.submenu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:#f7e9cf;display:block;font-size:1rem;padding:14px 25px 14px 42px;text-decoration:none}.submenu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .menu-link[_ngcontent-%COMP%]:hover{background:#f7e9cf1a}@media (max-width: 992px){.desktop-menu[_ngcontent-%COMP%]{display:none!important}.hamburger[_ngcontent-%COMP%]{display:flex}}@media (max-width: 520px){.mobile-menu[_ngcontent-%COMP%]{width:76%}}.search-wrapper[_ngcontent-%COMP%]{position:relative}.search-btn[_ngcontent-%COMP%], .search-close[_ngcontent-%COMP%]{align-items:center;background:none;border:0;color:#f7e9cf;cursor:pointer;display:flex;justify-content:center}.search-btn[_ngcontent-%COMP%]{padding:8px}.search-icon[_ngcontent-%COMP%]{color:#f7e9cf;transition:transform .2s ease}.search-btn[_ngcontent-%COMP%]:hover   .search-icon[_ngcontent-%COMP%]{transform:scale(1.08)}.search-overlay[_ngcontent-%COMP%]{background:#4a035f;height:78px;left:0;opacity:0;pointer-events:none;position:absolute;top:0;transition:opacity .2s ease,visibility .2s ease;visibility:hidden;width:100%;z-index:10002}.search-overlay.open[_ngcontent-%COMP%]{opacity:1;pointer-events:auto;visibility:visible}.search-overlay-inner[_ngcontent-%COMP%]{align-items:center;clip-path:inset(0 0 0 100%);display:flex;height:100%;margin:0 auto;max-width:1400px;padding:0 5%;transition:clip-path .38s ease}.search-overlay.open[_ngcontent-%COMP%]   .search-overlay-inner[_ngcontent-%COMP%]{clip-path:inset(0 0 0 0)}.search-field[_ngcontent-%COMP%]{align-items:center;border-bottom:1px solid rgba(247,233,207,.55);color:#f7e9cf;display:flex;gap:14px;width:100%}.search-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{background:transparent;border:0;color:#f7e9cf;flex:1;font:inherit;font-size:16px;min-width:0;outline:none;padding:13px 0}.search-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder{color:#f7e9cfb8}.search-close[_ngcontent-%COMP%]{font-size:30px;line-height:1;padding:4px 0 4px 12px;transition:opacity .2s ease,transform .2s ease}.search-close[_ngcontent-%COMP%]:hover{opacity:.75;transform:scale(1.08)}.search-results-bar[_ngcontent-%COMP%]{background:#fff;box-shadow:0 8px 18px #00000024;left:0;position:absolute;top:78px;width:100%}.search-results[_ngcontent-%COMP%]{display:grid;gap:4px;margin:0 auto;max-height:430px;max-width:1400px;overflow-y:auto;padding:10px 5%}.search-result[_ngcontent-%COMP%]{align-items:center;color:#2a2a2a;display:flex;gap:12px;padding:8px 10px;text-decoration:none;transition:background .2s ease}.search-result[_ngcontent-%COMP%]:hover{background:#f7f1f9}.search-result[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{background:#f2f2f2;border-radius:6px;height:62px;object-fit:cover;width:50px}.search-result-info[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:3px;min-width:0}.search-result-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#4a035f;font-size:14px}.search-result-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .search-result-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#777;font-size:12px}.search-empty[_ngcontent-%COMP%]{color:#777;margin:0;padding:22px 10px;text-align:center}@media (max-width: 520px){.search-overlay-inner[_ngcontent-%COMP%]{padding:0 20px}.search-results[_ngcontent-%COMP%]{padding:8px 14px}.search-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{font-size:14px}}',
        ],
      });
    }
  }
  return e;
})();
var hv = (() => {
  class e {
    constructor() {
      this.currentYear = new Date().getFullYear();
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-footer"]],
        standalone: !0,
        features: [ie],
        decls: 43,
        vars: 1,
        consts: [
          [1, "footer-container"],
          [1, "footer-col"],
          ["routerLink", "/sobre"],
          ["routerLink", "/", "fragment", "catalogos"],
          ["routerLink", "/perguntas"],
          ["routerLink", "/carrinho"],
          ["routerLink", "/frete"],
          ["routerLink", "/pagamento"],
          ["routerLink", "/troca-devolucao"],
          ["routerLink", "/termosuso"],
          [
            "href",
            "https://wa.me/11976234592",
            "target",
            "_blank",
            "rel",
            "noopener",
          ],
          [
            "href",
            "https://www.instagram.com/lalastorevip?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
            1,
            "instagram-link",
          ],
          [
            "href",
            "https://mail.google.com/mail/?view=cm&fs=1&to=lalastorevip%40gmail.com",
            "target",
            "_blank",
            "rel",
            "noopener",
          ],
          [1, "footer-bottom"],
          [
            "href",
            "https://www.linkedin.com/in/gabriel-milanez-626615338/",
            "target",
            "_blank",
            "rel",
            "noopener",
            1,
            "linkedin-programador",
          ],
        ],
        template: function (r, i) {
          (r & 1 &&
            (f(0, "footer")(1, "div", 0)(2, "div", 1)(3, "h4"),
            p(4, "SOBRE"),
            h(),
            f(5, "a", 2),
            p(6, "Sobre a Lala Store"),
            h(),
            f(7, "a", 3),
            p(8, "Lojas Parceiras"),
            h(),
            f(9, "a", 4),
            p(10, "Perguntas Frequentes"),
            h()(),
            f(11, "div", 1)(12, "h4"),
            p(13, "MEUS DADOS"),
            h(),
            f(14, "a", 5),
            p(15, "Meus pedidos"),
            h()(),
            f(16, "div", 1)(17, "h4"),
            p(18, "POL\xCDTICAS"),
            h(),
            f(19, "a", 6),
            p(20, "Entrega e Frete"),
            h(),
            f(21, "a", 7),
            p(22, "Pagamento"),
            h(),
            f(23, "a", 8),
            p(24, "Trocas e Devolu\xE7\xF5es"),
            h(),
            f(25, "a", 9),
            p(26, "Termos de Uso"),
            h()(),
            f(27, "div", 1)(28, "h4"),
            p(29, "CONTATO"),
            h(),
            f(30, "a", 10),
            p(31, " Whatsapp "),
            h(),
            f(32, "a", 11),
            p(33, " Instagram "),
            h(),
            f(34, "a", 12),
            p(35, " Email "),
            h()()(),
            f(36, "div", 13)(37, "p"),
            p(38),
            h(),
            f(39, "p"),
            p(40, " Site desenvolvido por "),
            f(41, "a", 14),
            p(42, "Gabriel Milanez "),
            h()()()()),
            r & 2 &&
              (v(38),
              ce(
                "\xA9 ",
                i.currentYear,
                " Lala Store. CNPJ: 56011085000168. Todos os direitos reservados.",
              )));
        },
        dependencies: [ze],
        styles: [
          "footer[_ngcontent-%COMP%]{background-color:#222;color:#ddd;margin-top:0;padding:55px 5% 28px}.footer-container[_ngcontent-%COMP%]{display:grid;gap:45px;grid-template-columns:repeat(4,1fr);margin:0 auto;max-width:1200px}.footer-col[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:10px}.footer-col[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{color:#fff;font-size:.9rem;letter-spacing:.3px;margin-bottom:10px;text-transform:uppercase}.footer-col[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:#ddd;font-size:.92rem;font-weight:400;line-height:1.5;text-decoration:none;transition:.25s ease}.footer-col[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{color:#f7e9cf;text-decoration:underline}.footer-bottom[_ngcontent-%COMP%]{border-top:1px solid #444;color:#aaa;display:flex;flex-wrap:wrap;font-size:.88rem;gap:12px;justify-content:space-between;margin:45px auto 0;max-width:1200px;padding-top:25px}.footer-bottom[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0}.linkedin-programador[_ngcontent-%COMP%]{color:#fff;font-weight:600;text-decoration:underline}.linkedin-programador[_ngcontent-%COMP%]:hover{color:#f7e9cf}@media (max-width: 900px){.footer-container[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}.footer-bottom[_ngcontent-%COMP%]{flex-direction:column;text-align:left}}@media (max-width: 520px){footer[_ngcontent-%COMP%]{padding:45px 6% 25px}.footer-container[_ngcontent-%COMP%]{gap:35px;grid-template-columns:1fr}}",
        ],
      });
    }
  }
  return e;
})();
var pv = (() => {
  class e {
    constructor() {
      this.whatsappUrl = "https://wa.me/5511999999999";
    }
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-whatsapp-button"]],
        standalone: !0,
        features: [ie],
        decls: 2,
        vars: 0,
        consts: [
          [
            "href",
            "https://wa.me/11976234592",
            "target",
            "_blank",
            "rel",
            "noopener",
            "title",
            "Fale conosco",
            "aria-label",
            "Fale conosco pelo WhatsApp",
            1,
            "whatsapp-fixed",
          ],
          ["aria-hidden", "true", 1, "fab", "fa-whatsapp"],
        ],
        template: function (r, i) {
          r & 1 && (f(0, "a", 0), L(1, "i", 1), h());
        },
        styles: [
          ".whatsapp-fixed[_ngcontent-%COMP%]{align-items:center;background-color:#4a035f;border-radius:50%;bottom:30px;box-shadow:0 4px 15px #0003;color:#fff;display:flex;font-size:1.9rem;height:50px;justify-content:center;position:fixed;right:30px;text-decoration:none;transition:transform .3s;width:50px;z-index:9999}.whatsapp-fixed[_ngcontent-%COMP%]:hover{transform:scale(1.1)}",
        ],
      });
    }
  }
  return e;
})();
var mv = (() => {
  class e {
    static {
      this.ɵfac = function (r) {
        return new (r || e)();
      };
    }
    static {
      this.ɵcmp = te({
        type: e,
        selectors: [["app-root"]],
        standalone: !0,
        features: [ie],
        decls: 4,
        vars: 0,
        template: function (r, i) {
          r & 1 &&
            L(0, "app-header")(1, "router-outlet")(2, "app-whatsapp-button")(
              3,
              "app-footer",
            );
        },
        dependencies: [Nd, fv, hv, pv],
        encapsulation: 2,
      });
    }
  }
  return e;
})();
i0(mv, uv).catch((e) => console.error(e));
