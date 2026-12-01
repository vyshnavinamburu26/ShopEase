
// ============================================
// SHOPEASE - COMPLETE JAVASCRIPT
// STAGES 1 TO 15
// ============================================


// ============================================
// 1. DEFAULT PRODUCT DATA
// ============================================

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1499,
    rating: 4.5,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Accessories",
    price: 2499,
    rating: 4.7,
    badge: "New",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 3,
    name: "Sports Shoes",
    category: "Fashion",
    price: 1999,
    rating: 4.3,
    badge: "Sale",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Digital Camera",
    category: "Electronics",
    price: 5999,
    rating: 4.8,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500"
  },
  {
    id: 5,
    name: "Classic Backpack",
    category: "Fashion",
    price: 1299,
    rating: 4.2,
    badge: "New",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  },
  {
    id: 6,
    name: "Running Shoes",
    category: "Fashion",
    price: 1799,
    rating: 4.6,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 7,
    name: "Sunglasses",
    category: "Accessories",
    price: 899,
    rating: 4.1,
    badge: "Sale",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 8,
    name: "Modern Table Lamp",
    category: "Home & Living",
    price: 1599,
    rating: 4.4,
    badge: "New",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
  }
];


// ============================================
// 2. HELPER FUNCTIONS
// ============================================

const ALLOWED_CATEGORIES = [
  "Electronics",
  "Fashion",
  "Accessories",
  "Home & Living"
];

const ALLOWED_BADGES = [
  "Popular",
  "New",
  "Sale"
];


function formatPrice(amount) {
  const value = Number(amount);

  if (!Number.isFinite(value)) {
    return "₹0";
  }

  return `₹${value.toLocaleString("en-IN")}`;
}


function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => {
    const characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return characters[character];
  });
}


function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}


function isValidImageUrl(value) {
  if (typeof value !== "string" || !value.trim()) {
    return false;
  }

  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );

  } catch {
    return false;
  }
}


function getProductDescription(product) {
  if (
    typeof product.description === "string" &&
    product.description.trim()
  ) {
    return product.description;
  }

  return `${product.name} is a quality ${product.category.toLowerCase()} product. Explore its features and enjoy a convenient shopping experience with ShopEase.`;
}


function isValidProduct(product) {
  return (
    product &&
    Number.isSafeInteger(product.id) &&
    product.id > 0 &&
    typeof product.name === "string" &&
    product.name.trim().length > 0 &&
    typeof product.category === "string" &&
    ALLOWED_CATEGORIES.includes(product.category) &&
    typeof product.price === "number" &&
    Number.isFinite(product.price) &&
    product.price > 0 &&
    typeof product.rating === "number" &&
    Number.isFinite(product.rating) &&
    product.rating >= 0 &&
    product.rating <= 5 &&
    typeof product.badge === "string" &&
    ALLOWED_BADGES.includes(product.badge) &&
    isValidImageUrl(product.image) &&
    (
      product.description === undefined ||
      typeof product.description === "string"
    )
  );
}


// ============================================
// 3. PRODUCT STORAGE
// ============================================

const PRODUCTS_STORAGE_KEY = "shopease_products";


function getDefaultProducts() {
  return DEFAULT_PRODUCTS.map(product => ({ ...product }));
}


function loadProducts() {
  try {
    const savedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);

    if (!savedProducts) {
      localStorage.setItem(
        PRODUCTS_STORAGE_KEY,
        JSON.stringify(DEFAULT_PRODUCTS)
      );
      return getDefaultProducts();
    }

    const parsedProducts = JSON.parse(savedProducts);

    if (
      !Array.isArray(parsedProducts) ||
      parsedProducts.length === 0
    ) {
      localStorage.setItem(
        PRODUCTS_STORAGE_KEY,
        JSON.stringify(DEFAULT_PRODUCTS)
      );
      return getDefaultProducts();
    }

    const validProducts = parsedProducts.filter(isValidProduct);

    if (validProducts.length === 0) {
      localStorage.setItem(
        PRODUCTS_STORAGE_KEY,
        JSON.stringify(DEFAULT_PRODUCTS)
      );
      return getDefaultProducts();
    }

    return validProducts;
  } catch (error) {
    console.error("Error loading products:", error);

    localStorage.setItem(
      PRODUCTS_STORAGE_KEY,
      JSON.stringify(DEFAULT_PRODUCTS)
    );

    return getDefaultProducts();
  }
}


let products = loadProducts();


function saveProducts() {
  try {
    localStorage.setItem(
      PRODUCTS_STORAGE_KEY,
      JSON.stringify(products)
    );

  } catch (error) {
    console.error("Unable to save products:", error);

    alert("Unable to save products. Please check browser storage.");
  }
}


// ============================================
// 4. HTML ELEMENT REFERENCES
// ============================================


// PRODUCT ELEMENTS

const productContainer = document.getElementById("product-container");
const productCount = document.getElementById("product-count");


// PRODUCT DETAILS ELEMENTS

const productDetailsSection = document.getElementById("product-details");

const detailsImage = document.getElementById("details-image");
const detailsBadge = document.getElementById("details-badge");
const detailsCategory = document.getElementById("details-category");
const detailsName = document.getElementById("details-name");
const detailsRating = document.getElementById("details-rating");
const detailsPrice = document.getElementById("details-price");
const detailsDescription = document.getElementById("details-description");

const backToProductsButton = document.getElementById("back-to-products");
const detailsAddCartButton = document.getElementById("details-add-cart");
const detailsWishlistButton = document.getElementById("details-wishlist");

