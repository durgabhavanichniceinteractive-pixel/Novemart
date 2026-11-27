/**
 * NOVAMART Header Interactions
 * Handles search input UX, live suggestions, header popovers, and scroll elevation.
 */
(function () {
  "use strict";

  const POPULAR_SEARCHES = [
    { label: "Wireless Headphones", category: "Electronics" },
    { label: "Smart Watches", category: "Wearables" },
    { label: "Running Shoes", category: "Fashion" },
    { label: "Espresso Coffee Maker", category: "Home & Kitchen" },
    { label: "4K Smart TV", category: "Electronics" },
    { label: "Ergonomic Office Chair", category: "Furniture" }
  ];

  const siteHeader = document.getElementById("siteHeader");
  const searchWrap = document.getElementById("searchWrap");
  const searchForm = document.getElementById("headerSearchForm");
  const searchInput = document.getElementById("headerSearchInput");
  const searchClearBtn = document.getElementById("searchClearBtn");
  const searchSuggestions = document.getElementById("searchSuggestions");
  const popoverRoots = Array.from(document.querySelectorAll("[data-popover-root]"));

  let activeSuggestionIndex = -1;

  function initScrollElevation() {
    if (!siteHeader) return;

    const updateHeaderScrollState = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    updateHeaderScrollState();
    window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
  }

  function closeAllPopovers(exceptRoot = null) {
    popoverRoots.forEach((root) => {
      if (root === exceptRoot) return;
      const trigger = root.querySelector("[aria-controls]");
      const panel = trigger ? document.getElementById(trigger.getAttribute("aria-controls")) : null;
      if (trigger) trigger.setAttribute("aria-expanded", "false");
      if (panel) panel.hidden = true;
    });
  }

  function initHeaderPopovers() {
    popoverRoots.forEach((root) => {
      const trigger = root.querySelector("[aria-controls]");
      const panel = trigger ? document.getElementById(trigger.getAttribute("aria-controls")) : null;
      if (!trigger || !panel) return;

      trigger.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        closeAllPopovers(isOpen ? null : root);
        hideSuggestions();

        trigger.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;
      });
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest("[data-popover-root]")) {
        closeAllPopovers();
      }
      if (searchWrap && !searchWrap.contains(event.target)) {
        hideSuggestions();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeAllPopovers();
        hideSuggestions();
      }
    });
  }

  function hideSuggestions() {
    if (!searchSuggestions) return;
    searchSuggestions.hidden = true;
    activeSuggestionIndex = -1;
  }

  function renderSuggestions(query) {
    if (!searchSuggestions) return;

    const normalized = query.trim().toLowerCase();
    const matches = normalized
      ? POPULAR_SEARCHES.filter(
          (item) =>
            item.label.toLowerCase().includes(normalized) ||
            item.category.toLowerCase().includes(normalized)
        )
      : POPULAR_SEARCHES.slice(0, 4);

    if (matches.length === 0) {
      hideSuggestions();
      return;
    }

    searchSuggestions.innerHTML = "";
    const heading = document.createElement("p");
    heading.className = "search-suggestion-heading";
    heading.textContent = normalized ? "Matching Searches" : "Popular Searches";
    searchSuggestions.appendChild(heading);

    matches.forEach((item) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "search-suggestion-item";
      option.setAttribute("role", "option");

      const titleSpan = document.createElement("span");
      titleSpan.textContent = item.label;

      const tagSpan = document.createElement("span");
      tagSpan.className = "search-suggestion-tag";
      tagSpan.textContent = item.category;

      option.append(titleSpan, tagSpan);
      option.addEventListener("click", () => {
        if (!searchInput) return;
        searchInput.value = item.label;
        syncClearButton();
        hideSuggestions();
        searchInput.focus();
      });

      searchSuggestions.appendChild(option);
    });

    activeSuggestionIndex = -1;
    searchSuggestions.hidden = false;
  }

  function syncClearButton() {
    if (!searchInput || !searchClearBtn) return;
    searchClearBtn.hidden = searchInput.value.length === 0;
  }

  function updateActiveSuggestion(items) {
    items.forEach((item, index) => {
      const isActive = index === activeSuggestionIndex;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
  }

  function initSearchBar() {
    if (!searchForm || !searchInput || !searchClearBtn) return;

    syncClearButton();

    searchInput.addEventListener("focus", () => {
      closeAllPopovers();
      renderSuggestions(searchInput.value);
    });

    searchInput.addEventListener("click", () => {
      closeAllPopovers();
      if (searchSuggestions && searchSuggestions.hidden) {
        renderSuggestions(searchInput.value);
      }
    });

    searchInput.addEventListener("input", () => {
      syncClearButton();
      renderSuggestions(searchInput.value);
    });

    searchInput.addEventListener("keydown", (event) => {
      if (!searchSuggestions || searchSuggestions.hidden) return;
      const items = Array.from(searchSuggestions.querySelectorAll(".search-suggestion-item"));
      if (items.length === 0) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        activeSuggestionIndex = (activeSuggestionIndex + 1) % items.length;
        updateActiveSuggestion(items);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        activeSuggestionIndex = (activeSuggestionIndex - 1 + items.length) % items.length;
        updateActiveSuggestion(items);
      } else if (event.key === "Enter" && activeSuggestionIndex >= 0) {
        event.preventDefault();
        items[activeSuggestionIndex].click();
      }
    });

    searchClearBtn.addEventListener("click", () => {
      searchInput.value = "";
      syncClearButton();
      renderSuggestions("");
      searchInput.focus();
    });

    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = searchInput.value.trim();
      hideSuggestions();
      if (!query) {
        searchInput.focus();
        return;
      }
      document.dispatchEvent(new CustomEvent("novamart:search", { detail: { query } }));
      window.location.href = `products.html?q=${encodeURIComponent(query)}`;
    });
  }

  const STORAGE_CART_KEY = "novamart_cart_v1";
  const STORAGE_WISH_KEY = "novamart_wishlist_v1";

  function readStorageArray(key) {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeStorageArray(key, arr) {
    try {
      window.localStorage.setItem(key, JSON.stringify(arr));
    } catch {
      // Ignore storage quota / private-browsing errors cleanly
    }
  }

  let cartCount = 0;

  /**
   * Public helper to update header cart count badge dynamically.
   */
  window.NovaMartHeader = {
    setCartCount(count) {
      cartCount = Math.max(0, Number.parseInt(count, 10) || 0);
      const badge = document.getElementById("cartBadge");
      const cartBtn = document.getElementById("cartBtn");
      const popoverCount = document.getElementById("cartPopoverCount");
      const popoverMessage = document.getElementById("cartPopoverMessage");

      if (badge) badge.textContent = String(cartCount);
      if (popoverCount) popoverCount.textContent = String(cartCount);
      if (cartBtn) {
        cartBtn.setAttribute(
          "aria-label",
          `Shopping Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`
        );
      }
      if (popoverMessage) {
        popoverMessage.textContent =
          cartCount === 0
            ? "Your shopping cart is currently empty."
            : `You have ${cartCount} ${cartCount === 1 ? "item" : "items"} in your cart.`;
      }
    },
    getCartCount() {
      return cartCount;
    },
    incrementCart(delta = 1) {
      this.setCartCount(cartCount + (Number.parseInt(delta, 10) || 0));
    },
    decrementCart(delta = 1) {
      this.setCartCount(cartCount - (Number.parseInt(delta, 10) || 0));
    },
    syncFromStorage() {
      const items = readStorageArray(STORAGE_CART_KEY);
      const total = items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
      this.setCartCount(total);
    }
  };

  function initCategoryNav() {
    const categoryNav = document.getElementById("categoryNav");
    const mobileMenuToggle = document.getElementById("mobileMenuToggle");
    const mobileNavDrawer = document.getElementById("mobileNavDrawer");
    const mobileNavBackdrop = document.getElementById("mobileNavBackdrop");
    const mobileNavClose = document.getElementById("mobileNavClose");
    const mobileNavList = document.getElementById("mobileNavList");

    if (!categoryNav) return;

    const desktopLinks = Array.from(categoryNav.querySelectorAll(".category-link"));
    if (desktopLinks.length === 0) return;

    // Mirror existing desktop category links into the mobile drawer without duplicating markup
    const mobileLinks = [];
    if (mobileNavList) {
      desktopLinks.forEach((srcLink) => {
        const li = document.createElement("li");
        const mobileLink = document.createElement("a");
        mobileLink.href = srcLink.getAttribute("href") || "#";
        mobileLink.className = "mobile-nav-link";
        if (srcLink.classList.contains("is-active")) {
          mobileLink.classList.add("is-active");
          mobileLink.setAttribute("aria-current", "page");
        }
        mobileLink.dataset.category = srcLink.dataset.category || "";
        mobileLink.textContent = srcLink.textContent.trim();

        li.appendChild(mobileLink);
        mobileNavList.appendChild(li);
        mobileLinks.push(mobileLink);
      });
    }

    const allCategoryLinks = [...desktopLinks, ...mobileLinks];

    const setActiveCategoryByKey = (categoryKey) => {
      allCategoryLinks.forEach((item) => {
        const isMatch = (item.dataset.category || "") === categoryKey;
        item.classList.toggle("is-active", isMatch);
        if (isMatch) {
          item.setAttribute("aria-current", "page");
        } else {
          item.removeAttribute("aria-current");
        }
      });
    };

    const openDrawer = () => {
      if (!mobileNavDrawer || !mobileNavBackdrop || !mobileMenuToggle) return;
      closeAllPopovers();
      hideSuggestions();
      mobileNavDrawer.classList.add("is-open");
      mobileNavBackdrop.classList.add("is-open");
      mobileNavDrawer.setAttribute("aria-hidden", "false");
      mobileNavBackdrop.setAttribute("aria-hidden", "false");
      mobileMenuToggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-menu-open");
      if (mobileNavClose) mobileNavClose.focus();
    };

    const closeDrawer = ({ restoreFocus = false } = {}) => {
      if (!mobileNavDrawer || !mobileNavBackdrop || !mobileMenuToggle) return;
      if (!mobileNavDrawer.classList.contains("is-open")) return;
      mobileNavDrawer.classList.remove("is-open");
      mobileNavBackdrop.classList.remove("is-open");
      mobileNavDrawer.setAttribute("aria-hidden", "true");
      mobileNavBackdrop.setAttribute("aria-hidden", "true");
      mobileMenuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-menu-open");
      if (restoreFocus) mobileMenuToggle.focus();
    };

    allCategoryLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const categoryKey = link.dataset.category || "";
        setActiveCategoryByKey(categoryKey);
        closeDrawer();
        document.dispatchEvent(
          new CustomEvent("novamart:category-change", {
            detail: {
              category: categoryKey,
              label: link.textContent.trim()
            }
          })
        );
      });
    });

    if (mobileNavDrawer) {
      mobileNavDrawer.querySelectorAll("[data-drawer-close]").forEach((el) => {
        el.addEventListener("click", () => closeDrawer());
      });
    }

    if (mobileMenuToggle) {
      mobileMenuToggle.addEventListener("click", () => {
        const isOpen = mobileNavDrawer && mobileNavDrawer.classList.contains("is-open");
        if (isOpen) closeDrawer({ restoreFocus: true });
        else openDrawer();
      });
    }

    if (mobileNavClose) {
      mobileNavClose.addEventListener("click", () => closeDrawer({ restoreFocus: true }));
    }

    if (mobileNavBackdrop) {
      mobileNavBackdrop.addEventListener("click", () => closeDrawer({ restoreFocus: true }));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeDrawer({ restoreFocus: true });
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 992) {
        closeDrawer();
      }
    });

    const syncCategoryFromHash = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const match = desktopLinks.find((item) => item.getAttribute("href") === hash);
      if (match) {
        setActiveCategoryByKey(match.dataset.category || "");
      }
    };

    window.addEventListener("hashchange", syncCategoryFromHash);
    syncCategoryFromHash();
  }

  function initShopByCategory() {
    const tabList = document.getElementById("catTabList");
    const showcaseImg = document.getElementById("catShowcaseImg");
    const showcaseBadge = document.getElementById("catShowcaseBadge");
    const showcaseTitle = document.getElementById("catShowcaseTitle");
    const showcaseDesc = document.getElementById("catShowcaseDesc");
    const showcaseCta = document.getElementById("catShowcaseCta");
    const showcaseCaption = document.getElementById("catShowcaseCaption");

    if (!tabList || !showcaseImg) return;

    const tabs = Array.from(tabList.querySelectorAll(".cat-tab-card"));
    if (tabs.length === 0) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let activeIndex = 0;

    const applyTabContent = (tab) => {
      const num = tab.dataset.catNum || "01";
      const code = tab.dataset.catCode || "EDIT";
      const title = tab.dataset.catTitle || "Category";
      const desc = tab.dataset.catDesc || "";
      const imgSrc = tab.dataset.catImg || "";
      const imgAlt = tab.dataset.catAlt || title;
      const href = tab.dataset.catHref || "products.html";

      showcaseImg.src = imgSrc;
      showcaseImg.alt = imgAlt;
      if (showcaseBadge) showcaseBadge.textContent = `${num} / ${code}`;
      if (showcaseTitle) showcaseTitle.textContent = title;
      if (showcaseDesc) showcaseDesc.textContent = desc;
      if (showcaseCta) {
        showcaseCta.href = href;
        const labelSpan = showcaseCta.querySelector("span");
        if (labelSpan) labelSpan.textContent = `Explore ${title}`;
      }
    };

    const activateTab = (nextIndex) => {
      const clamped = Math.max(0, Math.min(tabs.length - 1, nextIndex));
      if (clamped === activeIndex && tabs[clamped].classList.contains("is-active")) return;

      activeIndex = clamped;
      const selectedTab = tabs[activeIndex];

      tabs.forEach((t, idx) => {
        const isSel = idx === activeIndex;
        t.classList.toggle("is-active", isSel);
        t.setAttribute("aria-selected", String(isSel));
      });

      if (typeof window.gsap !== "undefined" && !prefersReducedMotion) {
        window.gsap.killTweensOf([showcaseImg, showcaseCaption]);
        window.gsap.to(showcaseImg, {
          opacity: 0,
          scale: 1.04,
          duration: 0.18,
          ease: "power1.out",
          onComplete: () => {
            applyTabContent(selectedTab);
            window.gsap.fromTo(
              showcaseImg,
              { opacity: 0, scale: 1.07 },
              { opacity: 1, scale: 1, duration: 0.42, ease: "power2.out", clearProps: "transform,opacity" }
            );
          }
        });
        if (showcaseCaption) {
          window.gsap.fromTo(
            showcaseCaption,
            { y: 10, opacity: 0.55 },
            { y: 0, opacity: 1, duration: 0.35, ease: "power2.out", clearProps: "transform,opacity" }
          );
        }
      } else {
        applyTabContent(selectedTab);
      }
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(idx));
      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          const next = (idx + 1) % tabs.length;
          tabs[next].focus();
          activateTab(next);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          const prev = (idx - 1 + tabs.length) % tabs.length;
          tabs[prev].focus();
          activateTab(prev);
        }
      });
    });

    // Subtle ScrollTrigger entrance on the vertical tab stack
    if (!prefersReducedMotion && typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.gsap.from(tabs, {
        x: -24,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "#shopByCategory", start: "top 82%", once: true }
      });
    }
  }

  /* ==========================================================================
     Product Cart, Wishlist, Quick View & Toast Interactions
     ========================================================================== */

  const wishlistItems = new Map();
  let toastTimer = null;

  function hydrateWishlistFromStorage() {
    wishlistItems.clear();
    readStorageArray(STORAGE_WISH_KEY).forEach((item) => {
      if (item && item.id) wishlistItems.set(item.id, item.title || "Product");
    });
    document.querySelectorAll(".product-card[data-product-id]").forEach((card) => {
      const btn = card.querySelector(".product-wishlist-btn");
      if (!btn) return;
      const saved = wishlistItems.has(card.dataset.productId || "");
      btn.classList.toggle("is-wishlisted", saved);
      btn.setAttribute("aria-pressed", String(saved));
    });
  }

  function showToast(message) {
    const toast = document.getElementById("siteToast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function syncWishlistMenu() {
    const wishlistMenu = document.getElementById("wishlistMenu");
    if (!wishlistMenu) return;
    const count = wishlistItems.size;
    const headerTitle = wishlistMenu.querySelector(".popover-title");
    const headerSub = wishlistMenu.querySelector(".popover-subtitle");
    if (headerTitle) {
      headerTitle.textContent = `Your Wishlist (${count})`;
    }
    if (headerSub) {
      headerSub.textContent =
        count === 0
          ? "No saved items yet. Tap the heart icon on products to save them here."
          : `Saved: ${Array.from(wishlistItems.values()).join(", ")}`;
    }
  }

  function wireHomepageRoutesAndPopovers() {
    const routeMap = {
      "#fashion": "fashion.html",
      "#mens-fashion": "mens-fashion.html",
      "#womens-fashion": "womens-fashion.html",
      "#electronics": "electronics.html",
      "#mobiles": "mobiles-accessories.html",
      "#home-kitchen": "home-kitchen.html",
      "#beauty": "beauty.html",
      "#footwear": "footwear.html",
      "#jewellery": "jewellery.html",
      "#grocery": "grocery.html",
      "#toys-baby": "toys-baby.html",
      "#sports-fitness": "sports-fitness.html",
      "#bags-accessories": "bags-accessories.html",
      "#featuredProducts": "products.html?filter=deals",
      "#shopByCategory": "products.html",
      "#whyNovamart": "about.html",
      "#siteFooter": "contact.html",
      "#help-center": "faqs.html",
      "#shipping-info": "shipping-returns.html#shipping",
      "#returns-refunds": "shipping-returns.html#returns",
      "#faqs": "faqs.html",
      "#privacy-policy": "privacy-policy.html",
      "#terms-conditions": "terms-conditions.html",
      "#cancellation-policy": "shipping-returns.html#cancellations",
      "#wishlist": "wishlist.html",
      "#account": "about.html",
      "#orders": "track-order.html",
      "#track-order": "track-order.html",
      "#checkout": "checkout.html",
      "#saved": "wishlist.html",
      "#profile": "about.html",
      "#signin": "products.html",
      "#register": "cart.html"
    };

    document.querySelectorAll("a[href^='#']").forEach((link) => {
      const hash = link.getAttribute("href");
      if (hash && routeMap[hash]) {
        link.setAttribute("href", routeMap[hash]);
      }
    });

    const heroBtn = document.getElementById("heroShopNowBtn");
    if (heroBtn && heroBtn.getAttribute("href") === "fashion.html") {
      heroBtn.setAttribute("href", "products.html");
    }

    // Ensure Cart & Wishlist header popovers offer direct page links without altering header visuals
    const cartMenu = document.getElementById("cartMenu");
    if (cartMenu && !cartMenu.querySelector('a[href="cart.html"]')) {
      const row = document.createElement("div");
      row.className = "popover-cta-row";
      row.innerHTML =
        '<a href="cart.html" class="popover-primary-btn">View Cart</a><a href="checkout.html" class="popover-secondary-btn">Checkout</a>';
      cartMenu.appendChild(row);
    }

    const wishlistMenu = document.getElementById("wishlistMenu");
    if (wishlistMenu && !wishlistMenu.querySelector('a[href="wishlist.html"]')) {
      const row = document.createElement("div");
      row.className = "popover-cta-row";
      row.innerHTML = '<a href="wishlist.html" class="popover-primary-btn">View Wishlist</a>';
      wishlistMenu.appendChild(row);
    }

    const qvActions = document.querySelector("#quickViewModal .quickview-actions");
    if (qvActions && !document.getElementById("quickViewFullLink")) {
      const fullLink = document.createElement("a");
      fullLink.id = "quickViewFullLink";
      fullLink.href = "product.html";
      fullLink.className = "quickview-full-link";
      fullLink.textContent = "View Full Details";
      qvActions.appendChild(fullLink);
    }
  }

  function initCommerceInteractions() {
    const quickViewBackdrop = document.getElementById("quickViewBackdrop");
    const quickViewModal = document.getElementById("quickViewModal");
    const quickViewClose = document.getElementById("quickViewClose");
    const quickViewImg = document.getElementById("quickViewImg");
    const quickViewCategory = document.getElementById("quickViewCategory");
    const quickViewTitle = document.getElementById("quickViewTitle");
    const quickViewRating = document.getElementById("quickViewRating");
    const quickViewPrice = document.getElementById("quickViewPrice");
    const quickViewOriginal = document.getElementById("quickViewOriginal");
    const quickViewDiscount = document.getElementById("quickViewDiscount");
    const quickViewAddBtn = document.getElementById("quickViewAddBtn");
    const quickViewWishBtn = document.getElementById("quickViewWishBtn");
    const quickViewFullLink = document.getElementById("quickViewFullLink");

    let activeCard = null;

    const extractProductPayload = (card) => {
      const id = card.dataset.productId || "";
      const title = card.dataset.title || "Product";
      const priceStr = card.dataset.price || "0";
      return {
        id,
        title,
        categoryLabel: card.dataset.category || "",
        price: priceStr,
        priceNum: Number(String(priceStr).replace(/,/g, "")) || 0,
        original: card.dataset.original || "",
        discount: card.dataset.discount || "",
        rating: Number(card.dataset.rating) || 4.8,
        reviews: Number(card.dataset.reviews) || 0,
        image: card.dataset.image || "",
        inStock: card.dataset.inStock !== "false"
      };
    };

    const toggleWishlist = (card) => {
      if (!card) return;
      const payload = extractProductPayload(card);
      let nowSaved = false;

      if (window.NovaMartStore) {
        nowSaved = window.NovaMartStore.toggleWishlist(payload).saved;
        hydrateWishlistFromStorage();
      } else {
        const list = readStorageArray(STORAGE_WISH_KEY);
        const existingIdx = list.findIndex((item) => item.id === payload.id);
        if (existingIdx >= 0) {
          list.splice(existingIdx, 1);
          nowSaved = false;
          wishlistItems.delete(payload.id);
        } else {
          list.push(payload);
          nowSaved = true;
          wishlistItems.set(payload.id, payload.title);
        }
        writeStorageArray(STORAGE_WISH_KEY, list);
      }

      document.querySelectorAll(`.product-card[data-product-id="${payload.id}"] .product-wishlist-btn`).forEach((btn) => {
        btn.classList.toggle("is-wishlisted", nowSaved);
        btn.setAttribute("aria-pressed", String(nowSaved));
      });
      if (quickViewWishBtn && activeCard && (activeCard.dataset.productId || "") === payload.id) {
        quickViewWishBtn.classList.toggle("is-wishlisted", nowSaved);
        quickViewWishBtn.setAttribute("aria-pressed", String(nowSaved));
        quickViewWishBtn.textContent = nowSaved ? "Wishlisted" : "Wishlist";
      }

      syncWishlistMenu();
      showToast(nowSaved ? `Saved "${payload.title}" to Wishlist` : `Removed "${payload.title}" from Wishlist`);
    };

    const addToCartFromCard = (card, triggerBtn) => {
      if (!card) return;
      const payload = extractProductPayload(card);
      const variant = card.dataset.variant || "";

      if (window.NovaMartStore) {
        window.NovaMartStore.addToCart(payload.id, 1, variant);
      } else {
        const cart = readStorageArray(STORAGE_CART_KEY);
        const existing = cart.find((item) => item.id === payload.id && (item.variant || "") === variant);
        if (existing) existing.qty = (Number(existing.qty) || 1) + 1;
        else cart.push({ ...payload, variant, qty: 1 });
        writeStorageArray(STORAGE_CART_KEY, cart);
      }

      window.NovaMartHeader.syncFromStorage();

      if (triggerBtn) {
        const originalText = triggerBtn.dataset.originalLabel || triggerBtn.textContent.trim();
        triggerBtn.dataset.originalLabel = originalText;
        triggerBtn.textContent = "Added to Cart";
        triggerBtn.classList.add("is-added");
        window.setTimeout(() => {
          triggerBtn.textContent = originalText;
          triggerBtn.classList.remove("is-added");
        }, 1200);
      }
      showToast(`Added "${payload.title}" to Cart`);
    };

    const openQuickView = (card) => {
      if (!quickViewModal || !quickViewBackdrop || !card) return;
      activeCard = card;
      const id = card.dataset.productId || "";
      const isWishlisted = wishlistItems.has(id);

      if (quickViewImg) {
        quickViewImg.src = card.dataset.image || "";
        quickViewImg.alt = card.dataset.title || "";
      }
      if (quickViewCategory) quickViewCategory.textContent = card.dataset.category || "";
      if (quickViewTitle) quickViewTitle.textContent = card.dataset.title || "";
      if (quickViewPrice) quickViewPrice.textContent = `\u20B9${card.dataset.price || ""}`;
      if (quickViewOriginal) quickViewOriginal.textContent = card.dataset.original ? `\u20B9${card.dataset.original}` : "";
      if (quickViewDiscount) quickViewDiscount.textContent = card.dataset.discount || "";
      if (quickViewRating) {
        quickViewRating.innerHTML = `<span class="rating-stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span><span class="rating-value">${card.dataset.rating || "4.8"}</span><span class="rating-count">(${card.dataset.reviews || "0"})</span>`;
      }
      if (quickViewWishBtn) {
        quickViewWishBtn.classList.toggle("is-wishlisted", isWishlisted);
        quickViewWishBtn.setAttribute("aria-pressed", String(isWishlisted));
        quickViewWishBtn.textContent = isWishlisted ? "Wishlisted" : "Wishlist";
      }
      if (quickViewFullLink) {
        quickViewFullLink.href = `product.html?id=${encodeURIComponent(id || "feat-1")}`;
      }

      quickViewBackdrop.classList.add("is-open");
      quickViewModal.classList.add("is-open");
      quickViewBackdrop.setAttribute("aria-hidden", "false");
      quickViewModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-menu-open");
      if (quickViewClose) quickViewClose.focus();
    };

    const closeQuickView = () => {
      if (!quickViewModal || !quickViewBackdrop) return;
      if (!quickViewModal.classList.contains("is-open")) return;
      quickViewBackdrop.classList.remove("is-open");
      quickViewModal.classList.remove("is-open");
      quickViewBackdrop.setAttribute("aria-hidden", "true");
      quickViewModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-menu-open");
    };

    document.addEventListener("click", (event) => {
      const wishBtn = event.target.closest(".product-wishlist-btn");
      if (wishBtn) {
        toggleWishlist(wishBtn.closest(".product-card"));
        return;
      }

      const quickBtn = event.target.closest(".product-quickview-btn");
      if (quickBtn) {
        openQuickView(quickBtn.closest(".product-card"));
        return;
      }

      const addBtn = event.target.closest(".product-card .product-add-btn");
      if (addBtn) {
        addToCartFromCard(addBtn.closest(".product-card"), addBtn);
        return;
      }

      const cardTarget = event.target.closest(".product-card[data-product-id]");
      if (cardTarget && event.target.closest(".product-title, .product-img") && !event.target.closest("a, button")) {
        const pid = cardTarget.dataset.productId;
        if (pid) window.location.href = `product.html?id=${encodeURIComponent(pid)}`;
      }
    });

    window.addEventListener("novamart:store-sync", () => {
      window.NovaMartHeader.syncFromStorage();
      hydrateWishlistFromStorage();
      syncWishlistMenu();
    });

    if (quickViewAddBtn) {
      quickViewAddBtn.addEventListener("click", () => {
        if (activeCard) addToCartFromCard(activeCard, quickViewAddBtn);
      });
    }

    if (quickViewWishBtn) {
      quickViewWishBtn.addEventListener("click", () => {
        if (activeCard) toggleWishlist(activeCard);
      });
    }

    if (quickViewClose) quickViewClose.addEventListener("click", closeQuickView);
    if (quickViewBackdrop) quickViewBackdrop.addEventListener("click", closeQuickView);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeQuickView();
    });

    // Subtle 3D hover tilt for Customer Favourites (Best Sellers) cards
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsFinePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (supportsFinePointer && !prefersReducedMotion) {
      document.querySelectorAll(".product-card--bestseller").forEach((card) => {
        card.addEventListener("mousemove", (event) => {
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.setProperty("--card-rx", `${(-py * 5).toFixed(2)}deg`);
          card.style.setProperty("--card-ry", `${(px * 5).toFixed(2)}deg`);
        });

        card.addEventListener("mouseleave", () => {
          card.style.setProperty("--card-rx", "0deg");
          card.style.setProperty("--card-ry", "0deg");
        });
      });
    }
  }

  /* ==========================================================================
     Trending Now — 3D Curved Panoramic Carousel (Concave Cylinder Arc)
     ========================================================================== */

  function initTrendingCarousel() {
    const viewport = document.querySelector(".trending-carousel-viewport");
    const track = document.getElementById("trendingTrack");
    const prevBtn = document.getElementById("trendingPrev");
    const nextBtn = document.getElementById("trendingNext");
    if (!viewport || !track) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const baseCards = Array.from(track.querySelectorAll(".product-card--carousel"));
    if (baseCards.length === 0) return;

    // Duplicate one full ring pass if < 10 slides so the 360-degree concave arc stays richly populated
    if (baseCards.length < 10 && !track.dataset.panoramicCloned) {
      baseCards.forEach((src) => {
        const clone = src.cloneNode(true);
        clone.setAttribute("data-clone", "true");
        track.appendChild(clone);
      });
      track.dataset.panoramicCloned = "true";
      if (window.NovaMartUI && typeof window.NovaMartUI.hydrateWishlistFromStorage === "function") {
        window.NovaMartUI.hydrateWishlistFromStorage();
      }
    }

    const cards = Array.from(track.querySelectorAll(".product-card--carousel"));
    const total = cards.length;
    const stepDeg = 360 / total;

    let currentAngle = 0;
    let velocityDeg = 0;
    let autoSpeedDegPerSec = prefersReducedMotion ? 0 : 9.5;
    let isHoveredViewport = false;
    let hoveredCard = null;
    let isDragging = false;
    let pointerStartX = 0;
    let lastPointerX = 0;
    let lastMoveTime = 0;
    let totalDragPx = 0;
    let radiusPx = 650;
    let stageShiftZ = 286;
    let fadeStartDeg = 46;
    let fadeEndDeg = 72;

    const normalizeAngle = (deg) => {
      let a = ((deg % 360) + 360) % 360;
      if (a > 180) a -= 360;
      return a;
    };

    const computeGeometry = () => {
      const vw = viewport.clientWidth || window.innerWidth;
      let cardW = 282;

      if (vw < 450) {
        // 1 visible featured card cleanly centered on narrow mobile (e.g. 320px-449px)
        cardW = Math.min(264, Math.max(226, Math.round(vw * 0.76)));
        radiusPx = Math.max(485, Math.round(vw * 1.56));
        viewport.style.perspective = "980px";
        fadeStartDeg = 20;
        fadeEndDeg = 40;
      } else if (vw < 720) {
        // 2 well-spaced cards visible on wider mobile / phablet (e.g. 480px-719px)
        cardW = Math.min(244, Math.round(vw * 0.46));
        radiusPx = Math.max(440, Math.round(vw * 0.90));
        viewport.style.perspective = "1040px";
        fadeStartDeg = 24;
        fadeEndDeg = 45;
      } else if (vw < 1080) {
        // 3 well-spaced cards visible on tablet / compact laptop (e.g. 768px-1024px)
        cardW = vw < 860 ? 244 : 266;
        radiusPx = vw < 860 ? 500 : 550;
        viewport.style.perspective = "1120px";
        fadeStartDeg = 34;
        fadeEndDeg = 56;
      } else {
        // 4 well-spaced cards cleanly framed on desktop (>= 1080px container)
        cardW = 282;
        radiusPx = 595;
        viewport.style.perspective = "1160px";
        fadeStartDeg = 46;
        fadeEndDeg = 72;
      }

      stageShiftZ = Math.round(radiusPx * 0.44);
      track.style.setProperty("--pan-card-w", `${cardW}px`);

      const perspPx = Number.parseFloat(viewport.style.perspective) || 1160;
      const sampleHeight = cards[0].offsetHeight || 400;
      const maxProjScale = perspPx / Math.max(300, perspPx - stageShiftZ + radiusPx * 0.82);
      const projectedH = Math.round(sampleHeight * Math.min(1, maxProjScale));
      track.style.setProperty("--pan-stage-h", `${Math.max(280, projectedH + 18)}px`);
    };

    const renderCylinder = () => {
      const fadeSpan = Math.max(12, fadeEndDeg - fadeStartDeg);

      cards.forEach((card, index) => {
        const relAngle = normalizeAngle(index * stepDeg + currentAngle);
        const absAngle = Math.abs(relAngle);
        const isHovered = card === hoveredCard;

        // Smooth edge opacity ramp scaled dynamically to current 4/3/2/1 visible item window
        let alpha = 1;
        if (absAngle > fadeStartDeg) {
          alpha = Math.max(0, 1 - (absAngle - fadeStartDeg) / fadeSpan);
        }
        if (hoveredCard && !isHovered) {
          alpha *= 0.58;
        }

        const hoverScale = isHovered ? 1.045 : 1;
        const hiddenBack = absAngle > fadeEndDeg + 2;

        card.style.opacity = hiddenBack ? "0" : alpha.toFixed(3);
        card.style.visibility = hiddenBack ? "hidden" : "visible";
        card.style.pointerEvents = hiddenBack ? "none" : "auto";
        card.style.zIndex = isHovered ? "25" : String(Math.round(1 + (absAngle / 180) * 14));
        card.style.transform = `translate3d(0, -50%, ${stageShiftZ}px) rotateY(${relAngle.toFixed(
          3
        )}deg) translateZ(${-radiusPx}px) scale(${hoverScale})`;

        card.classList.toggle("is-hovered", isHovered);
        card.classList.toggle("is-dimmed", Boolean(hoveredCard && !isHovered));
      });
    };

    if (prevBtn) prevBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;

    const nudgeCarousel = (deltaDeg) => {
      if (typeof window.gsap !== "undefined" && !prefersReducedMotion) {
        const tweenTarget = { angle: currentAngle };
        velocityDeg = 0;
        window.gsap.to(tweenTarget, {
          angle: currentAngle + deltaDeg,
          duration: 0.65,
          ease: "power2.out",
          onUpdate: () => {
            currentAngle = tweenTarget.angle;
          }
        });
      } else {
        currentAngle += deltaDeg;
        renderCylinder();
      }
    };

    if (prevBtn) prevBtn.addEventListener("click", () => nudgeCarousel(stepDeg));
    if (nextBtn) nextBtn.addEventListener("click", () => nudgeCarousel(-stepDeg));

    viewport.addEventListener("mouseenter", () => {
      isHoveredViewport = true;
    });
    viewport.addEventListener("mouseleave", () => {
      isHoveredViewport = false;
      hoveredCard = null;
    });

    cards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        if (!isDragging) hoveredCard = card;
      });
      card.addEventListener("mouseleave", () => {
        if (hoveredCard === card) hoveredCard = null;
      });
    });

    viewport.addEventListener("pointerdown", (event) => {
      if (event.button !== undefined && event.button !== 0 && event.pointerType === "mouse") return;
      if (event.target.closest("button, a")) return;
      isDragging = true;
      hoveredCard = null;
      pointerStartX = event.clientX;
      lastPointerX = event.clientX;
      lastMoveTime = performance.now();
      totalDragPx = 0;
      velocityDeg = 0;
      viewport.classList.add("is-dragging");
      if (viewport.setPointerCapture) {
        try {
          viewport.setPointerCapture(event.pointerId);
        } catch {
          // Ignore capture edge errors cleanly
        }
      }
    });

    window.addEventListener("pointermove", (event) => {
      if (!isDragging) return;
      const now = performance.now();
      const dx = event.clientX - lastPointerX;
      const dt = Math.max(8, now - lastMoveTime);
      totalDragPx += Math.abs(event.clientX - lastPointerX);

      // Dragging left rotates the concave inner cylinder clockwise so right cards travel left cleanly
      const degPerPx = 110 / Math.max(320, viewport.clientWidth || 900);
      const deltaAngle = -dx * degPerPx;
      currentAngle += deltaAngle;
      velocityDeg = (deltaAngle / dt) * 16.67;

      lastPointerX = event.clientX;
      lastMoveTime = now;
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove("is-dragging");
    };

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    // Prevent accidental click-through right after a swipe/drag gesture
    track.addEventListener(
      "click",
      (event) => {
        if (totalDragPx > 8) {
          event.preventDefault();
          event.stopPropagation();
          totalDragPx = 0;
        }
      },
      true
    );

    track.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        nudgeCarousel(stepDeg);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        nudgeCarousel(-stepDeg);
      }
    });

    computeGeometry();
    window.addEventListener("resize", () => {
      computeGeometry();
      renderCylinder();
    });

    let lastTick = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTick) / 1000));
      lastTick = now;

      if (!isDragging) {
        if (Math.abs(velocityDeg) > 0.015) {
          currentAngle += velocityDeg * (dt * 60);
          velocityDeg *= Math.pow(0.93, dt * 60);
        } else {
          velocityDeg = 0;
          if (!isHoveredViewport && autoSpeedDegPerSec > 0) {
            currentAngle -= autoSpeedDegPerSec * dt;
          }
        }
      }

      renderCylinder();
      window.requestAnimationFrame(tick);
    };

    computeGeometry();
    const initVw = viewport.clientWidth || window.innerWidth;
    if (initVw >= 1080 || (initVw >= 450 && initVw < 720)) {
      currentAngle = -stepDeg * 0.5;
    }
    renderCylinder();
    window.requestAnimationFrame(tick);
  }

  /* ==========================================================================
     Newsletter Validation (Frontend Ready)
     ========================================================================== */

  function initNewsletterForm() {
    const form = document.getElementById("newsletterForm");
    const input = document.getElementById("newsletterEmail");
    const feedback = document.getElementById("newsletterFeedback");
    if (!form || !input || !feedback) return;

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = input.value.trim();

      if (!email) {
        feedback.textContent = "Please enter your email address.";
        feedback.className = "newsletter-feedback is-error";
        input.focus();
        return;
      }

      if (!EMAIL_REGEX.test(email)) {
        feedback.textContent = "Please enter a valid email address (e.g. name@domain.com).";
        feedback.className = "newsletter-feedback is-error";
        input.focus();
        return;
      }

      feedback.textContent = "Thank you! Your email has been validated and is ready for newsletter delivery.";
      feedback.className = "newsletter-feedback is-success";
      form.reset();

      document.dispatchEvent(new CustomEvent("novamart:newsletter-submit", { detail: { email } }));
    });
  }

  /* ==========================================================================
     GSAP + ScrollTrigger Distinct Section Animations
     ========================================================================== */

  function initSectionAnimations() {
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof window.gsap === "undefined") {
      return;
    }

    const { gsap, ScrollTrigger } = window;
    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    const triggerOpts = (trigger) =>
      ScrollTrigger
        ? { trigger, start: "top 82%", once: true }
        : undefined;

    // Product Categories Bento: Subtle staggered card entrance
    const bentoCards = gsap.utils.toArray("#bentoCategoriesGrid .bento-cat-card");
    if (bentoCards.length) {
      gsap.from(bentoCards, {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: triggerOpts("#productCategories")
      });
    }

    // 2. Featured Products: Staggered vertical card entrance
    const featuredCards = gsap.utils.toArray("#featuredGrid .product-card");
    if (featuredCards.length) {
      gsap.from(featuredCards, {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: triggerOpts("#featuredProducts")
      });
    }

    // 3. Trending Now: Smooth panoramic stage fade-in (transforms managed by 3D cylinder)
    const trendingViewport = document.querySelector("#trendingProducts .trending-carousel-viewport");
    if (trendingViewport) {
      gsap.from(trendingViewport, {
        opacity: 0,
        y: 20,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: triggerOpts("#trendingProducts")
      });
    }

    // 4. Deals Section: Background reveal + subtle parallax + staggered text
    const dealsBg = document.querySelector("#dealsSection .deals-bg-img");
    if (dealsBg && ScrollTrigger) {
      gsap.fromTo(
        dealsBg,
        { yPercent: -6, scale: 1.06 },
        {
          yPercent: 6,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#dealsSection",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }
    const dealsEls = gsap.utils.toArray("#dealsSection .deals-content > *");
    if (dealsEls.length) {
      gsap.from(dealsEls, {
        x: -24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: triggerOpts("#dealsSection")
      });
    }

    // 5. Fresh Arrivals: Masked clip-path image reveal + staggered cards
    const arrivalMedias = gsap.utils.toArray("#arrivalsGrid .product-media--masked");
    if (arrivalMedias.length) {
      gsap.fromTo(
        arrivalMedias,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.inOut",
          clearProps: "clipPath",
          scrollTrigger: triggerOpts("#freshArrivals")
        }
      );
    }

    // 6. Promotional Banner: Parallax image + slide/fade text entrance
    const promoBg = document.querySelector("#promoBanner .promo-bg-img");
    if (promoBg && ScrollTrigger) {
      gsap.fromTo(
        promoBg,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: "#promoBanner",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }
    const promoEls = gsap.utils.toArray("#promoBanner .promo-content > *");
    if (promoEls.length) {
      gsap.from(promoEls, {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: triggerOpts("#promoBanner")
      });
    }

    // 7. Customer Favourites (Best Sellers): Alternating staggered entrance
    const bestCards = gsap.utils.toArray("#bestSellersGrid .product-card");
    if (bestCards.length) {
      gsap.from(bestCards, {
        y: (i) => (i % 2 === 0 ? 28 : -20),
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: triggerOpts("#bestSellers")
      });
    }

    // 8. Why Shop With NOVAMART?: Folded Ribbon Infographic Staggered Entrance
    const ribbonRows = gsap.utils.toArray("#trustGrid .ribbon-row");
    if (ribbonRows.length) {
      gsap.from(ribbonRows, {
        x: -24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: triggerOpts("#whyNovamart")
      });
    }

    // 9. Newsletter: Smooth card reveal
    const newsletterCard = document.getElementById("newsletterCard");
    if (newsletterCard) {
      gsap.from(newsletterCard, {
        scale: 0.97,
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: triggerOpts("#newsletterSection")
      });
    }

    // 10. Footer: Multi-column stagger reveal
    const footerCols = gsap.utils.toArray("#siteFooter .footer-col");
    if (footerCols.length) {
      gsap.from(footerCols, {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: triggerOpts("#siteFooter")
      });
    }
  }

  /* ==========================================================================
     Overlapping Translucent Orange/Amber Bottom Banner Wave Ribbons
     ========================================================================== */

  const NovaMartBottomWaves = (() => {
    const buildWaveSvg = (uid) => `
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="nmWaveTop-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ffa61e" stop-opacity="0.92" />
            <stop offset="28%" stop-color="#ffb84d" stop-opacity="0.34" />
            <stop offset="68%" stop-color="#ffd080" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#ff9d1c" stop-opacity="0.88" />
          </linearGradient>
          <linearGradient id="nmWaveMid-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#e8580c" stop-opacity="0.96" />
            <stop offset="30%" stop-color="#f2841c" stop-opacity="0.6" />
            <stop offset="66%" stop-color="#ffa62b" stop-opacity="0.46" />
            <stop offset="100%" stop-color="#f5900e" stop-opacity="0.92" />
          </linearGradient>
          <linearGradient id="nmWaveCross-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#f97316" stop-opacity="0.16" />
            <stop offset="38%" stop-color="#ffbe5c" stop-opacity="0.5" />
            <stop offset="72%" stop-color="#ffd58c" stop-opacity="0.36" />
            <stop offset="100%" stop-color="#ffa024" stop-opacity="0.2" />
          </linearGradient>
          <linearGradient id="nmWaveBase-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#d94f04" stop-opacity="0.86" />
            <stop offset="46%" stop-color="#f28c28" stop-opacity="0.44" />
            <stop offset="100%" stop-color="#ffa826" stop-opacity="0.74" />
          </linearGradient>
        </defs>
        <!-- Wave 1: Warm Golden-Amber Left Sweep Crossing Center -->
        <path d="M 0 12 C 185 88, 355 96, 560 58 C 765 20, 965 78, 1185 88 C 1300 94, 1385 108, 1440 116 L 1440 120 L 0 120 Z" fill="url(#nmWaveTop-${uid})" />
        <!-- Wave 2: Deep Rich Burnt-Orange to Warm Gold Intersecting Swell -->
        <path d="M 0 42 C 210 104, 420 114, 660 66 C 885 20, 1095 22, 1295 62 C 1365 76, 1410 92, 1440 104 L 1440 120 L 0 120 Z" fill="url(#nmWaveMid-${uid})" />
        <!-- Wave 3: Soft Translucent Center Glow Wave Overlapping Left & Right -->
        <path d="M 0 70 C 240 28, 460 28, 705 72 C 920 110, 1145 96, 1440 52 L 1440 120 L 0 120 Z" fill="url(#nmWaveCross-${uid})" />
        <!-- Wave 4: Subtle Base Orange Ribbon Anchoring Bottom Edge -->
        <path d="M 0 74 C 310 116, 610 102, 865 60 C 1095 22, 1290 48, 1440 94 L 1440 120 L 0 120 Z" fill="url(#nmWaveBase-${uid})" />
      </svg>
    `;

    const hydrate = (root = document) => {
      root.querySelectorAll("[data-nm-wave]").forEach((mount) => {
        if (mount.dataset.waveMounted) return;
        mount.dataset.waveMounted = "true";
        const uid = mount.dataset.nmWave || `w-${Math.floor(Math.random() * 10000)}`;
        mount.innerHTML = buildWaveSvg(uid);
      });
    };

    return { hydrate };
  })();

  window.NovaMartBottomWaves = NovaMartBottomWaves;

  /* ==========================================================================
     Upgraded Hero Bento Collage + Smartphone Creator Feed Experience
     ========================================================================== */

  function initHeroExperience() {
    NovaMartBottomWaves.hydrate(document);

    const heroBanner = document.getElementById("heroBanner");
    const showcase = document.getElementById("heroShowcaseStage");
    const feedImg = document.getElementById("heroPhoneFeedImg");
    const tabBtns = Array.from(document.querySelectorAll(".hero-phone-tab"));
    const likesEl = document.getElementById("heroPhoneLikes");
    const handleEl = document.getElementById("heroPhoneCreatorHandle");
    const captionEl = document.getElementById("heroPhoneCreatorCaption");
    const productLinkEl = document.getElementById("heroPhoneProductLink");
    const productNameEl = document.getElementById("heroPhoneProductName");
    const productPriceEl = document.getElementById("heroPhoneProductPrice");

    if (!heroBanner || !showcase || !feedImg) return;

    const FEEDS = {
      trending: {
        img: "assets/images/categories/electronics.jpg",
        alt: "Creator desk audio and smart tech setup preview",
        likes: "3.8k",
        handle: "@techfinds",
        caption: "Studio audio & smart desk drop",
        productName: "Studio ANC Headphones",
        productPrice: "\u20B96,499 \u2022 Top Pick",
        href: "electronics.html"
      },
      foryou: {
        img: "assets/images/categories/womens-fashion.jpg",
        alt: "Creator lookbook video feed preview on NOVAMART app",
        likes: "2.4k",
        handle: "@novastudio",
        caption: "Linen & tailored separates drop",
        productName: "Tailored Autumn Look",
        productPrice: "\u20B92,799 \u2022 Free Ship",
        href: "fashion.html"
      },
      deals: {
        img: "assets/images/categories/footwear.jpg",
        alt: "Curated flash deal sneakers feed preview",
        likes: "1.9k",
        handle: "@novadeals",
        caption: "Flash markdowns up to 40% off",
        productName: "Knit Heritage Sneakers",
        productPrice: "\u20B93,299 \u2022 Save 35%",
        href: "products.html?filter=deals"
      }
    };

    const feedKeys = ["trending", "foryou", "deals"];
    let activeKey = "foryou";
    let paused = false;

    const setFeed = (key) => {
      const item = FEEDS[key] || FEEDS.foryou;
      activeKey = key;

      feedImg.classList.add("is-fading");
      window.setTimeout(() => {
        feedImg.src = item.img;
        feedImg.alt = item.alt;
        feedImg.classList.remove("is-fading");
      }, 170);

      if (likesEl) likesEl.textContent = item.likes;
      if (handleEl) handleEl.textContent = item.handle;
      if (captionEl) captionEl.textContent = item.caption;
      if (productNameEl) productNameEl.textContent = item.productName;
      if (productPriceEl) productPriceEl.textContent = item.productPrice;
      if (productLinkEl) productLinkEl.href = item.href;

      tabBtns.forEach((btn) => {
        const isCurrent = btn.dataset.feed === key;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
      });
    };

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        setFeed(btn.dataset.feed);
      });
    });

    showcase.addEventListener("mouseenter", () => { paused = true; });
    showcase.addEventListener("mouseleave", () => { paused = false; });

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion) {
      window.setInterval(() => {
        if (paused) return;
        const nextIdx = (feedKeys.indexOf(activeKey) + 1) % feedKeys.length;
        setFeed(feedKeys[nextIdx]);
      }, 4500);

      if (typeof window.gsap !== "undefined") {
        window.gsap.from(".hero-content > *", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity"
        });

        window.gsap.from(".hero-ltk-bento .hero-bento-tile, .hero-ltk-bento .hero-bento-block", {
          y: 18,
          scale: 0.96,
          opacity: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform,opacity"
        });

        window.gsap.from(".hero-ltk-phone-backdrop", {
          y: 24,
          opacity: 0,
          duration: 0.72,
          delay: 0.14,
          ease: "power2.out",
          clearProps: "transform,opacity"
        });

        if (typeof window.ScrollTrigger !== "undefined") {
          window.gsap.registerPlugin(window.ScrollTrigger);
          window.gsap.to(".hero-ltk-bento", {
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: "#heroBanner",
              start: "top top",
              end: "bottom top",
              scrub: 0.6
            }
          });
          window.gsap.to(".hero-ltk-phone-backdrop", {
            y: -26,
            ease: "none",
            scrollTrigger: {
              trigger: "#heroBanner",
              start: "top top",
              end: "bottom top",
              scrub: 0.6
            }
          });
        }
      }
    }
  }

  /* ==========================================================================
     Promotional Welcome Popup Modal (Shown Once Per Session After 1.4s)
     ========================================================================== */

  function initWelcomePromoModal() {
    const SESSION_KEY = "novamart_welcome_offer_seen_v1";

    const hasSeenPromo = () => {
      try {
        return window.sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        return false;
      }
    };

    const markPromoSeen = () => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore sessionStorage restrictions cleanly
      }
    };

    if (hasSeenPromo()) return;

    if (!document.getElementById("welcomePromoModal")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `
        <div class="welcome-promo-backdrop" id="welcomePromoBackdrop" aria-hidden="true"></div>
        <div
          class="welcome-promo-modal"
          id="welcomePromoModal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcomePromoHeading"
          aria-hidden="true"
        >
          <button
            type="button"
            class="welcome-promo-close"
            id="welcomePromoClose"
            aria-label="Close welcome offer popup"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <div class="welcome-promo-grid">
            <div class="welcome-promo-copy">
              <span class="welcome-promo-badge">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.4 5.2 5.6.8-4 4 1 5.6L12 15l-5 2.6 1-5.6-4-4 5.6-.8L12 2z"></path>
                </svg>
                Today's Special Offer
              </span>
              <h2 class="welcome-promo-title" id="welcomePromoHeading">
                Unlock <span>Flat 25% Off</span> Your First Order
              </h2>
              <p class="welcome-promo-desc">
                Shop curated fashion, flagship electronics, and home essentials with instant welcome savings today.
              </p>
              <div class="welcome-promo-offer-strip">
                <span class="welcome-promo-offer-label">Welcome Code:</span>
                <span class="welcome-promo-code">NOVA25</span>
              </div>
              <div class="welcome-promo-actions">
                <a href="products.html" class="welcome-promo-cta" id="welcomePromoCta">
                  <span>Shop Today's Deals</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
                <button type="button" class="welcome-promo-later" id="welcomePromoLater">No, Thanks</button>
              </div>
            </div>
            <div class="welcome-promo-visual" aria-hidden="true">
              <div class="welcome-promo-frame">
                <img src="assets/images/hero-showcase.jpg" alt="" class="welcome-promo-img" width="600" height="600">
                <div class="welcome-promo-callout">
                  <strong>Extra 25% Savings</strong>
                  <span>Limited-Time Deal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        `
      );
    }

    const backdrop = document.getElementById("welcomePromoBackdrop");
    const modal = document.getElementById("welcomePromoModal");
    const closeBtn = document.getElementById("welcomePromoClose");
    const laterBtn = document.getElementById("welcomePromoLater");
    const ctaBtn = document.getElementById("welcomePromoCta");
    if (!backdrop || !modal) return;

    let lastFocused = null;
    let isOpen = false;

    const closeModal = () => {
      if (!isOpen) return;
      isOpen = false;
      markPromoSeen();
      modal.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      backdrop.setAttribute("aria-hidden", "true");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    const openModal = () => {
      if (hasSeenPromo() || isOpen) return;
      if (document.getElementById("quickViewModal")?.classList.contains("is-open")) return;
      isOpen = true;
      markPromoSeen();
      lastFocused = document.activeElement;
      backdrop.classList.add("is-open");
      modal.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      modal.setAttribute("aria-hidden", "false");
      closeBtn?.focus({ preventScroll: true });
    };

    closeBtn?.addEventListener("click", closeModal);
    laterBtn?.addEventListener("click", closeModal);
    backdrop.addEventListener("click", closeModal);
    ctaBtn?.addEventListener("click", () => {
      markPromoSeen();
      closeModal();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen) {
        closeModal();
      }
    });

    window.setTimeout(openModal, 1400);
  }

  window.NovaMartUI = {
    showToast,
    syncWishlistMenu,
    hydrateWishlistFromStorage
  };

  wireHomepageRoutesAndPopovers();
  initScrollElevation();
  initHeaderPopovers();
  initSearchBar();
  initCategoryNav();
  initHeroExperience();
  initShopByCategory();
  initCommerceInteractions();
  window.NovaMartHeader.syncFromStorage();
  hydrateWishlistFromStorage();
  syncWishlistMenu();
  initTrendingCarousel();
  initNewsletterForm();
  initSectionAnimations();
  initWelcomePromoModal();
})();
