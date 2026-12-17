/* Buro-N — formulieren, afspraken en links die van de instellingen in config.js afhangen. */
(function () {
  'use strict';
  var CFG = window.BURO_N_CONFIG || {};
  // alleen https-links uit de instellingen gebruiken
  ['formEndpoint', 'bookingsUrl', 'uploadUrl', 'klantenzoneUrl'].forEach(function (k) {
    if (CFG[k] && !/^https:\/\/[^\s"'<>]+$/.test(CFG[k])) CFG[k] = '';
  });

  function send(subject, data) {
    if (data._gotcha) return Promise.resolve(true); // spam-robot: niets versturen
    delete data._gotcha;
    if (!CFG.formEndpoint) {
      var body = Object.keys(data).map(function (k) { return k + ': ' + data[k]; }).join('\n');
      window.location.href = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      return Promise.resolve(true);
    }
    var fd = new FormData();
    fd.append('_subject', subject);
    Object.keys(data).forEach(function (k) { fd.append(k, data[k]); });
    return fetch(CFG.formEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
      .then(function (r) { return r.ok; })
      .catch(function () { return false; });
  }
  window.buroSend = send;

  // Afspraken: eigen aanvraagkalender, of Microsoft Bookings als die ingesteld is
  window.pagePatch = function (vals, comp) {
    if (!('confirm' in vals)) return;
    if (!CFG.bookingsUrl) { vals.extOn = true; vals.extOff = false; }
    var ok = !vals.cantConfirm;
    vals.confirm = function () {
      if (!ok) return;
      var naam = (document.getElementById('afspraak-naam') || {}).value || '';
      var mail = (document.getElementById('afspraak-email') || {}).value || '';
      if (!mail) { var m = document.getElementById('afspraak-email'); if (m) { m.focus(); m.reportValidity && m.reportValidity(); } return; }
      send('Afspraakaanvraag via buro-n.be', { naam: naam, email: mail, afspraak: vals.summaryAppt })
        .then(function (sent) { if (sent) comp.setState({ confirmed: true }); else alert('Versturen lukte niet. Mail of bel ons gerust.'); });
    };
  };
  window.afterRender = function (vals) {
    var own = document.getElementById('eigen-kalender');
    var bk = document.getElementById('bookings-kalender');
    if (own && bk) {
      var useBookings = !!CFG.bookingsUrl;
      own.hidden = useBookings;
      bk.hidden = !useBookings;
      if (useBookings && vals.extOn && !bk.querySelector('iframe')) {
        var f = document.createElement('iframe');
        f.src = CFG.bookingsUrl; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.title = 'Afspraak maken bij Buro-N'; f.loading = 'lazy';
        f.style.cssText = 'width:100%;height:760px;border:0';
        bk.appendChild(f);
      }
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    // links uit de instellingen
    document.querySelectorAll('[data-cfg-href]').forEach(function (a) {
      var v = CFG[a.getAttribute('data-cfg-href')];
      if (v) a.href = v; else { a.href = 'mailto:' + CFG.email; a.removeAttribute('target'); }
    });
    document.querySelectorAll('[data-cfg-if]').forEach(function (el) {
      var v = CFG[el.getAttribute('data-cfg-if')];
      el.hidden = el.hasAttribute('data-cfg-not') ? !!v : !v;
    });

    // offerteformulier
    var form = document.getElementById('offerte-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var data = {};
        new FormData(form).forEach(function (v, k) { if (typeof v === 'string') data[k] = v; });
        var status = document.getElementById('offerte-status');
        var btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        send('Offerteaanvraag via buro-n.be', data).then(function (sent) {
          if (btn) btn.disabled = false;
          if (status) {
            status.hidden = false;
            status.textContent = sent
              ? 'Bedankt! Uw aanvraag is verstuurd. U krijgt zo snel mogelijk antwoord per mail.'
              : 'Versturen lukte niet. Mail ons op ' + CFG.email + ' of bel 0471 24 92 47.';
          }
          if (sent && CFG.formEndpoint) form.reset();
        });
      });
    }
  });
})();
