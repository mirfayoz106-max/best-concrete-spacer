(() => {
  const STORAGE_KEY = 'bestSpacerCart';
  function readCart() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(value) ? value.filter(item => typeof item === 'string' || (item && typeof item.name === 'string')) : [];
    } catch { return []; }
  }
  let cart = readCart();
  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); }
    catch (error) { console.error('Не удалось сохранить корзину:', error); }
  }
  function productName(item) { return typeof item === 'string' ? item : item.name; }
  window.addToCart = function(product) {
    if (typeof product !== 'string' || !product.trim()) return;
    cart.push(product.trim()); saveCart(); showCart();
    alert(product.trim() + (window.t ? window.t('добавлен в корзину!') : ' добавлен в корзину!'));
  };
  window.removeFromCart = function(index) {
    if (!Number.isInteger(index) || index < 0 || index >= cart.length) return;
    cart.splice(index, 1); saveCart(); showCart();
  };
  window.showCart = function() {
    const box = document.getElementById('cart-items');
    if (!box) return;
    box.replaceChildren();
    if (!cart.length) {
      const empty = document.createElement('p');
      empty.textContent = window.t ? window.t('Корзина пока пуста. Перейдите в каталог.') : 'Корзина пока пуста. Перейдите в каталог.';
      box.append(empty); return;
    }
    cart.forEach((item, index) => {
      const row = document.createElement('div'); row.className = 'cart-row';
      const name = document.createElement('span'); name.textContent = productName(item);
      const remove = document.createElement('button'); remove.type = 'button';
      remove.textContent = window.t ? window.t('Удалить') : 'Удалить';
      remove.addEventListener('click', () => window.removeFromCart(index));
      row.append(name, remove); box.append(row);
    });
  };
  document.addEventListener('DOMContentLoaded', showCart);
  showCart();
})();
