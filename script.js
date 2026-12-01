// 1. PRODUCT DATA

const products = [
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


// 2. HTML ELEMENTS

const productContainer = document.getElementById("product-container");
const productCount = document.getElementById("product-count");

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortProducts = document.getElementById("sort-products");

const cartButton = document.getElementById("cart-button");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const totalItems = document.getElementById("total-items");
const totalPrice = document.getElementById("total-price");
const clearCartButton = document.getElementById("clear-cart");

const wishlistButton = document.getElementById("wishlist-button");
const wishlistCount = document.getElementById("wishlist-count");
const wishlistItems = document.getElementById("wishlist-items");
const wishlistProductCount = document.getElementById("wishlist-product-count");

const checkoutButton = document.getElementById("checkout-button");
const checkoutSection = document.getElementById("checkout");
const checkoutForm = document.getElementById("checkout-form");
const checkoutContainer = document.querySelector(".checkout-container");
const checkoutItems = document.getElementById("checkout-items");
const checkoutTotalItems = document.getElementById("checkout-total-items");
const checkoutTotalPrice = document.getElementById("checkout-total-price");

const orderConfirmation = document.getElementById("order-confirmation");
const confirmationOrderId = document.getElementById("confirmation-order-id");
const confirmationCustomer = document.getElementById("confirmation-customer");
const confirmationTotal = document.getElementById("confirmation-total");
const continueShoppingButton = document.getElementById("continue-shopping");

const ordersButton = document.getElementById("orders-button");
const ordersCount = document.getElementById("orders-count");
const ordersCountText = document.getElementById("orders-count-text");
const ordersContainer = document.getElementById("orders-container");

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

const newsletterForm = document.getElementById("newsletter-form");
const newsletterMessage = document.getElementById("newsletter-message");
const backToTopButton = document.getElementById("back-to-top");

// ADMIN DASHBOARD ELEMENTS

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

const adminProductsList = document.getElementById("admin-products-list");
const adminTotalProducts = document.getElementById("admin-total-products");
const adminFormTitle = document.getElementById("admin-form-title");
const adminSaveButton = document.getElementById("admin-save-button");
const adminCancelButton = document.getElementById("admin-cancel-button");


// 3. HELPER FUNCTIONS

function formatPrice(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

// Escape text before inserting user-entered values into HTML.
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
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
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}


// 4. LOCAL STORAGE

const CART_STORAGE_KEY = "shopease_cart";
const WISHLIST_STORAGE_KEY = "shopease_wishlist";
const ORDERS_STORAGE_KEY = "shopease_orders";
const PROFILE_STORAGE_KEY = "shopease_profile";

function loadFromStorage(key, fallbackValue) {
  try {
    const savedData = localStorage.getItem(key);

    if (savedData === null) {
      return fallbackValue;
    }

    return JSON.parse(savedData);
  } catch (error) {
    console.error("Unable to load saved data:", error);
    return fallbackValue;
  }
}

function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error("Unable to save data:", error);
    alert("Your browser could not save the data.");
  }
}

function loadSavedCart() {
  const savedCart = loadFromStorage(CART_STORAGE_KEY, []);

  if (!Array.isArray(savedCart)) {
    return [];
  }

  return savedCart.filter((item) => {
    if (!item || !Number.isInteger(item.id) || !Number.isInteger(item.quantity)) {
      return false;
    }

    const productExists = products.some((product) => product.id === item.id);

    return productExists && item.quantity > 0;
  });
}

function loadSavedWishlist() {
  const savedWishlist = loadFromStorage(WISHLIST_STORAGE_KEY, []);

  if (!Array.isArray(savedWishlist)) {
    return [];
  }

  return [...new Set(savedWishlist)].filter((id) =>
    products.some((product) => product.id === id)
  );
}

let cart = loadSavedCart();
let wishlist = loadSavedWishlist();

let orders = loadFromStorage(ORDERS_STORAGE_KEY, []);

if (!Array.isArray(orders)) {
  orders = [];
}

let profile = loadFromStorage(PROFILE_STORAGE_KEY, {});

if (!profile || typeof profile !== "object" || Array.isArray(profile)) {
  profile = {};
}


// 5. PRODUCT SEARCH, FILTER AND SORT