let activeProductId = null;


// SEARCH, FILTER AND SORT

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortProducts = document.getElementById("sort-products");


// CART ELEMENTS

const cartButton = document.getElementById("cart-button");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const totalItems = document.getElementById("total-items");
const totalPrice = document.getElementById("total-price");
const clearCartButton = document.getElementById("clear-cart");


// WISHLIST ELEMENTS

const wishlistButton = document.getElementById("wishlist-button");
const wishlistCount = document.getElementById("wishlist-count");
const wishlistItems = document.getElementById("wishlist-items");
const wishlistProductCount = document.getElementById("wishlist-product-count");


// CHECKOUT ELEMENTS

const checkoutButton = document.getElementById("checkout-button");
const checkoutSection = document.getElementById("checkout");
const checkoutForm = document.getElementById("checkout-form");
const checkoutContainer = document.querySelector(".checkout-container");

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotalItems = document.getElementById("checkout-total-items");
const checkoutTotalPrice = document.getElementById("checkout-total-price");


// ORDER CONFIRMATION ELEMENTS

const orderConfirmation = document.getElementById("order-confirmation");
const confirmationOrderId = document.getElementById("confirmation-order-id");
const confirmationCustomer = document.getElementById("confirmation-customer");
const confirmationTotal = document.getElementById("confirmation-total");
const continueShoppingButton = document.getElementById("continue-shopping");


// ORDER HISTORY ELEMENTS

const ordersButton = document.getElementById("orders-button");
const ordersCount = document.getElementById("orders-count");
const ordersCountText = document.getElementById("orders-count-text");
const ordersContainer = document.getElementById("orders-container");


// PROFILE ELEMENTS

const accountButton = document.getElementById("account-button");

const profileDisplayName = document.getElementById("profile-display-name");
const profileDisplayEmail = document.getElementById("profile-display-email");

const profileName = document.getElementById("profile-name");
const profileEmail = document.getElementById("profile-email");
const profilePhone = document.getElementById("profile-phone");
const profileAddress = document.getElementById("profile-address");
const profileCity = document.getElementById("profile-city");
const profilePincode = document.getElementById("profile-pincode");

const editProfileButton = document.getElementById("edit-profile-button");
const logoutButton = document.getElementById("logout-button");

const editProfileCard = document.getElementById("edit-profile-card");
const profileForm = document.getElementById("profile-form");
const cancelProfileButton = document.getElementById("cancel-profile-button");


// NEWSLETTER AND BACK TO TOP

const newsletterForm = document.getElementById("newsletter-form");
const newsletterMessage = document.getElementById("newsletter-message");
const backToTopButton = document.getElementById("back-to-top");


// ADMIN ELEMENTS

const adminButton = document.getElementById("admin-button");
const adminDashboard = document.getElementById("admin-dashboard");

const adminProductForm = document.getElementById("admin-product-form");
const adminProductId = document.getElementById("admin-product-id");
const adminProductName = document.getElementById("admin-product-name");
const adminProductCategory = document.getElementById("admin-product-category");
const adminProductPrice = document.getElementById("admin-product-price");
const adminProductRating = document.getElementById("admin-product-rating");
const adminProductBadge = document.getElementById("admin-product-badge");
const adminProductImage = document.getElementById("admin-product-image");
const adminProductDescription = document.getElementById("admin-product-description");

const adminProductsList = document.getElementById("admin-products-list");
const adminTotalProducts = document.getElementById("admin-total-products");

const adminFormTitle = document.getElementById("admin-form-title");
const adminSaveButton = document.getElementById("admin-save-button");
const adminCancelButton = document.getElementById("admin-cancel-button");


// ============================================
// 5. LOCAL STORAGE
// ============================================

const CART_STORAGE_KEY = "shopease_cart";
const WISHLIST_STORAGE_KEY = "shopease_wishlist";
const ORDERS_STORAGE_KEY = "shopease_orders";
const PROFILE_STORAGE_KEY = "shopease_profile";


function loadFromStorage(key, fallbackValue) {
  try {
    const saved = localStorage.getItem(key);

    return saved === null
      ? fallbackValue
      : JSON.parse(saved);

  } catch (error) {
    console.error(`Unable to load ${key}:`, error);

    return fallbackValue;
  }
}


function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));

  } catch (error) {
    console.error(`Unable to save ${key}:`, error);

    alert("Your browser could not save the data.");
  }
}


// LOAD CART

function loadSavedCart() {
  const savedCart = loadFromStorage(CART_STORAGE_KEY, []);

  if (!Array.isArray(savedCart)) {
    return [];
  }

  const usedIds = new Set();

  return savedCart.filter(item => {
    if (
      !item ||
      !Number.isSafeInteger(item.id) ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity <= 0 ||
      usedIds.has(item.id) ||
      !products.some(product => product.id === item.id)
    ) {
      return false;
    }

    usedIds.add(item.id);

    return true;
  });
}


// LOAD WISHLIST

function loadSavedWishlist() {
  const saved = loadFromStorage(WISHLIST_STORAGE_KEY, []);

  if (!Array.isArray(saved)) {
    return [];
  }

  return [...new Set(saved)].filter(id =>
    Number.isSafeInteger(id) &&
    products.some(product => product.id === id)
  );
}


// LOAD ORDERS

