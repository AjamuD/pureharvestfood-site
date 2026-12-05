(function () {
  'use strict';
  document.querySelectorAll('form[data-whatsapp-enquiry]').forEach(function (form) {
    form.querySelector('button[type="submit"]').disabled = false;
    var result = form.querySelector('[data-enquiry-result]');
    var link = result.querySelector('a');
    form.addEventListener('input', function () {
      result.hidden = true;
      link.removeAttribute('href');
    });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var lines = ['Hello Pure Harvest, ' + form.dataset.whatsappEnquiry];
      new FormData(form).forEach(function (value, key) {
        if (key === 'consent') return;
        var text = String(value).trim();
        if (text) lines.push(key + ': ' + text);
      });
      lines.push('Please confirm the next steps, current prices and availability where applicable.');
      link.href = 'https://wa.me/18683618990?text=' + encodeURIComponent(lines.join('\n'));
      result.hidden = false;
      link.focus();
    });
  });
  // Existing home-page quote controls keep the same entry points.
  ['PalletQuote', 'Export'].forEach(function (name) {
    var id = name === 'PalletQuote' ? 'pallet-quote-popup' : 'export-form-popup';
    var popup = document.getElementById(id);
    if (!popup) return;
    var trigger;
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-modal', 'true');
    popup.setAttribute('aria-label', 'Request a quote');
    popup.querySelector('button').setAttribute('aria-label', 'Close quote form');
    window['open' + name + 'Form'] = function () {
      trigger = document.activeElement;
      popup.classList.remove('hidden');
      popup.style.display = 'block';
      popup.querySelector('input').focus();
    };
    window['close' + name + 'Form'] = function () {
      popup.classList.add('hidden');
      popup.style.display = 'none';
      if (trigger) requestAnimationFrame(function () { trigger.focus(); });
    };
    window['show' + name + 'Form'] = window['open' + name + 'Form'];
    popup.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') window['close' + name + 'Form']();
      if (event.key === 'Tab') {
        var controls = Array.from(popup.querySelectorAll('button:not(:disabled),input,select,textarea,a[href]')).filter(function (element) { return element.getClientRects().length; });
        var first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
  });
  document.querySelectorAll('.export-quote-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      window.showExportForm();
      var form = document.getElementById('export-form');
      form.dataset.whatsappEnquiry = 'I have an export enquiry (' + button.dataset.type + ').';
      form.querySelector('[data-enquiry-result]').hidden = true;
    });
  });
}());
