(function () {
  'use strict';
  function text(node) { return node ? node.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function details(action) {
    var modal = action.id === 'add-to-cart-btn' ? document.getElementById('product-modal') : null;
    var primary = action.id === 'add-to-cart' || action.id === 'sticky-add-to-cart';
    var scope = modal || (primary ? document : action.closest('.product-card, article, [class*="card"], .bg-white'));
    var heading = modal ? document.getElementById('modal-product-name') : primary ? document.getElementById('product-title') || document.querySelector('h1') : scope && scope.querySelector('h2,h3,h4');
    var quantity = scope && scope.querySelector('input[type="number"]');
    var radio = scope && scope.querySelector('input[type="radio"]:checked');
    var size = modal ? (document.getElementById('modal-order-size') || {}).value || '' : radio ? radio.value : text(scope && scope.querySelector('.size-option.active, .size-option.bg-primary'));
    if (!size && scope && scope.querySelector('select')) size = scope.querySelector('select').value;
    var flavor = primary ? text(document.querySelector('.flavor-option.border-primary span')) : '';
    return {name:text(heading), quantity:quantity, size:size, flavor:flavor};
  }
  document.addEventListener('click', function (event) {
    var action = event.target.closest('[data-whatsapp-order]');
    if (!action) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    var item = details(action);
    if (item.quantity && (!item.quantity.reportValidity() || !Number.isInteger(Number(item.quantity.value)) || Number(item.quantity.value) < 1)) {
      item.quantity.focus();
      return;
    }
    var lines = ['Hello Pure Harvest, I would like to enquire about ' + (item.name || 'your products') + '.'];
    if (item.size) lines.push('Size: ' + item.size);
    if (item.flavor) lines.push('Flavour: ' + item.flavor);
    lines.push('Quantity: ' + (item.quantity ? item.quantity.value : '1'));
    lines.push('Please confirm the current price, availability, payment and delivery options.');
    window.open('https://wa.me/18683618990?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener,noreferrer');
  }, true);
}());