function isValidOrder(order) {
  if (
    !order ||
    typeof order.id !== "string" ||
    !order.id.trim() ||
    typeof order.date !== "string" ||
    Number.isNaN(new Date(order.date).getTime()) ||
    typeof order.customerName !== "string" ||
    typeof order.customerEmail !== "string" ||
    typeof order.customerPhone !== "string" ||
    typeof order.address !== "string" ||
    typeof order.city !== "string" ||
    typeof order.pincode !== "string" ||
    !Array.isArray(order.items) ||
    !Number.isFinite(order.total) ||
    order.total < 0
  ) {
    return false;
  }

  return order.items.every(item =>
    item &&
    Number.isSafeInteger(item.id) &&
    typeof item.name === "string" &&
    Number.isFinite(item.price) &&
    item.price > 0 &&
    Number.isSafeInteger(item.quantity) &&
    item.quantity > 0
  );
}


function loadSavedOrders() {
  const saved = loadFromStorage(ORDERS_STORAGE_KEY, []);

  if (!Array.isArray(saved)) {
    return [];
  }

  return saved.filter(isValidOrder);
}


// LOAD PROFILE

function loadSavedProfile() {
  const saved = loadFromStorage(PROFILE_STORAGE_KEY, {});

  if (
    !saved ||
    typeof saved !== "object" ||
    Array.isArray(saved)
  ) {
    return {};
  }

  return saved;
}


let cart = loadSavedCart();
let wishlist = loadSavedWishlist();
let orders = loadSavedOrders();
let profile = loadSavedProfile();


// ============================================
// 6. PRODUCT SEARCH, FILTER AND SORT
// ============================================

function displayProducts(productList) {
  if (!productContainer) {
    return;
  }

  if (productList.length === 0) {
    productContainer.innerHTML =
      '<p class="empty-state">No products found. Try another search.</p>';

  } else {

    productContainer.innerHTML = productList.map(product => {
      const isWishlisted = wishlist.includes(product.id);

      return `
        <article class="product-card">

          <div class="product-image">

            <img
              src="${escapeHTML(product.image)}"
              alt="${escapeHTML(product.name)}"
              loading="lazy"
            >

            <span class="product-badge">
              ${escapeHTML(product.badge)}
            </span>

          </div>

          <div class="product-info">

            <p class="product-category">
              ${escapeHTML(product.category)}
            </p>

            <h3>${escapeHTML(product.name)}</h3>

            <p class="product-rating">
              ⭐ ${product.rating}
            </p>

            <p class="price">
              ${formatPrice(product.price)}
            </p>

            <button
              type="button"
              class="view-details-button"
              data-action="view-details"
              data-id="${product.id}"
            >
              View Details
            </button>

            <button
              type="button"
              class="add-to-cart-button"
              data-action="add-cart"
              data-id="${product.id}"
            >
              Add to Cart
            </button>

            <button
              type="button"
              class="wishlist-button ${isWishlisted ? "active" : ""}"
              data-action="toggle-wishlist"
              data-id="${product.id}"
            >
              ${isWishlisted
                ? "❤️ Remove from Wishlist"
                : "♡ Add to Wishlist"}
            </button>

          </div>

        </article>
      `;

    }).join("");
  }

  if (productCount) {
    productCount.textContent =
      `${productList.length} products found`;
  }
}


function applyFilters() {
  const searchText = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const selectedCategory = categoryFilter
    ? categoryFilter.value
    : "all";

  const sortValue = sortProducts
    ? sortProducts.value
    : "default";


  let filtered = products.filter(product => {

    const matchesSearch =
      product.name.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;

  });


  if (sortValue === "price-low") {
    filtered.sort((a, b) => a.price - b.price);

  } else if (sortValue === "price-high") {
    filtered.sort((a, b) => b.price - a.price);

  } else if (sortValue === "name-az") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));

  } else if (sortValue === "name-za") {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  }


  displayProducts(filtered);
}


if (searchInput) {
  searchInput.addEventListener("input", applyFilters);
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", applyFilters);
}

if (sortProducts) {
  sortProducts.addEventListener("change", applyFilters);
}


document.querySelectorAll("[data-category-link]").forEach(link => {

  link.addEventListener("click", () => {

    if (categoryFilter) {
      categoryFilter.value = link.dataset.categoryLink;

      applyFilters();
    }

  });

});


// ============================================
// 7. SHOPPING CART
// ============================================

function addToCart(productId) {
  const productExists = products.some(
    product => product.id === productId
  );

  if (!productExists) {
    alert("Product not found.");
    return;
  }

  const existing = cart.find(
    item => item.id === productId
  );

  if (existing) {

    if (!Number.isSafeInteger(existing.quantity + 1)) {
      alert("Maximum quantity reached.");
      return;
    }

    existing.quantity++;

  } else {

    cart.push({
      id: productId,
      quantity: 1
    });

  }

  updateCart();

  alert("Product added to cart!");
}


function displayCart() {
  if (!cartItems) {
    return;
  }

  if (cart.length === 0) {

    cartItems.innerHTML =
      '<p class="empty-state">Your cart is empty. Add some products!</p>';

    return;
  }


  cartItems.innerHTML = cart.map(item => {

    const product = products.find(
      product => product.id === item.id
    );

    if (!product) {
      return "";
    }

    return `
      <div class="cart-item">

        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
        >

        <div class="cart-item-info">

          <h3>${escapeHTML(product.name)}</h3>

          <p>Price: ${formatPrice(product.price)}</p>

          <p>Quantity: ${item.quantity}</p>

          <p>
            Subtotal:
            ${formatPrice(product.price * item.quantity)}
          </p>

        </div>

        <div class="cart-item-actions">

          <button
            type="button"
            data-action="decrease"
            data-id="${item.id}"
          >
            −
          </button>

          <button
            type="button"
            data-action="increase"
            data-id="${item.id}"
          >
            +
          </button>

          <button
            type="button"
            class="remove-cart-button"
            data-action="remove-cart"
            data-id="${item.id}"
          >
            Remove
          </button>

        </div>

      </div>
    `;

  }).join("");
}