function displayProducts(productList) {
  if (!productContainer) return;

  if (productList.length === 0) {
    productContainer.innerHTML = `
      <p class="empty-state">No products found. Try another search.</p>
    `;
  } else {
    productContainer.innerHTML = productList.map((product) => {
      const isWishlisted = wishlist.includes(product.id);

      return `
        <article class="product-card">
          <div class="product-image">
            <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy">
            <span class="product-badge">${escapeHTML(product.badge)}</span>
          </div>

          <div class="product-info">
            <p class="product-category">${escapeHTML(product.category)}</p>
            <h3>${escapeHTML(product.name)}</h3>
            <p class="product-rating">⭐ ${product.rating}</p>
            <p class="price">${formatPrice(product.price)}</p>

            <button
              type="button"
              class="add-to-cart-button"
              data-action="add-cart"
              data-id="${product.id}">
              Add to Cart
            </button>

            <button
              type="button"
              class="wishlist-button ${isWishlisted ? "active" : ""}"
              data-action="toggle-wishlist"
              data-id="${product.id}">
              ${isWishlisted ? "❤️ Remove from Wishlist" : "♡ Add to Wishlist"}
            </button>
          </div>
        </article>
      `;
    }).join("");
  }

  if (productCount) {
    productCount.textContent = `${productList.length} products found`;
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

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (sortValue === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortValue === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortValue === "name-az") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortValue === "name-za") {
    filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
  }

  displayProducts(filteredProducts);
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

// Category cards select the matching category.
document.querySelectorAll("[data-category-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.categoryLink;

    if (categoryFilter) {
      categoryFilter.value = category;
      applyFilters();
    }
  });
});


// 6. SHOPPING CART

function addToCart(productId) {
  const productExists = products.some((product) => product.id === productId);

  if (!productExists) return;

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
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
  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="empty-state">Your cart is empty. Add some products!</p>
    `;
    return;
  }

  cartItems.innerHTML = cart.map((item) => {
    const product = products.find((product) => product.id === item.id);

    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy">

        <div class="cart-item-info">
          <h3>${escapeHTML(product.name)}</h3>
          <p>Price: ${formatPrice(product.price)}</p>
          <p>Quantity: ${item.quantity}</p>
          <p>Subtotal: ${formatPrice(product.price * item.quantity)}</p>
        </div>

        <div class="cart-item-actions">
          <button type="button" data-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
          <button type="button" data-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
          <button type="button" class="remove-cart-button" data-action="remove-cart" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `;
  }).join("");
}

function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.id !== productId);
  }

  updateCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
}

function clearCart() {
  cart = [];
  updateCart();
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find((product) => product.id === item.id);

    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function updateCart() {
  const itemCount = getCartCount();
  const cartTotal = getCartTotal();

  if (cartCount) cartCount.textContent = itemCount;
  if (totalItems) totalItems.textContent = itemCount;
  if (totalPrice) totalPrice.textContent = formatPrice(cartTotal);

  displayCart();
  saveToStorage(CART_STORAGE_KEY, cart);
  displayCheckoutSummary();
}

// Event delegation for product buttons.
if (productContainer) {
  productContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);

    if (button.dataset.action === "add-cart") {
      addToCart(productId);
    }

    if (button.dataset.action === "toggle-wishlist") {
      toggleWishlist(productId);
    }
  });
}

// Event delegation for cart buttons.
if (cartItems) {
  cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);

    if (button.dataset.action === "increase") {
      updateQuantity(productId, 1);
    } else if (button.dataset.action === "decrease") {
      updateQuantity(productId, -1);
    } else if (button.dataset.action === "remove-cart") {
      removeFromCart(productId);
    }
  });
}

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

if (cartButton) {
  cartButton.addEventListener("click", () => {
    scrollToSection("shopping-cart");
  });
}


// 7. WISHLIST

function toggleWishlist(productId) {
  if (!products.some((product) => product.id === productId)) return;

  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter((id) => id !== productId);
  } else {
    wishlist.push(productId);
  }

  updateWishlist();
  applyFilters();
}

