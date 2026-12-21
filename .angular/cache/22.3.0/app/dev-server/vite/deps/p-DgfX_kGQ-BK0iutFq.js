import { l as Y, r as J } from "./p-D5PHz5l0-wAy0ctsp.js";
import { c as l, n as c } from "./p-y45cRdhK-DCYgC2tL.js";
import { d as n$1 } from "./p-CAfEgd3V-BHV0qAoq.js";
// node_modules/@ionic/core/components/p-DgfX_kGQ.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var n = () => {
	const n = window;
	n.addEventListener("statusTap", (() => {
		J((() => {
			const o = document.elementFromPoint(n.innerWidth / 2, n.innerHeight / 2);
			if (!o) return;
			const c$1 = l(o);
			c$1 && new Promise(((o) => n$1(c$1, o))).then((() => {
				Y((async () => {
					c$1.style.setProperty("--overflow", "hidden"), await c(c$1, 300), c$1.style.removeProperty("--overflow");
				}));
			}));
		}));
	}));
};
export { n as startStatusTap };