function updateQuantity(productId, change) {
  const item = cart.find(
    item => item.id === productId
  );

  if (!item) {
    return;
  }

  const newQuantity = item.quantity + change;

  if (newQuantity <= 0) {

    cart = cart.filter(
      item => item.id !== productId
    );

  } else if (Number.isSafeInteger(newQuantity)) {

    item.quantity = newQuantity;

  } else {

    alert("Maximum quantity reached.");

    return;
  }

  updateCart();
}


function removeFromCart(productId) {
  cart = cart.filter(
    item => item.id !== productId
  );

  updateCart();
}


function clearCart() {
  cart = [];

  updateCart();
}


function getCartCount() {
  return cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
}


function getCartTotal() {
  return cart.reduce((total, item) => {

    const product = products.find(
      product => product.id === item.id
    );

    return total + (
      product
        ? product.price * item.quantity
        : 0
    );

  }, 0);
}


function updateCart() {
  const count = getCartCount();

  if (cartCount) {
    cartCount.textContent = count;
  }

  if (totalItems) {
    totalItems.textContent = count;
  }

  if (totalPrice) {
    totalPrice.textContent = formatPrice(getCartTotal());
  }

  displayCart();

  saveToStorage(CART_STORAGE_KEY, cart);

  displayCheckoutSummary();
}


// PRODUCT CONTAINER CLICK EVENTS

if (productContainer) {

  productContainer.addEventListener("click", event => {

    const button = event.target.closest(
      "button[data-action]"
    );

    if (!button) {
      return;
    }

    const id = Number(button.dataset.id);

    if (button.dataset.action === "add-cart") {
      addToCart(id);
    }

    if (button.dataset.action === "toggle-wishlist") {
      toggleWishlist(id);
    }

    if (button.dataset.action === "view-details") {
      displayProductDetails(id);
    }

  });

}


// CART CLICK EVENTS

if (cartItems) {

  cartItems.addEventListener("click", event => {

    const button = event.target.closest(
      "button[data-action]"
    );

    if (!button) {
      return;
    }

    const id = Number(button.dataset.id);

    if (button.dataset.action === "increase") {
      updateQuantity(id, 1);
    }

    if (button.dataset.action === "decrease") {
      updateQuantity(id, -1);
    }

    if (button.dataset.action === "remove-cart") {
      removeFromCart(id);
    }

  });

}


// CLEAR CART

if (clearCartButton) {

  clearCartButton.addEventListener("click", () => {

    if (cart.length === 0) {
      alert("Your cart is already empty.");
      return;
    }

    if (confirm("Are you sure you want to clear your cart?")) {
      clearCart();
    }

  });

}


// CART NAVIGATION

if (cartButton) {

  cartButton.addEventListener("click", () => {
    scrollToSection("shopping-cart");
  });

}


// ============================================
// 8. WISHLIST
// ============================================

function toggleWishlist(productId) {
  const productExists = products.some(
    product => product.id === productId
  );

  if (!productExists) {
    return;
  }

  if (wishlist.includes(productId)) {

    wishlist = wishlist.filter(
      id => id !== productId
    );

  } else {

    wishlist.push(productId);

  }

  updateWishlist();

  applyFilters();
}


function displayWishlist() {
  if (!wishlistItems) {
    return;
  }

  if (wishlist.length === 0) {

    wishlistItems.innerHTML =
      '<p class="empty-state">Your wishlist is empty. Save products you like!</p>';

    return;
  }


  wishlistItems.innerHTML = wishlist.map(id => {

    const product = products.find(
      product => product.id === id
    );

    if (!product) {
      return "";
    }

    return `
      <div class="wishlist-card">

        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
        >

        <div class="wishlist-info">

          <h3>${escapeHTML(product.name)}</h3>

          <p>${formatPrice(product.price)}</p>

        </div>

        <div class="wishlist-actions">

          <button
            type="button"
            data-action="wishlist-add-cart"
            data-id="${product.id}"
          >
            Add to Cart
          </button>

          <button
            type="button"
            data-action="wishlist-remove"
            data-id="${product.id}"
          >
            Remove
          </button>

        </div>

      </div>
    `;

  }).join("");
}


function updateWishlist() {
  if (wishlistCount) {
    wishlistCount.textContent = wishlist.length;
  }

  if (wishlistProductCount) {
    wishlistProductCount.textContent =
      `${wishlist.length} products saved`;
  }

  displayWishlist();

  saveToStorage(WISHLIST_STORAGE_KEY, wishlist);

  updateDetailsWishlistButton();
}


// WISHLIST CLICK EVENTS

if (wishlistItems) {

  wishlistItems.addEventListener("click", event => {

    const button = event.target.closest(
      "button[data-action]"
    );

    if (!button) {
      return;
    }

    const id = Number(button.dataset.id);

    if (button.dataset.action === "wishlist-add-cart") {
      addToCart(id);
    }

    if (button.dataset.action === "wishlist-remove") {
      toggleWishlist(id);
    }

  });

}


// WISHLIST NAVIGATION

