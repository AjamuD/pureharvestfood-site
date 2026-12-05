(function () {
  'use strict';

  var endpoint = window.PURE_HARVEST_INVENTORY_ENDPOINT || 'https://script.google.com/macros/s/AKfycbxYMsEv9tGhxRMB5LRsq5z2S-d_UqLtZhnk-0pUSHnkFHFFH8ZvfP2YkMPbaoGcXem-Vg/exec';
  var expiry;
  function resetStatuses() {
    document.querySelectorAll('.stock-indicator').forEach(function (indicator) {
      indicator.classList.remove('in-stock', 'low-stock', 'out-of-stock');
      indicator.classList.add('availability-unknown');
      indicator.parentElement.childNodes.forEach(function (node) {
        if (node.nodeType === 3 && node.textContent.trim()) node.textContent = ' Ask about availability ';
      });
    });
  }
  resetStatuses();
  var allowedStatuses = {
    'In Stock': 'in-stock',
    'Low Stock': 'low-stock',
    'Out of Stock': 'out-of-stock'
  };
  var productNames = {
    'garlic-powder': 'Garlic Flakes',
    'dehydrated-bay-leaves': 'Dehydrated Bay Leaves',
    'local-hot-pepper-powder': 'Local Hot Pepper Powder',
    'pimento-power': 'Pimento Power',
    'spicy-pimento-power': 'Spicy Pimento Power'
  };

  function updateCard(product) {
    var cards = document.querySelectorAll('.product-card');
    var productName = productNames[product.key];

    if (!productName) {
      return;
    }

    Array.prototype.forEach.call(cards, function (card) {
      var title = card.querySelector('h3');
      var indicator = card.querySelector('.stock-indicator');
      var inventoryKey = card.getAttribute('data-inventory-key');

      if (!indicator || (inventoryKey !== product.key && (!title || title.textContent.trim() !== productName))) {
        return;
      }

      var statusClass = allowedStatuses[product.status];
      if (!statusClass) {
        return;
      }

      indicator.classList.remove('in-stock', 'low-stock', 'out-of-stock', 'availability-unknown');
      indicator.classList.add(statusClass);

      var statusContainer = indicator.parentElement;
      Array.prototype.forEach.call(statusContainer.childNodes, function (node) {
        if (node.nodeType === 3 && node.textContent.trim()) {
          node.textContent = '\nFeed reports: ' + product.status + '\n';
        }
      });
    });
  }

  window.PureHarvestInventory = {
    receive: function (payload) {
      resetStatuses();
      if (!payload || !Array.isArray(payload.products)) {
        return;
      }
      var age = Date.now() - Date.parse(payload.updatedAt);
      if (!Number.isFinite(age) || age < -60000 || age > 120000) return;
      window.clearTimeout(expiry);
      payload.products.forEach(updateCard);
      expiry = window.setTimeout(resetStatuses, 120000);
    }
  };

  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint)) {
    return;
  }

  function requestInventory() {
    var feedScript = document.createElement('script');
    feedScript.src = endpoint + '?callback=PureHarvestInventory.receive&t=' + Date.now();
    feedScript.async = true;
    var timeout = window.setTimeout(function () { resetStatuses(); feedScript.remove(); }, 15000);
    feedScript.onerror = function () { resetStatuses(); window.clearTimeout(timeout); feedScript.remove(); };
    feedScript.onload = function () {
      window.clearTimeout(timeout);
      feedScript.remove();
    };
    document.head.appendChild(feedScript);
  }

  requestInventory();
  window.setInterval(requestInventory, 60000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      requestInventory();
    }
  });
})();
