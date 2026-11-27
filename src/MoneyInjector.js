/**
 * JavaScript that runs inside the WebView.
 * It finds the global object that holds the money value
 * and exposes two functions: increaseMoney & decreaseMoney.
 *
 * The game renders the balance in an element with id="money-display".
 * If the DOM changes, adjust the selector below.
 */
const jsCode = 
  (function() {
    // Helper: locate the global object that contains money
    function findMoneyHolder() {
      const candidates = Object.keys(window).filter(k => {
        try {
          const v = window[k];
          if (v && typeof v === 'object' && (typeof v.money === 'number' || typeof v.balance === 'number')) {
            return true;
          }
        } catch (e) {}
        return false;
      });
      return candidates.length ? window[candidates[0]] : null;
    }

    const holder = findMoneyHolder();

    // If we cannot find the object, fallback to DOM manipulation only
    const moneyDisplay = document.getElementById('money-display');

    // Expose global functions that the React Native side can call
    window.increaseMoney = function(amount) {
      if (holder && (holder.money !== undefined)) {
        holder.money += amount;
        if (moneyDisplay) moneyDisplay.textContent = '₦' + holder.money.toLocaleString();
      } else if (moneyDisplay) {
        const current = parseInt(moneyDisplay.textContent.replace(/[^\\d]/g, '')) || 0;
        moneyDisplay.textContent = '₦' + (current + amount).toLocaleString();
      }
    };

    window.decreaseMoney = function(amount) {
      if (holder && (holder.money !== undefined)) {
        holder.money -= amount;
        if (moneyDisplay) moneyDisplay.textContent = '₦' + holder.money.toLocaleString();
      } else if (moneyDisplay) {
        const current = parseInt(moneyDisplay.textContent.replace(/[^\\d]/g, '')) || 0;
        moneyDisplay.textContent = '₦' + (current - amount).toLocaleString();
      }
    };
  })();
;
export default jsCode;
