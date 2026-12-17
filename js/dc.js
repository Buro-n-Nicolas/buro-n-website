/* Buro-N — kleine runtime die de pagina-logica (menu, cookies, sliders, kalender, formulier) tekent.
   Elke pagina definieert een class Component met renderVals(); deze runtime koppelt de waarden aan de HTML. */
(function () {
  'use strict';
  var CFG = window.BURO_N_CONFIG || {};
  var COOKIE_KEY = 'buro-n-cookiekeuze';
  var COOKIE_DAYS = CFG.cookieDays || 182;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (p) {
    Object.assign(this.state, typeof p === 'function' ? p(this.state) : p);
    if (this.__render) this.__render();
  };
  DCLogic.prototype.forceUpdate = function () { if (this.__render) this.__render(); };
  window.DCLogic = DCLogic;

  function get(scope, path) {
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
  }
  var BOOL = { disabled: 1, hidden: 1, checked: 1 };

  function ownedBy(el, root) {
    // hoort dit element bij deze root, en niet bij een kloon van een lijst daarbinnen?
    var c = el.closest('[data-clone]');
    return !c || c === root || !root.contains(c);
  }

  function bind(root, scope) {
    // 1. lijsten
    var tpls = root.querySelectorAll('template[data-for]');
    Array.prototype.forEach.call(tpls, function (t) {
      if (!ownedBy(t, root)) return;
      var id = t.__id || (t.__id = 'f' + Math.random().toString(36).slice(2));
      var old = t.parentNode.querySelectorAll('[data-clone="' + id + '"]');
      Array.prototype.forEach.call(old, function (n) { n.remove(); });
      var list = get(scope, t.getAttribute('data-for')) || [];
      var as = t.getAttribute('data-as');
      list.forEach(function (item) {
        var sub = Object.create(scope); sub[as] = item;
        Array.prototype.forEach.call(t.content.children, function (node) {
          var n = node.cloneNode(true);
          n.setAttribute('data-clone', id);
          t.parentNode.insertBefore(n, t);
          bind(n, sub);
        });
      });
    });
    // 2. elementen
    var els = [root].concat(Array.prototype.slice.call(root.querySelectorAll('*')));
    els.forEach(function (el) {
      if (el.nodeType !== 1 || !ownedBy(el, root)) return;
      if (el.tagName === 'TEMPLATE') return;
      var attrs = el.attributes;
      for (var i = 0; i < attrs.length; i++) {
        var a = attrs[i], n = a.name, v = a.value;
        if (n === 'data-if') { el.hidden = !get(scope, v); }
        else if (n === 'data-t') { var tv = get(scope, v); el.textContent = tv == null ? '' : String(tv); }
        else if (n.indexOf('data-b-') === 0) {
          var prop = n.slice(7), val = get(scope, v);
          if (prop === 'style') el.setAttribute('style', val || '');
          else if (prop === 'value') { if (String(el.value) !== String(val)) el.value = val; }
          else if (BOOL[prop]) { if (val) el.setAttribute(prop, ''); else el.removeAttribute(prop); }
          else el.setAttribute(prop, val == null ? '' : String(val));
        }
        else if (n.indexOf('data-on-') === 0) {
          var ev = n.slice(8);
          el.__h = el.__h || {};
          if (!el.__h[ev]) {
            el.addEventListener(ev, function (e) {
              var f = this.__h[e.type];
              if (typeof f === 'function') f(e);
            });
          }
          el.__h[ev] = get(scope, v);
        }
      }
    });
  }

  function readCookie() {
    try {
      var raw = localStorage.getItem(COOKIE_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || (Date.now() - o.t) > COOKIE_DAYS * 864e5) return null;
      return o.v === 'all' || o.v === 'nec' ? o.v : null;
    } catch (e) { return null; }
  }
  function saveCookie(v) {
    try { localStorage.setItem(COOKIE_KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  window.mountPage = function (Component) {
    var root = document.getElementById('dc-root');
    var comp = new Component({});
    var stored = readCookie();
    if ('cookie' in comp.state && stored) { comp.state.cookie = stored; comp.state.extToggle = stored === 'all'; }
    var lastCookie = comp.state.cookie;
    comp.__render = function () {
      var vals = comp.renderVals();
      if (window.pagePatch) window.pagePatch(vals, comp);
      bind(root, vals);
      if (comp.state.cookie !== lastCookie && comp.state.cookie) { saveCookie(comp.state.cookie); }
      lastCookie = comp.state.cookie;
      if (window.afterRender) window.afterRender(vals, comp);
    };
    comp.__render();
    window.__page = comp;
  };
})();