function displayWishlist() {
  if (!wishlistItems) return;

  if (wishlist.length === 0) {
    wishlistItems.innerHTML = `
      <p class="empty-state">Your wishlist is empty. Save products you like!</p>
    `;
    return;
  }

  wishlistItems.innerHTML = wishlist.map((id) => {
    const product = products.find((product) => product.id === id);

    if (!product) return "";

    return `
      <div class="wishlist-card">
        <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy">

        <div class="wishlist-info">
          <h3>${escapeHTML(product.name)}</h3>
          <p>${formatPrice(product.price)}</p>
        </div>

        <div class="wishlist-actions">
          <button type="button" data-action="wishlist-add-cart" data-id="${product.id}">
            Add to Cart
          </button>
          <button type="button" data-action="wishlist-remove" data-id="${product.id}">
            Remove
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function updateWishlist() {
  if (wishlistCount) wishlistCount.textContent = wishlist.length;

  if (wishlistProductCount) {
    wishlistProductCount.textContent = `${wishlist.length} products saved`;
  }

  displayWishlist();
  saveToStorage(WISHLIST_STORAGE_KEY, wishlist);
}

if (wishlistItems) {
  wishlistItems.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);

    if (button.dataset.action === "wishlist-add-cart") {
      addToCart(productId);
    } else if (button.dataset.action === "wishlist-remove") {
      toggleWishlist(productId);
    }
  });
}

if (wishlistButton) {
  wishlistButton.addEventListener("click", () => {
    scrollToSection("wishlist");
  });
}


// 8. CHECKOUT SUMMARY

function displayCheckoutSummary() {
  if (!checkoutItems) return;

  if (cart.length === 0) {
    checkoutItems.innerHTML = `
      <p class="empty-state">Your cart is empty. Add products before checkout.</p>
    `;
  } else {
    checkoutItems.innerHTML = cart.map((item) => {
      const product = products.find((product) => product.id === item.id);

      if (!product) return "";

      return `
        <div class="checkout-item">
          <span>${escapeHTML(product.name)} × ${item.quantity}</span>
          <strong>${formatPrice(product.price * item.quantity)}</strong>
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


// 9. OPEN CHECKOUT

if (checkoutButton) {
  checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty. Please add products before checkout.");
      return;
    }

    if (checkoutContainer) checkoutContainer.hidden = false;
    if (orderConfirmation) orderConfirmation.hidden = true;

    displayCheckoutSummary();
    scrollToSection("checkout");
  });
}


// 10. ORDER HISTORY

function saveOrders() {
  saveToStorage(ORDERS_STORAGE_KEY, orders);
}

function displayOrders() {
  if (!ordersContainer) return;

  if (ordersCount) {
    ordersCount.textContent = orders.length;
  }

  if (ordersCountText) {
    ordersCountText.textContent =
      `${orders.length} orders placed`;
  }

  if (orders.length === 0) {
    ordersContainer.innerHTML = `
      <p class="empty-state">You have not placed any orders yet.</p>
    `;
    return;
  }

  ordersContainer.innerHTML = orders.map((order) => {
    const orderDate = new Date(order.date).toLocaleString("en-IN");

    const orderProducts = Array.isArray(order.items)
      ? order.items.map((item) => `
          <div class="order-product">
            <span>${escapeHTML(item.name)} × ${Number(item.quantity)}</span>
            <strong>${formatPrice(Number(item.price) * Number(item.quantity))}</strong>
          </div>
        `).join("")
      : "";

    return `
      <article class="order-card">
        <div class="order-card-header">
          <div>
            <h3>Order ID: ${escapeHTML(order.id)}</h3>
            <p>${escapeHTML(orderDate)}</p>
          </div>
          <p>Demo Order</p>
        </div>

        <div class="order-customer-details">
          <p><strong>Customer:</strong> ${escapeHTML(order.customerName)}</p>
          <p><strong>Email:</strong> ${escapeHTML(order.customerEmail)}</p>
          <p><strong>Phone:</strong> ${escapeHTML(order.customerPhone)}</p>
          <p><strong>Address:</strong> ${escapeHTML(order.address)}, ${escapeHTML(order.city)} - ${escapeHTML(order.pincode)}</p>
        </div>

        <div class="order-products">
          ${orderProducts}
        </div>

        <p class="order-total">Order Total: ${formatPrice(Number(order.total))}</p>
      </article>
    `;
  }).join("");
}

if (ordersButton) {
  ordersButton.addEventListener("click", () => {
    scrollToSection("my-orders");
  });
}


// 11. PLACE DEMO ORDER

