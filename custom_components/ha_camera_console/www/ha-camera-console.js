/*! Lit license
BSD 3-Clause License

Copyright (c) 2017 Google LLC. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
this list of conditions and the following disclaimer in the documentation
and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
contributors may be used to endorse or promote products derived from
this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
// node_modules/@lit/reactive-element/css-tag.js
var f = globalThis, p = f.ShadowRoot && (f.ShadyCSS === void 0 || f.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, m = Symbol(), oe = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== m) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (p && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = oe.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && oe.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, m), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, m), s = (e, t) => {
	if (p) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = f.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, c = p ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e,
// node_modules/@lit/reactive-element/reactive-element.js
{ is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: ee, getOwnPropertySymbols: te, getPrototypeOf: ne } = Object, e = globalThis, t = e.trustedTypes, re = t ? t.emptyScript : "", n = e.reactiveElementPolyfillSupport, h = (e, t) => e, g = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? re : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, ie = (e, t) => !l(e, t), ae = {
	attribute: !0,
	type: String,
	converter: g,
	reflect: !1,
	useDefault: !1,
	hasChanged: ie
};
Symbol.metadata ??= Symbol("metadata"), e.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var _ = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ae) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? ae;
	}
	static _$Ei() {
		if (this.hasOwnProperty(h("elementProperties"))) return;
		let e = ne(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(h("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(h("properties"))) {
			let e = this.properties, t = [...ee(e), ...te(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? g : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? g : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ie)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
_.elementStyles = [], _.shadowRootOptions = { mode: "open" }, _[h("elementProperties")] = /* @__PURE__ */ new Map(), _[h("finalized")] = /* @__PURE__ */ new Map(), n?.({ ReactiveElement: _ }), (e.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var r = globalThis, se = (e) => e, v = r.trustedTypes, ce = v ? v.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, y = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, x = "?" + b, le = `<${x}>`, S = document, C = () => S.createComment(""), w = (e) => e === null || typeof e != "object" && typeof e != "function", T = Array.isArray, ue = (e) => T(e) || typeof e?.[Symbol.iterator] == "function", E = "[ 	\n\f\r]", D = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, et = />/g, O = RegExp(`>|${E}(?:([^\\s"'>=/]+)(${E}*=${E}*(?:[^
\f\r"'\`<>=]|("|')|))|$)`, "g"), tt = /'/g, nt = /"/g, rt = /^(?:script|style|textarea|title)$/i, k = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), A = Symbol.for("lit-noChange"), j = Symbol.for("lit-nothing"), it = /* @__PURE__ */ new WeakMap(), M = S.createTreeWalker(S, 129);
function at(e, t) {
	if (!T(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ce === void 0 ? t : ce.createHTML(t);
}
var ot = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = D;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === D ? c[1] === "!--" ? o = de : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = O) : (rt.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = O) : o = et : o === O ? c[0] === ">" ? (o = i ?? D, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? O : c[3] === "\"" ? nt : tt) : o === nt || o === tt ? o = O : o === de || o === et ? o = D : (o = O, i = void 0);
		let d = o === O && e[t + 1].startsWith("/>") ? " " : "";
		a += o === D ? n + le : l >= 0 ? (r.push(s), n.slice(0, l) + y + n.slice(l) + b + d) : n + b + (l === -2 ? t : d);
	}
	return [at(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, N = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ot(t, n);
		if (this.el = e.createElement(l, r), M.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = M.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(y)) {
					let t = u[o++], n = i.getAttribute(e).split(b), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ct : r[1] === "?" ? lt : r[1] === "@" ? ut : I
					}), i.removeAttribute(e);
				} else e.startsWith(b) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (rt.test(i.tagName)) {
					let e = i.textContent.split(b), t = e.length - 1;
					if (t > 0) {
						i.textContent = v ? v.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], C()), M.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], C());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === x) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(b, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += b.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = S.createElement("template");
		return n.innerHTML = e, n;
	}
};
function P(e, t, n = e, r) {
	if (t === A) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = w(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = P(e, i._$AS(e, t.values), i, r)), t;
}
var st = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? S).importNode(t, !0);
		M.currentNode = r;
		let i = M.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new F(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new dt(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = M.nextNode(), a++);
		}
		return M.currentNode = S, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, F = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = j, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = P(this, e, t), w(e) ? e === j || e == null || e === "" ? (this._$AH !== j && this._$AR(), this._$AH = j) : e !== this._$AH && e !== A && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ue(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== j && w(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = N.createElement(at(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new st(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = it.get(e.strings);
		return t === void 0 && it.set(e.strings, t = new N(e)), t;
	}
	k(t) {
		T(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(C()), this.O(C()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = se(e).nextSibling;
			se(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, I = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = j, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = j;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = P(this, e, t, 0), (a = !w(e) || e !== this._$AH && e !== A) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = P(this, r[n + o], t, o)) === A && (s = this._$AH[o]), a ||= !w(s) || s !== this._$AH[o], s === j ? e = j : e !== j && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === j ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ct = class extends I {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === j ? void 0 : e;
	}
}, lt = class extends I {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== j);
	}
}, ut = class extends I {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = P(this, e, t, 0) ?? j) === A) return;
		let n = this._$AH, r = e === j && n !== j || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== j && (n === j || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, dt = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		P(this, e);
	}
}, en = {
	M: y,
	P: b,
	A: x,
	C: 1,
	L: ot,
	R: st,
	D: ue,
	V: P,
	I: F,
	H: I,
	N: lt,
	U: ut,
	B: ct,
	F: dt
};
(0, r.litHtmlPolyfillSupport)?.(N, F), (r.litHtmlVersions ??= []).push("3.3.3");
var tn = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new F(t.insertBefore(C(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
},
// node_modules/lit-element/lit-element.js
L = globalThis, R = class extends _ {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = tn(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return A;
	}
};
R._$litElement$ = !0, R.finalized = !0, L.litElementHydrateSupport?.({ LitElement: R }), (0, L.litElementPolyfillSupport)?.({ LitElement: R }), (L.litElementVersions ??= []).push("4.2.2");
// node_modules/lit-html/directive.js
var nn = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, rn = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), an = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
},
// node_modules/lit-html/directive-helpers.js
{ I: on } = en, sn = {}, cn = (e, t = sn) => e._$AH = t,
// node_modules/lit-html/directives/keyed.js
ln = rn(class extends an {
	constructor() {
		super(...arguments), this.key = j;
	}
	render(e, t) {
		return this.key = e, t;
	}
	update(e, [t, n]) {
		return t !== this.key && (cn(e), this.key = t), n;
	}
});
// src/config.ts
function z(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function B(e, t, n) {
	if (typeof e != "string" || !RegExp(`^${t}\\.[a-z0-9_]+$`).test(e)) throw Error(`${n} must be a valid ${t} entity ID.`);
	return e;
}
function un(e) {
	if (!z(e)) throw Error("Card configuration must be an object.");
	for (let t of Object.keys(e)) if (![
		"type",
		"camera",
		"video_source",
		"name",
		"controls",
		"assume_always_on",
		"ptz",
		"media"
	].includes(t)) throw Error(`Unknown card option: ${t}.`);
	if (e.name !== void 0 && (typeof e.name != "string" || !e.name.trim())) throw Error("name must be a nonempty string.");
	let t = e.controls ?? {};
	if (e.media !== void 0 && (!z(e.media) || Object.entries(e.media).some(([e, t]) => !["snapshot", "recording"].includes(e) || typeof t != "boolean"))) throw Error("media must contain boolean snapshot or recording options.");
	if (e.ptz !== void 0) {
		let t = e.ptz;
		if (!z(t)) throw Error("Invalid PTZ configuration.");
		if (t.adapter === "onvif") {
			if (Object.keys(t).some((e) => e !== "adapter")) throw Error("Invalid ONVIF configuration.");
		} else if (t.adapter === "buttons") {
			let e = t.buttons;
			if (!z(e) || Object.keys(t).some((e) => !["adapter", "buttons"].includes(e)) || Object.keys(e).length !== 4 || [
				"left",
				"right",
				"up",
				"down"
			].some((t) => typeof e[t] != "string" || !/^button\.[a-z0-9_]+$/.test(e[t])) || new Set(Object.values(e)).size !== 4) throw Error("PTZ requires four distinct button entities.");
		} else throw Error("Unknown PTZ adapter.");
	}
	if (e.assume_always_on !== void 0 && typeof e.assume_always_on != "boolean") throw Error("assume_always_on must be a boolean.");
	if (!z(t)) throw Error("controls must be an object.");
	for (let e of Object.keys(t)) if (![
		"power",
		"night_mode",
		"resolution",
		"motion",
		"motion_tracking",
		"sensitivity",
		"entities"
	].includes(e)) throw Error(`Unknown control: ${e}.`);
	if (t.entities !== void 0 && (!Array.isArray(t.entities) || !t.entities.every((e) => typeof e == "string" && /^(?!camera\.)[a-z_]+\.[a-z0-9_]+$/.test(e)))) throw Error("entities must be a list of non-camera entity IDs.");
	let n = [
		t.power,
		t.motion,
		t.motion_tracking
	].filter((e) => e !== void 0);
	if (new Set(n).size !== n.length) throw Error("Power, motion and tracking must use different switches.");
	return {
		camera: B(e.camera, "camera", "camera"),
		video_source: e.video_source === void 0 ? void 0 : B(e.video_source, "camera", "video_source"),
		name: e.name,
		assume_always_on: e.assume_always_on === !0,
		ptz: e.ptz,
		media: e.media,
		controls: {
			power: t.power === void 0 ? void 0 : B(t.power, "switch", "power"),
			night_mode: t.night_mode === void 0 ? void 0 : B(t.night_mode, "select", "night_mode"),
			resolution: t.resolution === void 0 ? void 0 : B(t.resolution, "select", "resolution"),
			motion: t.motion === void 0 ? void 0 : B(t.motion, "switch", "motion"),
			motion_tracking: t.motion_tracking === void 0 ? void 0 : B(t.motion_tracking, "switch", "motion_tracking"),
			sensitivity: t.sensitivity === void 0 ? void 0 : B(t.sensitivity, "number", "sensitivity"),
			entities: t.entities === void 0 ? void 0 : [...new Set(t.entities)].filter((e) => ![
				t.power,
				t.night_mode,
				t.resolution,
				t.motion,
				t.motion_tracking,
				t.sensitivity
			].includes(e))
		}
	};
}
// src/ha/capabilities.ts
function V(e, t) {
	return t ? e?.states[t] : void 0;
}
function H(e) {
	return !!e && e.state !== "unavailable" && e.state !== "unknown";
}
function dn(e, t) {
	let n = V(e, t.camera);
	if (n?.state === "off" || !H(n) && !t.video_source) return !1;
	let r = V(e, U(t));
	return !H(r) || r.state === "off" ? !1 : er(e, t);
}
function er(e, t) {
	return t.controls.power ? V(e, t.controls.power)?.state === "on" : t.assume_always_on;
}
function tr(e, t) {
	let n = V(e, t.camera);
	return H(n) && n.state !== "off" && er(e, t);
}
function U(e) {
	return e.video_source ?? e.camera;
}
function W(e) {
	let t = e?.attributes.options;
	return Array.isArray(t) && t.every((e) => typeof e == "string") ? t : [];
}
function G(e) {
	return H(e) && ["on", "off"].includes(e.state);
}
function K(e) {
	if (!H(e)) return;
	let { min: t, max: n, step: r } = e.attributes;
	if (!(typeof t != "number" || !Number.isFinite(t) || typeof n != "number" || !Number.isFinite(n) || n < t || typeof r != "number" || !Number.isFinite(r) || r <= 0)) return {
		min: t,
		max: n,
		step: r
	};
}
function nr(e, t) {
	if (!Number.isFinite(e) || e < t.min || e > t.max) return !1;
	let n = (e - t.min) / t.step;
	return Math.abs(n - Math.round(n)) < 1e-7;
}
function rr(e) {
	if (!H(e) || !e.state.trim()) return;
	let t = Number(e.state), n = K(e);
	return n && nr(t, n) ? t : void 0;
}
async function q(e, t, n) {
	let r = V(e, t);
	if (typeof n != "boolean" || !t || !/^switch\.[a-z0-9_]+$/.test(t) || !G(r)) throw Error("Switch control is unavailable.");
	await e.callService("switch", n ? "turn_on" : "turn_off", { entity_id: t });
}
async function ir(e, t, n) {
	await q(e, t.controls.power, n);
}
async function ar(e, t, n) {
	await q(e, t.controls.motion, n);
}
async function or(e, t, n) {
	await q(e, t.controls.motion_tracking, n);
}
async function sr(e, t, n) {
	let r = t.controls.sensitivity, i = V(e, r), a = K(i);
	if (!r || !/^number\.[a-z0-9_]+$/.test(r) || rr(i) === void 0 || !a || !nr(n, a)) throw Error("Sensitivity value is unavailable.");
	await e.callService("number", "set_value", {
		entity_id: r,
		value: n
	});
}
async function cr(e, t, n) {
	let r = t.controls.night_mode, i = V(e, r);
	if (!r || !/^select\.[a-z0-9_]+$/.test(r) || !H(i) || !W(i).includes(i.state) || !W(i).includes(n)) throw Error("Night mode option is unavailable.");
	await e.callService("select", "select_option", {
		entity_id: r,
		option: n
	});
}
// src/ha/console-config.ts
async function lr(e) {
	if (!e.callWS) throw Error("Camera Console integration unavailable.");
	let t = await e.callWS({ type: "ha_camera_console/config" });
	if (!t || typeof t != "object" || Array.isArray(t)) throw Error("Invalid Camera Console configuration.");
	let n = {};
	for (let [e, r] of Object.entries(t)) {
		let t = un(r);
		if (t.camera !== e) throw Error("Invalid camera binding.");
		n[e] = t;
	}
	return n;
}
function ur(e, t) {
	return e.connection?.subscribeMessage(t, { type: "ha_camera_console/subscribe" });
}
// src/ha/media.ts
var J = [
	10,
	30,
	60
];
function Y(e, t, n) {
	if (!t.media?.[n] || !tr(e, t)) return !1;
	if (n === "snapshot") return !0;
	let r = V(e, t.camera)?.attributes.supported_features;
	return typeof r == "number" && Number.isInteger(r) && !!(r & 2);
}
var dr = class {
	constructor() {
		this.active = /* @__PURE__ */ new Map();
	}
	busy(e) {
		return this.active.has(e);
	}
	recording(e) {
		return this.active.get(e) === "recording";
	}
	async save(e, t, n, r = 30) {
		if (!Y(e, t, n) || this.busy(t.camera)) throw Error("Media operation is unavailable.");
		if (!J.includes(r)) throw Error("Invalid recording duration.");
		this.active.set(t.camera, n);
		let i;
		try {
			if (!e.callWS) throw Error("Media preparation is unavailable.");
			let { filename: a } = await e.callWS({
				type: "ha_camera_console/prepare_media",
				camera: t.camera,
				operation: n
			});
			if (!a || !Y(e, t, n)) throw Error("Media operation is unavailable.");
			let o = n === "recording" ? new Promise((e) => {
				i = setTimeout(e, r * 1e3);
			}) : Promise.resolve();
			return await e.callService("camera", n === "snapshot" ? "snapshot" : "record", {
				entity_id: t.camera,
				filename: a,
				...n === "recording" ? {
					duration: r,
					lookback: 0
				} : {}
			}), await o, a;
		} finally {
			clearTimeout(i), this.active.delete(t.camera);
		}
	}
},
// src/ha/ptz.ts
ei = [
	"left",
	"right",
	"up",
	"down",
	"zoom_in",
	"zoom_out"
], ti = [
	"left",
	"right",
	"up",
	"down"
];
function ni(e, t, n) {
	if (!tr(e, t) || !t.ptz) return !1;
	if (t.ptz.adapter === "onvif") return !0;
	if (!ti.includes(n)) return !1;
	let r = e?.states[t.ptz.buttons[n]];
	return !!r && r.state !== "unavailable";
}
function X(e, t) {
	return ei.some((n) => ni(e, t, n));
}
var ri = class {
	constructor() {
		this.active = !1, this.cancelled = !1;
	}
	get busy() {
		return this.active;
	}
	async move(e, t) {
		if (this.active) return;
		this.active = !0, this.cancelled = !1, this.adapter = e, this.stopping = void 0;
		let n, r = new Promise((e) => {
			n = e;
		});
		this.finish = n, this.timer = setTimeout(() => {
			this.stop().catch(() => {}), n();
		}, 500);
		try {
			await e.move(t), this.cancelled ? await e.stop() : (await r, await this.stopping);
		} catch (t) {
			try {
				await e.stop();
			} catch {}
			throw t;
		} finally {
			clearTimeout(this.timer), this.timer = void 0, this.active = !1, this.adapter = void 0, this.finish = void 0;
		}
	}
	stop() {
		return !this.active || !this.adapter ? Promise.resolve() : (this.cancelled = !0, clearTimeout(this.timer), this.finish?.(), this.stopping ||= this.adapter.stop(), this.stopping);
	}
},
// src/strings.ts
Z = {
	open: "Open camera console",
	close: "Close console",
	showControls: "Show controls",
	hideControls: "Hide controls",
	unavailable: "Camera unavailable",
	previewLoading: "Loading camera preview…",
	poweredOff: "Camera is powered off",
	waitingForPower: "Power state unavailable",
	configurePower: "Configure a power switch or confirm the camera is always on.",
	retry: "Reload stream",
	controls: "Camera controls",
	power: "Camera power",
	nightMode: "Night mode",
	resolution: "Resolution",
	mute: "Mute stream",
	unmute: "Unmute stream",
	microphone: "Hold to talk",
	stopMicrophone: "Talking",
	motion: "Motion detection",
	motionTracking: "Motion tracking",
	sensitivity: "Motion sensitivity",
	requestPending: "Sending request to Home Assistant…",
	requestSent: "Request sent to Home Assistant.",
	actionFailed: "Home Assistant could not complete the request.",
	controlUnavailable: "Unavailable",
	camera: "Camera",
	movement: "Camera movement",
	stop: "Stop",
	media: "Private camera media",
	snapshot: "Save snapshot",
	recording: "Save recording",
	recordingActive: "Recording",
	duration: "Recording duration",
	seconds: "seconds",
	mediaPending: "Waiting for Home Assistant or the recording duration…",
	mediaSaved: "Home Assistant request completed. Check My media for",
	mediaUnavailable: "Media operation unavailable",
	directions: {
		left: "Left",
		right: "Right",
		up: "Up",
		down: "Down",
		zoom_in: "Zoom in",
		zoom_out: "Zoom out"
	}
},
// node_modules/lit-html/directives/unsafe-html.js
Q = class extends an {
	constructor(e) {
		if (super(e), this.it = j, e.type !== nn.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === j || e == null) return this._t = void 0, this.it = e;
		if (e === A) return e;
		if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
		if (e === this.it) return this._t;
		this.it = e;
		let t = [e];
		return t.raw = t, this._t = {
			_$litType$: this.constructor.resultType,
			strings: t,
			values: []
		};
	}
};
Q.directiveName = "unsafeHTML", Q.resultType = 1;
// node_modules/lit-html/directives/unsafe-svg.js
var ii = class extends Q {};
ii.directiveName = "unsafeSVG", ii.resultType = 2;
var ai = rn(ii),
// src/icons.ts
oi = {
	"locate-outline": "<svg viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3\"/></g></svg>",
	"close-outline": "<svg    viewBox=\"0 0 512 512\"><line x1=\"368\" y1=\"368\" x2=\"144\" y2=\"144\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><line x1=\"368\" y1=\"144\" x2=\"144\" y2=\"368\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"refresh-outline": "<svg    viewBox=\"0 0 512 512\"><path d=\"M320,146s24.36-12-64-12A160,160,0,1,0,416,294\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><polyline points=\"256 58 336 138 256 218\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"eye-outline": "<svg    viewBox=\"0 0 512 512\"><path d=\"M255.66,112c-77.94,0-157.89,45.11-220.83,135.33a16,16,0,0,0-.27,17.77C82.92,340.8,161.8,400,255.66,400,348.5,400,429,340.62,477.45,264.75a16.14,16.14,0,0,0,0-17.47C428.89,172.28,347.8,112,255.66,112Z\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><circle cx=\"256\" cy=\"256\" r=\"80\" style=\"fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:32px\"/></svg>",
	"eye-off-outline": "<svg    viewBox=\"0 0 512 512\"><path d=\"M432,448a15.92,15.92,0,0,1-11.31-4.69l-352-352A16,16,0,0,1,91.31,68.69l352,352A16,16,0,0,1,432,448Z\"/><path d=\"M255.66,384c-41.49,0-81.5-12.28-118.92-36.5-34.07-22-64.74-53.51-88.7-91l0-.08c19.94-28.57,41.78-52.73,65.24-72.21a2,2,0,0,0,.14-2.94L93.5,161.38a2,2,0,0,0-2.71-.12c-24.92,21-48.05,46.76-69.08,76.92a31.92,31.92,0,0,0-.64,35.54c26.41,41.33,60.4,76.14,98.28,100.65C162,402,207.9,416,255.66,416a239.13,239.13,0,0,0,75.8-12.58,2,2,0,0,0,.77-3.31l-21.58-21.58a4,4,0,0,0-3.83-1A204.8,204.8,0,0,1,255.66,384Z\"/><path d=\"M490.84,238.6c-26.46-40.92-60.79-75.68-99.27-100.53C349,110.55,302,96,255.66,96a227.34,227.34,0,0,0-74.89,12.83,2,2,0,0,0-.75,3.31l21.55,21.55a4,4,0,0,0,3.88,1A192.82,192.82,0,0,1,255.66,128c40.69,0,80.58,12.43,118.55,37,34.71,22.4,65.74,53.88,89.76,91a.13.13,0,0,1,0,.16,310.72,310.72,0,0,1-64.12,72.73,2,2,0,0,0-.15,2.95l19.9,19.89a2,2,0,0,0,2.7.13,343.49,343.49,0,0,0,68.64-78.48A32.2,32.2,0,0,0,490.84,238.6Z\"/><path d=\"M256,160a95.88,95.88,0,0,0-21.37,2.4,2,2,0,0,0-1,3.38L346.22,278.34a2,2,0,0,0,3.38-1A96,96,0,0,0,256,160Z\"/><path d=\"M165.78,233.66a2,2,0,0,0-3.38,1,96,96,0,0,0,115,115,2,2,0,0,0,1-3.38Z\"/></svg>",
	"power-outline": "<svg    viewBox=\"0 0 512 512\"><path d=\"M378,108a191.41,191.41,0,0,1,70,148c0,106-86,192-192,192S64,362,64,256a192,192,0,0,1,69-148\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><line x1=\"256\" y1=\"64\" x2=\"256\" y2=\"256\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"volume-high-outline": "<svg    viewBox=\"0 0 512 512\"><path d=\"M126,192H56a8,8,0,0,0-8,8V312a8,8,0,0,0,8,8h69.65a15.93,15.93,0,0,1,10.14,3.54l91.47,74.89A8,8,0,0,0,240,392V120a8,8,0,0,0-12.74-6.43l-91.47,74.89A15,15,0,0,1,126,192Z\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><path d=\"M320,320c9.74-19.38,16-40.84,16-64,0-23.48-6-44.42-16-64\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><path d=\"M368,368c19.48-33.92,32-64.06,32-112s-12-77.74-32-112\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><path d=\"M416,416c30-46,48-91.43,48-160S446,143,416,96\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"volume-mute-outline": "<svg    viewBox=\"0 0 512 512\"><line x1=\"416\" y1=\"432\" x2=\"64\" y2=\"80\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><path d=\"M224,136.92v33.8a4,4,0,0,0,1.17,2.82l24,24a4,4,0,0,0,6.83-2.82V120.57a24.53,24.53,0,0,0-12.67-21.72,23.91,23.91,0,0,0-25.55,1.83,8.27,8.27,0,0,0-.66.51l-31.94,26.15a4,4,0,0,0-.29,5.92l17.05,17.06a4,4,0,0,0,5.37.26Z\"/><path d=\"M224,375.08l-78.07-63.92A32,32,0,0,0,125.65,304H64V208h50.72a4,4,0,0,0,2.82-6.83l-24-24A4,4,0,0,0,90.72,176H56a24,24,0,0,0-24,24V312a24,24,0,0,0,24,24h69.76l91.36,74.8a8.27,8.27,0,0,0,.66.51A23.93,23.93,0,0,0,243.63,413,24.49,24.49,0,0,0,256,391.45V341.28a4,4,0,0,0-1.17-2.82l-24-24a4,4,0,0,0-6.83,2.82ZM125.82,336Z\"/><path d=\"M352,256c0-24.56-5.81-47.88-17.75-71.27a16,16,0,0,0-28.5,14.54C315.34,218.06,320,236.62,320,256q0,4-.31,8.13a8,8,0,0,0,2.32,6.25l19.66,19.67a4,4,0,0,0,6.75-2A146.89,146.89,0,0,0,352,256Z\"/><path d=\"M416,256c0-51.19-13.08-83.89-34.18-120.06a16,16,0,0,0-27.64,16.12C373.07,184.44,384,211.83,384,256c0,23.83-3.29,42.88-9.37,60.65a8,8,0,0,0,1.9,8.26l16.77,16.76a4,4,0,0,0,6.52-1.27C410.09,315.88,416,289.91,416,256Z\"/><path d=\"M480,256c0-74.26-20.19-121.11-50.51-168.61a16,16,0,1,0-27,17.22C429.82,147.38,448,189.5,448,256c0,47.45-8.9,82.12-23.59,113a4,4,0,0,0,.77,4.55L443,391.39a4,4,0,0,0,6.4-1C470.88,348.22,480,307,480,256Z\"/></svg>",
	"mic-outline": "<svg    viewBox=\"0 0 512 512\"><line x1=\"192\" y1=\"448\" x2=\"320\" y2=\"448\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><path d=\"M384,208v32c0,70.4-57.6,128-128,128h0c-70.4,0-128-57.6-128-128V208\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><line x1=\"256\" y1=\"368\" x2=\"256\" y2=\"448\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><path d=\"M256,64a63.68,63.68,0,0,0-64,64V239c0,35.2,29,65,64,65s64-29,64-65V128C320,92,292,64,256,64Z\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"mic-off-outline": "<svg    viewBox=\"0 0 512 512\"><line x1=\"432\" y1=\"400\" x2=\"96\" y2=\"64\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><path d=\"M400,240V208.45c0-8.61-6.62-16-15.23-16.43A16,16,0,0,0,368,208v32a111.58,111.58,0,0,1-2.45,23.31,4.05,4.05,0,0,0,1.07,3.69l21.82,21.81a2,2,0,0,0,3.29-.72A143.27,143.27,0,0,0,400,240Z\"/><path d=\"M256,352A112.36,112.36,0,0,1,144,240V208.45c0-8.61-6.62-16-15.23-16.43A16,16,0,0,0,112,208v32c0,74,56.1,135.12,128,143.11V432H192.45c-8.61,0-16,6.62-16.43,15.23A16,16,0,0,0,192,464H319.55c8.61,0,16-6.62,16.43-15.23A16,16,0,0,0,320,432H272V383.11a143.08,143.08,0,0,0,52-16.22,4,4,0,0,0,.91-6.35L307,342.63a4,4,0,0,0-4.51-.78A110.78,110.78,0,0,1,256,352Z\"/><path d=\"M256,80a47.18,47.18,0,0,1,48,48v74.72a4,4,0,0,0,1.17,2.82L332.59,233a2,2,0,0,0,3.41-1.42V128.91C336,85,301,48.6,257.14,48a79.66,79.66,0,0,0-68.47,36.57,4,4,0,0,0,.54,5l19.54,19.54a2,2,0,0,0,3.25-.63A47.44,47.44,0,0,1,256,80Z\"/><path d=\"M207.27,242.9,179.41,215a2,2,0,0,0-3.41,1.42V239a80.89,80.89,0,0,0,23.45,56.9,78.55,78.55,0,0,0,77.8,21.19,2,2,0,0,0,.86-3.35L253.2,288.83a4.08,4.08,0,0,0-2.42-1.15c-21.65-2.52-39.48-20.44-42.37-42.43A4,4,0,0,0,207.27,242.9Z\"/></svg>",
	"camera-outline": "<svg    viewBox=\"0 0 512 512\"><path d=\"M350.54,148.68l-26.62-42.06C318.31,100.08,310.62,96,302,96H210c-8.62,0-16.31,4.08-21.92,10.62l-26.62,42.06C155.85,155.23,148.62,160,140,160H80a32,32,0,0,0-32,32V384a32,32,0,0,0,32,32H432a32,32,0,0,0,32-32V192a32,32,0,0,0-32-32H373C364.35,160,356.15,155.23,350.54,148.68Z\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><circle cx=\"256\" cy=\"272\" r=\"80\" style=\"fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:32px\"/><polyline points=\"124 158 124 136 100 136 100 158\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"videocam-outline": "<svg    viewBox=\"0 0 512 512\"><path d=\"M374.79,308.78,457.5,367A16,16,0,0,0,480,352.38V159.62A16,16,0,0,0,457.5,145l-82.71,58.22A16,16,0,0,0,368,216.3v79.4A16,16,0,0,0,374.79,308.78Z\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><path d=\"M268,384H84a52.15,52.15,0,0,1-52-52V180a52.15,52.15,0,0,1,52-52H268.48A51.68,51.68,0,0,1,320,179.52V332A52.15,52.15,0,0,1,268,384Z\" style=\"fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:32px\"/></svg>",
	"stop-outline": "<svg    viewBox=\"0 0 512 512\"><rect x=\"96\" y=\"96\" width=\"320\" height=\"320\" rx=\"24\" ry=\"24\" style=\"fill:none;stroke:currentColor;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"sunny-outline": "<svg    viewBox=\"0 0 512 512\"><line x1=\"256\" y1=\"48\" x2=\"256\" y2=\"96\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><line x1=\"256\" y1=\"416\" x2=\"256\" y2=\"464\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><line x1=\"403.08\" y1=\"108.92\" x2=\"369.14\" y2=\"142.86\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><line x1=\"142.86\" y1=\"369.14\" x2=\"108.92\" y2=\"403.08\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><line x1=\"464\" y1=\"256\" x2=\"416\" y2=\"256\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><line x1=\"96\" y1=\"256\" x2=\"48\" y2=\"256\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><line x1=\"403.08\" y1=\"403.08\" x2=\"369.14\" y2=\"369.14\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><line x1=\"142.86\" y1=\"142.86\" x2=\"108.92\" y2=\"108.92\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/><circle cx=\"256\" cy=\"256\" r=\"80\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-miterlimit:10;stroke-width:32px\"/></svg>",
	"moon-outline": "<svg    viewBox=\"0 0 512 512\"><path d=\"M160,136c0-30.62,4.51-61.61,16-88C99.57,81.27,48,159.32,48,248c0,119.29,96.71,216,216,216,88.68,0,166.73-51.57,200-128-26.39,11.49-57.38,16-88,16C256.71,352,160,255.29,160,136Z\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"contrast-outline": "<svg    viewBox=\"0 0 512 512\"><circle cx=\"256\" cy=\"256\" r=\"208\" style=\"fill:none;stroke:currentColor;stroke-linejoin:round;stroke-width:32px\"/><path d=\"M256,464C141.12,464,48,370.88,48,256S141.12,48,256,48Z\"/></svg>",
	"add-outline": "<svg    viewBox=\"0 0 512 512\"><line x1=\"256\" y1=\"112\" x2=\"256\" y2=\"400\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><line x1=\"400\" y1=\"256\" x2=\"112\" y2=\"256\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"remove-outline": "<svg    viewBox=\"0 0 512 512\"><line x1=\"400\" y1=\"256\" x2=\"112\" y2=\"256\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"arrow-up-outline": "<svg    viewBox=\"0 0 512 512\"><polyline points=\"112 244 256 100 400 244\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:48px\"/><line x1=\"256\" y1=\"120\" x2=\"256\" y2=\"412\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:48px\"/></svg>",
	"arrow-down-outline": "<svg    viewBox=\"0 0 512 512\"><polyline points=\"112 268 256 412 400 268\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:48px\"/><line x1=\"256\" y1=\"392\" x2=\"256\" y2=\"100\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:48px\"/></svg>",
	"arrow-back-outline": "<svg    viewBox=\"0 0 512 512\"><polyline points=\"244 400 100 256 244 112\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:48px\"/><line x1=\"120\" y1=\"256\" x2=\"412\" y2=\"256\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:48px\"/></svg>",
	"arrow-forward-outline": "<svg    viewBox=\"0 0 512 512\"><polyline points=\"268 112 412 256 268 400\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:48px\"/><line x1=\"392\" y1=\"256\" x2=\"100\" y2=\"256\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:48px\"/></svg>",
	"options-outline": "<svg    viewBox=\"0 0 512 512\"><line x1=\"368\" y1=\"128\" x2=\"448\" y2=\"128\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><line x1=\"64\" y1=\"128\" x2=\"304\" y2=\"128\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><line x1=\"368\" y1=\"384\" x2=\"448\" y2=\"384\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><line x1=\"64\" y1=\"384\" x2=\"304\" y2=\"384\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><line x1=\"208\" y1=\"256\" x2=\"448\" y2=\"256\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><line x1=\"64\" y1=\"256\" x2=\"144\" y2=\"256\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><circle cx=\"336\" cy=\"128\" r=\"32\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><circle cx=\"176\" cy=\"256\" r=\"32\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/><circle cx=\"336\" cy=\"384\" r=\"32\" style=\"fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px\"/></svg>",
	"videocam-off-outline": "<svg  viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"32\" stroke-linejoin=\"round\" d=\"M374.79,308.78,457.5,367A16,16,0,0,0,480,352.38V159.62A16,16,0,0,0,457.5,145l-82.71,58.22A16,16,0,0,0,368,216.3v79.4A16,16,0,0,0,374.79,308.78Z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"32\" stroke-miterlimit=\"10\" d=\"M50.19,140.57A51.94,51.94,0,0,0,32,180V332a52.15,52.15,0,0,0,52,52H268a51.6,51.6,0,0,0,22-4.9\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"32\" stroke-miterlimit=\"10\" d=\"M208,128h60.48A51.68,51.68,0,0,1,320,179.52V248\"/><line fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"32\" stroke-miterlimit=\"10\" x1=\"416\" y1=\"416\" x2=\"80\" y2=\"80\"/></svg>",
	cctv: "<svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z\"/></svg>",
	"cctv-off": "<svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M20.84 22.73L18.11 20H17C15.9 20 15 19.1 15 18V16.89L12.66 14.55L11.81 15.04C10.86 15.59 9.63 15.26 9.08 14.31L7.58 11.71C7.18 11 7.25 10.18 7.68 9.57L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L10.77 7.57L17.86 14.66C18.26 14.22 18.5 13.64 18.5 13M2 12.62L5.5 18.68L8.03 15.5L6.03 12.03L2 12.62Z\"/></svg>"
};
function $(e) {
	return ai(oi[e].replace("<svg ", "<svg fill=\"currentColor\" "));
}
// src/ha/camera-player.ts
var si = class extends R {
	static {
		this.properties = {
			hass: { attribute: !1 },
			entity: { type: String },
			live: {
				type: Boolean,
				reflect: !0
			},
			failed: { state: !0 },
			muted: { type: Boolean }
		};
	}
	static {
		this.styles = o`
    :host {
      display: block;
      min-width: 0;
    }
    .player {
      width: 100%;
    }
    .player > * {
      display: block;
      width: 100%;
    }
    :host([live]) {
      position: relative;
      height: 100%;
      overflow: hidden;
      container-type: size;
      background: #000;
      --ha-card-background: #000;
      --card-background-color: #000;
      --ha-card-border-width: 0px;
      --ha-card-border-radius: 0px;
    }
    :host([live]) .player {
      position: absolute;
      top: 50%;
      left: 50%;
      width: min(100cqw, calc(100cqh * 16 / 9));
      transform: translate(-50%, -50%);
    }
    .message {
      position: absolute;
      inset: 0;
      display: grid;
      place-content: center;
      justify-items: center;
      gap: 0.4rem;
      background: #000;
      color: var(--secondary-text-color);
    }
    .message svg {
      width: 40px;
      height: 40px;
      opacity: 0.75;
    }
    .message button {
      pointer-events: auto;
    }
  `;
	}
	constructor() {
		super(), this.generation = 0, this.twoWay = !1, this.microphoneState = "off", this.microphoneRequest = 0, this.entity = "", this.live = !1, this.muted = !0, this.failed = !1;
	}
	updated(e) {
		e.has("muted") && this.stream && this.applyMute(), e.has("entity") || e.has("live") ? this.mountCard() : e.has("hass") && this.card && this.hass && (this.card.hass = this.hass);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.setTalking(!1).catch(() => {}), this.generation++, this.stream = void 0, this.card?.remove(), this.card = void 0;
	}
	connectedCallback() {
		super.connectedCallback(), this.hasUpdated && this.mountCard();
	}
	async mountCard() {
		this.setTalking(!1).catch(() => {}), this.microphoneState = "off";
		let e = ++this.generation;
		if (this.card?.remove(), this.card = void 0, this.stream = void 0, this.twoWay = !1, this.failed = !1, this.entity && this.hass) try {
			if (!window.loadCardHelpers) throw Error("Home Assistant card helpers are unavailable.");
			let t = await window.loadCardHelpers();
			if (e !== this.generation || !this.isConnected || !this.hass) return;
			let n = t.createCardElement({
				type: "picture-entity",
				entity: this.entity,
				camera_view: this.live ? "live" : "auto",
				fit_mode: "contain",
				aspect_ratio: "16:9",
				show_name: !1,
				show_state: !1,
				tap_action: { action: "none" },
				hold_action: { action: "none" }
			});
			this.live && (n.addEventListener("camera-capabilities-changed", (e) => {
				let t = e.detail;
				this.twoWay = t?.capabilities?.two_way_audio === !0, this.captureStream(e);
			}), n.addEventListener("camera-stream-status-changed", (e) => {
				this.captureStream(e);
				let t = e.detail;
				t?.disconnected || t?.unavailable ? this.failed = !0 : t?.type && (this.failed = !1), this.audioState(t?.hasAudio === !0, this.twoWay && t?.type === "web_rtc");
			}), n.addEventListener("microphone-changed", (e) => {
				this.microphoneState = e.detail?.state ?? "off", this.audioState(void 0, void 0, e.detail?.state);
			})), n.hass = this.hass, this.card = n, this.renderRoot.querySelector(".player")?.append(n);
		} catch {
			e === this.generation && (this.failed = !0);
		}
	}
	captureStream(e) {
		let t = e.composedPath().find((e) => e instanceof HTMLElement && e.localName === "ha-camera-stream");
		t && (this.stream = t, this.applyMute());
	}
	applyMute() {
		if (!this.stream) return;
		this.stream.muted = this.muted;
		let e = this.stream.videoElement;
		e && (e.muted = this.muted, this.muted || e.play().catch(() => {}));
	}
	setMuted(e) {
		this.muted = e, this.applyMute();
	}
	async setTalking(e) {
		let t = this.stream?.toggleMicrophone?.bind(this.stream);
		if (!t || e === (this.microphoneState === "on" || this.microphoneState === "connecting") || e && this.microphoneState === "denied") return;
		let n = ++this.microphoneRequest;
		this.microphoneState = e ? "connecting" : "off";
		try {
			await t();
		} catch (e) {
			throw n === this.microphoneRequest && (this.microphoneState = "off"), e;
		}
	}
	audioState(e, t, n) {
		this.dispatchEvent(new CustomEvent("console-audio-state", {
			detail: {
				hasAudio: e,
				twoWay: t === void 0 ? void 0 : !!this.stream?.toggleMicrophone && t,
				microphone: n
			},
			bubbles: !0,
			composed: !0
		}));
	}
	retry() {
		this.mountCard();
	}
	render() {
		return k`
      <div class="player"></div>
      ${this.failed ? k`<div class="message" role="status">
              ${$("cctv-off")}
              <span>${Z.unavailable}</span>
              <button @click=${this.retry}>Retry</button>
            </div>` : j}
    `;
	}
};
customElements.get("ha-console-camera-player") || customElements.define("ha-console-camera-player", si);
// src/ha/camera-preview.ts
var ci = class extends R {
	static {
		this.properties = {
			hass: { attribute: !1 },
			entity: { type: String },
			image: { state: !0 },
			failed: { state: !0 }
		};
	}
	constructor() {
		super(), this.generation = 0, this.inView = !1, this.onVisibility = () => this.updateVisibility(), this.entity = "", this.image = "", this.failed = !1;
	}
	updated(e) {
		(e.has("entity") || e.has("hass") && !e.get("hass") && this.hass) && this.restart();
	}
	connectedCallback() {
		super.connectedCallback(), this.observer = new IntersectionObserver(([e]) => {
			this.inView = e.isIntersecting, this.updateVisibility();
		}), this.observer.observe(this), document.addEventListener("visibilitychange", this.onVisibility);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.observer?.disconnect(), document.removeEventListener("visibilitychange", this.onVisibility), this.inView = !1, this.clear();
	}
	updateVisibility() {
		this.inView && !document.hidden ? !this.request && !this.timer && this.restart() : this.clear();
	}
	clear() {
		this.generation++, this.request?.abort(), this.request = void 0, clearTimeout(this.timer), this.timer = void 0, this.image && URL.revokeObjectURL(this.image), this.image = "";
	}
	restart() {
		this.clear(), this.failed = !1, this.isConnected && this.inView && !document.hidden && this.entity && this.hass && this.refresh(this.generation);
	}
	async refresh(e) {
		let t = new AbortController();
		this.request = t;
		let n = setTimeout(() => t.abort(), 12e3);
		try {
			if (!this.hass?.fetchWithAuth) throw Error("HA snapshot API unavailable");
			let n = await this.hass.fetchWithAuth(`/api/camera_proxy/${this.entity}?t=${Date.now()}`, {
				signal: t.signal,
				cache: "no-store"
			});
			if (!n.ok) throw Error("Camera snapshot unavailable");
			let r = await n.blob();
			if (!r.type.startsWith("image/")) throw Error("Invalid camera snapshot");
			if (e !== this.generation) return;
			let i = this.image;
			this.image = URL.createObjectURL(r), this.failed = !1, i && URL.revokeObjectURL(i);
		} catch {
			if (e !== this.generation) return;
			this.image && URL.revokeObjectURL(this.image), this.image = "", this.failed = !0;
		} finally {
			clearTimeout(n), e === this.generation && (this.request = void 0, this.timer = setTimeout(() => {
				this.timer = void 0, this.refresh(e);
			}, 15e3));
		}
	}
	static {
		this.styles = o`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .placeholder {
      display: grid;
      place-content: center;
      justify-items: center;
      gap: 0.4rem;
      width: 100%;
      height: 100%;
      color: var(--secondary-text-color, #666);
      background: var(--secondary-background-color, #eee);
    }
    svg {
      width: 40px;
      height: 40px;
      opacity: 0.75;
    }
  `;
	}
	render() {
		return this.image ? k`<img
          src=${this.image}
          alt=""
          @error=${(e) => {
			e.currentTarget.src === this.image && (URL.revokeObjectURL(this.image), this.image = "", this.failed = !0);
		}}
        />` : k`<div class="placeholder" role="status">
          ${$("cctv-off")}
          <span>${this.failed ? Z.unavailable : Z.previewLoading}</span>
        </div>`;
	}
};
customElements.get("ha-console-camera-preview") || customElements.define("ha-console-camera-preview", ci);
// src/ha/entity-controls.ts
var li = class extends R {
	static {
		this.properties = {
			hass: { attribute: !1 },
			entities: { attribute: !1 },
			failed: { state: !0 },
			actionMessage: { state: !0 },
			pending: { state: !0 }
		};
	}
	constructor() {
		super(), this.cards = [], this.generation = 0, this.entities = [], this.failed = !1, this.actionMessage = "", this.pending = [];
	}
	updated(e) {
		e.has("entities") || e.has("hass") && !e.get("hass") ? this.mountCard() : e.has("hass") && this.hass && this.cards.forEach((e) => {
			this.hass && (e.hass = this.hass);
		});
	}
	connectedCallback() {
		super.connectedCallback(), this.hasUpdated && this.mountCard();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.generation++, this.cards.forEach((e) => e.remove()), this.cards = [];
	}
	async mountCard() {
		let e = ++this.generation;
		this.cards.forEach((e) => e.remove()), this.cards = [], this.failed = !1;
		let t = this.entities.filter((e) => !this.isAction(e) && !this.isDiagnostic(e)), n = this.entities.filter((e) => this.isDiagnostic(e));
		if ((t.length || n.length) && this.hass) try {
			if (!window.loadCardHelpers) throw Error("Card helpers unavailable.");
			let r = await window.loadCardHelpers();
			if (e !== this.generation || !this.isConnected || !this.hass) return;
			for (let [e, i] of [[t, ".rows"], [n, ".diagnostic-rows"]]) {
				if (!e.length) continue;
				let t = r.createCardElement({
					type: "entities",
					show_header_toggle: !1,
					entities: e
				});
				t.hass = this.hass, this.cards.push(t), this.renderRoot.querySelector(i)?.append(t);
			}
		} catch {
			e === this.generation && (this.failed = !0);
		}
	}
	isAction(e) {
		return /^(button|input_button|notify|text)\./.test(e);
	}
	isDiagnostic(e) {
		return /^(sensor|binary_sensor|event)\./.test(e);
	}
	async runEntityAction(e, t) {
		let n = this.hass?.states[e], r;
		if (!this.hass || !n || n.state === "unavailable" || this.pending.includes(e)) return;
		if (e.startsWith("notify.") && t) try {
			let e = JSON.parse(t.value);
			if (!Array.isArray(e)) throw Error();
			r = JSON.stringify(e);
		} catch {
			this.actionMessage = "Enter a valid JSON array of action parameters.";
			return;
		}
		let i = String(n.attributes.friendly_name ?? e);
		if (t && !t.reportValidity() || !window.confirm(`Run ${i}? This action may change or delete camera data.`)) return;
		let a = e.split(".")[0], o = a === "notify" ? "send_message" : a === "text" ? "set_value" : "press";
		this.pending = [...this.pending, e];
		try {
			await this.hass.callService(a, o, {
				entity_id: e,
				...r === void 0 ? {} : { message: r },
				...a === "text" && t ? { value: t.value } : {}
			}), t && a === "notify" && (t.value = "[]"), this.actionMessage = "Action sent.";
		} catch {
			this.actionMessage = "Camera action failed.";
		} finally {
			this.pending = this.pending.filter((t) => t !== e);
		}
	}
	renderAction(e) {
		let t = this.hass?.states[e], n = String(t?.attributes.friendly_name ?? e), r = !t || t.state === "unavailable" || this.pending.includes(e), i = e.startsWith("notify."), a = e.startsWith("text."), o = t && t.state !== "unknown" && t.state !== "unavailable" ? t.state : "";
		return k`<div class="action">
      <span>${n}</span>
      ${i ? k`<input
              aria-label=${`${n} parameters (JSON array)`}
              value="[]"
              ?disabled=${r}
            />` : j}
      ${a ? k`<input
              aria-label=${n}
              .value=${o}
              type=${t?.attributes.mode === "password" ? "password" : "text"}
              minlength=${Number(t?.attributes.min ?? 0)}
              maxlength=${Number(t?.attributes.max ?? 255)}
              ?disabled=${r}
            />` : j}
      <button
        ?disabled=${r}
        @click=${(t) => {
			let n = t.currentTarget.parentElement?.querySelector("input") ?? void 0;
			this.runEntityAction(e, n);
		}}
      >
        ${i ? "Send action" : a ? "Set value" : "Run action"}
      </button>
    </div>`;
	}
	static {
		this.styles = o`
    :host {
      display: block;
      color: #fff;
      --ha-card-background: #222e;
      --card-background-color: #222e;
      --primary-text-color: #fff;
      --secondary-text-color: #ddd;
      --ha-card-border-width: 0px;
      --ha-card-border-radius: 12px;
    }
    .rows > * {
      display: block;
    }
    .action {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 8px;
      margin-top: 6px;
      background: #222e;
      border-radius: 12px;
    }
    .action span {
      flex: 1 1 160px;
    }
    details {
      padding: 0 8px;
      margin-top: 6px;
      background: #222e;
      border-radius: 12px;
    }
    summary {
      cursor: pointer;
      padding: 8px 0;
    }
    input,
    button {
      color: inherit;
      background: #333;
      border: 1px solid #888;
      border-radius: 8px;
      padding: 8px;
      font: inherit;
      max-width: 100%;
    }
    button {
      cursor: pointer;
    }
  `;
	}
	render() {
		return k`<div class="rows"></div>
      ${this.entities.filter((e) => this.isAction(e)).map((e) => this.renderAction(e))}
      ${this.entities.some((e) => this.isDiagnostic(e)) ? k`<details>
              <summary>Diagnostics</summary>
              <div class="diagnostic-rows"></div>
            </details>` : j}
      ${this.actionMessage ? k`<p role="status">${this.actionMessage}</p>` : j}
      ${this.failed ? k`<p role="status">Camera controls could not be loaded.</p>
              <button @click=${this.mountCard}>Retry</button>` : j}`;
	}
};
customElements.get("ha-console-entity-controls") || customElements.define("ha-console-entity-controls", li);
// src/camera-console-editor.ts
var ui = class extends R {
	static {
		this.properties = {
			hass: { attribute: !1 },
			camera: { state: !0 },
			cameras: { state: !0 },
			status: { state: !0 }
		};
	}
	constructor() {
		super(), this.generation = 0, this.subscriptionGeneration = 0, this.base = {}, this.camera = "", this.cameras = [], this.status = "loading";
	}
	setConfig(e) {
		this.base = { ...e };
		for (let e of [
			"controls",
			"ptz",
			"media",
			"assume_always_on"
		]) delete this.base[e];
		this.camera = typeof e.camera == "string" ? e.camera : "";
	}
	updated(e) {
		e.has("hass") && this.hass && !e.get("hass") && (this.watch(), this.load());
	}
	connectedCallback() {
		super.connectedCallback(), this.hasUpdated && this.hass && (this.watch(), this.load());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.generation++, this.subscriptionGeneration++, this.unsubscribe?.(), this.unsubscribe = void 0;
	}
	watch() {
		if (!this.hass || this.unsubscribe) return;
		let e = ++this.subscriptionGeneration;
		ur(this.hass, () => void this.load())?.then((t) => {
			e !== this.subscriptionGeneration || !this.isConnected ? t() : this.unsubscribe = t;
		}).catch(() => {});
	}
	async load() {
		let e = ++this.generation;
		try {
			if (!this.hass) throw Error("No Home Assistant session.");
			let t = await lr(this.hass);
			if (e !== this.generation || !this.isConnected) return;
			this.cameras = Object.keys(t).sort(), this.status = "ready";
		} catch {
			if (e !== this.generation) return;
			this.cameras = [], this.status = "failed";
		}
	}
	choose(e) {
		this.camera = e, this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: {
				...this.base,
				type: "custom:ha-camera-console",
				camera: e
			} },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return k`
      <label
        >Configured camera
        <select
          aria-label="Configured camera"
          .value=${this.camera}
          @change=${(e) => this.choose(e.currentTarget.value)}
        >
          <option value="">Choose a camera</option>
          ${this.cameras.map((e) => k`<option value=${e} ?selected=${e === this.camera}>
                ${this.hass ? (
		// src/ha/pairing.ts
		function(e, t) {
			let n = e.states[t]?.attributes.friendly_name;
			return typeof n == "string" ? n : t;
		})(this.hass, e) : e}
              </option>`)}
        </select>
      </label>
      ${this.status === "loading" ? k`<p>Loading configured cameras.</p>` : this.status === "failed" ? k`<p role="status">
                  Set up Camera Console in Settings → Devices &amp; services.
                </p>
                <button @click=${this.load}>Retry</button>` : this.cameras.length ? j : k`<p role="status">
                  Select cameras in the Camera Console integration
                  configuration.
                </p>`}
      <p>
        Manage camera selection and controls in Settings → Devices &amp;
        services → Camera Console.
      </p>
    `;
	}
	static {
		this.styles = o`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    select,
    button {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 0.65rem;
    }
    select {
      display: block;
      width: 100%;
      margin-top: 0.3rem;
    }
  `;
	}
};
customElements.get("ha-camera-console-editor") || customElements.define("ha-camera-console-editor", ui);
// src/camera-console.ts
var di = 8e3, ea = class extends R {
	static {
		this.properties = {
			hass: { attribute: !1 },
			config: { state: !0 },
			opened: { state: !0 },
			controlsVisible: { state: !0 },
			joystickOffset: { state: !0 },
			pending: { state: !0 },
			streamRevision: { state: !0 },
			duration: { state: !0 },
			requestedCamera: { state: !0 },
			configError: { state: !0 },
			hasAudio: { state: !0 },
			twoWay: { state: !0 },
			muted: { state: !0 },
			microphone: { state: !0 },
			tooltip: { state: !0 }
		};
	}
	hideTooltip() {
		this.tooltipTarget = void 0, this.tooltip = void 0;
	}
	disconnectedCallback() {
		this.stopTalking(), this.hideTooltip(), window.removeEventListener("blur", this.onWindowBlur), this.renderRoot.removeEventListener("pointerover", this.onTooltipEnter), this.renderRoot.removeEventListener("pointerout", this.onTooltipLeave), this.renderRoot.removeEventListener("focusin", this.onTooltipEnter), this.renderRoot.removeEventListener("focusout", this.onTooltipLeave), document.removeEventListener("visibilitychange", this.onVisibility), this.clearHideTimer(), this.stopPtz(), this.subscriptionGeneration++, this.unsubscribe?.(), this.unsubscribe = void 0, super.disconnectedCallback();
	}
	updated(e) {
		e.has("hass") && this.hass && !e.get("hass") ? (this.watchConfig(), this.loadConfig()) : e.has("requestedCamera") && this.hass && this.loadConfig(), this.config && !X(this.hass, this.config) && this.stopPtz();
	}
	connectedCallback() {
		super.connectedCallback(), window.addEventListener("blur", this.onWindowBlur), this.renderRoot.addEventListener("pointerover", this.onTooltipEnter), this.renderRoot.addEventListener("pointerout", this.onTooltipLeave), this.renderRoot.addEventListener("focusin", this.onTooltipEnter), this.renderRoot.addEventListener("focusout", this.onTooltipLeave), this.hasUpdated && this.hass && (this.watchConfig(), this.loadConfig()), document.addEventListener("visibilitychange", this.onVisibility);
	}
	watchConfig() {
		let e = this.hass;
		if (!e || this.unsubscribe) return;
		let t = ++this.subscriptionGeneration;
		ur(e, () => void this.loadConfig())?.then((e) => {
			t !== this.subscriptionGeneration || !this.isConnected ? e() : this.unsubscribe = e;
		}).catch(() => {});
	}
	async loadConfig() {
		let e = ++this.loadGeneration, t = this.hass, n = this.requestedCamera;
		if (!t || !n) return !1;
		try {
			let r = await lr(t);
			if (e !== this.loadGeneration || !this.isConnected) return !1;
			let i = r[n], a = i && this.cardName ? {
				...i,
				name: this.cardName
			} : i;
			return JSON.stringify(this.config) !== JSON.stringify(a) && (this.stopPtz(), this.opened && this.closeConsole(), this.configRevision++, this.config = a, this.pending = /* @__PURE__ */ new Set()), this.configError = a ? "" : "Camera is not selected in Camera Console.", !!a;
		} catch {
			return e === this.loadGeneration && (this.stopPtz(), this.opened && this.closeConsole(), this.configRevision++, this.config = void 0, this.configError = "Camera Console integration is unavailable. Check its setup."), !1;
		}
	}
	stopPtz() {
		this.joystickPointer = void 0, this.joystickDirection = void 0, this.joystickRun++, (this.joystickOffset.x || this.joystickOffset.y) && (this.joystickOffset = {
			x: 0,
			y: 0
		}), this.ptz.busy && this.ptz.stop().catch(() => {
			this.notify(Z.actionFailed, "feedback");
		});
	}
	async movePtz(e) {
		if (!this.config || !this.hass || !this.opened || !ni(this.hass, this.config, e) || this.ptz.busy) return !1;
		let t = this.ptz.move(this.config.ptz?.adapter === "buttons" ? function(e, t) {
			return {
				move(n) {
					if (!ti.includes(n)) return Promise.reject(/* @__PURE__ */ Error("Unsupported direction."));
					let r = t[n];
					return !/^button\.[a-z0-9_]+$/.test(r) || !e.states[r] || e.states[r]?.state === "unavailable" ? Promise.reject(/* @__PURE__ */ Error("Movement button unavailable.")) : e.callService("button", "press", { entity_id: r });
				},
				stop() {
					return Promise.resolve();
				}
			};
		}(this.hass, this.config.ptz.buttons) : function(e, t) {
			if (!/^camera\.[a-z0-9_]+$/.test(t)) throw Error("Invalid camera.");
			return {
				move(n) {
					if (!ei.includes(n)) return Promise.reject(/* @__PURE__ */ Error("Invalid direction."));
					let r = n === "left" || n === "right" ? "pan" : n === "up" || n === "down" ? "tilt" : "zoom", i = n === "zoom_in" ? "ZOOM_IN" : n === "zoom_out" ? "ZOOM_OUT" : n.toUpperCase(), a = r === "zoom";
					return e.callService("onvif", "ptz", {
						entity_id: t,
						move_mode: a ? "RelativeMove" : "ContinuousMove",
						...a ? {} : { continuous_duration: .5 },
						distance: a ? .1 : .3,
						speed: .3,
						[r]: i
					});
				},
				stop() {
					return e.callService("onvif", "ptz", {
						entity_id: t,
						move_mode: "Stop"
					});
				}
			};
		}(this.hass, this.config.camera), e);
		this.requestUpdate();
		try {
			return await t, !0;
		} catch {
			return this.notify(Z.actionFailed, "feedback"), !1;
		} finally {
			this.requestUpdate();
		}
	}
	constructor() {
		super(), this.media = new dr(), this.configRevision = 0, this.loadGeneration = 0, this.subscriptionGeneration = 0, this.joystickRun = 0, this.ptz = new ri(), this.onVisibility = () => {
			document.hidden && (this.stopPtz(), this.stopTalking(), this.hideTooltip());
		}, this.onWindowBlur = () => {
			this.stopTalking(), this.hideTooltip();
		}, this.onTooltipEnter = (e) => {
			let t = e.composedPath().find((e) => e instanceof HTMLElement && !!e.dataset.tooltip);
			if (!t || t === this.tooltipTarget || e instanceof PointerEvent && e.pointerType === "touch") return;
			this.tooltipTarget = t;
			let n = t.getBoundingClientRect(), r = t.dataset.tooltip, i = Math.min(window.innerWidth / 2, r.length * 4 + 16);
			this.tooltip = {
				label: r,
				x: Math.max(i, Math.min(window.innerWidth - i, n.left + n.width / 2)),
				y: n.top < 42 ? n.bottom + 6 : n.top - 6,
				below: n.top < 42
			};
		}, this.onTooltipLeave = (e) => {
			let t = e.relatedTarget;
			t instanceof Node && this.tooltipTarget?.contains(t) || this.hideTooltip();
		}, this.opened = !1, this.controlsVisible = !0, this.joystickOffset = {
			x: 0,
			y: 0
		}, this.pending = /* @__PURE__ */ new Set(), this.streamRevision = 0, this.duration = 30, this.requestedCamera = "", this.configError = "", this.hasAudio = !1, this.twoWay = !1, this.muted = !0, this.microphone = "off";
	}
	setConfig(e) {
		if (this.stopPtz(), this.loadGeneration++, this.opened && this.closeConsole(), typeof e == "object" && e && "camera" in e && e.camera === "") {
			this.config = void 0, this.requestedCamera = "";
			return;
		}
		if (typeof e != "object" || !e || !("camera" in e)) throw Error("Select a configured camera.");
		if ([
			"controls",
			"ptz",
			"media",
			"assume_always_on"
		].some((t) => t in e)) throw Error("Configure camera controls in the Camera Console integration.");
		let t = un({
			camera: e.camera,
			..."name" in e ? { name: e.name } : {}
		});
		this.cardName = t.name, this.requestedCamera = t.camera, this.config = void 0, this.configError = "", this.configRevision++, this.pending = /* @__PURE__ */ new Set(), this.isConnected && this.hass && this.loadConfig();
	}
	async saveMedia(e) {
		let t = this.config, n = this.hass;
		if (!t || !n || !this.opened || this.media.busy(t.camera)) return;
		let r = this.configRevision;
		e === "recording" && (this.clearHideTimer(), this.stopTalking(), this.stopPtz(), this.hideTooltip());
		let i = this.media.save(n, t, e, this.duration);
		this.notify(Z.mediaPending, "media"), this.requestUpdate();
		try {
			await i, r === this.configRevision && this.notify(e === "snapshot" ? "Snapshot saved to My media." : "Recording saved to My media.", "media");
		} catch {
			r === this.configRevision && this.notify(Z.actionFailed, "media");
		} finally {
			this.requestUpdate(), this.scheduleHide();
		}
	}
	renderMedia() {
		let e = this.config;
		if (!e?.media?.recording && !e?.media?.snapshot) return j;
		let t = this.media.busy(e.camera);
		return k`<section class="media" aria-label=${Z.media}>
      ${e.media?.recording ? k`
              <select
                aria-label=${Z.duration}
                title=${Z.duration}
                .value=${String(this.duration)}
                ?disabled=${t}
                @change=${(e) => {
			let t = Number(e.currentTarget.value);
			J.includes(t) && (this.duration = t);
		}}
              >
                ${J.map((e) => k`<option value=${e} ?selected=${e === this.duration}>${e} s</option>`)}
              </select>
              ${this.iconButton(Z.recording, "videocam-outline", () => void this.saveMedia("recording"), t || !Y(this.hass, e, "recording"))}
              ${!Y(this.hass, e, "recording") && !t ? k`<small>${Z.mediaUnavailable}</small>` : j}
            ` : j}
      ${e.media?.snapshot ? this.iconButton(Z.snapshot, "camera-outline", () => void this.saveMedia("snapshot"), t || !Y(this.hass, e, "snapshot")) : j}
    </section>`;
	}
	getCardSize() {
		return 3;
	}
	static getStubConfig(e) {
		return { camera: "" };
	}
	static getConfigElement() {
		return document.createElement("ha-camera-console-editor");
	}
	get dialog() {
		return this.renderRoot.querySelector("dialog");
	}
	async openConsole() {
		this.opened || !await this.loadConfig() || this.opened || (this.hasAudio = !1, this.twoWay = !1, this.muted = !0, this.microphone = "off", this.controlsVisible = !0, this.opened = !0, await this.updateComplete, this.isConnected && this.dialog && !this.dialog.open && this.dialog.showModal(), this.scheduleHide());
	}
	clearHideTimer() {
		clearTimeout(this.hideTimer), this.hideTimer = void 0;
	}
	scheduleHide() {
		this.clearHideTimer(), !this.opened || !this.controlsVisible || this.talkPointer !== void 0 || this.talkKey || this.config && this.media.recording(this.config.camera) || (this.hideTimer = setTimeout(() => {
			this.joystickPointer !== void 0 || this.renderRoot.querySelector("header :focus-visible, main :focus-visible, .joystick :focus-visible") ? this.scheduleHide() : this.hideControls();
		}, di));
	}
	hideControls(e) {
		this.clearHideTimer(), this.stopPtz(), this.stopTalking(), this.hideTooltip(), this.controlsVisible = !1, e?.detail === 0 && this.updateComplete.then(() => this.renderRoot.querySelector(".reveal")?.focus());
	}
	showControls(e) {
		this.controlsVisible = !0, this.scheduleHide(), e.detail === 0 && this.updateComplete.then(() => this.renderRoot.querySelector(".close")?.focus());
	}
	updateJoystick(e) {
		let t = e.currentTarget.getBoundingClientRect(), n = e.clientX - (t.left + t.width / 2), r = e.clientY - (t.top + t.height / 2), i = Math.hypot(n, r), a = i > 30 ? 30 / i : 1;
		this.joystickOffset = {
			x: n * a,
			y: r * a
		};
		let o = this.joystickDirection;
		this.joystickDirection = i < 10 ? void 0 : Math.abs(n) > Math.abs(r) ? n < 0 ? "left" : "right" : r < 0 ? "up" : "down", o !== this.joystickDirection && this.ptz.busy && this.ptz.stop().catch(() => {
			this.notify(Z.actionFailed, "feedback");
		});
	}
	startJoystick(e) {
		if (!this.config || !X(this.hass, this.config) || this.ptz.busy || this.joystickPointer !== void 0) return;
		e.preventDefault(), this.joystickPointer = e.pointerId, e.currentTarget.setPointerCapture(e.pointerId), this.updateJoystick(e);
		let t = ++this.joystickRun;
		this.runJoystick(t);
	}
	async runJoystick(e) {
		for (; e === this.joystickRun && this.joystickPointer !== void 0;) {
			let e = this.joystickDirection;
			if (e) {
				if (!await this.movePtz(e)) {
					this.stopPtz();
					return;
				}
			} else await new Promise((e) => setTimeout(e, 50));
		}
	}
	closeConsole() {
		this.stopTalking(), this.hideTooltip(), this.stopPtz(), this.dialog?.close();
	}
	onClose() {
		this.stopTalking(), this.hideTooltip(), this.clearHideTimer(), this.stopPtz(), this.opened = !1, this.updateComplete.then(() => this.renderRoot.querySelector(".open")?.focus());
	}
	notify(e, t) {
		this.dispatchEvent(new CustomEvent("hass-notification", {
			detail: {
				message: e,
				id: `camera-console-${this.config?.camera ?? this.requestedCamera}-${t}`
			},
			bubbles: !0,
			composed: !0
		}));
	}
	async runAction(e, t) {
		if (this.pending.has(e)) return;
		let n = this.configRevision;
		this.pending = /* @__PURE__ */ new Set([...this.pending, e]), this.notify(Z.requestPending, e);
		try {
			await t(), n === this.configRevision && this.notify(Z.requestSent, e);
		} catch {
			n === this.configRevision && this.notify(Z.actionFailed, e);
		} finally {
			if (n === this.configRevision) {
				let t = new Set(this.pending);
				t.delete(e), this.pending = t;
			}
		}
	}
	renderView(e) {
		let t = this.config;
		if (!t) return j;
		if (!dn(this.hass, t)) {
			let e = V(this.hass, U(t)), n = V(this.hass, t.camera), r = V(this.hass, t.controls.power)?.state === "off" || n?.state === "off" || e?.state === "off" ? Z.poweredOff : H(e) ? !t.controls.power && !t.assume_always_on ? Z.configurePower : Z.waitingForPower : Z.unavailable;
			return k`<div class="placeholder" role="status">
        ${$("cctv-off")}
        <span>${r}</span>
      </div>`;
		}
		return e ? ln(e ? this.streamRevision : "preview", k`<ha-console-camera-player
        .hass=${this.hass}
        .entity=${U(t)}
        .live=${e}
        @console-audio-state=${(n) => {
			if (!e) return;
			let r = n.detail;
			r.hasAudio !== void 0 && (this.hasAudio = r.hasAudio), r.twoWay !== void 0 && (this.twoWay = !t.video_source && r.twoWay), r.microphone !== void 0 && (this.microphone = r.microphone);
		}}
      ></ha-console-camera-player>`) : k`<ha-console-camera-preview
        .hass=${this.hass}
        .entity=${U(t)}
      ></ha-console-camera-preview>`;
	}
	cameraStatus() {
		if (!this.config) return Z.unavailable;
		if (V(this.hass, this.config.controls.power)?.state === "off" || V(this.hass, this.config.camera)?.state === "off") return "Off";
		let e = V(this.hass, U(this.config));
		return H(e) ? e.state.charAt(0).toUpperCase() + e.state.slice(1) : "Unavailable";
	}
	iconButton(e, t, n, r = !1, i, a) {
		return k`<button
      class="icon-button"
      type="button"
      data-tooltip=${e}
      aria-label=${e}
      role=${a ?? "button"}
      aria-checked=${a === "switch" ? String(i) : j}
      aria-pressed=${a !== "switch" && i !== void 0 ? String(i) : j}
      ?disabled=${r || !!this.config && this.media.recording(this.config.camera)}
      @click=${n}
    >
      ${$(t)}
    </button>`;
	}
	get player() {
		return this.renderRoot.querySelector("dialog ha-console-camera-player");
	}
	toggleMute() {
		this.muted = !this.muted, this.player?.setMuted(this.muted);
	}
	startTalking() {
		this.twoWay && this.microphone !== "denied" && this.player?.setTalking(!0).catch(() => {
			this.microphone = "denied", this.notify("Microphone audio could not be started.", "microphone");
		});
	}
	stopTalking() {
		let e = this.talkPointer !== void 0 || !!this.talkKey;
		this.talkPointer = void 0, this.talkKey = void 0, this.player?.setTalking(!1).catch(() => {
			this.notify("Microphone audio could not be stopped.", "microphone");
		}), e && this.scheduleHide();
	}
	renderTalk() {
		if (!this.twoWay) return j;
		let e = this.microphone === "on" || this.microphone === "connecting";
		return k`<button
      class="icon-button talk"
      type="button"
      data-tooltip=${Z.microphone}
      aria-label=${Z.microphone}
      aria-pressed=${String(e)}
      ?disabled=${this.microphone === "denied" || !!this.config && this.media.recording(this.config.camera)}
      @pointerdown=${(e) => {
			e.button !== 0 || this.talkPointer !== void 0 || this.talkKey || (e.preventDefault(), this.talkPointer = e.pointerId, e.currentTarget.setPointerCapture(e.pointerId), this.startTalking());
		}}
      @pointerup=${(e) => {
			this.talkPointer === e.pointerId && this.stopTalking();
		}}
      @pointercancel=${(e) => {
			this.talkPointer === e.pointerId && this.stopTalking();
		}}
      @lostpointercapture=${(e) => {
			this.talkPointer === e.pointerId && this.stopTalking();
		}}
      @keydown=${(e) => {
			[" ", "Enter"].includes(e.key) && (e.preventDefault(), e.repeat || this.talkPointer !== void 0 || this.talkKey || (this.talkKey = e.key, this.startTalking()));
		}}
      @keyup=${(e) => {
			e.key === this.talkKey && (e.preventDefault(), this.stopTalking());
		}}
      @blur=${() => {
			this.talkKey && this.stopTalking();
		}}
    >
      ${$(e ? "mic-outline" : "mic-off-outline")}
    </button>`;
	}
	renderSwitch(e, t, n) {
		if (!n.controls[e]) return j;
		let r = V(t, n.controls[e]), i = G(r), a = e === "power" ? Z.power : e === "motion" ? Z.motion : Z.motionTracking;
		return this.iconButton(a, e === "power" ? "power-outline" : e === "motion" ? "eye-outline" : "locate-outline", () => {
			i && this.runAction(e, () => e === "power" ? ir(t, n, r.state !== "on") : e === "motion" ? ar(t, n, r.state !== "on") : or(t, n, r.state !== "on"));
		}, !i || this.pending.has(e), r?.state === "on", "switch");
	}
	renderSelect(e, t, n) {
		let r = n.controls[e];
		if (!r) return j;
		let i = V(t, r), a = W(i), o = H(i) && a.includes(i.state), s = e === "night_mode" ? Z.nightMode : Z.resolution, c = {
			on: "moon-outline",
			night: "moon-outline",
			off: "sunny-outline",
			day: "sunny-outline",
			auto: "contrast-outline"
		};
		return e === "night_mode" && a.length >= 2 && a.every((e) => c[e.toLowerCase()]) ? k`<div class="toolbar" role="group" aria-label=${s}>
        ${a.map((e) => this.iconButton(`${s}: ${e}`, c[e.toLowerCase()], () => {
			o && e !== i?.state && this.runAction("night", () => cr(t, n, e));
		}, !o || this.pending.has("night"), e === i?.state))}
      </div>` : k`<label class="select-control" title=${s}>
      ${$(e === "resolution" ? "options-outline" : "moon-outline")}
      <select
        aria-label=${s}
        .value=${i?.state ?? ""}
        ?disabled=${!o || this.media.recording(n.camera) || e === "night_mode" && this.pending.has("night")}
        @change=${(s) => {
			let c = s.currentTarget, l = c.value;
			c.value = i?.state ?? "", a.includes(l) && (e === "night_mode" ? this.runAction("night", () => cr(t, n, l)) : o && t.callService("select", "select_option", {
				entity_id: r,
				option: l
			}).catch(() => {
				this.notify(Z.actionFailed, "feedback");
			}));
		}}
      >
        ${o ? j : k`<option value="">${Z.controlUnavailable}</option>`}
        ${a.map((e) => k`<option value=${e} ?selected=${e === i?.state}>${e}</option>`)}
      </select>
    </label>`;
	}
	renderControls() {
		let e = this.config, t = this.hass;
		if (!e || !t) return j;
		let n = V(t, e.controls.sensitivity), r = K(n), i = rr(n);
		return !e.controls.motion && !e.controls.motion_tracking && !e.controls.night_mode && !e.controls.resolution && !e.controls.sensitivity ? j : k`<section class="controls toolbar" aria-label=${Z.controls}>
      ${this.renderSwitch("motion", t, e)}
      ${this.renderSwitch("motion_tracking", t, e)}
      ${this.renderSelect("night_mode", t, e)}
      ${this.renderSelect("resolution", t, e)}
      ${e.controls.sensitivity ? k`<label class="control"
              >${Z.sensitivity}
              <input
                aria-label=${Z.sensitivity}
                type="number"
                .value=${i === void 0 ? "" : String(i)}
                min=${r?.min ?? 0}
                max=${r?.max ?? 0}
                step=${r?.step ?? 1}
                ?disabled=${!r || i === void 0 || this.pending.has("sensitivity") || this.media.recording(e.camera)}
                @change=${(n) => {
			let r = n.currentTarget, a = r.valueAsNumber;
			r.value = i === void 0 ? "" : String(i), this.runAction("sensitivity", () => sr(t, e, a));
		}}
              />
            </label>` : j}
    </section>`;
	}
	renderPtz() {
		if (this.config?.ptz?.adapter !== "onvif") return j;
		let e = X(this.hass, this.config);
		return k`<section class="controls toolbar" aria-label=${Z.movement}>
      ${this.iconButton(Z.directions.zoom_in, "add-outline", () => void this.movePtz("zoom_in"), !e || this.ptz.busy)}
      ${this.iconButton(Z.directions.zoom_out, "remove-outline", () => void this.movePtz("zoom_out"), !e || this.ptz.busy)}
      ${this.iconButton(Z.stop, "stop-outline", () => this.stopPtz(), !this.ptz.busy)}
    </section>`;
	}
	renderJoystick() {
		if (!this.config?.ptz || !X(this.hass, this.config)) return j;
		let e = (e) => {
			e.pointerId === this.joystickPointer && this.stopPtz();
		};
		return k`<div
      class="joystick"
      role="group"
      tabindex="0"
      aria-label="Camera joystick. Use arrow keys to move."
      @keydown=${(e) => {
			let t = {
				ArrowLeft: "left",
				ArrowRight: "right",
				ArrowUp: "up",
				ArrowDown: "down"
			}[e.key];
			t && (e.preventDefault(), this.movePtz(t));
		}}
      @keyup=${() => this.stopPtz()}
      @blur=${() => this.stopPtz()}
      @pointerdown=${this.startJoystick}
      @pointermove=${(e) => {
			e.pointerId === this.joystickPointer && this.updateJoystick(e);
		}}
      @pointerup=${e}
      @pointercancel=${e}
      @lostpointercapture=${e}
    >
      <span
        style=${`transform: translate(${this.joystickOffset.x}px, ${this.joystickOffset.y}px)`}
      ></span>
    </div>`;
	}
	render() {
		let e = this.config;
		if (!e) return k`<ha-card role="status"
        >${this.configError || "Select a configured camera in the card editor."}</ha-card
      >`;
		let t = V(this.hass, e.camera)?.attributes.friendly_name, n = e.name ?? (typeof t == "string" ? t : e.camera), r = V(this.hass, e.controls.power), i = this.media.recording(e.camera);
		return k`
      <ha-card class="card">
        <div class="preview" aria-hidden="true" inert>
          ${this.opened ? j : this.renderView(!1)}
        </div>
        <div class="caption">
          <strong>${n}</strong><span>${this.cameraStatus()}</span>
        </div>
        ${i && !this.opened ? this.renderRecordingBadge() : j}
        <button
          class="open"
          aria-label=${Z.open + ": " + n}
          @click=${this.openConsole}
        ></button>
        ${e.controls.power && !this.opened ? k`<button
                class="preview-power"
                role="switch"
                data-tooltip=${Z.power}
                aria-label=${Z.power + ": " + n}
                aria-checked=${String(r?.state === "on")}
                ?disabled=${i || !this.hass || !G(r) || this.pending.has("power")}
                @click=${() => {
			let t = this.hass;
			t && G(r) && this.runAction("power", () => ir(t, e, r.state !== "on"));
		}}
              >
                ${$("power-outline")}
              </button>` : j}
      </ha-card>
      <dialog
        class=${/Android/i.test(navigator.userAgent) ? "android" : ""}
        aria-labelledby="console-title"
        @close=${this.onClose}
      >
        ${this.opened ? k` <ha-card
                class="console-card"
                @pointerdown=${this.scheduleHide}
                @keydown=${this.scheduleHide}
              >
                <div class="view">${this.renderView(!0)}</div>
                ${this.controlsVisible ? j : k`<button
                        class="reveal"
                        aria-label=${Z.showControls}
                        @click=${this.showControls}
                      ></button>`}
                <header ?hidden=${!this.controlsVisible}>
                  <button
                    class="icon-button close"
                    autofocus
                    data-tooltip=${Z.close}
                    aria-label=${Z.close}
                    @click=${this.closeConsole}
                  >
                    ${$("close-outline")}
                  </button>
                  <div class="heading">
                    <h2 id="console-title">${n}</h2>
                    <span>${this.cameraStatus()}</span>
                  </div>
                  ${i ? this.renderRecordingBadge() : j}
                  ${dn(this.hass, e) ? this.iconButton(Z.retry, "refresh-outline", () => {
			this.hasAudio = !1, this.twoWay = !1, this.muted = !0, this.microphone = "off", this.streamRevision++;
		}) : j}
                  ${this.hasAudio ? this.iconButton(this.muted ? Z.unmute : Z.mute, this.muted ? "volume-mute-outline" : "volume-high-outline", () => this.toggleMute(), !1, !this.muted) : j}
                  ${this.renderTalk()}
                  ${this.iconButton(Z.hideControls, "eye-off-outline", () => this.hideControls())}
                  ${this.hass ? this.renderSwitch("power", this.hass, e) : j}
                </header>
                ${!this.controlsVisible && this.hass && e.controls.power ? k`<div class="floating-power">
                        ${this.renderSwitch("power", this.hass, e)}
                      </div>` : j}
                ${this.controlsVisible && !i ? this.renderJoystick() : j}
                <main
                  id="console-controls"
                  class=${`${this.config?.ptz && X(this.hass, this.config) ? "with-joystick" : ""} ${i ? "recording" : ""}`}
                  aria-label=${Z.controls}
                  ?hidden=${!this.controlsVisible}
                  aria-disabled=${String(i)}
                  @scroll=${this.scheduleHide}
                >
                  ${this.renderControls()} ${this.renderPtz()}
                  ${e.controls.entities?.length ? k`<ha-console-entity-controls
                          ?inert=${i}
                          .hass=${this.hass}
                          .entities=${e.controls.entities}
                        ></ha-console-entity-controls>` : j}
                  ${this.renderMedia()}
                </main>
              </ha-card>` : j}
        ${this.opened ? this.renderTooltip() : j}
      </dialog>
      ${this.opened ? j : this.renderTooltip()}
    `;
	}
	renderTooltip() {
		let e = this.tooltip;
		return e ? k`<div
      class="tooltip"
      role="tooltip"
      style=${`left:${e.x}px;top:${e.y}px;transform:translate(-50%,${e.below ? "0" : "-100%"})`}
    >
      ${e.label}
    </div>` : j;
	}
	renderRecordingBadge() {
		return k`<span
      class="recording-badge"
      role="status"
      aria-label=${Z.recordingActive}
    >
      <span class="recording-dot" aria-hidden="true"></span> REC
    </span>`;
	}
	static {
		this.styles = o`
    :host {
      display: block;
      min-width: 0;
      color: var(--primary-text-color, #222);
    }
    .card {
      position: relative;
      display: block;
      overflow: hidden;
      background: var(--card-background-color, #fff);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .preview {
      pointer-events: none;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      background: var(--secondary-background-color, #222);
    }
    .preview ha-console-camera-player {
      height: 100%;
    }
    .preview ha-console-camera-preview {
      height: 100%;
    }
    .preview .placeholder {
      height: 100%;
      min-height: 0;
      box-sizing: border-box;
    }
    .caption {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 12px 16px;
    }
    .caption strong,
    .heading h2 {
      overflow-wrap: anywhere;
      min-width: 0;
    }
    .caption span,
    .heading span {
      color: var(--secondary-text-color, #666);
      font-size: 0.85rem;
    }
    button,
    select,
    input {
      font: inherit;
    }
    button {
      cursor: pointer;
      color: var(--primary-text-color, #222);
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #aaa);
      border-radius: 8px;
      padding: 0.6rem 0.85rem;
    }
    button:focus-visible,
    select:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .open {
      position: absolute;
      inset: 0;
      z-index: 1;
      width: 100%;
      height: 100%;
      border: 0;
      background: transparent;
      border-radius: inherit;
    }
    .open:focus-visible {
      outline-offset: -3px;
    }
    .preview-power {
      position: absolute;
      top: 10px;
      right: 10px;
      z-index: 2;
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      padding: 10px;
      border-radius: 50%;
      color: #fff;
      background: #222c;
      border-color: #ffffff60;
    }
    .preview-power[aria-checked="true"] {
      background: var(--primary-color, #03a9f4);
    }
    .preview-power svg {
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
    }
    dialog {
      --console-safe-top: env(safe-area-inset-top, 0px);
      --console-safe-right: env(safe-area-inset-right, 0px);
      --console-safe-bottom: env(safe-area-inset-bottom, 0px);
      --console-safe-left: env(safe-area-inset-left, 0px);
      --console-gap: clamp(8px, 2vmin, 24px);
      position: fixed;
      inset: var(--console-safe-top) var(--console-safe-right)
        var(--console-safe-bottom) var(--console-safe-left);
      box-sizing: border-box;
      margin: auto;
      width: calc(
        100% - var(--console-safe-left) - var(--console-safe-right) - 2 *
          var(--console-gap)
      );
      max-width: none;
      height: calc(
        100dvh - var(--console-safe-top) - var(--console-safe-bottom) - 2 *
          var(--console-gap)
      );
      max-height: none;
      border: 0;
      border-radius: var(--camera-console-dialog-radius, 16px);
      padding: 0;
      overflow: hidden;
      color: var(--primary-text-color, #222);
      background: var(--card-background-color, #fff);
      box-shadow: 0 12px 40px #0005;
    }
    dialog::backdrop {
      background: #0008;
    }
    .console-card {
      position: relative;
      display: block;
      width: 100%;
      height: 100%;
      overflow: hidden;
      border: 0;
      border-radius: inherit;
    }
    .reveal {
      position: absolute;
      inset: 0;
      z-index: 3;
      width: 100%;
      height: 100%;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
    }
    .reveal:focus-visible {
      outline-offset: -3px;
    }
    header {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      z-index: 3;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      color: #fff;
      background: linear-gradient(#000a, transparent);
    }
    header[hidden] {
      display: none;
    }
    .floating-power {
      position: absolute;
      top: 0.75rem;
      right: 1rem;
      z-index: 4;
    }
    header button {
      color: #fff;
      background: #222c;
      border-color: #ffffff60;
    }
    .heading {
      flex: 1;
      min-width: 0;
    }
    h2,
    h3 {
      margin: 0;
    }
    h2 {
      font-size: 1.25rem;
    }
    .heading span {
      color: #fffd;
    }
    main {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 1;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: 0.5rem;
      max-height: 55%;
      overflow: auto;
      padding: 0.75rem;
      box-sizing: border-box;
    }
    main[hidden] {
      display: none;
    }
    main ha-console-entity-controls {
      flex: 1 1 100%;
      min-width: 0;
    }
    .view {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      background: #000;
    }
    .view ha-console-camera-player {
      height: 100%;
    }
    .placeholder {
      display: grid;
      place-items: center;
      align-content: center;
      gap: 0.4rem;
      min-height: 120px;
      padding: 1rem;
      color: var(--secondary-text-color, #666);
      background: var(--secondary-background-color, #eee);
    }
    .placeholder svg {
      width: 40px;
      height: 40px;
      opacity: 0.75;
    }
    .view .placeholder {
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }
    .controls {
      color: #fff;
    }
    .controls:not(.media) {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.35rem 1rem;
    }
    .controls h3 {
      font-size: 0.95rem;
    }
    .controls .control {
      flex: 1 1 130px;
      margin: 0;
    }
    .controls button,
    .controls select,
    .controls input[type="number"] {
      color: #fff;
      background: #222c;
      border-color: #ffffff60;
    }
    .ptz {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }
    .joystick {
      position: absolute;
      z-index: 2;
      left: 1rem;
      bottom: 1rem;
      display: grid;
      place-items: center;
      width: clamp(76px, 16vmin, 112px);
      aspect-ratio: 1;
      border: 1px solid #ffffff80;
      border-radius: 50%;
      background: #1118;
      touch-action: none;
      user-select: none;
      cursor: grab;
    }
    main.with-joystick {
      left: clamp(94px, 19vmin, 132px);
    }
    .icon-button {
      display: inline-grid;
      place-items: center;
      flex: 0 0 auto;
      width: 44px;
      height: 44px;
      padding: 9px;
      border-radius: 50%;
      color: #fff;
      background: #222c;
      border-color: #ffffff60;
    }
    .icon-button svg,
    .select-control svg {
      width: 100%;
      height: 100%;
    }
    .icon-button[aria-checked="true"],
    .icon-button[aria-pressed="true"] {
      background: #167da5;
      border-color: #70d7f0;
    }
    .icon-button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    .talk {
      touch-action: none;
      user-select: none;
    }
    .tooltip {
      position: fixed;
      z-index: 20;
      pointer-events: none;
      padding: 0.35rem 0.65rem;
      border-radius: 6px;
      background: #222;
      color: #fff;
      font-size: 0.8rem;
      line-height: 1.3;
      white-space: nowrap;
      box-shadow: 0 2px 8px #0005;
    }
    .recording-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.35rem 0.65rem;
      border-radius: 20px;
      background: #351010;
      color: #fff;
      font-weight: 700;
      font-size: 0.85rem;
    }
    .card > .recording-badge {
      position: absolute;
      top: 0.75rem;
      left: 0.75rem;
      z-index: 3;
      pointer-events: none;
    }
    .recording-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #ff3838;
      animation: recording-blink 1s ease-in-out infinite alternate;
    }
    @keyframes recording-blink {
      to {
        opacity: 0.25;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .recording-dot {
        animation: none;
      }
    }
    main.recording {
      opacity: 0.5;
    }
    .toolbar,
    .select-control {
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }
    .select-control svg {
      width: 24px;
      height: 24px;
      flex: 0 0 24px;
    }
    .joystick span {
      width: 34%;
      aspect-ratio: 1;
      border: 1px solid #fffa;
      border-radius: 50%;
      background: #fffc;
      pointer-events: none;
    }
    .media {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-left: auto;
      color: #fff;
      max-width: 100%;
      box-sizing: border-box;
    }
    .media select {
      height: 44px;
      box-sizing: border-box;
      max-width: none;
      color: #fff;
      background: #222c;
      border: 1px solid #ffffff60;
      border-radius: 18px;
    }
    .control {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      min-height: 44px;
      margin-top: 0.5rem;
    }
    select {
      max-width: 55%;
      padding: 0.5rem;
      color: inherit;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #aaa);
      border-radius: 6px;
    }
    input[type="number"] {
      width: 7rem;
      max-width: 40%;
      padding: 0.5rem;
      color: inherit;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #aaa);
      border-radius: 6px;
    }
    input[role="switch"] {
      width: 22px;
      height: 22px;
      accent-color: var(--primary-color, #03a9f4);
    }
    @media (max-width: 520px) {
      header {
        display: flex;
        flex-wrap: wrap;
        padding: 0.6rem;
        gap: 0.5rem;
      }
      header .heading {
        flex: 1 1 100%;
        order: -1;
      }
      header button {
        min-width: 0;
        padding: 0.5rem;
        font-size: 0.85rem;
      }
      main {
        padding: 0.6rem;
      }
      button {
        min-height: 44px;
      }
    }
    @media (orientation: landscape) {
      dialog.android {
        --console-safe-top: max(env(safe-area-inset-top, 0px), 24px);
        --console-safe-right: max(env(safe-area-inset-right, 0px), 48px);
        --console-safe-bottom: env(safe-area-inset-bottom, 0px);
        --console-safe-left: max(env(safe-area-inset-left, 0px), 48px);
      }
    }
  `;
	}
};
customElements.get("ha-camera-console") || customElements.define("ha-camera-console", ea), typeof window < "u" && (window.customCards = window.customCards ?? [], window.customCards.some((e) => e.type === "ha-camera-console") || window.customCards.push({
	type: "ha-camera-console",
	name: "Camera Console",
	description: "Open a camera console from your dashboard."
}));
