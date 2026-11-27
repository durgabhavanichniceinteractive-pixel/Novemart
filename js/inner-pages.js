/**
 * NOVAMART Inner Pages Controller
 * Handles common hero hydration, category-specific GSAP ScrollTrigger experiences,
 * filter/sort/pagination catalog browser, PDP gallery, Cart, Wishlist, FAQ, Contact & Info pages.
 */
(function () {
  "use strict";

  const Store = window.NovaMartStore;
  if (!Store) return;

  const INFO_HERO_MAP = {
    about: {
      eyebrow: "OUR MARKETPLACE STORY",
      title: "Designed Around Everyday Trust",
      description:
        "NOVAMART brings curated fashion, reliable electronics, living essentials, and personal care together under one thoughtful storefront.",
      ctaText: "Explore Collections",
      ctaHref: "products.html",
      heroBg: "assets/images/inner/story-home-interior.jpg",
      heroVisual: "assets/images/categories/fashion.jpg",
      heroAlt: "NOVAMART curated design studio and marketplace aesthetic",
      breadcrumb: [{ label: "Home", href: "index.html" }, { label: "About Us" }]
    },
    contact: {
      eyebrow: "CUSTOMER CARE",
      title: "We Are Here to Help",
      description:
        "Have a question about an upcoming order, product sizing, or store partnerships? Send our support desk a direct note below.",
      ctaText: "Send a Message",
      ctaHref: "#contactFormSection",
      heroBg: "assets/images/banners/promo-bg.jpg",
      heroVisual: "assets/images/products/eyewear-minimal.jpg",
      heroAlt: "Customer support and concise communication desk",
      breadcrumb: [{ label: "Home", href: "index.html" }, { label: "Contact Us" }]
    },
    faqs: {
      eyebrow: "HELP CENTER",
      title: "Frequently Asked Questions",
      description:
        "Quick answers covering orders, delivery timelines, return eligibility, cancellations, and marketplace policies.",
      ctaText: "Browse Questions",
      ctaHref: "#faqSection",
      heroBg: "assets/images/hero-banner.jpg",
      heroVisual: "assets/images/hero-showcase.jpg",
      heroAlt: "Helpful NOVAMART shopper support center",
      breadcrumb: [{ label: "Home", href: "index.html" }, { label: "FAQs" }]
    },
    privacy: {
      eyebrow: "DATA TRANSPARENCY",
      title: "Privacy Policy",
      description:
        "How NOVAMART collects, uses, protects, and safeguards information entrusted to us across your shopping journey.",
      ctaText: "Read Policy",
      ctaHref: "#policyContent",
      heroBg: "assets/images/banners/deals-bg.jpg",
      heroVisual: "assets/images/categories/electronics.jpg",
      heroAlt: "Secure digital privacy and account protection",
      breadcrumb: [{ label: "Home", href: "index.html" }, { label: "Privacy Policy" }]
    },
    terms: {
      eyebrow: "MARKETPLACE GUIDELINES",
      title: "Terms & Conditions",
      description:
        "Clear guidelines governing marketplace access, order placement, pricing accuracy, and shopper responsibilities.",
      ctaText: "Read Terms",
      ctaHref: "#policyContent",
      heroBg: "assets/images/categories/mens-fashion.jpg",
      heroVisual: "assets/images/products/watch-classic.jpg",
      heroAlt: "Structured commerce standards and terms",
      breadcrumb: [{ label: "Home", href: "index.html" }, { label: "Terms & Conditions" }]
    },
    shipping: {
      eyebrow: "DELIVERY & AFTERCARE",
      title: "Shipping, Returns & Cancellations",
      description:
        "Transparent overview of dispatch handling, return eligibility windows, and order cancellation guidelines.",
      ctaText: "Shipping Guidelines",
      ctaHref: "#shipping",
      heroBg: "assets/images/categories/bags-accessories.jpg",
      heroVisual: "assets/images/products/backpack-urban.jpg",
      heroAlt: "Careful packaging and dependable order dispatch",
      breadcrumb: [{ label: "Home", href: "index.html" }, { label: "Shipping & Returns" }]
    },
    cart: {
      eyebrow: "YOUR BAG",
      title: "Shopping Cart",
      description: "Review your selected items, adjust quantities, or continue exploring the marketplace.",
      ctaText: "Continue Shopping",
      ctaHref: "products.html",
      heroBg: "assets/images/hero-banner.jpg",
      heroVisual: "assets/images/categories/bags-accessories.jpg",
      heroAlt: "Curated bags and packed marketplace items",
      breadcrumb: [{ label: "Home", href: "index.html" }, { label: "Shopping Cart" }]
    },
    wishlist: {
      eyebrow: "SAVED PICKS",
      title: "Your Wishlist",
      description: "Revisit products you saved for later and move favourites cleanly into your shopping cart.",
      ctaText: "Discover More",
      ctaHref: "products.html",
      heroBg: "assets/images/categories/womens-fashion.jpg",
      heroVisual: "assets/images/categories/jewellery.jpg",
      heroAlt: "Saved jewellery and fashion favourites",
      breadcrumb: [{ label: "Home", href: "index.html" }, { label: "Wishlist" }]
    },
    checkout: {
      eyebrow: "SECURE CHECKOUT",
      title: "Complete Your Order",
      description: "Enter your delivery details, choose your preferred payment method, and place your order in seconds.",
      ctaText: "Back to Cart",
      ctaHref: "cart.html",
      heroBg: "assets/images/hero-banner.jpg",
      heroVisual: "assets/images/categories/bags-accessories.jpg",
      heroAlt: "NOVAMART secure checkout and curated packaging",
      breadcrumb: [
        { label: "Home", href: "index.html" },
        { label: "Shopping Cart", href: "cart.html" },
        { label: "Checkout" }
      ]
    },
    "track-order": {
      eyebrow: "LIVE ORDER TRACKER",
      title: "Track Your Order",
      description: "Look up your Order ID to inspect live dispatch milestones, estimated delivery, and shipment details.",
      ctaText: "Keep Shopping",
      ctaHref: "products.html",
      heroBg: "assets/images/categories/bags-accessories.jpg",
      heroVisual: "assets/images/products/backpack-urban.jpg",
      heroAlt: "Order dispatch and delivery tracking",
      breadcrumb: [{ label: "Home", href: "index.html" }, { label: "Track Order" }]
    },
    product: {
      eyebrow: "PRODUCT SPECIFICATION",
      title: "Crafted Details",
      description: "Inspect photography, key specifications, available editions, and delivery details.",
      ctaText: "Add to Cart",
      ctaHref: "#pdpSection",
      heroBg: "assets/images/banners/deals-bg.jpg",
      heroVisual: "assets/images/products/headphones-anc.jpg",
      heroAlt: "Studio product presentation",
      breadcrumb: [
        { label: "Home", href: "index.html" },
        { label: "All Products", href: "products.html" },
        { label: "Product Details" }
      ]
    }
  };

  let scrollMatchMedia = null;

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==========================================================================
     1. Reusable Inner Hero Banner Renderer
     ========================================================================== */

  function renderInnerHero(config, opts = {}) {
    const mount = document.getElementById("innerHeroMount");
    if (!mount || !config) return;

    const crumbs =
      config.breadcrumb ||
      [
        { label: "Home", href: "index.html" },
        ...(config.slug && config.slug !== "all" ? [{ label: "Shop", href: "products.html" }] : []),
        { label: config.title }
      ];

    const breadcrumbHtml = crumbs
      .map((item, idx) => {
        const isLast = idx === crumbs.length - 1;
        if (isLast || !item.href) {
          return `<li aria-current="page"><span class="breadcrumb-current">${escapeHtml(item.label)}</span></li>`;
        }
        return `<li><a href="${item.href}" class="breadcrumb-link">${escapeHtml(item.label)}</a><span class="breadcrumb-sep" aria-hidden="true">/</span></li>`;
      })
      .join("");

    const darkClass = opts.luxury ? " inner-hero--luxury" : "";
    const secondaryBtn =
      opts.secondaryText && opts.secondaryHref
        ? `<a href="${opts.secondaryHref}" class="inner-hero__secondary-cta">${escapeHtml(opts.secondaryText)}</a>`
        : "";

    const waveKey = `inner-${String(config.slug || "page").replace(/[^a-z0-9_-]/gi, "")}-${Math.floor(Math.random() * 10000)}`;

    mount.innerHTML = `
      <section class="inner-hero${darkClass}" aria-labelledby="innerHeroHeading">
        <div class="inner-hero__bg-wrap" aria-hidden="true">
          <img src="${config.heroBg}" alt="" class="inner-hero__bg-img" width="1200" height="800">
          <div class="inner-hero__overlay"></div>
          <div class="nm-bottom-wave nm-bottom-wave--compact" data-nm-wave="${waveKey}" aria-hidden="true"></div>
        </div>
        <div class="inner-container inner-hero__inner">
          <nav class="breadcrumb-nav" aria-label="Breadcrumb">
            <ol class="breadcrumb-list">${breadcrumbHtml}</ol>
          </nav>
          <div class="inner-hero__grid">
            <div class="inner-hero__copy">
              <p class="inner-hero__eyebrow">${escapeHtml(config.heroEyebrow || config.eyebrow)}</p>
              <h1 class="inner-hero__title" id="innerHeroHeading">${escapeHtml(config.heroTitle || config.title)}</h1>
              <p class="inner-hero__desc">${escapeHtml(config.heroDescription || config.description)}</p>
              <div class="inner-hero__actions">
                <a href="${config.ctaHref || "#catalogSection"}" class="inner-hero__cta">
                  <span>${escapeHtml(config.ctaText || "Explore Collection")}</span>
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </a>
                ${secondaryBtn}
              </div>
            </div>
            <div class="inner-hero__visual">
              <div class="inner-hero__visual-frame">
                <img src="${config.heroVisual}" alt="${escapeHtml(config.heroAlt || config.title)}" class="inner-hero__visual-img" width="1000" height="625">
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    if (window.NovaMartBottomWaves) {
      window.NovaMartBottomWaves.hydrate(mount);
    }

    if (!prefersReducedMotion() && typeof window.gsap !== "undefined") {
      window.gsap.from(".inner-hero__copy > *, .inner-hero__visual-frame", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity"
      });
    }
  }

  /* ==========================================================================
     2. Category-Specific Visual Storytelling & ScrollTrigger Experiences
     ========================================================================== */

  function buildFashionShowcase(slug) {
    const looks =
      slug === "mens-fashion"
        ? [
          { tag: "Tailored Wool", title: "Navy Executive Suiting", desc: "Half-canvas structure paired with breathable drape.", img: "assets/images/categories/mens-fashion.jpg", id: "best-1" },
          { tag: "Precision Time", title: "Minimalist Dial Watch", desc: "Matte stainless finish suited for formal & off-duty wear.", img: "assets/images/products/watch-classic.jpg", id: "feat-2" },
          { tag: "Outerwear", title: "Brushed Overcoat Edit", desc: "Architectural lapels engineered for layered warmth.", img: "assets/images/categories/fashion.jpg", id: "cat-fashion-1" },
          { tag: "Eyewear", title: "Polarized Browline Frame", desc: "Sculpted acetate and spring hinges for bright commutes.", img: "assets/images/products/sunglasses-aviator.jpg", id: "trend-3" },
          { tag: "Footwear", title: "Rydale Suede Chelsea", desc: "Hand-treated suede on cushioned stacked soles.", img: "assets/images/inner/story-footwear-boots.jpg", id: "cat-foot-1" }
        ]
        : slug === "womens-fashion"
          ? [
            { tag: "Evening Edit", title: "Crimson Beadwork Ensemble", desc: "Fluid pleated georgette with tonal evening shimmer.", img: "assets/images/categories/womens-fashion.jpg", id: "arr-4" },
            { tag: "Resort Carry", title: "Artisan Rattan Crossbody", desc: "Hand-woven natural weave with cotton drawstring interior.", img: "assets/images/products/handbag-tote.jpg", id: "feat-3" },
            { tag: "Signature Layer", title: "Cashmere-Touch Overcoat", desc: "Clean neutral tailoring for effortless city styling.", img: "assets/images/banners/promo-bg.jpg", id: "cat-fashion-1" },
            { tag: "Structured Leather", title: "Pebbled Leather Satchel", desc: "Twin brushed brass buckles with divided compartments.", img: "assets/images/categories/bags-accessories.jpg", id: "best-4" },
            { tag: "Statement Fine", title: "Gold Filigree Ring", desc: "18k gold-vermeil open relief sculptural finish.", img: "assets/images/categories/jewellery.jpg", id: "trend-6" }
          ]
          : [
            { tag: "Look 01", title: "Architectural Outerwear", desc: "Structured layers balancing warmth and tailored poise.", img: "assets/images/categories/fashion.jpg", id: "cat-fashion-1" },
            { tag: "Look 02", title: "Executive Menswear", desc: "Sharp navy suiting and tonal woven accessories.", img: "assets/images/categories/mens-fashion.jpg", id: "best-1" },
            { tag: "Look 03", title: "Evening Georgette", desc: "Elevated draped separates with luminous movement.", img: "assets/images/categories/womens-fashion.jpg", id: "arr-4" },
            { tag: "Look 04", title: "Woven Resort Carry", desc: "Natural tactile silhouettes built for warm-weather outings.", img: "assets/images/products/handbag-tote.jpg", id: "feat-3" },
            { tag: "Look 05", title: "Urban Eye & Leather", desc: "Polarized UV frames paired with structured satchels.", img: "assets/images/banners/promo-bg.jpg", id: "trend-3" }
          ];

    return `
      <section class="experience-section" id="experienceSection" aria-labelledby="expHeading">
        <div class="inner-container">
          <div class="exp-header">
            <div>
              <p class="exp-eyebrow">CURATED RUNWAY SHOWCASE</p>
              <h2 class="exp-title" id="expHeading">Scroll to Glide Through Seasonal Looks</h2>
              <p class="exp-subtitle">Each vertical scroll advances our editorial silhouettes horizontally with layered textile notes.</p>
            </div>
          </div>
          <div class="fashion-pin-shell">
            <div class="fashion-runway-track" id="fashionRunwayTrack">
              ${looks
        .map(
          (look) => `
                <article class="runway-look-card">
                  <div class="runway-look-media">
                    <img src="${look.img}" alt="${escapeHtml(look.title)}" loading="lazy">
                    <span class="runway-look-tag">${escapeHtml(look.tag)}</span>
                  </div>
                  <div class="runway-look-caption">
                    <h3>${escapeHtml(look.title)}</h3>
                    <p>${escapeHtml(look.desc)}</p>
                    <a href="product.html?id=${look.id}" class="runway-look-link">View Piece &rarr;</a>
                  </div>
                </article>`
        )
        .join("")}
            </div>
          </div>
          <div class="runway-dual-band" aria-label="Curated fashion edits">
            <div class="runway-strip runway-strip--left" id="fashionStripA">
              <div class="runway-strip__group">
                <a href="mens-fashion.html#catalogSection" class="runway-pill">Tailored Silhouettes</a>
                <a href="womens-fashion.html#catalogSection" class="runway-pill runway-pill--accent">Natural Fabrics</a>
                <a href="womens-fashion.html#catalogSection" class="runway-pill">Contemporary Cuts</a>
                <a href="fashion.html#catalogSection" class="runway-pill runway-pill--accent">Seasonal Layering</a>
                <a href="jewellery.html#catalogSection" class="runway-pill">Artisan Craft</a>
                <a href="fashion.html#catalogSection" class="runway-pill runway-pill--accent">Effortless Form</a>
              </div>
              <div class="runway-strip__group" aria-hidden="true">
                <a href="mens-fashion.html#catalogSection" class="runway-pill" tabindex="-1">Tailored Silhouettes</a>
                <a href="womens-fashion.html#catalogSection" class="runway-pill runway-pill--accent" tabindex="-1">Natural Fabrics</a>
                <a href="womens-fashion.html#catalogSection" class="runway-pill" tabindex="-1">Contemporary Cuts</a>
                <a href="fashion.html#catalogSection" class="runway-pill runway-pill--accent" tabindex="-1">Seasonal Layering</a>
                <a href="jewellery.html#catalogSection" class="runway-pill" tabindex="-1">Artisan Craft</a>
                <a href="fashion.html#catalogSection" class="runway-pill runway-pill--accent" tabindex="-1">Effortless Form</a>
              </div>
            </div>
            <div class="runway-strip runway-strip--right" id="fashionStripB">
              <div class="runway-strip__group">
                <a href="mens-fashion.html#catalogSection" class="runway-pill runway-pill--accent">Structured Outerwear</a>
                <a href="womens-fashion.html#catalogSection" class="runway-pill">Eveningwear Edit</a>
                <a href="bags-accessories.html#catalogSection" class="runway-pill runway-pill--accent">Signature Carry</a>
                <a href="mens-fashion.html#catalogSection" class="runway-pill">Tonal Styling</a>
                <a href="footwear.html#catalogSection" class="runway-pill runway-pill--accent">All-Day Comfort</a>
                <a href="products.html" class="runway-pill">Modern Wardrobe</a>
              </div>
              <div class="runway-strip__group" aria-hidden="true">
                <a href="mens-fashion.html#catalogSection" class="runway-pill runway-pill--accent" tabindex="-1">Structured Outerwear</a>
                <a href="womens-fashion.html#catalogSection" class="runway-pill" tabindex="-1">Eveningwear Edit</a>
                <a href="bags-accessories.html#catalogSection" class="runway-pill runway-pill--accent" tabindex="-1">Signature Carry</a>
                <a href="mens-fashion.html#catalogSection" class="runway-pill" tabindex="-1">Tonal Styling</a>
                <a href="footwear.html#catalogSection" class="runway-pill runway-pill--accent" tabindex="-1">All-Day Comfort</a>
                <a href="products.html" class="runway-pill" tabindex="-1">Modern Wardrobe</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function buildJewelleryAtelier() {
    const pieces = [
      { kicker: "Chapter 01 — Rings", title: "Gold Filigree Statement Ring", desc: "18k gold-vermeil open relief crafted for stackable balance and bright highlights.", img: "assets/images/categories/jewellery.jpg", price: "₹3,499", id: "trend-6" },
      { kicker: "Chapter 02 — Necklaces & Charms", title: "Faceted Crystal Pendant Charm", desc: "925 sterling silver cradle with diamond-cut facets suspended on herringbone snake chain.", img: "assets/images/inner/story-jewellery-3.jpg", price: "₹4,899", id: "cat-jew-2" },
      { kicker: "Chapter 03 — Timepieces & Bracelets", title: "Classic Steel Dress Watch", desc: "Clean glacier dial and slim brushed bezel designed to stack beside fine wristwear.", img: "assets/images/products/watch-classic.jpg", price: "₹4,299", id: "feat-2" },
      { kicker: "Chapter 04 — Occasion Sets", title: "Warm Evening Finishes", desc: "Editorial ensembles curated to frame sculptural gold tones and luminous gemstones.", img: "assets/images/banners/promo-bg.jpg", price: "Curated Pairings", id: "arr-4" }
    ];

    return `
      <section class="experience-section experience-section--dark" id="experienceSection" aria-labelledby="expHeading">
        <div class="inner-container">
          <div class="exp-header">
            <div>
              <p class="exp-eyebrow">FINE ATELIER STORY</p>
              <h2 class="exp-title" id="expHeading">Sculptural Brilliance Revealed in Depth</h2>
              <p class="exp-subtitle">Scroll or select any chapter to rotate through our signature necklaces, rings, and wrist pieces.</p>
            </div>
          </div>
          <div class="atelier-grid">
            <div class="atelier-stage">
              <div class="atelier-frame" id="atelierFrame">
                ${pieces
        .map(
          (p, idx) => `
                  <div class="atelier-slide${idx === 0 ? " is-active" : ""}" data-stage-slide="${idx}">
                    <img src="${p.img}" alt="${escapeHtml(p.title)}">
                  </div>`
        )
        .join("")}
                <div class="atelier-badge-bar" id="atelierCaption">
                  <strong>${escapeHtml(pieces[0].title)}</strong>
                  <span>${escapeHtml(pieces[0].price)}</span>
                </div>
              </div>
            </div>
            <div class="atelier-steps" id="atelierSteps">
              ${pieces
        .map(
          (p, idx) => `
                <button type="button" class="atelier-step${idx === 0 ? " is-active" : ""}" data-step-index="${idx}" data-title="${escapeHtml(p.title)}" data-price="${escapeHtml(p.price)}">
                  <span class="atelier-step__kicker">${escapeHtml(p.kicker)}</span>
                  <h3>${escapeHtml(p.title)}</h3>
                  <p>${escapeHtml(p.desc)}</p>
                </button>`
        )
        .join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function buildTechStoryShowcase(slug) {
    const slides =
      slug === "mobiles"
        ? [
          { num: "01 — Acoustic Mobility", title: "Carbon Pulse Wireless Earbuds", spec: "30H Charge • IPX5 Rated", desc: "Pocket-sized anodized charging dock with low-latency wireless sync.", img: "assets/images/products/earbuds-pro.jpg", id: "trend-2" },
          { num: "02 — Unified Carry", title: "Flagship Mobile & Audio Bundle", spec: "Mag-Safe Shield • Fast Charge", desc: "Color-matched microfiber shell and true wireless pods ready for daily commutes.", img: "assets/images/products/tech-bundle.jpg", id: "best-3" },
          { num: "03 — Connected Desk", title: "Omnidesk USB-C Hub & Stand", spec: "100W PD • 4K HDMI Output", desc: "Machined foldable alloy cradle expanding smartphone and tablet workflows.", img: "assets/images/categories/mobiles-accessories.jpg", id: "cat-mob-2" }
        ]
        : [
          { num: "01 — Studio Acoustics", title: "Studio ANC Wireless Headphones", spec: "38H Battery • Adaptive ANC", desc: "Memory-foam acoustic isolation paired with balanced custom 40mm drivers.", img: "assets/images/products/headphones-anc.jpg", id: "feat-1" },
          { num: "02 — Creator Imaging", title: "Mirrorless 4K Creator Camera", spec: "4K 60fps • 5-Axis IBIS", desc: "Full-frame optical precision and eye-tracking autofocus inside a magnesium body.", img: "assets/images/products/camera-mirrorless.jpg", id: "feat-4" },
          { num: "03 — Tactile Workspace", title: "RGB Tactile Mechanical Keyboard", spec: "Hot-Swappable • Gasket Mount", desc: "Doubleshot PBT keycaps and tri-mode wireless speed built for deep focus.", img: "assets/images/products/keyboard-mech.jpg", id: "arr-1" }
        ];

    return `
      <section class="experience-section experience-section--tint" id="experienceSection" aria-labelledby="expHeading">
        <div class="inner-container">
          <div class="exp-header">
            <div>
              <p class="exp-eyebrow">INTERACTIVE ENGINEERING WALKTHROUGH</p>
              <h2 class="exp-title" id="expHeading">Built for Precision, Unfolded as You Scroll</h2>
              <p class="exp-subtitle">Progress through hardware chapters below to inspect engineering architecture and tactile finishes.</p>
            </div>
          </div>
          <div class="tech-story-grid">
            <div class="tech-story-chapters" id="techChapters">
              ${slides
        .map(
          (s, idx) => `
                <button type="button" class="tech-chapter${idx === 0 ? " is-active" : ""}" data-step-index="${idx}" data-title="${escapeHtml(s.title)}" data-spec="${escapeHtml(s.spec)}">
                  <span class="tech-chapter__num">${escapeHtml(s.num)}</span>
                  <h3>${escapeHtml(s.title)}</h3>
                  <p>${escapeHtml(s.desc)}</p>
                </button>`
        )
        .join("")}
            </div>
            <div class="tech-story-stage">
              <div class="tech-stage-frame" id="techStageFrame">
                ${slides
        .map(
          (s, idx) => `
                  <div class="tech-stage-slide${idx === 0 ? " is-active" : ""}" data-stage-slide="${idx}">
                    <img src="${s.img}" alt="${escapeHtml(s.title)}">
                  </div>`
        )
        .join("")}
                <div class="tech-stage-spec-bar" id="techCaption">
                  <div>
                    <strong>${escapeHtml(slides[0].title)}</strong>
                    <span>${escapeHtml(slides[0].spec)}</span>
                  </div>
                  <a href="product.html?id=${slides[0].id}" class="runway-look-link" id="techCaptionLink">Specs &rarr;</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function buildHomeParallaxShowcase() {
    return `
      <section class="experience-section experience-section--tint" id="experienceSection" aria-labelledby="expHeading">
        <div class="inner-container">
          <div class="exp-header">
            <div>
              <p class="exp-eyebrow">ARCHITECTURAL SPACES</p>
              <h2 class="exp-title" id="expHeading">Rooms Layered with Thoughtful Form</h2>
              <p class="exp-subtitle">Multi-speed scroll parallax blends natural light architecture with tactile stoneware and morning ritual pieces.</p>
            </div>
          </div>
          <div class="home-parallax-grid">
            <div class="home-room-hero">
              <img src="assets/images/inner/story-home-interior.jpg" alt="Sunlit modern interior living space" class="js-parallax-slow">
              <div class="home-room-overlay">
                <h3>Calming Open Living</h3>
                <p>Soft neutral upholstery, natural timber warmth, and understated textures designed for everyday ease.</p>
              </div>
            </div>
            <div class="home-room-stack">
              <article class="home-detail-tile js-parallax-fast">
                <img src="assets/images/categories/home-kitchen.jpg" alt="Nordic ceramic kitchen tableware">
                <div class="home-detail-copy">
                  <h4>Kiln-Fired Dining Surfaces</h4>
                  <p>Matte-glazed stoneware bowls paired cleanly with solid wood prep boards.</p>
                </div>
              </article>
              <article class="home-detail-tile js-parallax-medium">
                <img src="assets/images/products/coffee-setup.jpg" alt="Precision pour-over brew station">
                <div class="home-detail-copy">
                  <h4>Countertop Brew Ritual</h4>
                  <p>Temperature-stable pour-over craft built for uncluttered mornings.</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function buildBeautyShowcase() {
    return `
      <section class="experience-section" id="experienceSection" aria-labelledby="expHeading">
        <div class="inner-container">
          <div class="exp-header">
            <div>
              <p class="exp-eyebrow">FORMULATION &amp; FINISH</p>
              <h2 class="exp-title" id="expHeading">Close-Up Textures and Botanical Calm</h2>
              <p class="exp-subtitle">Veiled image reveals highlight gentle cleansers, richly pigmented palettes, and modern fragrance flacons.</p>
            </div>
          </div>
          <div class="beauty-editorial-grid">
            <article class="beauty-panel">
              <div class="beauty-panel__media js-mask-reveal">
                <img src="assets/images/products/skincare-set.jpg" alt="Botanical clarifying cleanser macro close-up">
              </div>
              <div class="beauty-panel__body">
                <span>Step 01 — Purify</span>
                <h3>Botanical Cream Cleanser</h3>
                <p>pH-balanced amino formula with calming chamomile to cleanse cleanly without tightness.</p>
              </div>
            </article>
            <article class="beauty-panel">
              <div class="beauty-panel__media js-mask-reveal">
                <img src="assets/images/categories/beauty.jpg" alt="Pro pigment palette and brushes">
              </div>
              <div class="beauty-panel__body">
                <span>Step 02 — Colour</span>
                <h3>Velvet Mineral Palettes</h3>
                <p>24 warm matte and satin earth tones paired with densely packed synthetic blending brushes.</p>
              </div>
            </article>
            <article class="beauty-panel">
              <div class="beauty-panel__media js-mask-reveal">
                <img src="assets/images/inner/prod-perfume.jpg" alt="Nocturne Amethyst fine fragrance glass bottle">
              </div>
              <div class="beauty-panel__body">
                <span>Step 03 — Scent</span>
                <h3>Fine Eau de Parfum</h3>
                <p>Bergamot, crushed iris, and brushed amber bottled inside heavy-base sculpted crystal.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
    `;
  }

  function buildKineticAngleShowcase(slug) {
    const items =
      slug === "bags-accessories"
        ? [
          { title: "Structured Satchel Silhouette", desc: "Dual brass clasps and triple interior pockets.", img: "assets/images/categories/bags-accessories.jpg", id: "best-4" },
          { title: "Weatherproof Waxed Canvas", desc: "Suspended 16-inch laptop protection built for travel.", img: "assets/images/products/backpack-urban.jpg", id: "trend-4" },
          { title: "Hand-Braided Natural Rattan", desc: "Lightwoven crossbody weave for sunlit outings.", img: "assets/images/products/handbag-tote.jpg", id: "feat-3" },
          { title: "Polarized Browline Eyewear", desc: "Anti-glare lenses and structured acetate polish.", img: "assets/images/products/sunglasses-aviator.jpg", id: "trend-3" }
        ]
        : slug === "sports-fitness"
          ? [
            { title: "Home Conditioning Gear", desc: "Balanced dumbbells and grip mats for daily training.", img: "assets/images/categories/sports-fitness.jpg", id: "cat-sport-1" },
            { title: "Responsive Court Traction", desc: "Stitched leather uppers with cushioned EVA midsoles.", img: "assets/images/products/sneakers-sport.jpg", id: "trend-1" },
            { title: "Sweat-Ready Wireless Pods", desc: "IPX5 audio engineered to stay secure mid-stride.", img: "assets/images/products/earbuds-pro.jpg", id: "trend-2" },
            { title: "Daypack Utility", desc: "Ventilated shoulder harness from studio to trail.", img: "assets/images/products/backpack-urban.jpg", id: "trend-4" }
          ]
          : [
            { title: "Chelsea Suede Multiple Shades", desc: "Black, tan, espresso, and navy hand-brushed profiles.", img: "assets/images/inner/story-footwear-boots.jpg", id: "cat-foot-1" },
            { title: "Lateral & Heel Stride", desc: "Full-grain high-top support with reinforced ankle cushioning.", img: "assets/images/products/sneakers-sport.jpg", id: "trend-1" },
            { title: "Lightweight Running Form", desc: "Breathable knit uppers over shock-dispersing soles.", img: "assets/images/categories/footwear.jpg", id: "cat-foot-1" },
            { title: "Conditioning Footwear Match", desc: "Built cleanly for gym floors and urban pavement.", img: "assets/images/categories/sports-fitness.jpg", id: "cat-sport-1" }
          ];

    return `
      <section class="experience-section experience-section--tint" id="experienceSection" aria-labelledby="expHeading">
        <div class="inner-container">
          <div class="exp-header">
            <div>
              <p class="exp-eyebrow">MULTI-ANGLE MOTION GALLERY</p>
              <h2 class="exp-title" id="expHeading">Every Angle &amp; Surface in Motion</h2>
              <p class="exp-subtitle">Continuous vertical-to-horizontal scroll glide reveals sole construction, stitching, and ergonomic detail.</p>
            </div>
          </div>
          <div class="fashion-pin-shell">
            <div class="kinetic-track" id="kineticTrack">
              ${items
        .map(
          (it) => `
                <article class="kinetic-card">
                  <img src="${it.img}" alt="${escapeHtml(it.title)}" loading="lazy">
                  <div class="kinetic-card__body">
                    <h3>${escapeHtml(it.title)}</h3>
                    <p>${escapeHtml(it.desc)}</p>
                    <a href="product.html?id=${it.id}" class="runway-look-link" style="margin-top:8px;">Inspect Product &rarr;</a>
                  </div>
                </article>`
        )
        .join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function buildMosaicShowcase(slug) {
    const isToys = slug === "toys-baby";
    const cards = isToys
      ? [
        { cls: "mosaic-tile--wide", title: "Montessori Wooden Storytelling Blocks", desc: "Sustainably harvested beechwood smoothed cleanly with organic water paints.", img: "assets/images/inner/prod-wooden-toys.jpg" },
        { cls: "mosaic-tile--narrow", title: "Calm Tactile Nursery Essentials", desc: "Soft neutral tones and safe heirloom finishes for curious early play.", img: "assets/images/categories/toys-baby.jpg" }
      ]
      : slug === "grocery"
        ? [
          { cls: "mosaic-tile--wide", title: "Fresh Market Harvest Provisions", desc: "Wholesome seasonal essentials delivered with careful temperature protection.", img: "assets/images/categories/grocery.jpg" },
          { cls: "mosaic-tile--narrow", title: "Roastery & Morning Counter", desc: "Specialty roasted blends and precision countertop brewing tools.", img: "assets/images/products/coffee-setup.jpg" }
        ]
        : [
          { cls: "mosaic-tile--half", title: "Curated Fashion & Carry", desc: "Explore seasonal apparel, leather bags, and footwear silhouettes.", img: "assets/images/banners/promo-bg.jpg" },
          { cls: "mosaic-tile--half", title: "Precision Tech & Audio", desc: "Wireless ANC headphones, creator cameras, and desk electronics.", img: "assets/images/banners/deals-bg.jpg" }
        ];

    return `
      <section class="experience-section experience-section--tint" id="experienceSection" aria-labelledby="expHeading">
        <div class="inner-container">
          <div class="exp-header">
            <div>
              <p class="exp-eyebrow">CURATED HIGHLIGHTS</p>
              <h2 class="exp-title" id="expHeading">Craft, Quality &amp; Everyday Utility</h2>
              <p class="exp-subtitle">Explore highlighted combinations before filtering our full verified selection below.</p>
            </div>
          </div>
          <div class="mosaic-grid">
            ${cards
        .map(
          (c) => `
              <article class="mosaic-tile ${c.cls} js-mosaic-item">
                <img src="${c.img}" alt="${escapeHtml(c.title)}" loading="lazy">
                <div class="mosaic-tile__caption">
                  <h3>${escapeHtml(c.title)}</h3>
                  <p>${escapeHtml(c.desc)}</p>
                </div>
              </article>`
        )
        .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderCategoryExperience(slug) {
    const mount = document.getElementById("experienceMount");
    if (!mount) return;

    if (slug === "fashion" || slug === "mens-fashion" || slug === "womens-fashion") {
      mount.innerHTML = buildFashionShowcase(slug);
    } else if (slug === "jewellery") {
      mount.innerHTML = buildJewelleryAtelier();
    } else if (slug === "electronics" || slug === "mobiles") {
      mount.innerHTML = buildTechStoryShowcase(slug);
    } else if (slug === "home-kitchen") {
      mount.innerHTML = buildHomeParallaxShowcase();
    } else if (slug === "beauty") {
      mount.innerHTML = buildBeautyShowcase();
    } else if (slug === "footwear" || slug === "bags-accessories" || slug === "sports-fitness") {
      mount.innerHTML = buildKineticAngleShowcase(slug);
    } else {
      mount.innerHTML = buildMosaicShowcase(slug);
    }

    initExperienceAnimations(slug);
  }

  function initExperienceAnimations(slug) {
    // Interactive stage button handlers work regardless of reduced motion or screen width
    const bindStepStage = (stepsSelector, stageSlidesSelector, updateCaption) => {
      const steps = Array.from(document.querySelectorAll(stepsSelector));
      const slides = Array.from(document.querySelectorAll(stageSlidesSelector));
      if (!steps.length || !slides.length) return () => { };

      const setActive = (idx) => {
        const clamped = Math.max(0, Math.min(slides.length - 1, idx));
        steps.forEach((b, i) => b.classList.toggle("is-active", i === clamped));
        slides.forEach((s, i) => s.classList.toggle("is-active", i === clamped));
        if (updateCaption && steps[clamped]) updateCaption(steps[clamped], clamped);
      };

      steps.forEach((btn, idx) => {
        btn.addEventListener("click", () => setActive(idx));
      });
      return setActive;
    };

    const setAtelierIdx = bindStepStage("#atelierSteps .atelier-step", "#atelierFrame .atelier-slide", (btn) => {
      const cap = document.getElementById("atelierCaption");
      if (cap) {
        cap.innerHTML = `<strong>${escapeHtml(btn.dataset.title)}</strong><span>${escapeHtml(btn.dataset.price)}</span>`;
      }
    });

    const techIds = slug === "mobiles" ? ["trend-2", "best-3", "cat-mob-2"] : ["feat-1", "feat-4", "arr-1"];
    const setTechIdx = bindStepStage("#techChapters .tech-chapter", "#techStageFrame .tech-stage-slide", (btn, idx) => {
      const cap = document.getElementById("techCaption");
      if (cap) {
        cap.innerHTML = `<div><strong>${escapeHtml(btn.dataset.title)}</strong><span>${escapeHtml(btn.dataset.spec)}</span></div><a href="product.html?id=${techIds[idx] || "feat-1"}" class="runway-look-link">Specs &rarr;</a>`;
      }
    });

    if (prefersReducedMotion() || typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      return;
    }

    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    if (scrollMatchMedia) {
      scrollMatchMedia.revert();
    }
    scrollMatchMedia = gsap.matchMedia();

    scrollMatchMedia.add("(min-width: 992px)", () => {
      if (slug === "fashion" || slug === "mens-fashion" || slug === "womens-fashion") {
        const track = document.getElementById("fashionRunwayTrack");
        if (track) {
          const getDist = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
          gsap.to(track, {
            x: () => -getDist(),
            ease: "none",
            scrollTrigger: {
              trigger: "#experienceSection",
              start: "top 92px",
              end: () => `+=${Math.max(480, getDist() + 260)}`,
              pin: true,
              scrub: 0.75,
              invalidateOnRefresh: true
            }
          });
        }
      } else if (slug === "jewellery") {
        const frame = document.getElementById("atelierFrame");
        ScrollTrigger.create({
          trigger: "#experienceSection",
          start: "top 92px",
          end: "+=780",
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(3, Math.floor(p * 4));
            setAtelierIdx(idx);
            if (frame) {
              const rot = (p - 0.5) * 8;
              const scl = 0.98 + Math.sin(p * Math.PI) * 0.04;
              gsap.set(frame, { rotationY: rot, scale: scl });
            }
          }
        });
      } else if (slug === "electronics" || slug === "mobiles") {
        const frame = document.getElementById("techStageFrame");
        ScrollTrigger.create({
          trigger: "#experienceSection",
          start: "top 92px",
          end: "+=680",
          pin: true,
          scrub: 0.65,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(2, Math.floor(p * 3));
            setTechIdx(idx);
            if (frame) {
              gsap.set(frame, { rotationY: (0.5 - p) * 7, rotationX: (p - 0.5) * 4 });
            }
          }
        });
      } else if (slug === "home-kitchen") {
        gsap.to(".js-parallax-slow", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: "#experienceSection", start: "top bottom", end: "bottom top", scrub: true }
        });
        gsap.from(".js-parallax-fast", {
          y: 36,
          ease: "none",
          scrollTrigger: { trigger: "#experienceSection", start: "top bottom", end: "bottom top", scrub: true }
        });
        gsap.from(".js-parallax-medium", {
          y: 54,
          ease: "none",
          scrollTrigger: { trigger: "#experienceSection", start: "top bottom", end: "bottom top", scrub: true }
        });
      } else if (slug === "beauty") {
        gsap.fromTo(
          ".js-mask-reveal",
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 0.8,
            stagger: 0.14,
            ease: "power3.inOut",
            clearProps: "clipPath",
            scrollTrigger: { trigger: "#experienceSection", start: "top 80%", once: true }
          }
        );
      } else if (slug === "footwear" || slug === "bags-accessories" || slug === "sports-fitness") {
        const kTrack = document.getElementById("kineticTrack");
        if (kTrack) {
          const getDist = () => Math.max(0, kTrack.scrollWidth - kTrack.parentElement.clientWidth);
          gsap.to(kTrack, {
            x: () => -getDist(),
            ease: "none",
            scrollTrigger: {
              trigger: "#experienceSection",
              start: "top 92px",
              end: () => `+=${Math.max(420, getDist() + 220)}`,
              pin: true,
              scrub: 0.7,
              invalidateOnRefresh: true
            }
          });
        }
      } else {
        gsap.from(".js-mosaic-item", {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: "#experienceSection", start: "top 82%", once: true }
        });
      }
    });

    // Touch-friendly subtle entrance on tablet/mobile (no heavy pinning)
    scrollMatchMedia.add("(max-width: 991px)", () => {
      gsap.from("#experienceSection article, #experienceSection .atelier-stage, #experienceSection .tech-story-stage", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "#experienceSection", start: "top 88%", once: true }
      });
    });
  }

  /* ==========================================================================
     3. Filterable, Sortable, Paginated Product Catalog Renderer
     ========================================================================== */

  function buildProductCardHtml(p) {
    const wishlisted = Store.isWishlisted(p.id);
    const badgeCls =
      p.badgeStyle === "orange"
        ? "product-badge--orange"
        : p.badgeStyle === "royal"
          ? "product-badge--royal"
          : "product-badge--navy";

    return `
      <article class="product-card"
        data-product-id="${p.id}"
        data-title="${escapeHtml(p.title)}"
        data-category="${escapeHtml(p.categoryLabel)}"
        data-price="${escapeHtml(p.price)}"
        data-original="${escapeHtml(p.original)}"
        data-discount="${escapeHtml(p.discount)}"
        data-rating="${p.rating}"
        data-reviews="${p.reviews}"
        data-image="${p.image}"
        data-in-stock="${p.inStock !== false}">
        <div class="product-media">
          <a href="product.html?id=${p.id}" aria-label="${escapeHtml(p.title)}">
            <img src="${p.image}" alt="${escapeHtml(p.title)}" width="800" height="600" loading="lazy" class="product-img">
          </a>
          <span class="product-badge ${badgeCls}">${escapeHtml(p.badge || p.categoryLabel)}</span>
          <div class="product-floating-actions">
            <button type="button" class="product-icon-btn product-wishlist-btn${wishlisted ? " is-wishlisted" : ""}" aria-label="Save ${escapeHtml(p.title)} to wishlist" aria-pressed="${wishlisted}" title="Save to Wishlist">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </button>
            <button type="button" class="product-icon-btn product-quickview-btn" aria-label="Quick view ${escapeHtml(p.title)}" title="Quick View">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </button>
          </div>
        </div>
        <div class="product-body">
          <div class="product-rating" aria-label="Rated ${p.rating} out of 5 based on ${p.reviews} reviews">
            <span class="rating-stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            <span class="rating-value">${p.rating}</span>
            <span class="rating-count">(${p.reviews})</span>
          </div>
          <p class="product-stock-pill${p.inStock === false ? " is-out" : ""}">
            ${p.inStock === false ? "Currently Out of Stock" : "In Stock & Ready"}
          </p>
          <h3 class="product-title">
            <a href="product.html?id=${p.id}">${escapeHtml(p.title)}</a>
          </h3>
          <div class="product-pricing">
            <span class="price-current">&#8377;${escapeHtml(p.price)}</span>
            <span class="price-original">&#8377;${escapeHtml(p.original)}</span>
            <span class="price-discount">${escapeHtml(p.discount)}</span>
          </div>
          <button type="button" class="product-add-btn"${p.inStock === false ? " disabled" : ""}>
            ${p.inStock === false ? "Unavailable" : "Add to Cart"}
          </button>
        </div>
      </article>
    `;
  }

  function initCatalogBrowser(slug) {
    const mount = document.getElementById("catalogMount");
    if (!mount) return;

    const cfg = Store.CATEGORY_PAGES[slug] || Store.CATEGORY_PAGES.all;
    const baseProducts = Store.getProductsForCategory(slug);
    const params = new URLSearchParams(window.location.search);
    const initialSearch = (params.get("q") || "").trim();
    const initialDealsOnly = params.get("filter") === "deals";

    const uniqueBrands = Array.from(new Set(baseProducts.map((p) => p.brand))).sort();
    const allCategoryKeys = Object.keys(Store.CATEGORY_PAGES).filter((k) => k !== "all");

    const state = {
      search: initialSearch,
      categories: new Set(),
      brands: new Set(),
      priceRange: "all",
      minRating: 0,
      inStockOnly: false,
      dealsOnly: initialDealsOnly,
      sortBy: "featured",
      pageSize: slug === "all" ? 9 : 6,
      visibleCount: slug === "all" ? 9 : 6
    };

    const searchInput = document.getElementById("headerSearchInput");
    if (searchInput && initialSearch) {
      searchInput.value = initialSearch;
      const clearBtn = document.getElementById("searchClearBtn");
      if (clearBtn) clearBtn.hidden = false;
    }

    const catFilterGroup =
      slug === "all"
        ? `
      <div class="filter-group">
        <p class="filter-group__title">Category</p>
        <div class="filter-check-list" id="filterCategories">
          ${allCategoryKeys
          .slice(0, 8)
          .map(
            (k) => `
            <label class="filter-check">
              <input type="checkbox" value="${k}">
              <span>${escapeHtml(Store.CATEGORY_PAGES[k].title)}</span>
            </label>`
          )
          .join("")}
        </div>
      </div>`
        : "";

    mount.innerHTML = `
      <section class="catalog-section" id="catalogSection" aria-label="Product listing">
        <div class="inner-container">
          <div class="filter-backdrop" id="filterBackdrop"></div>
          <div class="catalog-shell">
            <aside class="filter-sidebar" id="filterSidebar" aria-label="Filter products">
              <div class="filter-sidebar__head">
                <h2>Filters</h2>
                <div style="display:flex;gap:8px;align-items:center;">
                  <button type="button" class="filter-reset-btn" id="resetFiltersBtn">Reset</button>
                  <button type="button" class="filter-drawer-close" id="closeFilterDrawerBtn" aria-label="Close filters">&times;</button>
                </div>
              </div>

              ${catFilterGroup}

              <div class="filter-group">
                <p class="filter-group__title">Price Range</p>
                <select class="filter-select-inline" id="priceRangeSelect" aria-label="Price range">
                  <option value="all">All Prices</option>
                  <option value="under-2500">Under &#8377;2,500</option>
                  <option value="2500-5000">&#8377;2,500 &ndash; &#8377;5,000</option>
                  <option value="over-5000">Above &#8377;5,000</option>
                </select>
              </div>

              <div class="filter-group">
                <p class="filter-group__title">Brand / Edit</p>
                <div class="filter-check-list" id="filterBrands">
                  ${uniqueBrands
        .map(
          (brand) => `
                    <label class="filter-check">
                      <input type="checkbox" value="${escapeHtml(brand)}">
                      <span>${escapeHtml(brand)}</span>
                    </label>`
        )
        .join("")}
                </div>
              </div>

              <div class="filter-group">
                <p class="filter-group__title">Minimum Rating</p>
                <select class="filter-select-inline" id="ratingSelect" aria-label="Minimum rating">
                  <option value="0">All Ratings</option>
                  <option value="4.8">4.8 &#9733; &amp; above</option>
                  <option value="4.5">4.5 &#9733; &amp; above</option>
                </select>
              </div>

              <div class="filter-group">
                <p class="filter-group__title">Availability</p>
                <div class="filter-check-list">
                  <label class="filter-check">
                    <input type="checkbox" id="inStockCheck">
                    <span>In Stock Only</span>
                  </label>
                  <label class="filter-check">
                    <input type="checkbox" id="dealsOnlyCheck"${initialDealsOnly ? " checked" : ""}>
                    <span>Special Deals (25%+ OFF)</span>
                  </label>
                </div>
              </div>
            </aside>

            <div>
              <div class="catalog-toolbar">
                <div class="catalog-toolbar__left">
                  <button type="button" class="mobile-filter-open-btn" id="openFilterDrawerBtn">
                    <span>Filters</span>
                  </button>
                  <p class="catalog-count" id="catalogCountText"></p>
                </div>
                <div class="catalog-toolbar__right">
                  <label for="catalogSortSelect" class="catalog-sort-label">Sort by</label>
                  <select id="catalogSortSelect" class="catalog-sort-select">
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating-desc">Customer Rating</option>
                    <option value="discount-desc">Highest Discount</option>
                  </select>
                </div>
              </div>

              <div class="catalog-grid catalog-layout--${cfg.layoutMode || "standard"}" id="catalogGrid"></div>
              <div class="catalog-pagination" id="catalogPagination"></div>
            </div>
          </div>
        </div>
      </section>
    `;

    const grid = document.getElementById("catalogGrid");
    const countText = document.getElementById("catalogCountText");
    const pagination = document.getElementById("catalogPagination");

    const applyAndRender = () => {
      let list = baseProducts.filter((p) => {
        if (state.search) {
          const q = state.search.toLowerCase();
          const match =
            p.title.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q);
          if (!match) return false;
        }
        if (state.categories.size > 0) {
          const hit =
            state.categories.has(p.category) ||
            (Array.isArray(p.extraCategories) && p.extraCategories.some((c) => state.categories.has(c)));
          if (!hit) return false;
        }
        if (state.brands.size > 0 && !state.brands.has(p.brand)) return false;
        if (state.priceRange === "under-2500" && p.priceNum >= 2500) return false;
        if (state.priceRange === "2500-5000" && (p.priceNum < 2500 || p.priceNum > 5000)) return false;
        if (state.priceRange === "over-5000" && p.priceNum <= 5000) return false;
        if (state.minRating > 0 && p.rating < state.minRating) return false;
        if (state.inStockOnly && p.inStock === false) return false;
        if (state.dealsOnly && p.discountNum < 25) return false;
        return true;
      });

      if (state.sortBy === "price-asc") list.sort((a, b) => a.priceNum - b.priceNum);
      else if (state.sortBy === "price-desc") list.sort((a, b) => b.priceNum - a.priceNum);
      else if (state.sortBy === "rating-desc") list.sort((a, b) => b.rating - a.rating);
      else if (state.sortBy === "discount-desc") list.sort((a, b) => b.discountNum - a.discountNum);

      const shown = list.slice(0, state.visibleCount);
      const searchSuffix = state.search ? ` for "${state.search}"` : "";
      countText.textContent = `Showing ${shown.length} of ${list.length} products${searchSuffix}`;

      if (shown.length === 0) {
        grid.innerHTML = `
          <div class="catalog-empty" style="grid-column:1 / -1;">
            <h3>No matching products found</h3>
            <p>Try broadening your price range, clearing brand selections, or resetting active filters.</p>
            <button type="button" class="load-more-btn" id="emptyResetBtn">Reset All Filters</button>
          </div>`;
        pagination.innerHTML = "";
        const emptyReset = document.getElementById("emptyResetBtn");
        if (emptyReset) emptyReset.addEventListener("click", resetFilters);
        return;
      }

      grid.innerHTML = shown.map(buildProductCardHtml).join("");

      if (shown.length < list.length) {
        pagination.innerHTML = `<button type="button" class="load-more-btn" id="loadMoreBtn">Load More Products (${list.length - shown.length} remaining)</button>`;
        document.getElementById("loadMoreBtn").addEventListener("click", () => {
          state.visibleCount += state.pageSize;
          applyAndRender();
        });
      } else {
        pagination.innerHTML = "";
      }
    };

    const resetFilters = () => {
      state.search = "";
      state.categories.clear();
      state.brands.clear();
      state.priceRange = "all";
      state.minRating = 0;
      state.inStockOnly = false;
      state.dealsOnly = false;
      state.sortBy = "featured";
      state.visibleCount = state.pageSize;
      mount.querySelectorAll('#filterSidebar input[type="checkbox"]').forEach((cb) => (cb.checked = false));
      const priceSel = document.getElementById("priceRangeSelect");
      const ratingSel = document.getElementById("ratingSelect");
      const sortSel = document.getElementById("catalogSortSelect");
      if (priceSel) priceSel.value = "all";
      if (ratingSel) ratingSel.value = "0";
      if (sortSel) sortSel.value = "featured";
      applyAndRender();
    };

    document.getElementById("filterCategories")?.addEventListener("change", (e) => {
      if (e.target.matches("input[type='checkbox']")) {
        if (e.target.checked) state.categories.add(e.target.value);
        else state.categories.delete(e.target.value);
        applyAndRender();
      }
    });
    document.getElementById("filterBrands")?.addEventListener("change", (e) => {
      if (e.target.matches("input[type='checkbox']")) {
        if (e.target.checked) state.brands.add(e.target.value);
        else state.brands.delete(e.target.value);
        applyAndRender();
      }
    });
    document.getElementById("priceRangeSelect")?.addEventListener("change", (e) => {
      state.priceRange = e.target.value;
      applyAndRender();
    });
    document.getElementById("ratingSelect")?.addEventListener("change", (e) => {
      state.minRating = Number(e.target.value) || 0;
      applyAndRender();
    });
    document.getElementById("inStockCheck")?.addEventListener("change", (e) => {
      state.inStockOnly = e.target.checked;
      applyAndRender();
    });
    document.getElementById("dealsOnlyCheck")?.addEventListener("change", (e) => {
      state.dealsOnly = e.target.checked;
      applyAndRender();
    });
    document.getElementById("catalogSortSelect")?.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      applyAndRender();
    });
    document.getElementById("resetFiltersBtn")?.addEventListener("click", resetFilters);

    // Mobile filter drawer toggles
    const sidebar = document.getElementById("filterSidebar");
    const backdrop = document.getElementById("filterBackdrop");
    const setDrawer = (open) => {
      sidebar?.classList.toggle("is-open", open);
      backdrop?.classList.toggle("is-open", open);
      document.body.classList.toggle("is-menu-open", open);
    };
    document.getElementById("openFilterDrawerBtn")?.addEventListener("click", () => setDrawer(true));
    document.getElementById("closeFilterDrawerBtn")?.addEventListener("click", () => setDrawer(false));
    backdrop?.addEventListener("click", () => setDrawer(false));

    applyAndRender();
  }

  /* ==========================================================================
     4. Product Details Page
     ========================================================================== */

  function initProductDetailsPage() {
    const mount = document.getElementById("pdpMount");
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "feat-1";
    const product = Store.getProductById(id);
    const catMeta = Store.CATEGORY_PAGES[product.category] || Store.CATEGORY_PAGES.all;

    renderInnerHero(
      {
        ...INFO_HERO_MAP.product,
        heroTitle: product.title,
        heroDescription: product.description,
        heroBg: product.image,
        heroVisual: product.image,
        heroAlt: product.title,
        breadcrumb: [
          { label: "Home", href: "index.html" },
          { label: catMeta.title, href: catMeta.file },
          { label: product.title }
        ]
      },
      { secondaryText: `More ${catMeta.title}`, secondaryHref: catMeta.file }
    );

    document.title = `${product.title} — NOVAMART`;

    const gallery = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image];
    const variants = Array.isArray(product.variants) && product.variants.length ? product.variants : ["Standard"];
    let selectedVariant = variants[0];
    let quantity = 1;

    const related = Store.PRODUCTS.filter(
      (item) => item.id !== product.id && (item.category === product.category || (item.extraCategories || []).includes(product.category))
    ).slice(0, 4);
    const fallbackRelated = related.length ? related : Store.PRODUCTS.filter((item) => item.id !== product.id).slice(0, 4);

    mount.innerHTML = `
      <section class="pdp-section" id="pdpSection" aria-labelledby="pdpTitle">
        <div class="inner-container">
          <div class="pdp-grid">
            <div class="pdp-gallery">
              <div class="pdp-stage">
                <img src="${gallery[0]}" alt="${escapeHtml(product.title)}" class="pdp-main-img" id="pdpMainImg">
              </div>
              <div class="pdp-thumbs" id="pdpThumbs">
                ${gallery
        .map(
          (img, i) => `
                  <button type="button" class="pdp-thumb-btn${i === 0 ? " is-active" : ""}" data-img="${img}" aria-label="View angle ${i + 1}">
                    <img src="${img}" alt="${escapeHtml(product.title)} view ${i + 1}">
                  </button>`
        )
        .join("")}
              </div>
            </div>

            <div>
              <span class="pdp-category-tag">${escapeHtml(product.brand)} &bull; ${escapeHtml(product.categoryLabel)}</span>
              <h2 class="pdp-title" id="pdpTitle">${escapeHtml(product.title)}</h2>
              <div class="product-rating">
                <span class="rating-stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                <span class="rating-value">${product.rating}</span>
                <span class="rating-count">(${product.reviews} store specifications)</span>
              </div>
              <div class="pdp-price-box">
                <span class="pdp-price">&#8377;${escapeHtml(product.price)}</span>
                <span class="price-original">&#8377;${escapeHtml(product.original)}</span>
                <span class="price-discount">${escapeHtml(product.discount)}</span>
              </div>
              <p class="pdp-desc">${escapeHtml(product.description)}</p>

              <span class="pdp-block-label">${escapeHtml(product.variantLabel || "Option")}: <strong id="selectedVariantLabel">${escapeHtml(selectedVariant)}</strong></span>
              <div class="pdp-variants" id="pdpVariants">
                ${variants
        .map(
          (v, i) => `
                  <button type="button" class="pdp-variant-chip${i === 0 ? " is-active" : ""}" data-variant="${escapeHtml(v)}">${escapeHtml(v)}</button>`
        )
        .join("")}
              </div>

              <span class="pdp-block-label">Quantity</span>
              <div class="pdp-buy-row">
                <div class="qty-stepper" aria-label="Product quantity">
                  <button type="button" class="qty-btn" id="pdpQtyDec" aria-label="Decrease quantity">-</button>
                  <span class="qty-val" id="pdpQtyVal">1</span>
                  <button type="button" class="qty-btn" id="pdpQtyInc" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="product-add-btn pdp-add-btn" id="pdpAddBtn"${product.inStock === false ? " disabled" : ""}>
                  ${product.inStock === false ? "Currently Out of Stock" : "Add to Cart"}
                </button>
                <button type="button" class="quickview-wish-btn pdp-wish-btn${Store.isWishlisted(product.id) ? " is-wishlisted" : ""}" id="pdpWishBtn" aria-pressed="${Store.isWishlisted(product.id)}">
                  ${Store.isWishlisted(product.id) ? "Wishlisted" : "Wishlist"}
                </button>
              </div>

              <ul class="pdp-specs">
                ${(product.specs || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
              </ul>

              <div class="pdp-delivery-box">
                <strong>Delivery &amp; Returns:</strong> Dispatch scheduling and regional delivery rates are confirmed transparently prior to order placement. Eligible unopened items qualify under our <a href="shipping-returns.html#returns" style="color:var(--nm-royal);font-weight:600;">Returns &amp; Refunds</a> policy.
              </div>
            </div>
          </div>

          <section style="margin-top:64px;" aria-labelledby="relatedHeading">
            <div class="exp-header">
              <div>
                <p class="exp-eyebrow">COMPLEMENTARY PICKS</p>
                <h2 class="exp-title" id="relatedHeading">Related Products</h2>
              </div>
              <a href="${catMeta.file}" class="runway-look-link">View All ${escapeHtml(catMeta.title)} &rarr;</a>
            </div>
            <div class="product-grid product-grid--four">
              ${fallbackRelated.map(buildProductCardHtml).join("")}
            </div>
          </section>
        </div>
      </section>
    `;

    // Thumbnail switching animation
    const mainImg = document.getElementById("pdpMainImg");
    document.getElementById("pdpThumbs")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".pdp-thumb-btn");
      if (!btn || !mainImg) return;
      document.querySelectorAll(".pdp-thumb-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      mainImg.classList.add("is-switching");
      window.setTimeout(() => {
        mainImg.src = btn.dataset.img;
        mainImg.classList.remove("is-switching");
      }, 150);
    });

    // Variant selection
    document.getElementById("pdpVariants")?.addEventListener("click", (e) => {
      const chip = e.target.closest(".pdp-variant-chip");
      if (!chip) return;
      selectedVariant = chip.dataset.variant;
      document.querySelectorAll(".pdp-variant-chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const label = document.getElementById("selectedVariantLabel");
      if (label) label.textContent = selectedVariant;
    });

    // Quantity controls
    const qtyVal = document.getElementById("pdpQtyVal");
    document.getElementById("pdpQtyDec")?.addEventListener("click", () => {
      quantity = Math.max(1, quantity - 1);
      if (qtyVal) qtyVal.textContent = String(quantity);
    });
    document.getElementById("pdpQtyInc")?.addEventListener("click", () => {
      quantity = Math.min(10, quantity + 1);
      if (qtyVal) qtyVal.textContent = String(quantity);
    });

    document.getElementById("pdpAddBtn")?.addEventListener("click", () => {
      Store.addToCart(product.id, quantity, selectedVariant);
      window.NovaMartUI?.showToast(`Added ${quantity} × "${product.title}" to Cart`);
    });

    const pdpWishBtn = document.getElementById("pdpWishBtn");
    pdpWishBtn?.addEventListener("click", () => {
      const res = Store.toggleWishlist(product.id);
      pdpWishBtn.classList.toggle("is-wishlisted", res.saved);
      pdpWishBtn.setAttribute("aria-pressed", String(res.saved));
      pdpWishBtn.textContent = res.saved ? "Wishlisted" : "Wishlist";
      window.NovaMartUI?.showToast(res.saved ? `Saved "${product.title}" to Wishlist` : `Removed "${product.title}" from Wishlist`);
    });
  }

  /* ==========================================================================
     5. Cart & Wishlist Pages
     ========================================================================== */

  function initCartPage() {
    const mount = document.getElementById("cartPageMount");
    if (!mount) return;

    const renderCart = () => {
      const items = Store.getCart();
      if (items.length === 0) {
        mount.innerHTML = `
          <section class="commerce-page-section">
            <div class="inner-container">
              <div class="empty-state-box">
                <h2>Your shopping cart is currently empty</h2>
                <p>Explore our marketplace collections or revisit your saved wishlist items to add pieces to your bag.</p>
                <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
                  <a href="products.html" class="inner-hero__cta">Explore All Products</a>
                  <a href="wishlist.html" class="inner-hero__secondary-cta">View Wishlist</a>
                </div>
              </div>
            </div>
          </section>
        `;
        decoratePostHeroSection();
        return;
      }

      const pricing = Store.calculateOrderPricing(items);
      const totalItems = items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);

      mount.innerHTML = `
        <section class="commerce-page-section">
          <div class="inner-container">
            <div class="cart-layout">
              <div class="cart-items-list">
                ${items
          .map(
            (item) => `
                  <article class="cart-row" data-id="${escapeHtml(item.id)}" data-variant="${escapeHtml(item.variant || "")}">
                    <img src="${item.image}" alt="${escapeHtml(item.title)}" class="cart-row__img">
                    <div>
                      <a href="product.html?id=${item.id}" class="cart-row__title">${escapeHtml(item.title)}</a>
                      <div class="cart-row__meta">
                        ${escapeHtml(item.categoryLabel)}${item.variant ? ` &bull; ${escapeHtml(item.variant)}` : ""}
                      </div>
                      <div class="cart-row__controls">
                        <div class="qty-stepper">
                          <button type="button" class="qty-btn js-cart-dec" aria-label="Decrease quantity">-</button>
                          <span class="qty-val">${item.qty}</span>
                          <button type="button" class="qty-btn js-cart-inc" aria-label="Increase quantity">+</button>
                        </div>
                        <button type="button" class="cart-remove-btn js-cart-remove">Remove</button>
                      </div>
                    </div>
                    <div class="cart-row__price">&#8377;${Store.formatINR((Number(item.priceNum) || 0) * (Number(item.qty) || 1))}</div>
                  </article>`
          )
          .join("")}
              </div>

              <aside class="cart-summary-card" aria-label="Order summary">
                <h2>Order Summary (${totalItems} ${totalItems === 1 ? "item" : "items"})</h2>
                <div class="summary-line">
                  <span>Items Subtotal</span>
                  <strong>&#8377;${Store.formatINR(pricing.subtotal)}</strong>
                </div>
                <div class="summary-line">
                  <span>Delivery Charges</span>
                  <span>${pricing.shipping === 0 ? '<strong class="summary-free">FREE</strong>' : `&#8377;${Store.formatINR(pricing.shipping)}`}</span>
                </div>
                ${pricing.discount > 0
          ? `<div class="summary-line summary-line--offer">
                        <span>Marketplace Offer (5% Off)</span>
                        <strong>-&#8377;${Store.formatINR(pricing.discount)}</strong>
                      </div>`
          : ""
        }
                <div class="summary-line summary-line--total">
                  <span>Estimated Total</span>
                  <span>&#8377;${Store.formatINR(pricing.total)}</span>
                </div>
                <button type="button" class="checkout-btn" id="checkoutProceedBtn">Proceed to Checkout</button>
                <p class="form-feedback" id="checkoutStatusMsg" role="status" aria-live="polite"></p>
              </aside>
            </div>
          </div>
        </section>
      `;

      mount.querySelectorAll(".js-cart-dec").forEach((btn) =>
        btn.addEventListener("click", () => {
          const row = btn.closest(".cart-row");
          Store.updateCartQty(row.dataset.id, row.dataset.variant, -1);
          renderCart();
        })
      );
      mount.querySelectorAll(".js-cart-inc").forEach((btn) =>
        btn.addEventListener("click", () => {
          const row = btn.closest(".cart-row");
          Store.updateCartQty(row.dataset.id, row.dataset.variant, 1);
          renderCart();
        })
      );
      mount.querySelectorAll(".js-cart-remove").forEach((btn) =>
        btn.addEventListener("click", () => {
          const row = btn.closest(".cart-row");
          Store.removeFromCart(row.dataset.id, row.dataset.variant);
          window.NovaMartUI?.showToast("Removed item from Cart");
          renderCart();
        })
      );
      document.getElementById("checkoutProceedBtn")?.addEventListener("click", () => {
        window.location.href = "checkout.html";
      });
      decoratePostHeroSection();
    };

    renderCart();
    window.addEventListener("novamart:store-sync", renderCart);
  }

  function initWishlistPage() {
    const mount = document.getElementById("wishlistPageMount");
    if (!mount) return;

    const renderWishlist = () => {
      const items = Store.getWishlist();
      if (items.length === 0) {
        mount.innerHTML = `
          <section class="commerce-page-section">
            <div class="inner-container">
              <div class="empty-state-box">
                <h2>Your wishlist has no saved items yet</h2>
                <p>Tap the heart icon on any product card across the marketplace to save favourites here for quick comparison.</p>
                <a href="products.html" class="inner-hero__cta">Browse Marketplace</a>
              </div>
            </div>
          </section>
        `;
        decoratePostHeroSection();
        return;
      }

      mount.innerHTML = `
        <section class="commerce-page-section">
          <div class="inner-container">
            <div class="product-grid product-grid--four">
              ${items
          .map(
            (item) => `
                <article class="product-card" data-id="${escapeHtml(item.id)}">
                  <div class="product-media">
                    <a href="product.html?id=${item.id}">
                      <img src="${item.image}" alt="${escapeHtml(item.title)}" class="product-img">
                    </a>
                    <span class="product-badge product-badge--royal">Saved</span>
                  </div>
                  <div class="product-body">
                    <div class="product-rating">
                      <span class="rating-stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                      <span class="rating-value">${item.rating || 4.8}</span>
                    </div>
                    <h3 class="product-title"><a href="product.html?id=${item.id}">${escapeHtml(item.title)}</a></h3>
                    <div class="product-pricing">
                      <span class="price-current">&#8377;${escapeHtml(item.price)}</span>
                      ${item.original ? `<span class="price-original">&#8377;${escapeHtml(item.original)}</span>` : ""}
                    </div>
                    <div style="display:grid;gap:8px;">
                      <button type="button" class="product-add-btn js-wish-move">Move to Cart</button>
                      <button type="button" class="quickview-wish-btn js-wish-remove" style="width:100%;">Remove</button>
                    </div>
                  </div>
                </article>`
          )
          .join("")}
            </div>
          </div>
        </section>
      `;

      mount.querySelectorAll(".js-wish-move").forEach((btn) =>
        btn.addEventListener("click", () => {
          const card = btn.closest(".product-card");
          const prod = Store.getProductById(card.dataset.id);
          Store.addToCart(prod.id, 1);
          Store.removeFromWishlist(prod.id);
          window.NovaMartUI?.showToast(`Moved "${prod.title}" to Cart`);
          renderWishlist();
        })
      );

      mount.querySelectorAll(".js-wish-remove").forEach((btn) =>
        btn.addEventListener("click", () => {
          const card = btn.closest(".product-card");
          Store.removeFromWishlist(card.dataset.id);
          window.NovaMartUI?.showToast("Removed from Wishlist");
          renderWishlist();
        })
      );
      decoratePostHeroSection();
    };

    renderWishlist();
  }

  /* ==========================================================================
     6. Contact Form, FAQ Accordion & Info Page Scroll Reveals
     ========================================================================== */

  function initContactForm() {
    const form = document.getElementById("contactPageForm");
    const feedback = document.getElementById("contactFormFeedback");
    if (!form || !feedback) return;

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = (document.getElementById("contactName")?.value || "").trim();
      const email = (document.getElementById("contactEmail")?.value || "").trim();
      const message = (document.getElementById("contactMessage")?.value || "").trim();

      if (name.length < 2) {
        feedback.textContent = "Please enter your full name.";
        feedback.className = "form-feedback is-error";
        document.getElementById("contactName")?.focus();
        return;
      }
      if (!EMAIL_REGEX.test(email)) {
        feedback.textContent = "Please enter a valid email address (e.g. name@domain.com).";
        feedback.className = "form-feedback is-error";
        document.getElementById("contactEmail")?.focus();
        return;
      }
      if (message.length < 10) {
        feedback.textContent = "Please share at least 10 characters describing your inquiry.";
        feedback.className = "form-feedback is-error";
        document.getElementById("contactMessage")?.focus();
        return;
      }

      feedback.textContent =
        "Your inquiry details have been validated and prepared cleanly for customer support routing.";
      feedback.className = "form-feedback is-success";
      form.reset();
    });
  }

  function initFaqAccordion() {
    const faqList = document.getElementById("faqList");
    if (!faqList) return;

    const items = Array.from(faqList.querySelectorAll(".faq-item"));
    const tabs = Array.from(document.querySelectorAll("#faqTabs .faq-tab-btn"));

    items.forEach((item) => {
      const btn = item.querySelector(".faq-trigger");
      const panel = item.querySelector(".faq-panel");
      if (!btn || !panel) return;

      btn.addEventListener("click", () => {
        const isExpanded = btn.getAttribute("aria-expanded") === "true";
        items.forEach((other) => {
          const ob = other.querySelector(".faq-trigger");
          const op = other.querySelector(".faq-panel");
          if (ob && op && ob !== btn) {
            ob.setAttribute("aria-expanded", "false");
            op.style.maxHeight = "0px";
          }
        });
        btn.setAttribute("aria-expanded", String(!isExpanded));
        panel.style.maxHeight = isExpanded ? "0px" : `${panel.scrollHeight + 16}px`;
      });
    });

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const topic = tab.dataset.topic || "all";
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        items.forEach((item) => {
          const match = topic === "all" || item.dataset.topic === topic;
          item.hidden = !match;
        });
      });
    });
  }

  function initInfoScrollAnimations() {
    if (prefersReducedMotion() || typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      return;
    }
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    const targets = gsap.utils.toArray(".js-reveal-block");
    if (targets.length) {
      gsap.from(targets, {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: targets[0], start: "top 86%", once: true }
      });
    }
  }

  /* ==========================================================================
     Post-Hero Section Decorator (Lighter Blue Shade + Overlapping Gradient Layers)
     ========================================================================== */

  function decoratePostHeroSection() {
    const heroMount = document.getElementById("innerHeroMount");
    if (!heroMount || !heroMount.parentElement) return;

    let sectionEl = null;
    let sibling = heroMount.nextElementSibling;
    while (sibling) {
      if (sibling.tagName === "SECTION") {
        sectionEl = sibling;
        break;
      }
      const nested = sibling.querySelector("section");
      if (nested) {
        sectionEl = nested;
        break;
      }
      sibling = sibling.nextElementSibling;
    }

    if (!sectionEl) return;
    sectionEl.classList.add("inner-post-hero-section");
    sectionEl.querySelector(":scope > .nm-bottom-wave")?.remove();
  }

  /* ==========================================================================
     Checkout, Thank You Confirmation & Interactive Order Tracking
     ========================================================================== */

  function renderThankYouView(mount, order) {
    if (!mount || !order) return;
    const totalItems = order.items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
    const placedDate = new Date(order.createdAt).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    const heroTitle = document.querySelector(".inner-hero__title");
    const heroEyebrow = document.querySelector(".inner-hero__eyebrow");
    const heroDesc = document.querySelector(".inner-hero__desc");
    if (heroEyebrow) heroEyebrow.textContent = "ORDER CONFIRMED";
    if (heroTitle) heroTitle.textContent = "Thank You for Shopping with NOVAMART";
    if (heroDesc) {
      heroDesc.textContent = `Your order ${order.orderId} is confirmed and queued for dispatch.`;
    }

    mount.innerHTML = `
      <section class="commerce-page-section thankyou-section">
        <div class="inner-container">
          <div class="thankyou-card" role="region" aria-label="Order Confirmation">
            <div class="thankyou-card__banner">
              <div class="thankyou-crest" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span class="thankyou-eyebrow">Order Confirmed &bull; ${escapeHtml(placedDate)}</span>
              <h2 class="thankyou-title">Thank You, ${escapeHtml(order.customer.fullName)}!</h2>
              <p class="thankyou-subtitle">
                We have received your order and sent a confirmation summary to
                <strong>${escapeHtml(order.customer.email)}</strong>.
              </p>

              <div class="thankyou-order-pill">
                <span class="thankyou-order-pill__label">Order ID</span>
                <strong class="thankyou-order-pill__id" id="confirmedOrderId">${escapeHtml(order.orderId)}</strong>
                <button type="button" class="thankyou-copy-btn" id="copyOrderIdBtn">Copy ID</button>
              </div>
            </div>

            <div class="thankyou-card__body">
              <div class="thankyou-grid">
                <div class="thankyou-panel">
                  <h3>Delivery &amp; Customer Details</h3>
                  <dl class="thankyou-dl">
                    <div>
                      <dt>Recipient</dt>
                      <dd>${escapeHtml(order.customer.fullName)}</dd>
                    </div>
                    <div>
                      <dt>Phone</dt>
                      <dd>${escapeHtml(order.customer.phone)}</dd>
                    </div>
                    <div>
                      <dt>Shipping Address</dt>
                      <dd>
                        ${escapeHtml(order.customer.address)},<br>
                        ${escapeHtml(order.customer.city)}, ${escapeHtml(order.customer.state)} &mdash; ${escapeHtml(order.customer.pinCode)}
                      </dd>
                    </div>
                    <div>
                      <dt>Payment Method</dt>
                      <dd>${escapeHtml(order.paymentMethod)}</dd>
                    </div>
                    <div>
                      <dt>Estimated Delivery</dt>
                      <dd class="thankyou-eta">${escapeHtml(order.estimatedDelivery)}</dd>
                    </div>
                  </dl>
                </div>

                <div class="thankyou-panel">
                  <h3>Order Summary (${totalItems} ${totalItems === 1 ? "item" : "items"})</h3>
                  <div class="thankyou-items">
                    ${order.items
        .map(
          (item) => `
                      <div class="thankyou-item">
                        <img src="${item.image}" alt="${escapeHtml(item.title)}" class="thankyou-item__img">
                        <div class="thankyou-item__info">
                          <p class="thankyou-item__title">${escapeHtml(item.title)}</p>
                          <span class="thankyou-item__meta">Qty: ${item.qty}${item.variant ? ` &bull; ${escapeHtml(item.variant)}` : ""}</span>
                        </div>
                        <span class="thankyou-item__price">&#8377;${Store.formatINR((Number(item.priceNum) || 0) * (Number(item.qty) || 1))}</span>
                      </div>`
        )
        .join("")}
                  </div>
                  <div class="thankyou-totals">
                    <div class="summary-line">
                      <span>Items Subtotal</span>
                      <strong>&#8377;${Store.formatINR(order.pricing.subtotal)}</strong>
                    </div>
                    <div class="summary-line">
                      <span>Delivery Charges</span>
                      <span>${order.pricing.shipping === 0 ? '<strong class="summary-free">FREE</strong>' : `&#8377;${Store.formatINR(order.pricing.shipping)}`}</span>
                    </div>
                    ${order.pricing.discount > 0
        ? `<div class="summary-line summary-line--offer">
                            <span>Marketplace Offer (5% Off)</span>
                            <strong>-&#8377;${Store.formatINR(order.pricing.discount)}</strong>
                          </div>`
        : ""
      }
                    <div class="summary-line summary-line--total">
                      <span>Total Paid / Payable</span>
                      <span>&#8377;${Store.formatINR(order.pricing.total)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="thankyou-actions">
                <a href="track-order.html?orderId=${encodeURIComponent(order.orderId)}" class="thankyou-btn thankyou-btn--track">
                  Track Order
                </a>
                <button type="button" class="thankyou-btn thankyou-btn--shop" id="thankYouKeepShoppingBtn">
                  Keep Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    document.getElementById("copyOrderIdBtn")?.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(order.orderId).catch(() => { });
      }
      window.NovaMartUI?.showToast(`Copied Order ID ${order.orderId}`);
    });

    document.getElementById("thankYouKeepShoppingBtn")?.addEventListener("click", () => {
      Store.clearCart();
      window.NovaMartHeader?.syncFromStorage?.();
      window.location.href = "products.html";
    });

    decoratePostHeroSection();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  function initCheckoutPage() {
    const mount = document.getElementById("checkoutPageMount");
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const confirmedId = params.get("confirmed");
    if (confirmedId) {
      const existingOrder = Store.findOrderById(confirmedId);
      if (existingOrder) {
        renderThankYouView(mount, existingOrder);
        return;
      }
    }

    const items = Store.getCart();
    if (items.length === 0) {
      mount.innerHTML = `
        <section class="commerce-page-section">
          <div class="inner-container">
            <div class="empty-state-box">
              <h2>Your cart is empty</h2>
              <p>Add products to your shopping cart before proceeding to checkout, or track an existing order.</p>
              <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
                <a href="products.html" class="inner-hero__cta">Explore All Products</a>
                <a href="track-order.html" class="inner-hero__secondary-cta">Track an Order</a>
              </div>
            </div>
          </div>
        </section>
      `;
      decoratePostHeroSection();
      return;
    }

    const pricing = Store.calculateOrderPricing(items);
    const totalItems = items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);

    mount.innerHTML = `
      <section class="commerce-page-section">
        <div class="inner-container">
          <div class="checkout-layout">
            <form class="checkout-form-card" id="checkoutForm" novalidate>
              <div class="checkout-step-header">
                <span class="checkout-step-badge">1</span>
                <div>
                  <h2>Contact &amp; Delivery Details</h2>
                  <p>Enter your shipping information and choose a payment method below.</p>
                </div>
              </div>

              <div class="form-grid-two">
                <div class="form-field">
                  <label class="form-label" for="coFullName">Full name *</label>
                  <input class="form-control" type="text" id="coFullName" name="fullName" autocomplete="name" placeholder="e.g., Priya Nair" required>
                  <span class="field-error" id="errFullName"></span>
                </div>
                <div class="form-field">
                  <label class="form-label" for="coEmail">Email address *</label>
                  <input class="form-control" type="email" id="coEmail" name="email" autocomplete="email" placeholder="priya@example.com" required>
                  <span class="field-error" id="errEmail"></span>
                </div>

                <div class="form-field">
                  <label class="form-label" for="coPhone">Phone number *</label>
                  <input class="form-control" type="tel" id="coPhone" name="phone" autocomplete="tel" placeholder="+91 98765 43210" required>
                  <span class="field-error" id="errPhone"></span>
                </div>
                <div class="form-field">
                  <label class="form-label" for="coAddress">Street address / landmark *</label>
                  <input class="form-control" type="text" id="coAddress" name="address" autocomplete="street-address" placeholder="Flat 304, Emerald Residency, MG Road" required>
                  <span class="field-error" id="errAddress"></span>
                </div>

                <div class="form-field">
                  <label class="form-label" for="coCity">City *</label>
                  <input class="form-control" type="text" id="coCity" name="city" autocomplete="address-level2" placeholder="e.g., Bengaluru" required>
                  <span class="field-error" id="errCity"></span>
                </div>
                <div class="form-field">
                  <label class="form-label" for="coState">State *</label>
                  <input class="form-control" type="text" id="coState" name="state" autocomplete="address-level1" placeholder="e.g., Karnataka" required>
                  <span class="field-error" id="errState"></span>
                </div>

                <div class="form-field">
                  <label class="form-label" for="coPin">PIN code *</label>
                  <input class="form-control" type="text" id="coPin" name="pinCode" inputmode="numeric" maxlength="6" autocomplete="postal-code" placeholder="e.g., 560001" required>
                  <span class="field-error" id="errPin"></span>
                </div>
                <div class="form-field">
                  <label class="form-label" for="coPaymentMethod">Payment method *</label>
                  <select class="form-control checkout-select" id="coPaymentMethod" name="paymentMethod" required>
                    <option value="">Choose a payment method</option>
                    <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                    <option value="Credit / Debit Card">Credit / Debit Card</option>
                    <option value="Cash on Delivery">Cash on Delivery (COD)</option>
                  </select>
                  <span class="field-error" id="errPaymentMethod"></span>
                </div>
              </div>

              <div class="payment-subpanel" id="paymentPanelUpi" hidden>
                <div class="form-field" style="margin-bottom:0;">
                  <label class="form-label" for="coUpiId">UPI ID *</label>
                  <input class="form-control" type="text" id="coUpiId" placeholder="yourname@okaxis">
                  <span class="field-error" id="errUpiId"></span>
                </div>
              </div>

              <div class="payment-subpanel" id="paymentPanelCard" hidden>
                <div class="form-field">
                  <label class="form-label" for="coCardNumber">Card number *</label>
                  <input class="form-control" type="text" id="coCardNumber" inputmode="numeric" maxlength="19" placeholder="4532 1234 5678 9012">
                  <span class="field-error" id="errCardNumber"></span>
                </div>
                <div class="form-grid-two">
                  <div class="form-field" style="margin-bottom:0;">
                    <label class="form-label" for="coCardExpiry">Expiry (MM/YY) *</label>
                    <input class="form-control" type="text" id="coCardExpiry" inputmode="numeric" maxlength="5" placeholder="08/29">
                    <span class="field-error" id="errCardExpiry"></span>
                  </div>
                  <div class="form-field" style="margin-bottom:0;">
                    <label class="form-label" for="coCardCvv">CVV *</label>
                    <input class="form-control" type="password" id="coCardCvv" inputmode="numeric" maxlength="4" placeholder="123">
                    <span class="field-error" id="errCardCvv"></span>
                  </div>
                </div>
              </div>

              <div class="payment-subpanel payment-subpanel--note" id="paymentPanelCod" hidden>
                <p>No advance payment required. Pay via cash or doorstep UPI QR upon delivery.</p>
              </div>

              <div class="checkout-submit-row">
                <button type="submit" class="checkout-btn checkout-btn--pill" id="placeOrderBtn">
                  Place Order &bull; &#8377;${Store.formatINR(pricing.total)}
                </button>
                <p class="checkout-demo-note">Instant order confirmation &mdash; no real payment is charged in this preview.</p>
              </div>
              <p class="form-feedback" id="checkoutFormFeedback" role="status" aria-live="polite"></p>
            </form>

            <aside class="cart-summary-card checkout-summary-card" aria-label="Checkout order summary">
              <h2>Order Summary (${totalItems} ${totalItems === 1 ? "item" : "items"})</h2>
              <div class="checkout-summary-items">
                ${items
        .map(
          (item) => `
                  <div class="checkout-mini-item">
                    <img src="${item.image}" alt="${escapeHtml(item.title)}" class="checkout-mini-item__img">
                    <div class="checkout-mini-item__info">
                      <p class="checkout-mini-item__title">${escapeHtml(item.title)}</p>
                      <span class="checkout-mini-item__meta">Qty ${item.qty}${item.variant ? ` &bull; ${escapeHtml(item.variant)}` : ""}</span>
                    </div>
                    <strong class="checkout-mini-item__price">&#8377;${Store.formatINR((Number(item.priceNum) || 0) * (Number(item.qty) || 1))}</strong>
                  </div>`
        )
        .join("")}
              </div>

              <div class="summary-line">
                <span>Items Subtotal</span>
                <strong>&#8377;${Store.formatINR(pricing.subtotal)}</strong>
              </div>
              <div class="summary-line">
                <span>Delivery Charges</span>
                <span>${pricing.shipping === 0 ? '<strong class="summary-free">FREE</strong>' : `&#8377;${Store.formatINR(pricing.shipping)}`}</span>
              </div>
              ${pricing.discount > 0
        ? `<div class="summary-line summary-line--offer">
                      <span>Marketplace Offer (5% Off)</span>
                      <strong>-&#8377;${Store.formatINR(pricing.discount)}</strong>
                    </div>`
        : `<div class="summary-offer-hint">Free delivery on orders above &#8377;999 &bull; 5% extra off above &#8377;5,000</div>`
      }
              <div class="summary-line summary-line--total">
                <span>Final Total</span>
                <span>&#8377;${Store.formatINR(pricing.total)}</span>
              </div>
              <a href="cart.html" class="checkout-edit-cart-link">Edit Cart Items</a>
            </aside>
          </div>
        </div>
      </section>
    `;

    const form = document.getElementById("checkoutForm");
    const paymentSelect = document.getElementById("coPaymentMethod");
    const panelUpi = document.getElementById("paymentPanelUpi");
    const panelCard = document.getElementById("paymentPanelCard");
    const panelCod = document.getElementById("paymentPanelCod");

    const syncPaymentPanels = () => {
      const selected = paymentSelect ? paymentSelect.value : "";
      if (panelUpi) panelUpi.hidden = selected !== "UPI";
      if (panelCard) panelCard.hidden = selected !== "Credit / Debit Card";
      if (panelCod) panelCod.hidden = selected !== "Cash on Delivery";
    };

    paymentSelect?.addEventListener("change", () => {
      syncPaymentPanels();
      setFieldError("coPaymentMethod", "errPaymentMethod", "");
    });

    // Format card number & expiry cleanly
    const cardNumInput = document.getElementById("coCardNumber");
    cardNumInput?.addEventListener("input", () => {
      const digits = cardNumInput.value.replace(/\D/g, "").slice(0, 16);
      cardNumInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
    });
    const cardExpInput = document.getElementById("coCardExpiry");
    cardExpInput?.addEventListener("input", () => {
      const digits = cardExpInput.value.replace(/\D/g, "").slice(0, 4);
      cardExpInput.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    });

    const setFieldError = (inputId, errId, message) => {
      const input = document.getElementById(inputId);
      const err = document.getElementById(errId);
      if (input) input.classList.toggle("is-invalid", Boolean(message));
      if (err) err.textContent = message || "";
      return !message;
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("coFullName").value.trim();
      const email = document.getElementById("coEmail").value.trim();
      const phoneRaw = document.getElementById("coPhone").value.trim();
      const phoneDigits = phoneRaw.replace(/\D/g, "");
      const pinCode = document.getElementById("coPin").value.trim();
      const address = document.getElementById("coAddress").value.trim();
      const city = document.getElementById("coCity").value.trim();
      const state = document.getElementById("coState").value.trim();
      const paymentMethod = paymentSelect ? paymentSelect.value : "";

      let valid = true;
      valid = setFieldError("coFullName", "errFullName", fullName.length >= 2 ? "" : "Please enter your full name.") && valid;
      valid = setFieldError("coEmail", "errEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Please enter a valid email address.") && valid;
      valid = setFieldError("coPhone", "errPhone", phoneDigits.length >= 10 && phoneDigits.length <= 13 ? "" : "Enter a valid 10-digit mobile number.") && valid;
      valid = setFieldError("coPin", "errPin", /^\d{6}$/.test(pinCode) ? "" : "Enter a valid 6-digit PIN code.") && valid;
      valid = setFieldError("coAddress", "errAddress", address.length >= 6 ? "" : "Please enter your street address & landmark.") && valid;
      valid = setFieldError("coCity", "errCity", city.length >= 2 ? "" : "Please enter your city.") && valid;
      valid = setFieldError("coState", "errState", state.length >= 2 ? "" : "Please enter your state.") && valid;
      valid = setFieldError("coPaymentMethod", "errPaymentMethod", paymentMethod ? "" : "Please choose a payment method.") && valid;

      if (paymentMethod === "UPI") {
        const upiId = document.getElementById("coUpiId").value.trim();
        valid = setFieldError("coUpiId", "errUpiId", /^[\w.-]+@[\w.-]+$/.test(upiId) ? "" : "Enter a valid UPI ID (e.g., name@okaxis).") && valid;
      } else if (paymentMethod === "Credit / Debit Card") {
        const cardDigits = document.getElementById("coCardNumber").value.replace(/\s+/g, "");
        const cardExpiry = document.getElementById("coCardExpiry").value.trim();
        const cardCvv = document.getElementById("coCardCvv").value.trim();
        valid = setFieldError("coCardNumber", "errCardNumber", /^\d{16}$/.test(cardDigits) ? "" : "Enter a valid 16-digit card number.") && valid;
        valid = setFieldError("coCardExpiry", "errCardExpiry", /^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry) ? "" : "Use MM/YY format.") && valid;
        valid = setFieldError("coCardCvv", "errCardCvv", /^\d{3,4}$/.test(cardCvv) ? "" : "Enter a valid 3 or 4 digit CVV.") && valid;
      }

      const feedback = document.getElementById("checkoutFormFeedback");
      if (!valid) {
        if (feedback) {
          feedback.className = "form-feedback is-error";
          feedback.textContent = "Please review the highlighted fields before placing your order.";
        }
        form.querySelector(".is-invalid")?.focus();
        return;
      }

      const order = Store.createOrder({
        customer: { fullName, email, phone: phoneRaw, address, city, state, pinCode },
        paymentMethod,
        items
      });

      window.NovaMartHeader?.syncFromStorage?.();
      window.NovaMartUI?.showToast(`Order ${order.orderId} confirmed!`);
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", `checkout.html?confirmed=${encodeURIComponent(order.orderId)}`);
      }
      renderThankYouView(mount, order);
    });

    decoratePostHeroSection();
  }

  function initTrackOrderPage() {
    const mount = document.getElementById("trackOrderPageMount");
    if (!mount) return;

    const MILESTONES = [
      { key: "placed", label: "Order Placed", desc: "Order verified and received by NOVAMART." },
      { key: "packed", label: "Packed", desc: "Quality-checked and sealed in protective packaging." },
      { key: "shipped", label: "Shipped", desc: "Dispatched from regional fulfillment hub." },
      { key: "out", label: "Out for Delivery", desc: "Courier partner is on the way to your address." },
      { key: "delivered", label: "Delivered", desc: "Handed over safely at your doorstep." }
    ];

    const params = new URLSearchParams(window.location.search);
    const recentOrders = Store.getOrders();
    const sampleOrders = Store.getSampleOrders();
    const initialOrderId = params.get("orderId") || (recentOrders[0] && recentOrders[0].orderId) || "";

    const renderTracker = (queryId, notFound = false) => {
      const order = queryId ? Store.findOrderById(queryId) : null;
      const activeStep = order ? Math.min(MILESTONES.length - 1, Math.max(0, Number(order.statusStep) || 0)) : 0;

      const recentChips = recentOrders
        .slice(0, 3)
        .map(
          (o) =>
            `<button type="button" class="track-chip${order && order.orderId === o.orderId ? " is-active" : ""}" data-track-id="${escapeHtml(o.orderId)}">${escapeHtml(o.orderId)} (Yours)</button>`
        )
        .join("");

      const sampleChips = sampleOrders
        .map(
          (o) =>
            `<button type="button" class="track-chip${order && order.orderId === o.orderId ? " is-active" : ""}" data-track-id="${escapeHtml(o.orderId)}">${escapeHtml(o.orderId)} (${escapeHtml(MILESTONES[o.statusStep]?.label || "Sample")})</button>`
        )
        .join("");

      mount.innerHTML = `
        <section class="commerce-page-section">
          <div class="inner-container">
            <div class="track-lookup-card">
              <div class="track-lookup-card__head">
                <h2>Enter Your Order ID</h2>
                <p>Check live shipment progress, estimated delivery date, and itemized order details.</p>
              </div>
              <form class="track-lookup-form" id="trackLookupForm" novalidate>
                <input
                  type="text"
                  id="trackOrderInput"
                  class="track-lookup-input"
                  value="${escapeHtml(queryId || "")}"
                  placeholder="e.g., NVM-2026-7391"
                  aria-label="Order ID"
                  required
                >
                <button type="submit" class="track-lookup-btn">Track Order</button>
              </form>
              <div class="track-chips-row">
                <span class="track-chips-label">Quick Lookup:</span>
                ${recentChips}${sampleChips}
              </div>
              ${notFound
          ? `<p class="form-feedback is-error" role="status">No order found for "<strong>${escapeHtml(queryId)}</strong>". Try one of the quick lookup IDs above.</p>`
          : ""
        }
            </div>

            ${order
          ? `
              <div class="track-result-card">
                <div class="track-result-header">
                  <div>
                    <span class="track-result-eyebrow">${order.isSample ? "Sample Shipment" : "Your Order"}</span>
                    <h2 class="track-result-id">${escapeHtml(order.orderId)}</h2>
                    <p class="track-result-meta">
                      Placed on ${new Date(order.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                      &bull; Payment: ${escapeHtml(order.paymentMethod)}
                    </p>
                  </div>
                  <div class="track-eta-box">
                    <span class="track-eta-label">Estimated Delivery</span>
                    <strong class="track-eta-date">${escapeHtml(order.estimatedDelivery)}</strong>
                    <span class="track-status-pill">${escapeHtml(MILESTONES[activeStep].label)}</span>
                  </div>
                </div>

                <ol class="track-timeline" aria-label="Order delivery milestones">
                  ${MILESTONES.map((step, idx) => {
            const stateClass =
              idx < activeStep ? "is-done" : idx === activeStep ? "is-active" : "is-upcoming";
            return `
                      <li class="track-step ${stateClass}">
                        <div class="track-step__marker" aria-hidden="true">
                          ${idx <= activeStep
                ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`
                : `<span>${idx + 1}</span>`
              }
                        </div>
                        <div class="track-step__content">
                          <h3 class="track-step__title">${escapeHtml(step.label)}</h3>
                          <p class="track-step__desc">${escapeHtml(step.desc)}</p>
                        </div>
                      </li>`;
          }).join("")}
                </ol>

                <div class="track-details-grid">
                  <div class="thankyou-panel">
                    <h3>Shipping Destination</h3>
                    <p class="track-address-name">${escapeHtml(order.customer.fullName)}</p>
                    <p class="track-address-lines">
                      ${escapeHtml(order.customer.address)}<br>
                      ${escapeHtml(order.customer.city)}, ${escapeHtml(order.customer.state)} &mdash; ${escapeHtml(order.customer.pinCode)}<br>
                      Phone: ${escapeHtml(order.customer.phone)}
                    </p>
                  </div>

                  <div class="thankyou-panel">
                    <h3>Items in This Shipment</h3>
                    <div class="thankyou-items">
                      ${order.items
            .map(
              (item) => `
                        <div class="thankyou-item">
                          <img src="${item.image}" alt="${escapeHtml(item.title)}" class="thankyou-item__img">
                          <div class="thankyou-item__info">
                            <p class="thankyou-item__title">${escapeHtml(item.title)}</p>
                            <span class="thankyou-item__meta">Qty: ${item.qty}${item.variant ? ` &bull; ${escapeHtml(item.variant)}` : ""}</span>
                          </div>
                          <span class="thankyou-item__price">&#8377;${Store.formatINR((Number(item.priceNum) || 0) * (Number(item.qty) || 1))}</span>
                        </div>`
            )
            .join("")}
                    </div>
                    <div class="summary-line summary-line--total" style="margin-top:12px;">
                      <span>Order Total</span>
                      <span>&#8377;${Store.formatINR(order.pricing.total)}</span>
                    </div>
                  </div>
                </div>

                <div class="track-footer-actions">
                  <a href="products.html" class="thankyou-btn thankyou-btn--shop">Keep Shopping</a>
                  <a href="contact.html" class="inner-hero__secondary-cta" style="color:var(--nm-navy);border-color:#c8d6ea;background:#f4f8fe;">Need Help?</a>
                </div>
              </div>`
          : `
              <div class="empty-state-box">
                <h2>Ready to track your NOVAMART package</h2>
                <p>Enter your Order ID above or pick a recent/sample order chip to view the live milestone timeline.</p>
                <a href="products.html" class="inner-hero__cta">Keep Shopping</a>
              </div>`
        }
          </div>
        </section>
      `;

      document.getElementById("trackLookupForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = document.getElementById("trackOrderInput").value.trim().toUpperCase();
        if (!val) return;
        const found = Store.findOrderById(val);
        if (found && window.history && window.history.replaceState) {
          window.history.replaceState(null, "", `track-order.html?orderId=${encodeURIComponent(found.orderId)}`);
        }
        renderTracker(val, !found);
      });

      mount.querySelectorAll(".track-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const id = chip.dataset.trackId;
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, "", `track-order.html?orderId=${encodeURIComponent(id)}`);
          }
          renderTracker(id, false);
        });
      });

      decoratePostHeroSection();
    };

    renderTracker(initialOrderId, Boolean(params.get("orderId") && !Store.findOrderById(initialOrderId)));
  }

  /* ==========================================================================
     Page Bootstrapper
     ========================================================================== */

  function bootstrapInnerPage() {
    const pageType = document.body.dataset.page || "";
    const catSlug = document.body.dataset.category || "";

    if (pageType === "category" && catSlug) {
      const cfg = Store.CATEGORY_PAGES[catSlug] || Store.CATEGORY_PAGES.all;
      const isLuxury = catSlug === "jewellery";
      renderInnerHero(cfg, {
        luxury: isLuxury,
        secondaryText: catSlug === "all" ? "View Cart" : "All Products",
        secondaryHref: catSlug === "all" ? "cart.html" : "products.html"
      });
      renderCategoryExperience(catSlug);
      initCatalogBrowser(catSlug);
      decoratePostHeroSection();
      return;
    }

    if (pageType === "product") {
      initProductDetailsPage();
      decoratePostHeroSection();
      return;
    }

    if (pageType === "cart") {
      renderInnerHero(INFO_HERO_MAP.cart);
      initCartPage();
      decoratePostHeroSection();
      return;
    }

    if (pageType === "wishlist") {
      renderInnerHero(INFO_HERO_MAP.wishlist);
      initWishlistPage();
      decoratePostHeroSection();
      return;
    }

    if (pageType === "checkout") {
      renderInnerHero(INFO_HERO_MAP.checkout);
      initCheckoutPage();
      decoratePostHeroSection();
      return;
    }

    if (pageType === "track-order") {
      renderInnerHero(INFO_HERO_MAP["track-order"]);
      initTrackOrderPage();
      decoratePostHeroSection();
      return;
    }

    if (INFO_HERO_MAP[pageType]) {
      renderInnerHero(INFO_HERO_MAP[pageType]);
      initContactForm();
      initFaqAccordion();
      initInfoScrollAnimations();
      decoratePostHeroSection();
    }
  }

  bootstrapInnerPage();
})();