if (checkoutForm) {
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!checkoutForm.checkValidity()) {
      checkoutForm.reportValidity();
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty. Please add products before placing an order.");
      return;
    }

    const customerName = document.getElementById("customer-name").value.trim();
    const customerEmail = document.getElementById("customer-email").value.trim();
    const customerPhone = document.getElementById("customer-phone").value.trim();
    const customerAddress = document.getElementById("customer-address").value.trim();
    const customerCity = document.getElementById("customer-city").value.trim();
    const customerPincode = document.getElementById("customer-pincode").value.trim();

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

    const orderedItems = cart.map((item) => {
      const product = products.find((product) => product.id === item.id);

      return {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity
      };
    });

    const orderTotal = getCartTotal();
    const orderId = "SE" + Date.now().toString().slice(-10);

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

    orders.unshift(newOrder);
    saveOrders();
    displayOrders();

    if (confirmationOrderId) {
      confirmationOrderId.textContent = orderId;
    }

    if (confirmationCustomer) {
      confirmationCustomer.textContent = `Customer: ${customerName}`;
    }

    if (confirmationTotal) {
      confirmationTotal.textContent =
        `Demo Order Total: ${formatPrice(orderTotal)}`;
    }

    if (checkoutContainer) checkoutContainer.hidden = true;
    if (orderConfirmation) orderConfirmation.hidden = false;

    clearCart();
    checkoutForm.reset();

    scrollToSection("checkout");

    console.log("Demo order placed:", newOrder);
  });
}


// 12. CONTINUE SHOPPING

if (continueShoppingButton) {
  continueShoppingButton.addEventListener("click", () => {
    if (orderConfirmation) orderConfirmation.hidden = true;
    if (checkoutContainer) checkoutContainer.hidden = false;

    scrollToSection("products");
  });
}


// 13. USER PROFILE

function displayProfile() {
  if (profileDisplayName) {
    profileDisplayName.textContent = profile.name || "Guest User";
  }

  if (profileDisplayEmail) {
    profileDisplayEmail.textContent = profile.email || "No email added";
  }

  if (profileName) profileName.textContent = profile.name || "Not provided";
  if (profileEmail) profileEmail.textContent = profile.email || "Not provided";
  if (profilePhone) profilePhone.textContent = profile.phone || "Not provided";
  if (profileAddress) profileAddress.textContent = profile.address || "Not provided";
  if (profileCity) profileCity.textContent = profile.city || "Not provided";
  if (profilePincode) profilePincode.textContent = profile.pincode || "Not provided";
}

function fillProfileForm() {
  document.getElementById("profile-input-name").value = profile.name || "";
  document.getElementById("profile-input-email").value = profile.email || "";
  document.getElementById("profile-input-phone").value = profile.phone || "";
  document.getElementById("profile-input-address").value = profile.address || "";
  document.getElementById("profile-input-city").value = profile.city || "";
  document.getElementById("profile-input-pincode").value = profile.pincode || "";
}

if (accountButton) {
  accountButton.addEventListener("click", () => {
    scrollToSection("my-account");
  });
}

if (editProfileButton) {
  editProfileButton.addEventListener("click", () => {
    fillProfileForm();

    if (editProfileCard) {
      editProfileCard.hidden = false;
      editProfileCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
}

if (profileForm) {
  profileForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!profileForm.checkValidity()) {
      profileForm.reportValidity();
      return;
    }

    const phone = document.getElementById("profile-input-phone").value.trim();
    const pincode = document.getElementById("profile-input-pincode").value.trim();

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }

    profile = {
      name: document.getElementById("profile-input-name").value.trim(),
      email: document.getElementById("profile-input-email").value.trim(),
      phone,
      address: document.getElementById("profile-input-address").value.trim(),
      city: document.getElementById("profile-input-city").value.trim(),
      pincode
    };

    saveToStorage(PROFILE_STORAGE_KEY, profile);
    displayProfile();

    if (editProfileCard) editProfileCard.hidden = true;

    alert("Profile updated successfully!");
  });
}

if (cancelProfileButton) {
  cancelProfileButton.addEventListener("click", () => {
    if (editProfileCard) editProfileCard.hidden = true;
  });
}

if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    const confirmed = confirm(
      "Are you sure you want to log out? Your saved cart, wishlist and orders will remain."
    );

    if (!confirmed) return;

    profile = {};
    saveToStorage(PROFILE_STORAGE_KEY, profile);
    displayProfile();

    if (editProfileCard) editProfileCard.hidden = true;

    alert("You have been logged out of this demo profile.");
    scrollToSection("home");
  });
}


// 14. NEWSLETTER DEMO

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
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


// 15. BACK TO TOP BUTTON

if (backToTopButton) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTopButton.classList.add("visible");
    } else {
      backToTopButton.classList.remove("visible");
    }
  });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// 16. ADMIN PRODUCT MANAGEMENT

