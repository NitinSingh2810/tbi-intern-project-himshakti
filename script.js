document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const cartItemsContainer = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const headerCartCount = document.getElementById("headerCartCount");
  const checkoutCartItems = document.getElementById("checkoutCartItems");
  const checkoutCartCount = document.getElementById("checkoutCartCount");
  const checkoutStatus = document.getElementById("checkoutStatus");
  const confirmOrderBtn = document.getElementById("confirmOrderBtn");
  const headerCartBtn = document.querySelector(".header-cart");
  const dropdownItemsList = document.getElementById("dropdownItemsList");
  const checkoutForm = document.getElementById("checkoutForm");
  const recommendationsContainer = document.getElementById("recommendations");
  const menuToggle = document.querySelector(".menu-toggle");
  const whatsappOrderBtn = document.getElementById("whatsappOrderBtn");
  const detectLocationBtn = document.getElementById("detectLocationBtn");
  const locationStatus = document.getElementById("locationStatus");
  const modalOverlay = document.getElementById("productModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.querySelector(".modal-close");
  const addButtons = document.querySelectorAll(".btn-add");

  const whatsappNumber = "919876543210";
  const recommendationMap = {
    "Roasted Jhangora Peri-Peri Munchies": ["Mountain Seabuckthorn & Apple Blend", "Wild Buransh Flower Juice"],
    "Crunchy Ragi & Almond Cookies": ["Pure Kafal Summer Cordial", "Madua & Flax Seed Diet Khakhra"],
    "Madua & Flax Seed Diet Khakhra": ["Popped Kodo Millet Caramel Pops", "Crunchy Ragi & Almond Cookies"],
    "Popped Kodo Millet Caramel Pops": ["Wild Buransh Flower Juice", "Pure Kafal Summer Cordial"],
    "Wild Buransh Flower Juice": ["Roasted Jhangora Peri-Peri Munchies", "Pahadi Galgal & Green Chilli Pickle"],
    "Mountain Seabuckthorn & Apple Blend": ["Roasted Jhangora Peri-Peri Munchies", "Crunchy Ragi & Almond Cookies"],
    "Pure Kafal Summer Cordial": ["Pahadi Galgal & Green Chilli Pickle", "Wild Bhangira & Jackfruit Pickle"],
    "Pahadi Galgal & Green Chilli Pickle": ["Wild Buransh Flower Juice", "Smoked Bhang & Garlic Chutney Pickle"],
    "Wild Bhangira & Jackfruit Pickle": ["Popped Kodo Millet Caramel Pops", "Pure Kafal Summer Cordial"],
    "Smoked Bhang & Garlic Chutney Pickle": ["Roasted Jhangora Peri-Peri Munchies", "Mountain Seabuckthorn & Apple Blend"]
  };
  const cart = JSON.parse(localStorage.getItem("himshakti_cart")) || {};

  function updateCartDisplay() {
    const entries = Object.entries(cart);
    if (cartItemsContainer) cartItemsContainer.innerHTML = "";
    if (dropdownItemsList) dropdownItemsList.innerHTML = "";

    if (entries.length === 0) {
      if (cartItemsContainer) cartItemsContainer.innerHTML = "<p>Your cart is empty. Add a product to start your combo.</p>";
      if (checkoutCartItems) checkoutCartItems.innerHTML = "<p>Your cart is empty. Add a product to start your combo.</p>";
      if (cartCount) cartCount.textContent = "0";
      if (dropdownItemsList) dropdownItemsList.innerHTML = "<p style='color:var(--muted);'>Your cart is empty.</p>";
      if (headerCartCount) headerCartCount.textContent = "0";
      if (checkoutCartCount) checkoutCartCount.textContent = "0";
      if (recommendationsContainer) recommendationsContainer.innerHTML = "<p>Add an item to the cart and get instant product suggestions.</p>";
      return;
    }

    entries.forEach(([product, quantity]) => {
      const itemEl = document.createElement("div");
      itemEl.className = "cart-item";
      itemEl.innerHTML = `
        <span>${product}</span>
        <div class="quantity-controls">
          <button class="quantity-btn decrease-quantity" data-product="${product}">-</button>
          <span>${quantity}</span>
          <button class="quantity-btn increase-quantity" data-product="${product}">+</button>
        </div>
      `;
      if (cartItemsContainer) cartItemsContainer.appendChild(itemEl);

      if (dropdownItemsList) {
        const dropItem = document.createElement("div");
        dropItem.className = "cart-item";
        dropItem.style.fontSize = "0.85rem";
        dropItem.innerHTML = `
          <span>${product}</span>
          <div class="quantity-controls">
            <button class="quantity-btn decrease-quantity" data-product="${product}">-</button>
            <span>${quantity}</span>
            <button class="quantity-btn increase-quantity" data-product="${product}">+</button>
          </div>
        `;
        dropdownItemsList.appendChild(dropItem);
      }
    });

    const total = entries.reduce((sum, [, qty]) => sum + qty, 0);
    if (cartCount) cartCount.textContent = total;
    if (headerCartCount) headerCartCount.textContent = total;
    if (checkoutCartCount) checkoutCartCount.textContent = total;
    updateCheckoutSummary(entries);
    updateRecommendations(entries.map(([product]) => product));
  }

  function updateCheckoutSummary(entries) {
    if (!checkoutCartItems) return;
    if (entries.length === 0) {
      checkoutCartItems.innerHTML = "<p>Your cart is empty. Add a product to start your combo.</p>";
      return;
    }

    checkoutCartItems.innerHTML = "";
    entries.forEach(([product, quantity]) => {
      const itemEl = document.createElement("div");
      itemEl.className = "cart-item";
      itemEl.innerHTML = `
        <span>${product}</span>
        <div class="quantity-controls">
          <button class="quantity-btn decrease-quantity" data-product="${product}">-</button>
          <span>${quantity}</span>
          <button class="quantity-btn increase-quantity" data-product="${product}">+</button>
        </div>
      `;
      checkoutCartItems.appendChild(itemEl);
    });
  }

  function updateRecommendations(productsInCart) {
    if (!recommendationsContainer) return;
    const suggested = new Set();
    
    // Extract base names (e.g., "Product A (120g)" -> "Product A") to match map keys
    const baseNamesInCart = productsInCart.map(name => name.split(' (')[0]);

    productsInCart.forEach((product) => {
      const baseName = product.split(' (')[0];
      const picks = recommendationMap[baseName] || [];
      picks.forEach((item) => {
        // Suggest items only if their base version isn't already in the cart
        if (!baseNamesInCart.includes(item)) {
          suggested.add(item);
        }
      });
    });

    if (suggested.size === 0) {
      recommendationsContainer.innerHTML = "<p>Great start! Add more items to get stronger combo recommendations.</p>";
      return;
    }

    const list = document.createElement("ul");
    list.className = "recommendation-list";

    suggested.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item} — ideal to add with your current selection.`;
      list.appendChild(li);
    });

    recommendationsContainer.innerHTML = "";
    recommendationsContainer.appendChild(list);
  }

  // Mobile Menu Toggle
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const nav = document.querySelector(".nav-links");
      if (nav) nav.classList.toggle("open");
    });
  }

  // Header Cart Dropdown Toggle
  if (headerCartBtn) {
    headerCartBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const dropdown = document.getElementById("headerCartDropdown");
      if (dropdown) dropdown.classList.toggle("active");
    });
  }

  // Close dropdown when clicking outside
  document.addEventListener("click", () => {
    const dropdown = document.getElementById("headerCartDropdown");
    if (dropdown) dropdown.classList.remove("active");
  });
  
  const headerDropdown = document.getElementById("headerCartDropdown");
  if (headerDropdown) headerDropdown.addEventListener("click", (e) => e.stopPropagation());

  // Unified event listener for quantity buttons across all containers
  function handleQuantityClick(e) {
      if (e.target.classList.contains("quantity-btn")) {
        const productName = e.target.dataset.product;
        const adjustment = e.target.classList.contains("increase-quantity") ? 1 : -1;
        adjustCartItemQuantity(productName, adjustment);
      }
  }

  if (dropdownItemsList) dropdownItemsList.addEventListener("click", handleQuantityClick);
  if (checkoutCartItems) checkoutCartItems.addEventListener("click", handleQuantityClick);
  if (cartItemsContainer) cartItemsContainer.addEventListener("click", handleQuantityClick);

  function adjustCartItemQuantity(productName, adjustment) {
    cart[productName] = (cart[productName] || 0) + adjustment;
    if (cart[productName] <= 0) delete cart[productName];
    localStorage.setItem("himshakti_cart", JSON.stringify(cart));
    updateCartDisplay();
  }

  // Handle weight/price change for snacks
  document.querySelectorAll(".product-weight").forEach(select => {
    select.addEventListener("change", (e) => {
      const card = e.target.closest(".product-card");
      const priceSpan = card.querySelector(".display-price");
      const price = e.target.options[e.target.selectedIndex].dataset.price;
      if (priceSpan) priceSpan.textContent = price;
    });
  });

  // Modal Logic
  function openProductModal(card) {
    const title = card.querySelector('h3').textContent;
    const desc = card.querySelector('p').textContent;
    const baseProduct = card.getAttribute('data-product');
    const weightSelectorHtml = card.querySelector('.weight-selector') ? card.querySelector('.weight-selector').outerHTML : '';
    const priceHtml = card.querySelector('strong').parentElement.outerHTML;
    const imageUrl = card.getAttribute('data-image');

    modalBody.innerHTML = `
      <div class="modal-grid">
        <div class="modal-image-container">
          ${imageUrl ? `<img src="${imageUrl}" alt="${title}" class="modal-main-image">` : `<div class="product-card ${card.classList[1]}" style="height: 300px; cursor: default; transform: none; pointer-events: none;"></div>`}
        </div>
        <div class="modal-info">
          <h2 style="color: var(--primary); margin-top: 0;">${title}</h2>
          <div class="modal-stats" style="display: flex; gap: 1.5rem; margin: 0.5rem 0 1.25rem;">
            <div style="display: flex; align-items: center; gap: 0.5rem; font-weight: 700; color: var(--muted); font-size: 0.9rem;">
              <span class="stat-icon" style="box-shadow: none;">📦</span> 1,200+ Sold
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem; font-weight: 700; color: var(--muted); font-size: 0.9rem;">
              <span class="stat-icon" style="box-shadow: none;">⭐</span> 4.9 Rating
            </div>
          </div>
          <p>${desc}</p>
          <div class="modal-controls" style="margin: 2rem 0;">
            ${weightSelectorHtml}
            ${priceHtml}
            <button class="btn btn-primary modal-add-btn" style="width: 100%; margin-top: 1rem;">Add to Cart</button>
          </div>
          <div class="review-bar">
            <h4>Customer Reviews</h4>
            <div class="review-stars">⭐⭐⭐⭐☆ 4.5/5</div>
            <div class="reviews-list">
              <div class="review-item">
                <div class="review-header">
                  <span class="review-author">Aman R.</span>
                  <span class="review-rating">⭐⭐⭐⭐⭐</span>
                </div>
                <p style="margin:0; font-style: italic;">"Absolutely loved the authentic taste. Reminds me of the mountains!"</p>
              </div>
              <div class="review-item">
                <div class="review-header">
                  <span class="review-author">Sneha W.</span>
                  <span class="review-rating">⭐⭐⭐⭐☆</span>
                </div>
                <p style="margin:0; font-style: italic;">"Great quality and packaging. Could be a bit less sweet."</p>
              </div>
            </div>
            <div style="display: flex; gap: 0.5rem;">
              <input type="text" placeholder="Write a review..." style="flex: 1; padding: 0.75rem; border-radius: 12px; border: 1px solid var(--border);">
              <button class="btn btn-secondary" style="padding: 0.5rem 1rem;">Post</button>
            </div>
          </div>
        </div>
      </div>
    `;

    modalOverlay.classList.add('active');

    // Handle Modal Price Change
    const modalSelect = modalBody.querySelector('.product-weight');
    if (modalSelect) {
      modalSelect.addEventListener('change', (e) => {
        const price = e.target.options[e.target.selectedIndex].dataset.price;
        modalBody.querySelector('.display-price').textContent = price;
      });
    }

    // Handle Modal Add to Cart
    modalBody.querySelector('.modal-add-btn').addEventListener('click', (e) => {
      const weightSelect = modalBody.querySelector('.product-weight');
      const product = weightSelect ? `${baseProduct} (${weightSelect.value})` : baseProduct;
      adjustCartItemQuantity(product, 1);
      e.target.textContent = "Added to Cart!";
      setTimeout(() => e.target.textContent = "Add to Cart", 1000);
    });
  }

  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn-add') || e.target.closest('.product-weight')) return;
      openProductModal(card);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
  }
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) modalOverlay.classList.remove('active'); });
  }

  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".product-card");
      const baseProduct = card.getAttribute("data-product");
      const weightSelect = card.querySelector(".product-weight");
      const product = weightSelect 
        ? `${baseProduct} (${weightSelect.value})` 
        : baseProduct;

      adjustCartItemQuantity(product, 1); // Use the new function to add
      button.textContent = "Added";
      setTimeout(() => {
        button.textContent = "Add to Cart";
      }, 800);
    });
  });
  if (confirmOrderBtn) {
    confirmOrderBtn.addEventListener("click", () => {
      const entries = Object.entries(cart);
      if (entries.length === 0) {
        if (checkoutStatus) checkoutStatus.textContent = "Please add products to your cart before confirming your order.";
        return;
      }

      if (!checkoutForm) {
        if (checkoutStatus) checkoutStatus.textContent = "Checkout form not available on this page.";
        return;
      }

      const name = (checkoutForm.elements["customerName"] || {}).value?.trim() || "";
      const phone = (checkoutForm.elements["customerPhone"] || {}).value?.trim() || "";
      const address = (checkoutForm.elements["customerAddress"] || {}).value?.trim() || "";
      const paymentMethod = (checkoutForm.elements["paymentMethod"] || {}).value || "Cash on Delivery";

      if (!name || !phone || !address) {
        if (checkoutStatus) checkoutStatus.textContent = "Please complete your delivery details before confirming the order.";
        return;
      }

      if (checkoutStatus) checkoutStatus.textContent = "Preparing your order details...";

      const messageLines = [
        "Hello Himshakti,",
        "I would like to place an order with the following details:",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Address: ${address}`,
        `Payment method: ${paymentMethod}`,
        "",
        "Order items:"
      ];

      entries.forEach(([product, quantity]) => {
        messageLines.push(`- ${product} x${quantity}`);
      });

      messageLines.push("", "Please confirm the expected delivery time and available combo offers.");
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageLines.join("\n"))}`;
      window.open(url, "_blank");
      if (checkoutStatus) checkoutStatus.textContent = "Order details opened in WhatsApp. Please send the message to confirm.";
    });
  }

  if (whatsappOrderBtn) {
    whatsappOrderBtn.addEventListener("click", () => {
      const entries = Object.entries(cart);
      if (entries.length === 0) {
        alert("Please add at least one product to your cart before placing an order.");
        return;
      }

      const messageLines = [
        "Hello Himshakti,",
        "I would like to place an order for the following items:",
        ""
      ];

      entries.forEach(([product, quantity]) => {
        messageLines.push(`- ${product} x${quantity}`);
      });

      messageLines.push("", "Recommended combo:");
      const productNames = entries.map(([product]) => product);
      const suggestions = new Set();
      productNames.forEach((product) => {
        (recommendationMap[product] || []).forEach((suggestion) => {
          if (!productNames.includes(suggestion)) {
            suggestions.add(suggestion);
          }
        });
      });

      if (suggestions.size > 0) {
        suggestions.forEach((item) => messageLines.push(`- ${item}`));
      } else {
        messageLines.push("Please suggest the best combo for these items.");
      }

      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageLines.join("\n"))}`;
      window.open(url, "_blank");
    });
  }

  function setLocationStatus(message, isError = false) {
    if (!locationStatus) return;
    locationStatus.textContent = message;
    locationStatus.style.color = isError ? "#b43c3c" : "var(--primary)";
  }

  async function reverseGeocode(lat, lon) {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`);
      if (!response.ok) throw new Error("Failed to fetch address");
      const data = await response.json();
      return data.display_name || `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
    } catch (error) {
      return `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
    }
  }

  function detectLocation() {
    if (!navigator.geolocation) {
      setLocationStatus("Geolocation is not supported by your browser.", true);
      return;
    }

    if (detectLocationBtn) detectLocationBtn.disabled = true;
    setLocationStatus("Detecting your current location...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const address = await reverseGeocode(latitude, longitude);
        const addressField = document.getElementById("customerAddress");
        if (addressField) addressField.value = address;
        setLocationStatus("Address detected and filled in. You can edit it if needed.");
        if (detectLocationBtn) detectLocationBtn.disabled = false;
      },
      (error) => {
        setLocationStatus("Unable to detect location. Please enter your address manually.", true);
        if (detectLocationBtn) detectLocationBtn.disabled = false;
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  }

  if (detectLocationBtn) {
    detectLocationBtn.addEventListener("click", detectLocation);
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = (contactForm.elements["name"] || {}).value?.trim() || "";
      const email = (contactForm.elements["email"] || {}).value?.trim() || "";
      const message = (contactForm.elements["message"] || {}).value?.trim() || "";

      if (!name || !email || !message) {
        if (formStatus) formStatus.textContent = "Please complete all fields before sending.";
        return;
      }

      if (formStatus) formStatus.textContent = "Thank you, your message is ready to be sent. We will contact you soon.";
      contactForm.reset();
    });
  }

  // Floating menu toggle: anchors will navigate, buttons will filter in-page.
  const categorySections = document.querySelectorAll('.category-section');
  function showOnlyCategory(key) {
    if (!key) return;
    categorySections.forEach(sec => {
      if (sec.dataset.category === key) sec.style.display = '';
      else sec.style.display = 'none';
    });
  }

  function showAllCategories() {
    categorySections.forEach(sec => sec.style.display = '');
  }

  const floatingMenuEl = document.querySelector('.floating-menu');
  const floatingToggle = document.querySelector('.floating-toggle');
  const menuItems = document.querySelectorAll('.floating-menu .menu-item');

  if (floatingToggle && floatingMenuEl) {
    floatingToggle.addEventListener('click', () => {
      floatingMenuEl.classList.toggle('open');
    });
  }

  menuItems.forEach((btn) => {
    if (btn.tagName.toLowerCase() === 'button') {
      btn.addEventListener('click', () => {
        const key = btn.dataset.category;
        if (floatingMenuEl) floatingMenuEl.classList.remove('open');
        if (!key || key === 'all') {
          showAllCategories();
          const productsSection = document.querySelector('#products');
          if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        showOnlyCategory(key);
        const target = document.querySelector(`.category-section[data-category='${key}']`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      // anchors: just close the menu so navigation can proceed
      btn.addEventListener('click', () => {
        if (floatingMenuEl) floatingMenuEl.classList.remove('open');
      });
    }
  });

  updateCartDisplay();
});