if (wishlistButton) {

  wishlistButton.addEventListener("click", () => {
    scrollToSection("wishlist");
  });

}


// ============================================
// 9. CHECKOUT SUMMARY
// ============================================

function displayCheckoutSummary() {
  if (!checkoutItems) {
    return;
  }

  if (cart.length === 0) {

    checkoutItems.innerHTML =
      '<p class="empty-state">Your cart is empty. Add products before checkout.</p>';

  } else {

    checkoutItems.innerHTML = cart.map(item => {

      const product = products.find(
        product => product.id === item.id
      );

      if (!product) {
        return "";
      }

      return `
        <div class="checkout-item">

          <span>
            ${escapeHTML(product.name)} × ${item.quantity}
          </span>

          <strong>
            ${formatPrice(product.price * item.quantity)}
          </strong>

        </div>
      `;

    }).join("");

  }

  if (checkoutTotalItems) {
    checkoutTotalItems.textContent = getCartCount();
  }

  if (checkoutTotalPrice) {
    checkoutTotalPrice.textContent = formatPrice(getCartTotal());
  }
}


// ============================================
// 10. OPEN CHECKOUT
// ============================================

if (checkoutButton) {

  checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {
      alert("Your cart is empty. Please add products before checkout.");
      return;
    }

    if (checkoutContainer) {
      checkoutContainer.hidden = false;
    }

    if (orderConfirmation) {
      orderConfirmation.hidden = true;
    }

    displayCheckoutSummary();

    scrollToSection("checkout");

  });

}


// ============================================
// 11. ORDER HISTORY
// ============================================

function saveOrders() {
  saveToStorage(ORDERS_STORAGE_KEY, orders);
}


function displayOrders() {
  if (!ordersContainer) {
    return;
  }

  if (ordersCount) {
    ordersCount.textContent = orders.length;
  }

  if (ordersCountText) {
    ordersCountText.textContent =
      `${orders.length} orders placed`;
  }


  if (orders.length === 0) {

    ordersContainer.innerHTML =
      '<p class="empty-state">You have not placed any orders yet.</p>';

    return;
  }


  ordersContainer.innerHTML = orders.map(order => {

    const orderDate = new Date(order.date);

    const formattedDate = Number.isNaN(orderDate.getTime())
      ? "Date unavailable"
      : orderDate.toLocaleString("en-IN");


    const orderProducts = order.items.map(item => `

      <div class="order-product">

        <span>
          ${escapeHTML(item.name)} × ${item.quantity}
        </span>

        <strong>
          ${formatPrice(item.price * item.quantity)}
        </strong>

      </div>

    `).join("");


    return `
      <article class="order-card">

        <div class="order-card-header">

          <div>

            <h3>
              Order ID: ${escapeHTML(order.id)}
            </h3>

            <p>${escapeHTML(formattedDate)}</p>

          </div>

          <p>Demo Order</p>

        </div>


        <div class="order-customer-details">

          <p>
            <strong>Customer:</strong>
            ${escapeHTML(order.customerName)}
          </p>

          <p>
            <strong>Email:</strong>
            ${escapeHTML(order.customerEmail)}
          </p>

          <p>
            <strong>Phone:</strong>
            ${escapeHTML(order.customerPhone)}
          </p>

          <p>
            <strong>Address:</strong>
            ${escapeHTML(order.address)},
            ${escapeHTML(order.city)} -
            ${escapeHTML(order.pincode)}
          </p>

        </div>


        <div class="order-products">
          ${orderProducts}
        </div>


        <p class="order-total">
          Order Total: ${formatPrice(order.total)}
        </p>

      </article>
    `;

  }).join("");
}


// ORDER NAVIGATION

if (ordersButton) {

  ordersButton.addEventListener("click", () => {
    scrollToSection("my-orders");
  });

}


// ============================================
// 12. PLACE DEMO ORDER
// ============================================

if (checkoutForm) {

  checkoutForm.addEventListener("submit", event => {

    event.preventDefault();


    if (!checkoutForm.checkValidity()) {
      checkoutForm.reportValidity();
      return;
    }


    if (cart.length === 0) {
      alert("Your cart is empty. Please add products before placing an order.");
      return;
    }


    const customerName =
      document.getElementById("customer-name")?.value.trim() || "";

    const customerEmail =
      document.getElementById("customer-email")?.value.trim() || "";

    const customerPhone =
      document.getElementById("customer-phone")?.value.trim() || "";

    const customerAddress =
      document.getElementById("customer-address")?.value.trim() || "";

    const customerCity =
      document.getElementById("customer-city")?.value.trim() || "";

    const customerPincode =
      document.getElementById("customer-pincode")?.value.trim() || "";


    if (!/^[6-9][0-9]{9}$/.test(customerPhone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }


    if (!/^[0-9]{6}$/.test(customerPincode)) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }


    if (
      !customerName ||
      !customerEmail ||
      !customerAddress ||
      !customerCity
    ) {
      alert("Please fill in all customer details.");
      return;
    }


    const orderedItems = cart.map(item => {

      const product = products.find(
        product => product.id === item.id
      );

      if (!product) {
        return null;
      }

      return {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity
      };

    }).filter(Boolean);


    if (orderedItems.length !== cart.length) {
      alert("Some products are unavailable. Please review your cart.");
      return;
    }


    const orderTotal = getCartTotal();

    const orderId =
      "SE" + Date.now().toString().slice(-10);


    const newOrder = {

      id: orderId,

      date: new Date().toISOString(),

      customerName,
      customerEmail,
      customerPhone,

      address: customerAddress,
      city: customerCity,
      pincode: customerPincode,

      items: orderedItems,

      total: orderTotal

    };
    orders = orders.slice(0, 50);

    saveOrders();

    displayOrders();


    if (confirmationOrderId) {
      confirmationOrderId.textContent = orderId;
    }

    if (confirmationCustomer) {
      confirmationCustomer.textContent =
        `Customer: ${customerName}`;
    }

    if (confirmationTotal) {
      confirmationTotal.textContent =
        `Demo Order Total: ${formatPrice(orderTotal)}`;
    }


    if (checkoutContainer) {
      checkoutContainer.hidden = true;
    }

    if (orderConfirmation) {
      orderConfirmation.hidden = false;
    }


    clearCart();

    checkoutForm.reset();


    scrollToSection("checkout");

    console.log("Demo order placed:", newOrder);

  });

}


