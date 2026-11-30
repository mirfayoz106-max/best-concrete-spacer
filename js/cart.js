
const STORAGE_KEY = "best-concrete-spacer-cart";

export function getCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

export function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export function addProduct(id) {
    const cart = getCart();

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    saveCart(cart);
}

export function changeQuantity(id, amount) {
    let cart = getCart();

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    cart = cart.filter(item => item.quantity > 0);

    saveCart(cart);
}

export function removeProduct(id) {
    const cart = getCart().filter(item => item.id !== id);

    saveCart(cart);
}

export function clearCart() {
    localStorage.removeItem(STORAGE_KEY);
}
