(function () {
  'use strict';
  document.querySelectorAll('[data-copy-promo]').forEach(function (button) {
    button.addEventListener('click', async function () {
      var code = button.dataset.copyPromo;
      var status = button.parentElement.querySelector('[role="status"]');
      var copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(code);
          copied = true;
        }
      } catch (error) { /* Use the fallback below. */ }
      if (!copied) {
        var field = document.createElement('textarea');
        field.value = code;
        field.setAttribute('readonly', '');
        field.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.appendChild(field);
        field.select();
        field.setSelectionRange(0, code.length);
        try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
        field.remove();
        button.focus({ preventScroll: true });
      }
      status.textContent = copied ? 'Промокод 2027 скопирован' : 'Скопируйте вручную: 2027';
      button.textContent = copied ? 'Скопировано!' : 'Скопировать промокод';
    });
  });
})();