// ============================================
// 13. CONTINUE SHOPPING
// ============================================

if (continueShoppingButton) {

  continueShoppingButton.addEventListener("click", () => {

    if (orderConfirmation) {
      orderConfirmation.hidden = true;
    }

    if (checkoutContainer) {
      checkoutContainer.hidden = false;
    }

    scrollToSection("products");

  });

}


// ============================================
// 14. USER PROFILE
// ============================================

function displayProfile() {

  if (profileDisplayName) {
    profileDisplayName.textContent =
      profile.name || "Guest User";
  }

  if (profileDisplayEmail) {
    profileDisplayEmail.textContent =
      profile.email || "No email added";
  }

  if (profileName) {
    profileName.textContent =
      profile.name || "Not provided";
  }

  if (profileEmail) {
    profileEmail.textContent =
      profile.email || "Not provided";
  }

  if (profilePhone) {
    profilePhone.textContent =
      profile.phone || "Not provided";
  }

  if (profileAddress) {
    profileAddress.textContent =
      profile.address || "Not provided";
  }

  if (profileCity) {
    profileCity.textContent =
      profile.city || "Not provided";
  }

  if (profilePincode) {
    profilePincode.textContent =
      profile.pincode || "Not provided";
  }

}


function fillProfileForm() {

  const fields = {

    "profile-input-name": profile.name || "",
    "profile-input-email": profile.email || "",
    "profile-input-phone": profile.phone || "",
    "profile-input-address": profile.address || "",
    "profile-input-city": profile.city || "",
    "profile-input-pincode": profile.pincode || ""

  };


  Object.entries(fields).forEach(([id, value]) => {

    const element = document.getElementById(id);

    if (element) {
      element.value = value;
    } else {
      console.error(`Missing profile input: ${id}`);
    }

  });

}


// ACCOUNT NAVIGATION

if (accountButton) {

  accountButton.addEventListener("click", () => {
    scrollToSection("my-account");
  });

}


// EDIT PROFILE

if (editProfileButton) {

  editProfileButton.addEventListener("click", () => {

    fillProfileForm();

    if (editProfileCard) {

      editProfileCard.hidden = false;

      editProfileCard.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });

    }

  });

}


// SAVE PROFILE

if (profileForm) {

  profileForm.addEventListener("submit", event => {

    event.preventDefault();


    if (!profileForm.checkValidity()) {
      profileForm.reportValidity();
      return;
    }


    const name =
      document.getElementById("profile-input-name")?.value.trim() || "";

    const email =
      document.getElementById("profile-input-email")?.value.trim() || "";

    const phone =
      document.getElementById("profile-input-phone")?.value.trim() || "";

    const address =
      document.getElementById("profile-input-address")?.value.trim() || "";

    const city =
      document.getElementById("profile-input-city")?.value.trim() || "";

    const pincode =
      document.getElementById("profile-input-pincode")?.value.trim() || "";


    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }


    if (!/^[0-9]{6}$/.test(pincode)) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }


    if (!name || !email || !address || !city) {
      alert("Please fill in all profile details.");
      return;
    }


    profile = {
      name,
      email,
      phone,
      address,
      city,
      pincode
    };


    saveToStorage(PROFILE_STORAGE_KEY, profile);

    displayProfile();


    if (editProfileCard) {
      editProfileCard.hidden = true;
    }


    alert("Profile updated successfully!");

  });

}


// CANCEL PROFILE EDITING

if (cancelProfileButton) {

  cancelProfileButton.addEventListener("click", () => {

    if (editProfileCard) {
      editProfileCard.hidden = true;
    }

  });

}


// LOGOUT DEMO PROFILE

if (logoutButton) {

  logoutButton.addEventListener("click", () => {

    const confirmed = confirm(
      "Are you sure you want to log out? Your saved cart, wishlist and orders will remain."
    );

    if (!confirmed) {
      return;
    }


    profile = {};

    saveToStorage(PROFILE_STORAGE_KEY, profile);

    displayProfile();


    if (editProfileCard) {
      editProfileCard.hidden = true;
    }


    alert("You have been logged out of this demo profile.");

    scrollToSection("home");

  });

}


// ============================================
// 15. NEWSLETTER DEMO
// ============================================

if (newsletterForm) {

  newsletterForm.addEventListener("submit", event => {

    event.preventDefault();


    if (!newsletterForm.checkValidity()) {
      newsletterForm.reportValidity();
      return;
    }


    if (newsletterMessage) {

      newsletterMessage.textContent =
        "Thank you for subscribing! This is a demo form.";

    }


    newsletterForm.reset();

  });

}


