import { S as r, y as w } from "./p-CAfEgd3V-BHV0qAoq.js";
import { t as n } from "./p-D0YpjgON-CQ6tjdDc.js";
// node_modules/@ionic/core/components/p-CfLk71JL.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var s = (s, e, n$1, a, c) => {
	const p = s.ownerDocument.defaultView;
	let i = r(s);
	const m = (t) => i ? -t.deltaX : t.deltaX;
	return n({
		el: s,
		gestureName: "goback-swipe",
		gesturePriority: 101,
		threshold: 10,
		canStart: (t) => (i = r(s), ((t) => {
			const { startX: o } = t;
			return i ? o >= p.innerWidth - 50 : o <= 50;
		})(t) && e()),
		onStart: n$1,
		onMove: (t) => {
			a(m(t) / p.innerWidth);
		},
		onEnd: (o) => {
			const r = m(o), s = p.innerWidth, e = r / s, n = ((t) => i ? -t.velocityX : t.velocityX)(o), a = n >= 0 && (n > .2 || r > s / 2), f = (a ? 1 - e : e) * s;
			let g = 0;
			if (f > 5) {
				const t = f / Math.abs(n);
				g = Math.min(t, 540);
			}
			c(a, e <= 0 ? .01 : w(0, e, .9999), g);
		}
	});
};
export { s as createSwipeBackGesture };
