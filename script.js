"use strict";

const products = [
  { id: "ceramic-mug", name: "Sunday Ceramic Mug", category: "Home", price: 24, description: "A hand-finished stoneware mug for slow mornings and second cups. Every piece has a wonderfully one-of-a-kind glaze.", shortDescription: "Hand-finished stoneware, made for slow mornings.", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=720&q=80", badge: "Bestseller" },
  { id: "linen-tote", name: "Everyday Linen Tote", category: "Accessories", price: 32, description: "Your grab-and-go companion, made from sturdy, soft-washed linen with just the right amount of room for market finds and everyday things.", shortDescription: "Room for all the everyday little things.", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=720&q=80", badge: "Loved" },
  { id: "wireless-headphones", name: "Cloud Nine Headphones", category: "Tech", price: 89, description: "Settle into your own little world. Enjoy cushioned comfort, clear, balanced sound, and up to 30 hours of battery life.", shortDescription: "Comfy, clear sound for your little world.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=720&q=80", badge: "Staff pick" },
  { id: "plant-pot", name: "Sunday Planter", category: "Home", price: 38, description: "Give your leafy friends a home of their own. This tactile, speckled ceramic planter comes with a matching drainage saucer.", shortDescription: "A happy home for your leafy friends.", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=720&q=80", badge: "" },
  { id: "scented-candle", name: "Quiet Hours Candle", category: "Home", price: 29, description: "Light the wick, exhale. Notes of cedar, soft amber, and a little wild fig turn an ordinary evening into a favorite ritual.", shortDescription: "Cedar, soft amber & your new evening ritual.", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=720&q=80", badge: "Bestseller" },
  { id: "leather-wallet", name: "Pocket Day Wallet", category: "Accessories", price: 46, description: "An easy-to-carry, thoughtfully organized wallet crafted in supple, responsibly sourced leather that gets lovelier with time.", shortDescription: "A little more organized, a lot more lovely.", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=720&q=80", badge: "" },
  { id: "desk-lamp", name: "Little Glow Desk Lamp", category: "Home", price: 64, description: "A soft pool of light for late-night pages and early-morning plans. A timeless powder-coated shade makes it a desk-day favorite.", shortDescription: "A soft glow for your favorite corner.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=720&q=80", badge: "Staff pick" },
  { id: "water-bottle", name: "Daytrip Water Bottle", category: "Accessories", price: 28, description: "Good hydration, wherever the day wanders. Double-wall insulated stainless steel keeps your drink just the way you like it.", shortDescription: "Your everyday sidekick, hot or cold.", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=720&q=80", badge: "" },
  { id: "notebook", name: "Little Notes Notebook Set", category: "Stationery", price: 18, description: "Three pocket-sized notebooks for big ideas, little lists, and the thoughts that pop up on the way home. 100% recycled pages.", shortDescription: "For big ideas and the little in-between.", image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=720&q=80", badge: "Giftable" },
  { id: "throw-blanket", name: "Cloud Soft Throw", category: "Home", price: 78, description: "Meet your new favorite spot on the sofa. This soft, generously sized cotton-blend throw adds a cozy layer to the everyday.", shortDescription: "One more reason to stay on the sofa.", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=720&q=80", badge: "Bestseller" },
  { id: "wireless-speaker", name: "Pocket Picnic Speaker", category: "Tech", price: 59, description: "Little speaker, lovely sound. Bring your favorite playlists along, with Bluetooth connection and up to 12 hours of play.", shortDescription: "Good tunes come along for the ride.", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=720&q=80", badge: "" },
  { id: "sunglasses", name: "Golden Hour Sunglasses", category: "Accessories", price: 52, description: "A classic frame for bright days, easy weekends, and that last little bit of afternoon sunshine. Includes a soft protective pouch.", shortDescription: "For bright days and slow afternoons.", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=720&q=80", badge: "New" }
];

const STORAGE_KEY = "northstar-market-cart";
const FREE_SHIPPING_THRESHOLD = 75;
const TAX_RATE = 0.08;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const productGrid = document.querySelector("#product-grid");
const categoryList = document.querySelector("#category-list");
const searchInput = document.querySelector("#site-search");
const sortSelect = document.querySelector("#sort-products");
const cartDrawer = document.querySelector("#cart-drawer");
const drawerBackdrop = document.querySelector("#drawer-backdrop");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const drawerFooter = document.querySelector("#drawer-footer");
const productDialog = document.querySelector("#product-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");
const confirmationDialog = document.querySelector("#confirmation-dialog");

let activeCategory = "All";
let toastTimer;
let cart = loadCart();

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) =>
      item &&
      products.some((product) => product.id === item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    ).map(({ id, quantity }) => ({ id, quantity }));
  } catch (error) {
    console.error("Could not read the saved shopping bag.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the shopping bag.", error);
    showToast("Your bag could not be saved on this device.");
  }
}

function getProduct(productId) {
  return products.find((product) => product.id === productId);
}

function getCartQuantity() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getSubtotal() {
  return cart.reduce((total, item) => total + getProduct(item.id).price * item.quantity, 0);
}

function renderCategories() {
  const categories = ["All", ...new Set(products.map((product) => product.category))];
  categoryList.innerHTML = categories.map((category) => `
    <button class="category-chip" type="button" data-category="${category}" aria-pressed="${category === activeCategory}">
      ${category === "All" ? "Everything" : category}
    </button>
  `).join("");
}

function getVisibleProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const visible = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = !search || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });
  switch (sortSelect.value) {
    case "price-low":
      return visible.sort((a, b) => a.price - b.price);
    case "price-high":
      return visible.sort((a, b) => b.price - a.price);
    case "name":
      return visible.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return visible;
  }
}

function renderProducts() {
  const visible = getVisibleProducts();
  document.querySelector("#results-count").textContent = `${visible.length} ${visible.length === 1 ? "good thing" : "good things"} to browse`;
  document.querySelector("#empty-results").hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
  productGrid.innerHTML = visible.map((product, index) => `
    <article class="product-card" style="animation-delay:${Math.min(index * 45, 270)}ms">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="quick-view" type="button" data-details="${product.id}">A closer look</button>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="product-short-description">${product.shortDescription}</p>
        <div class="product-buy-row">
          <span class="product-price">${money.format(product.price)}</span>
          <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag"><span aria-hidden="true">＋</span> Add to bag</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const quantity = getCartQuantity();
  const subtotal = getSubtotal();
  document.querySelector("#cart-count").textContent = quantity;
  document.querySelector("#cart-trigger").setAttribute("aria-label", `Open shopping bag, ${quantity} ${quantity === 1 ? "item" : "items"}`);
  document.querySelector("#drawer-item-count").textContent = `(${quantity})`;
  document.querySelector("#cart-subtotal").textContent = money.format(subtotal);
  cartItems.innerHTML = cart.map((item) => {
    const product = getProduct(item.id);
    return `
      <article class="cart-line">
        <img src="${product.image}" alt="" loading="lazy">
        <div class="cart-line-info">
          <h3>${product.name}</h3>
          <p>${money.format(product.price)} each</p>
          <div class="quantity-control" aria-label="Quantity for ${product.name}">
            <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Decrease ${product.name} quantity">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="${product.id}" data-change="1" aria-label="Increase ${product.name} quantity">＋</button>
          </div>
        </div>
        <div class="cart-line-end">
          <span class="cart-line-price">${money.format(product.price * item.quantity)}</span>
          <button class="remove-item" type="button" data-remove="${product.id}">Remove</button>
        </div>
      </article>
    `;
  }).join("");
  cartEmpty.classList.toggle("is-visible", quantity === 0);
  drawerFooter.classList.toggle("is-empty", quantity === 0);
  updateShippingProgress(subtotal);
}

function updateShippingProgress(subtotal) {
  const message = subtotal >= FREE_SHIPPING_THRESHOLD
    ? "<strong>You've got free shipping!</strong> A little something extra, on us."
    : `You're ${money.format(FREE_SHIPPING_THRESHOLD - subtotal)} away from <strong>free shipping.</strong>`;
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  document.querySelector("#shipping-progress").innerHTML = `${message}<div class="shipping-track" aria-hidden="true"><span style="width:${progress}%"></span></div>`;
}

function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ id: productId, quantity: 1 });
  saveCart();
  renderCart();
  showToast(`${getProduct(productId).name} added to your bag.`);
}

function changeQuantity(productId, amount) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== productId);
  saveCart();
  renderCart();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  drawerBackdrop.hidden = false;
  document.body.classList.add("drawer-open");
  window.requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible"));
  document.querySelector("#close-cart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.classList.remove("is-visible");
  document.body.classList.remove("drawer-open");
  window.setTimeout(() => {
    if (!cartDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true;
  }, 250);
}

function openProductDetails(productId) {
  const product = getProduct(productId);
  document.querySelector("#product-detail-content").innerHTML = `
    <div class="product-detail">
      <div class="product-detail-image"><img src="${product.image}" alt="${product.name}"></div>
      <div class="product-detail-copy">
        <span class="eyebrow section-eyebrow">${product.category}</span>
        <h2>${product.name}</h2>
        <span class="detail-price">${money.format(product.price)}</span>
        <p class="detail-description">${product.description}</p>
        <button class="add-button" type="button" data-add="${product.id}"><span aria-hidden="true">＋</span> Add to bag</button>
      </div>
    </div>`;
  productDialog.showModal();
}

function renderCheckoutTotals() {
  const subtotal = getSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 6.95;
  const tax = subtotal * TAX_RATE;
  document.querySelector("#checkout-totals").innerHTML = `
    <div class="checkout-total-row"><span>Subtotal</span><span>${money.format(subtotal)}</span></div>
    <div class="checkout-total-row"><span>Shipping</span><span>${shipping === 0 ? "Free" : money.format(shipping)}</span></div>
    <div class="checkout-total-row"><span>Estimated tax</span><span>${money.format(tax)}</span></div>
    <div class="checkout-total-row"><span>Total</span><span>${money.format(subtotal + shipping + tax)}</span></div>
  `;
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const detailsButton = event.target.closest("[data-details]");
  if (addButton) addToCart(addButton.dataset.add);
  if (detailsButton) openProductDetails(detailsButton.dataset.details);
});

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) changeQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
  if (removeButton) {
    cart = cart.filter((item) => item.id !== removeButton.dataset.remove);
    saveCart();
    renderCart();
  }
});