// ============================================
// 16. BACK TO TOP
// ============================================

if (backToTopButton) {

  window.addEventListener("scroll", () => {

    backToTopButton.classList.toggle(
      "visible",
      window.scrollY > 400
    );

  });


  backToTopButton.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}


// ============================================
// 17. PRODUCT DETAILS PAGE - STAGE 15
// ============================================

function displayProductDetails(productId) {

  const product = products.find(
    item => item.id === productId
  );


  if (!product) {
    alert("Product not found.");
    return;
  }


  const requiredElements = [

    productDetailsSection,
    detailsImage,
    detailsBadge,
    detailsCategory,
    detailsName,
    detailsRating,
    detailsPrice,
    detailsDescription

  ];


  if (requiredElements.some(element => !element)) {

    console.error(
      "Some Product Details HTML elements are missing."
    );

    alert(
      "Unable to display product details. Please check index.html."
    );

    return;
  }


  activeProductId = productId;


  detailsImage.src = product.image;
  detailsImage.alt = product.name;

  detailsBadge.textContent = product.badge;
  detailsCategory.textContent = product.category;

  detailsName.textContent = product.name;

  detailsRating.textContent =
    `⭐ ${product.rating} / 5`;

  detailsPrice.textContent =
    formatPrice(product.price);

  detailsDescription.textContent =
    getProductDescription(product);


  updateDetailsWishlistButton();


  productDetailsSection.hidden = false;

  scrollToSection("product-details");

}


// UPDATE DETAILS WISHLIST BUTTON

function updateDetailsWishlistButton() {

  if (
    !detailsWishlistButton ||
    activeProductId === null
  ) {
    return;
  }


  const isWishlisted =
    wishlist.includes(activeProductId);


  detailsWishlistButton.textContent = isWishlisted
    ? "❤️ Remove from Wishlist"
    : "♡ Add to Wishlist";


  detailsWishlistButton.classList.toggle(
    "active",
    isWishlisted
  );

}


// CLOSE PRODUCT DETAILS

function closeProductDetails() {

  if (productDetailsSection) {
    productDetailsSection.hidden = true;
  }


  activeProductId = null;

  scrollToSection("products");

}


// BACK TO PRODUCTS BUTTON

if (backToProductsButton) {

  backToProductsButton.addEventListener("click", closeProductDetails);

}


// ADD TO CART FROM DETAILS

if (detailsAddCartButton) {

  detailsAddCartButton.addEventListener("click", () => {

    if (activeProductId !== null) {
      addToCart(activeProductId);
    }

  });

}


// WISHLIST FROM DETAILS

if (detailsWishlistButton) {

  detailsWishlistButton.addEventListener("click", () => {

    if (activeProductId !== null) {
      toggleWishlist(activeProductId);
    }

  });

}


// ============================================
// 18. ADMIN PRODUCT MANAGEMENT
// ============================================


// DISPLAY ADMIN PRODUCTS

function displayAdminProducts() {

  if (!adminProductsList) {
    return;
  }


  if (adminTotalProducts) {
    adminTotalProducts.textContent = products.length;
  }


  if (products.length === 0) {

    adminProductsList.innerHTML =
      '<p class="empty-state">No products available. Add your first product!</p>';

    return;
  }


  adminProductsList.innerHTML = products.map(product => `

    <div class="admin-product-row">

      <img
        src="${escapeHTML(product.image)}"
        alt="${escapeHTML(product.name)}"
      >


      <div class="admin-product-details">

        <h4>${escapeHTML(product.name)}</h4>

        <p>${escapeHTML(product.category)}</p>

        <strong>${formatPrice(product.price)}</strong>

      </div>


      <div class="admin-product-actions">

        <button
          type="button"
          class="admin-edit-button"
          data-admin-action="edit"
          data-id="${product.id}"
        >
          Edit
        </button>


        <button
          type="button"
          class="admin-delete-button"
          data-admin-action="delete"
          data-id="${product.id}"
        >
          Delete
        </button>

      </div>

    </div>

  `).join("");

}


// RESET ADMIN FORM

function resetAdminForm() {

  if (
    !adminProductForm ||
    !adminProductId ||
    !adminProductRating ||
    !adminProductDescription ||
    !adminFormTitle ||
    !adminSaveButton ||
    !adminCancelButton
  ) {

    console.error(
      "Admin form elements are missing from index.html."
    );

    return;
  }


  adminProductForm.reset();

  adminProductId.value = "";

  adminProductRating.value = "4.5";

  adminProductDescription.value = "";


  adminFormTitle.textContent = "Add New Product";

  adminSaveButton.textContent = "Save Product";

  adminCancelButton.hidden = true;

}


// UPDATE ALL PRODUCT DISPLAYS

function updateProductDisplays() {

  applyFilters();

  displayAdminProducts();


  wishlist = wishlist.filter(id =>
    products.some(product => product.id === id)
  );


  cart = cart.filter(item =>
    products.some(product => product.id === item.id)
  );


  updateWishlist();

  updateCart();

  saveProducts();


  // Refresh product details without changing page position.

  if (activeProductId !== null) {

    const activeProduct = products.find(
      product => product.id === activeProductId
    );


    if (activeProduct) {

      const detailsElements = [

        detailsImage,
        detailsBadge,
        detailsCategory,
        detailsName,
        detailsRating,
        detailsPrice,
        detailsDescription

      ];


      if (detailsElements.every(element => element)) {

        detailsImage.src = activeProduct.image;

        detailsImage.alt = activeProduct.name;

        detailsBadge.textContent = activeProduct.badge;

        detailsCategory.textContent =
          activeProduct.category;

        detailsName.textContent =
          activeProduct.name;

        detailsRating.textContent =
          `⭐ ${activeProduct.rating} / 5`;

        detailsPrice.textContent =
          formatPrice(activeProduct.price);

        detailsDescription.textContent =
          getProductDescription(activeProduct);

        updateDetailsWishlistButton();

      }

    } else {

      closeProductDetails();

    }

  }

}