function displayAdminProducts() {
  if (!adminProductsList) return;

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
      <img src="${escapeHTML(product.image)}"
           alt="${escapeHTML(product.name)}">

      <div class="admin-product-details">
        <h4>${escapeHTML(product.name)}</h4>
        <p>${escapeHTML(product.category)}</p>
        <strong>${formatPrice(product.price)}</strong>
      </div>

      <div class="admin-product-actions">
        <button type="button"
          class="admin-edit-button"
          data-admin-action="edit"
          data-id="${product.id}">
          Edit
        </button>

        <button type="button"
          class="admin-delete-button"
          data-admin-action="delete"
          data-id="${product.id}">
          Delete
        </button>
      </div>
    </div>
  `).join("");
}

function resetAdminForm() {
  if (!adminProductForm) return;

  adminProductForm.reset();
  adminProductId.value = "";
  adminProductRating.value = "4.5";

  adminFormTitle.textContent = "Add New Product";
  adminSaveButton.textContent = "Save Product";
  adminCancelButton.hidden = true;
}

function updateProductDisplays() {
  applyFilters();
  displayAdminProducts();
  displayWishlist();
  displayCart();
  displayCheckoutSummary();

  // Remove deleted products from the wishlist.
  wishlist = wishlist.filter(id =>
    products.some(product => product.id === id)
  );

  updateWishlist();

  // Remove deleted products from the cart.
  cart = cart.filter(item =>
    products.some(product => product.id === item.id)
  );

  updateCart();

  saveProducts();
}

function editAdminProduct(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) return;

  adminProductId.value = product.id;
  adminProductName.value = product.name;
  adminProductCategory.value = product.category;
  adminProductPrice.value = product.price;
  adminProductRating.value = product.rating;
  adminProductBadge.value = product.badge;
  adminProductImage.value = product.image;

  adminFormTitle.textContent = "Edit Product";
  adminSaveButton.textContent = "Update Product";
  adminCancelButton.hidden = false;

  adminProductForm.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function deleteAdminProduct(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) return;

  const confirmed = confirm(
    `Are you sure you want to delete ${product.name}?`
  );

  if (!confirmed) return;

  products = products.filter(item => item.id !== productId);

  // Remove this product from cart and wishlist.
  cart = cart.filter(item => item.id !== productId);
  wishlist = wishlist.filter(id => id !== productId);

  updateProductDisplays();

  resetAdminForm();

  alert("Product deleted successfully!");
}

// Add or update a product.
if (adminProductForm) {
  adminProductForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!adminProductForm.checkValidity()) {
      adminProductForm.reportValidity();
      return;
    }

    const productName = adminProductName.value.trim();
    const productImage = adminProductImage.value.trim();
    const productPrice = Number(adminProductPrice.value);
    const productRating = Number(adminProductRating.value);

    if (
      !productName ||
      !productImage ||
      !Number.isFinite(productPrice) ||
      productPrice <= 0 ||
      !Number.isFinite(productRating) ||
      productRating < 0 ||
      productRating > 5
    ) {
      alert("Please enter valid product details.");
      return;
    }

    const editingId = Number(adminProductId.value);

    const productData = {
      name: productName,
      category: adminProductCategory.value,
      price: productPrice,
      rating: productRating,
      badge: adminProductBadge.value,
      image: productImage
    };

    if (editingId) {
      const index = products.findIndex(item => item.id === editingId);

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
      const newId = products.length
        ? Math.max(...products.map(item => item.id)) + 1
        : 1;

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

// Edit and delete buttons.
if (adminProductsList) {
  adminProductsList.addEventListener("click", event => {
    const button = event.target.closest("button[data-admin-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);

    if (button.dataset.adminAction === "edit") {
      editAdminProduct(productId);
    }

    if (button.dataset.adminAction === "delete") {
      deleteAdminProduct(productId);
    }
  });
}

// Open Admin Dashboard.
if (adminButton) {
  adminButton.addEventListener("click", () => {
    scrollToSection("admin-dashboard");
    displayAdminProducts();
  });
}

// Cancel editing.
if (adminCancelButton) {
  adminCancelButton.addEventListener("click", resetAdminForm);
}

// 16. INITIAL PAGE DISPLAY

displayProducts(products);
updateCart();
updateWishlist();
displayOrders();
displayProfile();
displayCheckoutSummary();

console.log("ShopEase Stage 11 loaded successfully!");
