/**
 * NOVAMART Shared Header, Category Navigation, Mobile Drawer, Footer & Modals
 * Mounted on inner pages so navigation chrome stays 100% consistent without duplication.
 */
(function () {
  "use strict";

  const CATEGORY_NAV_ITEMS = [
    { href: "fashion.html", key: "fashion", label: "Fashion" },
    { href: "electronics.html", key: "electronics", label: "Electronics" },
    { href: "mobiles-accessories.html", key: "mobiles", label: "Mobiles" },
    { href: "home-kitchen.html", key: "home-kitchen", label: "Home & Kitchen" },
    { href: "beauty.html", key: "beauty", label: "Beauty" },
    { href: "footwear.html", key: "footwear", label: "Footwear" },
    { href: "jewellery.html", key: "jewellery", label: "Jewellery" },
    { href: "grocery.html", key: "grocery", label: "Grocery" },
    { href: "toys-baby.html", key: "toys-baby", label: "Toys & Baby" },
    { href: "sports-fitness.html", key: "sports-fitness", label: "Sports & Fitness" },
    { href: "bags-accessories.html", key: "bags-accessories", label: "Bags & Accessories" }
  ];

  function getActiveCategoryKey() {
    const body = document.body;
    const explicitNav = body.dataset.navCategory || "";
    if (explicitNav) return explicitNav;

    const catSlug = body.dataset.category || "";
    if (window.NovaMartStore && window.NovaMartStore.CATEGORY_PAGES[catSlug]) {
      return window.NovaMartStore.CATEGORY_PAGES[catSlug].navKey || "";
    }
    return "";
  }

  function renderHeaderMarkup(activeKey) {
    const navItemsHtml = CATEGORY_NAV_ITEMS.map((item) => {
      const isActive = activeKey && item.key === activeKey;
      const cls = isActive ? "category-link is-active" : "category-link";
      const ariaCur = isActive ? ' aria-current="page"' : "";
      return `<li class="category-nav-item"><a href="${item.href}" class="${cls}"${ariaCur} data-category="${item.key}">${item.label}</a></li>`;
    }).join("");

    return `
  <header class="site-header" id="siteHeader">
    <div class="header-container">
      <button
        type="button"
        class="mobile-menu-toggle"
        id="mobileMenuToggle"
        aria-label="Open category navigation menu"
        aria-expanded="false"
        aria-controls="mobileNavDrawer"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <a href="index.html" class="header-logo" aria-label="NOVAMART — All-In-One Online Shopping Marketplace">
        <img
          src="assets/images/novamart-logo.png"
          alt="NOVAMART — All-In-One Online Shopping Marketplace"
          width="1024"
          height="390"
          class="header-logo-img"
        >
      </a>

      <div class="header-search-wrap" id="searchWrap">
        <form class="header-search" id="headerSearchForm" role="search" novalidate>
          <span class="search-leading-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>

          <input
            type="search"
            id="headerSearchInput"
            class="search-input"
            name="q"
            placeholder="Search for products, brands, and more..."
            aria-label="Search products"
            autocomplete="off"
          >

          <button
            type="button"
            id="searchClearBtn"
            class="search-clear-btn"
            aria-label="Clear search query"
            hidden
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          <button type="submit" class="search-submit-btn" aria-label="Search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span class="search-submit-text">Search</span>
          </button>
        </form>

        <div class="search-suggestions" id="searchSuggestions" role="listbox" aria-label="Search suggestions" hidden></div>
      </div>

      <nav class="header-actions" aria-label="User account and shopping actions">
        <div class="action-item action-item--account" data-popover-root>
          <button
            type="button"
            class="action-btn action-btn--account"
            id="accountMenuBtn"
            aria-expanded="false"
            aria-haspopup="true"
            aria-controls="accountMenu"
            title="My Account"
          >
            <span class="action-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </span>
            <span class="action-label">My Account</span>
            <span class="action-chevron" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </span>
          </button>

          <div class="header-popover account-popover" id="accountMenu" role="menu" aria-labelledby="accountMenuBtn" hidden>
            <div class="popover-header">
              <p class="popover-title">Welcome to NOVAMART</p>
              <p class="popover-subtitle">Explore collections, saved items &amp; order support</p>
            </div>
            <div class="popover-cta-row">
              <a href="products.html" class="popover-primary-btn" role="menuitem">Shop All</a>
              <a href="wishlist.html" class="popover-secondary-btn" role="menuitem">Wishlist</a>
            </div>
            <ul class="popover-links">
              <li><a href="cart.html" class="popover-link" role="menuitem">Shopping Cart</a></li>
              <li><a href="track-order.html" class="popover-link" role="menuitem">Track Order</a></li>
              <li><a href="faqs.html" class="popover-link" role="menuitem">Help &amp; FAQs</a></li>
              <li><a href="contact.html" class="popover-link" role="menuitem">Contact Support</a></li>
            </ul>
          </div>
        </div>

        <div class="action-item action-item--wishlist" data-popover-root>
          <button
            type="button"
            class="action-btn action-btn--wishlist"
            id="wishlistBtn"
            aria-label="Wishlist"
            aria-expanded="false"
            aria-haspopup="true"
            aria-controls="wishlistMenu"
            title="Wishlist"
          >
            <span class="action-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </span>
            <span class="action-label action-label--wishlist">Wishlist</span>
          </button>

          <div class="header-popover status-popover" id="wishlistMenu" role="dialog" aria-labelledby="wishlistBtn" hidden>
            <div class="popover-header">
              <p class="popover-title">Your Wishlist</p>
              <p class="popover-subtitle">No saved items yet. Tap the heart icon on products to save them here.</p>
            </div>
            <div class="popover-cta-row">
              <a href="wishlist.html" class="popover-primary-btn">View Wishlist</a>
            </div>
          </div>
        </div>

        <div class="action-item action-item--cart" data-popover-root>
          <button
            type="button"
            class="action-btn action-btn--cart"
            id="cartBtn"
            aria-label="Shopping Cart, 0 items"
            aria-expanded="false"
            aria-haspopup="true"
            aria-controls="cartMenu"
            title="Shopping Cart"
          >
            <span class="cart-icon-wrap" aria-hidden="true">
              <span class="action-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="9" cy="20" r="1.5"></circle>
                  <circle cx="18" cy="20" r="1.5"></circle>
                  <path d="M2.5 3.5h2.4l2.4 11.2a1.8 1.8 0 0 0 1.8 1.4h8.6a1.8 1.8 0 0 0 1.7-1.3l1.6-6.3H6.2"></path>
                </svg>
              </span>
              <span class="cart-badge" id="cartBadge">0</span>
            </span>
            <span class="action-label action-label--cart">Cart</span>
          </button>

          <div class="header-popover status-popover" id="cartMenu" role="dialog" aria-labelledby="cartBtn" hidden>
            <div class="popover-header">
              <p class="popover-title">Shopping Cart (<span id="cartPopoverCount">0</span>)</p>
              <p class="popover-subtitle" id="cartPopoverMessage">Your shopping cart is currently empty.</p>
            </div>
            <div class="popover-cta-row">
              <a href="cart.html" class="popover-primary-btn">View Cart</a>
              <a href="checkout.html" class="popover-secondary-btn">Checkout</a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  </header>

  <nav class="category-nav" id="categoryNav" aria-label="Product categories">
    <div class="category-nav-container">
      <ul class="category-nav-list">
        ${navItemsHtml}
      </ul>
    </div>
  </nav>

  <div class="mobile-nav-backdrop" id="mobileNavBackdrop" aria-hidden="true"></div>
  <aside
    class="mobile-nav-drawer"
    id="mobileNavDrawer"
    aria-label="Mobile category navigation"
    aria-hidden="true"
  >
    <div class="mobile-nav-header">
      <span class="mobile-nav-title">All Categories</span>
      <button
        type="button"
        class="mobile-nav-close"
        id="mobileNavClose"
        aria-label="Close navigation menu"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>

    <nav class="mobile-nav-body" aria-label="Mobile product categories">
      <ul class="mobile-nav-list" id="mobileNavList"></ul>
    </nav>

    <div class="mobile-nav-footer">
      <a href="products.html" class="mobile-nav-utility-link" data-drawer-close>All Products</a>
      <a href="cart.html" class="mobile-nav-utility-link" data-drawer-close>Cart</a>
      <a href="track-order.html" class="mobile-nav-utility-link" data-drawer-close>Track Order</a>
      <a href="wishlist.html" class="mobile-nav-utility-link" data-drawer-close>Wishlist</a>
    </div>
  </aside>`;
  }

  function renderFooterMarkup() {
    return `
  <footer class="site-footer" id="siteFooter">
    <div class="footer-container">
      <div class="footer-grid">
        <div class="footer-col footer-col--brand">
          <a href="index.html" class="footer-logo-wrap" aria-label="NOVAMART Home">
            <img
              src="assets/images/novamart-logo.png"
              alt="NOVAMART — All-In-One Online Shopping Marketplace"
              width="1024"
              height="390"
              class="footer-logo-img"
            >
          </a>
          <p class="footer-brand-desc">
            Your all-in-one online shopping marketplace for curated fashion, smart electronics, home essentials, and lifestyle picks.
          </p>
          <div class="footer-socials" aria-label="NOVAMART social media links">
            <a href="about.html" class="footer-social-link" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="fashion.html" class="footer-social-link" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="products.html" class="footer-social-link" aria-label="X / Twitter">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>
            </a>
            <a href="electronics.html" class="footer-social-link" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
          </div>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">Quick Links</h3>
          <ul class="footer-links">
            <li><a href="index.html" class="footer-link">Home</a></li>
            <li><a href="about.html" class="footer-link">About Us</a></li>
            <li><a href="contact.html" class="footer-link">Contact Us</a></li>
            <li><a href="products.html" class="footer-link">Shop</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">Customer Service</h3>
          <ul class="footer-links">
            <li><a href="track-order.html" class="footer-link">Track Order</a></li>
            <li><a href="faqs.html" class="footer-link">Help Center</a></li>
            <li><a href="shipping-returns.html#shipping" class="footer-link">Shipping Information</a></li>
            <li><a href="shipping-returns.html#returns" class="footer-link">Returns &amp; Refunds</a></li>
            <li><a href="faqs.html" class="footer-link">FAQs</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">Policies</h3>
          <ul class="footer-links">
            <li><a href="privacy-policy.html" class="footer-link">Privacy Policy</a></li>
            <li><a href="terms-conditions.html" class="footer-link">Terms &amp; Conditions</a></li>
            <li><a href="shipping-returns.html#cancellations" class="footer-link">Cancellation Policy</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">Contact</h3>
          <ul class="footer-contact-list">
            <li><span class="footer-contact-label">Email:</span> To be provided</li>
            <li><span class="footer-contact-label">Phone:</span> To be provided</li>
            <li><span class="footer-contact-label">Address:</span> To be provided</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copyright">&copy; 2026 NOVAMART. All rights reserved.</p>
      </div>
    </div>
  </footer>

  <div class="quickview-backdrop" id="quickViewBackdrop" aria-hidden="true"></div>
  <div
    class="quickview-modal"
    id="quickViewModal"
    role="dialog"
    aria-modal="true"
    aria-labelledby="quickViewTitle"
    aria-hidden="true"
  >
    <button type="button" class="quickview-close" id="quickViewClose" aria-label="Close quick view">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
    <div class="quickview-grid">
      <div class="quickview-media">
        <img src="" alt="" id="quickViewImg" class="quickview-img">
      </div>
      <div class="quickview-details">
        <span class="quickview-category" id="quickViewCategory"></span>
        <h3 class="quickview-title" id="quickViewTitle"></h3>
        <div class="product-rating" id="quickViewRating"></div>
        <div class="product-pricing quickview-pricing">
          <span class="price-current" id="quickViewPrice"></span>
          <span class="price-original" id="quickViewOriginal"></span>
          <span class="price-discount" id="quickViewDiscount"></span>
        </div>
        <div class="quickview-actions">
          <button type="button" class="product-add-btn quickview-add-btn" id="quickViewAddBtn">Add to Cart</button>
          <button type="button" class="quickview-wish-btn" id="quickViewWishBtn" aria-pressed="false">Wishlist</button>
          <a href="product.html" class="quickview-full-link" id="quickViewFullLink">View Full Details</a>
        </div>
      </div>
    </div>
  </div>

  <div class="site-toast" id="siteToast" role="status" aria-live="polite" hidden></div>`;
  }

  function mountLayout() {
    const headerMount = document.getElementById("nmHeaderMount");
    const footerMount = document.getElementById("nmFooterMount");
    if (headerMount && !document.getElementById("siteHeader")) {
      headerMount.outerHTML = renderHeaderMarkup(getActiveCategoryKey());
    }
    if (footerMount && !document.getElementById("siteFooter")) {
      footerMount.outerHTML = renderFooterMarkup();
    }
  }

  mountLayout();
})();