// EDIT ADMIN PRODUCT

function editAdminProduct(productId) {

  const product = products.find(
    item => item.id === productId
  );


  if (!product) {
    alert("Product not found.");
    return;
  }


  if (
    !adminProductForm ||
    !adminProductId ||
    !adminProductName ||
    !adminProductCategory ||
    !adminProductPrice ||
    !adminProductRating ||
    !adminProductBadge ||
    !adminProductImage ||
    !adminProductDescription ||
    !adminFormTitle ||
    !adminSaveButton ||
    !adminCancelButton
  ) {

    alert("Admin form elements are missing from index.html.");

    return;
  }


  adminProductId.value = product.id;

  adminProductName.value = product.name;

  adminProductCategory.value = product.category;

  adminProductPrice.value = product.price;

  adminProductRating.value = product.rating;

  adminProductBadge.value = product.badge;

  adminProductImage.value = product.image;

  adminProductDescription.value =
    getProductDescription(product);


  adminFormTitle.textContent = "Edit Product";

  adminSaveButton.textContent = "Update Product";

  adminCancelButton.hidden = false;


  adminProductForm.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

}


// DELETE ADMIN PRODUCT

function deleteAdminProduct(productId) {

  const product = products.find(
    item => item.id === productId
  );


  if (!product) {
    return;
  }


  if (!confirm(`Are you sure you want to delete ${product.name}?`)) {
    return;
  }


  products = products.filter(
    item => item.id !== productId
  );


  cart = cart.filter(
    item => item.id !== productId
  );


  wishlist = wishlist.filter(
    id => id !== productId
  );


  updateProductDisplays();

  resetAdminForm();


  alert("Product deleted successfully!");

}


// SAVE / UPDATE ADMIN PRODUCT

if (adminProductForm) {

  adminProductForm.addEventListener("submit", event => {

    event.preventDefault();


    if (!adminProductForm.checkValidity()) {
      adminProductForm.reportValidity();
      return;
    }


    const productName =
      adminProductName?.value.trim() || "";

    const productImage =
      adminProductImage?.value.trim() || "";

    const productDescription =
      adminProductDescription?.value.trim() || "";

    const productPrice =
      Number(adminProductPrice?.value);

    const productRating =
      Number(adminProductRating?.value);

    const productCategory =
      adminProductCategory?.value || "";

    const productBadge =
      adminProductBadge?.value || "";


    if (
      !productName ||
      !isValidImageUrl(productImage) ||
      !productDescription ||
      !ALLOWED_CATEGORIES.includes(productCategory) ||
      !ALLOWED_BADGES.includes(productBadge) ||
      !Number.isFinite(productPrice) ||
      productPrice <= 0 ||
      !Number.isFinite(productRating) ||
      productRating < 0 ||
      productRating > 5
    ) {

      alert(
        "Please enter valid product details, category, badge and HTTP/HTTPS image URL."
      );

      return;
    }


    const editingId = Number(adminProductId?.value);


    const productData = {

      name: productName,

      category: productCategory,

      price: productPrice,

      rating: productRating,

      badge: productBadge,

      image: productImage,

      description: productDescription

    };


    // UPDATE EXISTING PRODUCT

    if (editingId) {

      const index = products.findIndex(
        item => item.id === editingId
      );


      if (index === -1) {

        alert("Product not found.");

        return;
      }


      products[index] = {

        ...products[index],

        ...productData

      };


      alert("Product updated successfully!");


    } else {

      // ADD NEW PRODUCT

      const highestId = products.reduce(
        (highest, item) => Math.max(highest, item.id),
        0
      );

      const newId = highestId + 1;


      if (!Number.isSafeInteger(newId)) {
        alert("Unable to create a new product ID.");
        return;
      }


      products.push({

        id: newId,

        ...productData

      });


      alert("New product added successfully!");

    }


    updateProductDisplays();

    resetAdminForm();

  });

}


// ADMIN PRODUCT LIST CLICK EVENTS

if (adminProductsList) {

  adminProductsList.addEventListener("click", event => {

    const button = event.target.closest(
      "button[data-admin-action]"
    );

    if (!button) {
      return;
    }


    const productId = Number(button.dataset.id);


    if (button.dataset.adminAction === "edit") {

      editAdminProduct(productId);

    }


    if (button.dataset.adminAction === "delete") {

      deleteAdminProduct(productId);

    }

  });

}


// ADMIN DASHBOARD NAVIGATION

if (adminButton) {

  adminButton.addEventListener("click", () => {

    scrollToSection("admin-dashboard");

    displayAdminProducts();

  });

}


// ADMIN CANCEL BUTTON

if (adminCancelButton) {

  adminCancelButton.addEventListener("click", resetAdminForm);

}


// ============================================
// 19. INITIAL PAGE DISPLAY
// ============================================

displayProducts(products);

updateCart();

updateWishlist();

displayOrders();

displayProfile();

displayCheckoutSummary();

displayAdminProducts();
console.log("ShopEase Stage 15 loaded successfully!");