document.querySelector("#product-detail-content").addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  addToCart(button.dataset.add);
  productDialog.close();
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  renderProducts();
  document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.querySelector("#clear-filters").addEventListener("click", () => {
  activeCategory = "All";
  searchInput.value = "";
  sortSelect.value = "featured";
  renderCategories();
  renderProducts();
});
document.querySelector("#cart-trigger").addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
document.querySelector("#continue-shopping").addEventListener("click", closeCart);
document.querySelector("#checkout-trigger").addEventListener("click", () => {
  if (cart.length === 0) return;
  closeCart();
  renderCheckoutTotals();
  checkoutDialog.showModal();
});
document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelector("#confirmation-close").addEventListener("click", () => {
  confirmationDialog.close();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const error = document.querySelector("#checkout-error");
  error.hidden = true;
  if (!form.reportValidity()) return;
  if (cart.length === 0) {
    error.textContent = "Your bag is empty. Add something lovely before checking out.";
    error.hidden = false;
    return;
  }
  const customerName = new FormData(form).get("name").trim();
  document.querySelector("#confirmation-message").textContent = `Thanks, ${customerName}! Your demo order is confirmed. No payment was collected.`;
  cart = [];
  saveCart();
  renderCart();
  form.reset();
  checkoutDialog.close();
  confirmationDialog.showModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) closeCart();
});
document.querySelector("#current-year").textContent = new Date().getFullYear();

renderCategories();
renderProducts();
renderCart();
