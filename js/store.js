/**
 * NOVAMART Catalog, Inner Page Configuration & Persistent Cart/Wishlist Store
 * Uses localStorage with clean empty defaults (no fabricated item counts).
 */
(function () {
  "use strict";

  const CART_KEY = "novamart_cart_v1";
  const WISHLIST_KEY = "novamart_wishlist_v1";
  const ORDERS_KEY = "novamart_orders_v1";

  const ROUTE_MAP = {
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

  const CATEGORY_PAGES = {
    all: {
      slug: "all",
      file: "products.html",
      navKey: "",
      title: "All Products",
      heroEyebrow: "COMPLETE MARKETPLACE",
      heroTitle: "Curated Finds Across Every Category",
      heroDescription:
        "Browse the full NOVAMART catalog spanning fashion, electronics, home essentials, beauty, jewellery, footwear, and daily staples.",
      ctaText: "Filter Collection",
      ctaHref: "#catalogSection",
      heroBg: "assets/images/hero-banner.jpg",
      heroVisual: "assets/images/hero-showcase.jpg",
      heroAlt: "NOVAMART curated marketplace assortment",
      layoutMode: "editorial"
    },
    fashion: {
      slug: "fashion",
      file: "fashion.html",
      navKey: "fashion",
      title: "Fashion",
      heroEyebrow: "SEASONAL APPAREL & ACCESSORIES",
      heroTitle: "Discover Your Style",
      heroDescription: "Explore the latest fashion trends and collections tailored for effortless everyday dressing.",
      ctaText: "Explore Lookbook",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/banners/promo-bg.jpg",
      heroVisual: "assets/images/categories/fashion.jpg",
      heroAlt: "Tailored outerwear and contemporary fashion silhouettes",
      layoutMode: "editorial"
    },
    "mens-fashion": {
      slug: "mens-fashion",
      file: "mens-fashion.html",
      navKey: "fashion",
      title: "Men's Fashion",
      heroEyebrow: "MENSWEAR EDIT",
      heroTitle: "Tailored Confidence for Every Setting",
      heroDescription:
        "Sharp suiting, precision timepieces, and versatile layers crafted for workdays and weekends alike.",
      ctaText: "View Menswear",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/categories/mens-fashion.jpg",
      heroVisual: "assets/images/products/watch-classic.jpg",
      heroAlt: "Men's tailored look and minimalist wristwatch",
      layoutMode: "split"
    },
    "womens-fashion": {
      slug: "womens-fashion",
      file: "womens-fashion.html",
      navKey: "fashion",
      title: "Women's Fashion",
      heroEyebrow: "WOMENSWEAR COLLECTION",
      heroTitle: "Refined Silhouettes, Effortless Poise",
      heroDescription:
        "Discover statement evening ensembles, woven resort accessories, and contemporary wardrobe staples.",
      ctaText: "Browse Edit",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/categories/womens-fashion.jpg",
      heroVisual: "assets/images/banners/promo-bg.jpg",
      heroAlt: "Women's modern wardrobe edit and statement looks",
      layoutMode: "editorial"
    },
    electronics: {
      slug: "electronics",
      file: "electronics.html",
      navKey: "electronics",
      title: "Electronics",
      heroEyebrow: "PRECISION TECH & AUDIO",
      heroTitle: "Technology Meets Lifestyle",
      heroDescription: "Explore smart devices, creator cameras, mechanical keyboards, and everyday audio technology.",
      ctaText: "Explore Devices",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/banners/deals-bg.jpg",
      heroVisual: "assets/images/categories/electronics.jpg",
      heroAlt: "Studio headphones, mirrorless camera, and minimalist electronics",
      layoutMode: "minimal"
    },
    mobiles: {
      slug: "mobiles",
      file: "mobiles-accessories.html",
      navKey: "mobiles",
      title: "Mobiles & Accessories",
      heroEyebrow: "CONNECTED ON THE GO",
      heroTitle: "Power and Clarity in Every Hand",
      heroDescription:
        "Discover true wireless earbuds, fast-charging tech bundles, protective cases, and mobile essentials.",
      ctaText: "Explore Mobile Tech",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/products/tech-bundle.jpg",
      heroVisual: "assets/images/categories/mobiles-accessories.jpg",
      heroAlt: "Mobile accessories, earbuds, and protective essentials",
      layoutMode: "split"
    },
    "home-kitchen": {
      slug: "home-kitchen",
      file: "home-kitchen.html",
      navKey: "home-kitchen",
      title: "Home & Kitchen",
      heroEyebrow: "MODERN LIVING SPACES",
      heroTitle: "Make Your Space Beautiful",
      heroDescription:
        "Discover calming architectural accents, brewing setups, and tabletop essentials that elevate daily living.",
      ctaText: "Tour Living Spaces",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/inner/story-home-interior.jpg",
      heroVisual: "assets/images/categories/home-kitchen.jpg",
      heroAlt: "Sunlit modern living space and kitchenware objects",
      layoutMode: "editorial"
    },
    beauty: {
      slug: "beauty",
      file: "beauty.html",
      navKey: "beauty",
      title: "Beauty",
      heroEyebrow: "SKINCARE & COSMETICS",
      heroTitle: "Pure Rituals, Radiant Finish",
      heroDescription:
        "Botanical cleansers, mineral colour palettes, and fine fragrances formulated for modern daily routines.",
      ctaText: "Discover Beauty",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/categories/beauty.jpg",
      heroVisual: "assets/images/products/skincare-set.jpg",
      heroAlt: "Botanical skincare formulas and luxury cosmetic vessels",
      layoutMode: "minimal"
    },
    footwear: {
      slug: "footwear",
      file: "footwear.html",
      navKey: "footwear",
      title: "Footwear",
      heroEyebrow: "PERFORMANCE & CRAFT",
      heroTitle: "Built for Every Stride",
      heroDescription:
        "Suede Chelsea boots, sculpted street high-tops, and breathable everyday trainers engineered for comfort.",
      ctaText: "Explore Footwear",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/inner/story-footwear-boots.jpg",
      heroVisual: "assets/images/categories/footwear.jpg",
      heroAlt: "Handcrafted suede boots and athletic footwear silhouettes",
      layoutMode: "editorial"
    },
    jewellery: {
      slug: "jewellery",
      file: "jewellery.html",
      navKey: "jewellery",
      title: "Jewellery",
      heroEyebrow: "FINE & DEMI-FINE CRAFT",
      heroTitle: "Elegance in Every Detail",
      heroDescription: "Discover timeless jewellery designed to catch light and mark meaningful occasions.",
      ctaText: "Enter Jewellery Atelier",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/categories/jewellery.jpg",
      heroVisual: "assets/images/inner/story-jewellery-3.jpg",
      heroAlt: "Faceted fine jewellery detail in warm studio lighting",
      layoutMode: "minimal"
    },
    grocery: {
      slug: "grocery",
      file: "grocery.html",
      navKey: "grocery",
      title: "Grocery",
      heroEyebrow: "FRESH PANTRY & ARTISAN ROASTS",
      heroTitle: "Wholesome Staples for Daily Kitchens",
      heroDescription:
        "Thoughtfully sourced single-origin brews, specialty pantry jars, and everyday household provisions.",
      ctaText: "Browse Pantry",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/categories/grocery.jpg",
      heroVisual: "assets/images/products/coffee-setup.jpg",
      heroAlt: "Fresh grocery produce and specialty pantry provisions",
      layoutMode: "standard"
    },
    "toys-baby": {
      slug: "toys-baby",
      file: "toys-baby.html",
      navKey: "toys-baby",
      title: "Toys & Baby Products",
      heroEyebrow: "NURSERY & EARLY PLAY",
      heroTitle: "Crafted for Curious Minds",
      heroDescription:
        "Heirloom natural wood playthings and gentle nursery essentials designed around safe tactile learning.",
      ctaText: "Explore Play Collection",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/categories/toys-baby.jpg",
      heroVisual: "assets/images/inner/prod-wooden-toys.jpg",
      heroAlt: "Handcrafted wooden toys and gentle baby nursery pieces",
      layoutMode: "minimal"
    },
    "sports-fitness": {
      slug: "sports-fitness",
      file: "sports-fitness.html",
      navKey: "sports-fitness",
      title: "Sports & Fitness",
      heroEyebrow: "TRAINING & RECOVERY",
      heroTitle: "Move Further Every Day",
      heroDescription:
        "Supportive training footwear, studio audio, and outdoor gear built to sustain momentum.",
      ctaText: "View Training Gear",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/categories/sports-fitness.jpg",
      heroVisual: "assets/images/products/sneakers-sport.jpg",
      heroAlt: "Training equipment, athletic footwear, and active lifestyle gear",
      layoutMode: "split"
    },
    "bags-accessories": {
      slug: "bags-accessories",
      file: "bags-accessories.html",
      navKey: "bags-accessories",
      title: "Bags & Accessories",
      heroEyebrow: "CARRY & TRAVEL EDIT",
      heroTitle: "Structured Carry for Every Journey",
      heroDescription:
        "Pebbled leather satchels, weather-resistant urban backpacks, polarized eyewear, and artisan woven totes.",
      ctaText: "Explore Carry Goods",
      ctaHref: "#experienceSection",
      heroBg: "assets/images/categories/bags-accessories.jpg",
      heroVisual: "assets/images/products/backpack-urban.jpg",
      heroAlt: "Structured bags, woven totes, and travel accessories",
      layoutMode: "editorial"
    }
  };

  const PRODUCTS = [
    {
      id: "feat-1",
      title: "Studio ANC Wireless Headphones",
      category: "electronics",
      categoryLabel: "Electronics",
      brand: "Aether Audio",
      priceNum: 6499,
      price: "6,499",
      originalNum: 9999,
      original: "9,999",
      discount: "35% OFF",
      discountNum: 35,
      rating: 4.8,
      reviews: 128,
      badge: "Best Seller",
      badgeStyle: "orange",
      inStock: true,
      variants: ["Sandstone Beige", "Matte Graphite", "Midnight Navy"],
      variantLabel: "Finish",
      description:
        "Precision acoustic drivers paired with adaptive active noise cancellation, plush memory-foam ear cushions, and 38 hours of continuous playback via USB-C.",
      specs: ["Active Noise Cancellation", "38-Hour Battery Life", "Bluetooth 5.3 Multipoint", "USB-C Fast Charge"],
      image: "assets/images/products/headphones-anc.jpg",
      gallery: [
        "assets/images/products/headphones-anc.jpg",
        "assets/images/categories/electronics.jpg",
        "assets/images/products/headphones-studio.jpg"
      ]
    },
    {
      id: "feat-2",
      title: "Minimalist Classic Wristwatch",
      category: "mens-fashion",
      extraCategories: ["fashion"],
      categoryLabel: "Men's Fashion",
      brand: "Chronos Atelier",
      priceNum: 4299,
      price: "4,299",
      originalNum: 5999,
      original: "5,999",
      discount: "28% OFF",
      discountNum: 28,
      rating: 4.7,
      reviews: 94,
      badge: "Featured",
      badgeStyle: "royal",
      inStock: true,
      variants: ["40mm Glacier White", "40mm Slate Silver", "42mm Obsidian"],
      variantLabel: "Case Size",
      description:
        "Brushed stainless steel case framing a clean matte dial beneath scratch-resistant mineral crystal and quick-release soft silicone straps.",
      specs: ["5 ATM Water Resistance", "Quick-Release Strap", "Japanese Quartz Movement", "Scratch-Resistant Mineral Glass"],
      image: "assets/images/products/watch-classic.jpg",
      gallery: [
        "assets/images/products/watch-classic.jpg",
        "assets/images/categories/mens-fashion.jpg",
        "assets/images/products/eyewear-minimal.jpg"
      ]
    },
    {
      id: "feat-3",
      title: "Artisan Woven Crossbody Bag",
      category: "bags-accessories",
      extraCategories: ["fashion", "womens-fashion"],
      categoryLabel: "Bags & Accessories",
      brand: "Solstice Craft",
      priceNum: 2799,
      price: "2,799",
      originalNum: 3999,
      original: "3,999",
      discount: "30% OFF",
      discountNum: 30,
      rating: 4.9,
      reviews: 76,
      badge: "New Arrival",
      badgeStyle: "royal",
      inStock: true,
      variants: ["Natural Rattan", "Toasted Caramel"],
      variantLabel: "Color",
      description:
        "Hand-braided natural rattan silhouette finished with cotton drawstring lining and an adjustable vegetable-tanned leather crossbody strap.",
      specs: ["Hand-Woven Natural Rattan", "Cotton Twill Interior", "Adjustable Crossbody Strap", "Magnetic Snap Closure"],
      image: "assets/images/products/handbag-tote.jpg",
      gallery: [
        "assets/images/products/handbag-tote.jpg",
        "assets/images/categories/bags-accessories.jpg",
        "assets/images/categories/womens-fashion.jpg"
      ]
    },
    {
      id: "feat-4",
      title: "Mirrorless 4K Creator Camera",
      category: "electronics",
      categoryLabel: "Electronics",
      brand: "Lumis Optics",
      priceNum: 54990,
      price: "54,990",
      originalNum: 64990,
      original: "64,990",
      discount: "15% OFF",
      discountNum: 15,
      rating: 4.9,
      reviews: 64,
      badge: "Best Seller",
      badgeStyle: "orange",
      inStock: true,
      variants: ["Body Only", "With 28-70mm Kit Lens"],
      variantLabel: "Kit",
      description:
        "Full-frame 4K mirrorless imaging system with eye-tracking autofocus, 5-axis in-body stabilization, and dual card slots for creators.",
      specs: ["4K 60fps 10-Bit Video", "5-Axis IBIS Stabilization", "Fast Hybrid Eye-AF", "Weather-Sealed Magnesium Body"],
      image: "assets/images/products/camera-mirrorless.jpg",
      gallery: [
        "assets/images/products/camera-mirrorless.jpg",
        "assets/images/categories/electronics.jpg",
        "assets/images/banners/deals-bg.jpg"
      ]
    },
    {
      id: "trend-1",
      title: "Streetwear High-Top Sneakers",
      category: "footwear",
      extraCategories: ["sports-fitness", "fashion"],
      categoryLabel: "Footwear",
      brand: "Stride Lab",
      priceNum: 3999,
      price: "3,999",
      originalNum: 5499,
      original: "5,499",
      discount: "27% OFF",
      discountNum: 27,
      rating: 4.8,
      reviews: 142,
      badge: "Trending",
      badgeStyle: "orange",
      inStock: true,
      variants: ["UK 7", "UK 8", "UK 9", "UK 10"],
      variantLabel: "Size",
      description:
        "Full-grain colour-blocked leather uppers with padded ankle collar, perforated toe box, and stitched cupsole traction.",
      specs: ["Full-Grain Leather Upper", "Cushioned EVA Midsole", "Reinforced Cupsole Stitch", "Breathable Mesh Lining"],
      image: "assets/images/products/sneakers-sport.jpg",
      gallery: [
        "assets/images/products/sneakers-sport.jpg",
        "assets/images/categories/footwear.jpg",
        "assets/images/categories/sports-fitness.jpg"
      ]
    },
    {
      id: "trend-2",
      title: "Carbon Pulse Wireless Earbuds",
      category: "mobiles",
      extraCategories: ["electronics"],
      categoryLabel: "Mobiles & Accessories",
      brand: "Aether Audio",
      priceNum: 2499,
      price: "2,499",
      originalNum: 3999,
      original: "3,999",
      discount: "38% OFF",
      discountNum: 38,
      rating: 4.6,
      reviews: 185,
      badge: "Trending",
      badgeStyle: "orange",
      inStock: true,
      variants: ["Crimson Black", "Graphite"],
      variantLabel: "Color",
      description:
        "Compact low-latency true wireless earbuds tuned for clear vocals and deep bass, packaged inside an anodized pocket charging case.",
      specs: ["30-Hour Total Case Charge", "IPX5 Sweat Resistant", "Dual-Mic Call Clarity", "Low-Latency Gaming Mode"],
      image: "assets/images/products/earbuds-pro.jpg",
      gallery: [
        "assets/images/products/earbuds-pro.jpg",
        "assets/images/categories/mobiles-accessories.jpg",
        "assets/images/products/tech-bundle.jpg"
      ]
    },
    {
      id: "trend-3",
      title: "Clubline Polarized Sunglasses",
      category: "bags-accessories",
      extraCategories: ["fashion", "mens-fashion"],
      categoryLabel: "Fashion",
      brand: "Vesper Eyewear",
      priceNum: 1599,
      price: "1,599",
      originalNum: 2299,
      original: "2,299",
      discount: "30% OFF",
      discountNum: 30,
      rating: 4.7,
      reviews: 68,
      badge: "Hot Pick",
      badgeStyle: "royal",
      inStock: true,
      variants: ["Obsidian / Smoke", "Tortoise / Amber"],
      variantLabel: "Frame",
      description:
        "Architectural browline frames with UV400 polarized gradient lenses and micro-spring hinges for balanced all-day comfort.",
      specs: ["100% UV400 Polarized Lenses", "Acetate & Alloy Browline", "Microfiber Hard Case", "Glare-Free Gradient Tint"],
      image: "assets/images/products/sunglasses-aviator.jpg",
      gallery: [
        "assets/images/products/sunglasses-aviator.jpg",
        "assets/images/products/eyewear-minimal.jpg",
        "assets/images/categories/fashion.jpg"
      ]
    },
    {
      id: "trend-4",
      title: "Nomad Urban Canvas Backpack",
      category: "bags-accessories",
      extraCategories: ["fashion", "sports-fitness"],
      categoryLabel: "Bags & Accessories",
      brand: "Northward Co.",
      priceNum: 3199,
      price: "3,199",
      originalNum: 4499,
      original: "4,499",
      discount: "29% OFF",
      discountNum: 29,
      rating: 4.8,
      reviews: 112,
      badge: "Trending",
      badgeStyle: "orange",
      inStock: true,
      variants: ["22L Charcoal", "28L Olive"],
      variantLabel: "Capacity",
      description:
        "Water-repellent waxed canvas commuter pack featuring a suspended 16-inch laptop sleeve, hidden passport pocket, and breathable back panel.",
      specs: ["16-Inch Padded Laptop Sleeve", "Weather-Resistant Canvas", "Luggage Pass-Through", "Contoured Shoulder Straps"],
      image: "assets/images/products/backpack-urban.jpg",
      gallery: [
        "assets/images/products/backpack-urban.jpg",
        "assets/images/categories/bags-accessories.jpg",
        "assets/images/products/handbag-tote.jpg"
      ]
    },
    {
      id: "trend-5",
      title: "Studio Wired In-Ear Monitors",
      category: "mobiles",
      extraCategories: ["electronics"],
      categoryLabel: "Electronics",
      brand: "Aether Audio",
      priceNum: 1299,
      price: "1,299",
      originalNum: 1999,
      original: "1,999",
      discount: "35% OFF",
      discountNum: 35,
      rating: 4.5,
      reviews: 57,
      badge: "Popular",
      badgeStyle: "navy",
      inStock: true,
      variants: ["3.5mm Gold Plug", "USB-C DAC Cable"],
      variantLabel: "Connector",
      description:
        "Detachable OFC copper braided cabling paired with dual balanced drivers for crisp studio monitoring and mobile listening.",
      specs: ["Balanced Dual Drivers", "Braided Detachable Cable", "Silicone & Foam Tip Kit", "Passive Sound Isolation"],
      image: "assets/images/products/headphones-studio.jpg",
      gallery: [
        "assets/images/products/headphones-studio.jpg",
        "assets/images/products/earbuds-pro.jpg",
        "assets/images/categories/electronics.jpg"
      ]
    },
    {
      id: "trend-6",
      title: "Gold Filigree Statement Ring",
      category: "jewellery",
      extraCategories: ["womens-fashion"],
      categoryLabel: "Jewellery",
      brand: "Aurelia Fine",
      priceNum: 3499,
      price: "3,499",
      originalNum: 4999,
      original: "4,999",
      discount: "30% OFF",
      discountNum: 30,
      rating: 4.9,
      reviews: 89,
      badge: "Trending",
      badgeStyle: "orange",
      inStock: true,
      variants: ["Ring Size 6", "Ring Size 7", "Ring Size 8"],
      variantLabel: "Size",
      description:
        "Hand-finished 18k gold-vermeil sculpted ring with open filigree relief designed for heirloom durability and effortless stacking.",
      specs: ["18k Gold Vermeil on Sterling Silver", "Hypoallergenic Nickel-Free", "Tarnish-Resistant Polish", "Presented in Linen Keepsake Box"],
      image: "assets/images/categories/jewellery.jpg",
      gallery: [
        "assets/images/categories/jewellery.jpg",
        "assets/images/inner/story-jewellery-3.jpg",
        "assets/images/banners/promo-bg.jpg"
      ]
    },
    {
      id: "arr-1",
      title: "RGB Tactile Mechanical Keyboard",
      category: "electronics",
      categoryLabel: "Electronics",
      brand: "Keycraft Works",
      priceNum: 5299,
      price: "5,299",
      originalNum: 6999,
      original: "6,999",
      discount: "24% OFF",
      discountNum: 24,
      rating: 4.8,
      reviews: 41,
      badge: "New",
      badgeStyle: "royal",
      inStock: true,
      variants: ["Tactile Brown Switch", "Linear Red Switch"],
      variantLabel: "Switch Type",
      description:
        "Hot-swappable 75% gasket-mounted mechanical keyboard featuring doubleshot PBT keycaps, per-key backlighting, and tri-mode wireless connectivity.",
      specs: ["Hot-Swappable PCB", "Gasket-Mount Dampening", "Doubleshot PBT Keycaps", "Wired + 2.4GHz + Bluetooth"],
      image: "assets/images/products/keyboard-mech.jpg",
      gallery: [
        "assets/images/products/keyboard-mech.jpg",
        "assets/images/categories/electronics.jpg",
        "assets/images/banners/deals-bg.jpg"
      ]
    },
    {
      id: "arr-2",
      title: "Botanical Clarifying Facial Cleanser",
      category: "beauty",
      categoryLabel: "Beauty",
      brand: "Verdant Lab",
      priceNum: 1199,
      price: "1,199",
      originalNum: 1499,
      original: "1,499",
      discount: "20% OFF",
      discountNum: 20,
      rating: 4.9,
      reviews: 34,
      badge: "New",
      badgeStyle: "royal",
      inStock: true,
      variants: ["120ml Tube", "240ml Value Size"],
      variantLabel: "Size",
      description:
        "pH-balanced cream-to-foam botanical cleanser formulated with chamomile, centella asiatica, and mild amino surfactants to purify without stripping.",
      specs: ["Dermatologically Tested", "Sulfate & Paraben Free", "Cruelty-Free Formula", "Recyclable Aluminium Tube"],
      image: "assets/images/products/skincare-set.jpg",
      gallery: [
        "assets/images/products/skincare-set.jpg",
        "assets/images/categories/beauty.jpg",
        "assets/images/inner/prod-perfume.jpg"
      ]
    },
    {
      id: "arr-3",
      title: "Minimalist Eyewear & Desk Kit",
      category: "home-kitchen",
      extraCategories: ["bags-accessories", "fashion"],
      categoryLabel: "Home & Lifestyle",
      brand: "Kanso Living",
      priceNum: 2199,
      price: "2,199",
      originalNum: 2999,
      original: "2,999",
      discount: "27% OFF",
      discountNum: 27,
      rating: 4.7,
      reviews: 29,
      badge: "New",
      badgeStyle: "royal",
      inStock: true,
      variants: ["Espresso Matte", "Warm Sand"],
      variantLabel: "Set Finish",
      description:
        "Blue-light acetate frames curated alongside a speckled stoneware mug and cork coaster set for serene morning desk rituals.",
      specs: ["Anti-Blue Light Lenses", "Kiln-Fired Stoneware Mug", "Natural Cork Coasters", "Gift-Ready Presentation"],
      image: "assets/images/products/eyewear-minimal.jpg",
      gallery: [
        "assets/images/products/eyewear-minimal.jpg",
        "assets/images/products/coffee-setup.jpg",
        "assets/images/categories/home-kitchen.jpg"
      ]
    },
    {
      id: "arr-4",
      title: "Crimson Eveningwear Ensemble",
      category: "womens-fashion",
      extraCategories: ["fashion"],
      categoryLabel: "Women's Fashion",
      brand: "Maison Elan",
      priceNum: 6999,
      price: "6,999",
      originalNum: 8999,
      original: "8,999",
      discount: "22% OFF",
      discountNum: 22,
      rating: 4.8,
      reviews: 19,
      badge: "New",
      badgeStyle: "royal",
      inStock: true,
      variants: ["XS", "S", "M", "L"],
      variantLabel: "Size",
      description:
        "Draped crimson georgette two-piece evening silhouette adorned with tonal hand-sewn beadwork and fluid pleated movement.",
      specs: ["Lined Breathable Georgette", "Hand-Detailed Beading", "Concealed Side Zip", "Tailored Pleated Skirt"],
      image: "assets/images/categories/womens-fashion.jpg",
      gallery: [
        "assets/images/categories/womens-fashion.jpg",
        "assets/images/banners/promo-bg.jpg",
        "assets/images/categories/fashion.jpg"
      ]
    },
    {
      id: "best-1",
      title: "Tailored Navy Executive Suit",
      category: "mens-fashion",
      extraCategories: ["fashion"],
      categoryLabel: "Men's Fashion",
      brand: "Savile Row Edit",
      priceNum: 11499,
      price: "11,499",
      originalNum: 14999,
      original: "14,999",
      discount: "23% OFF",
      discountNum: 23,
      rating: 4.9,
      reviews: 214,
      badge: "Best Seller",
      badgeStyle: "navy",
      inStock: true,
      variants: ["38 Regular", "40 Regular", "42 Regular", "44 Slim"],
      variantLabel: "Suit Size",
      description:
        "Two-piece navy worsted wool-blend blazer and tapered trouser set featuring half-canvas chest construction and horn-finish buttons.",
      specs: ["Half-Canvas Tailoring", "Breathable Wool Blend", "Interior Document Pockets", "Garment Bag Included"],
      image: "assets/images/categories/mens-fashion.jpg",
      gallery: [
        "assets/images/categories/mens-fashion.jpg",
        "assets/images/categories/fashion.jpg",
        "assets/images/products/watch-classic.jpg"
      ]
    },
    {
      id: "best-2",
      title: "Pro Palette & Brush Beauty Set",
      category: "beauty",
      categoryLabel: "Beauty",
      brand: "Atelier Shade",
      priceNum: 2899,
      price: "2,899",
      originalNum: 3799,
      original: "3,799",
      discount: "24% OFF",
      discountNum: 24,
      rating: 4.8,
      reviews: 196,
      badge: "Best Seller",
      badgeStyle: "navy",
      inStock: true,
      variants: ["Warm Neutrals", "Rose Bronze"],
      variantLabel: "Palette Edit",
      description:
        "Highly pigmented 24-shade matte and satin eyeshadow vault paired with a silk-synthetic 5-piece blending brush kit.",
      specs: ["24 Buildable Mineral Shades", "Vegan Soft-Touch Bristles", "Velvet Travel Pouch", "Long-Wear Formula"],
      image: "assets/images/categories/beauty.jpg",
      gallery: [
        "assets/images/categories/beauty.jpg",
        "assets/images/products/skincare-set.jpg",
        "assets/images/inner/prod-perfume.jpg"
      ]
    },
    {
      id: "best-3",
      title: "Flagship Mobile & Audio Bundle",
      category: "mobiles",
      extraCategories: ["electronics"],
      categoryLabel: "Mobiles & Accessories",
      brand: "NovaTech Select",
      priceNum: 4499,
      price: "4,499",
      originalNum: 5999,
      original: "5,999",
      discount: "25% OFF",
      discountNum: 25,
      rating: 4.8,
      reviews: 163,
      badge: "Best Seller",
      badgeStyle: "navy",
      inStock: true,
      variants: ["Frost Mist", "Obsidian"],
      variantLabel: "Finish",
      description:
        "Unified mobile protection bundle combining a shock-absorbing silicone case with magnetic wireless earbuds and braided charging cable.",
      specs: ["Soft-Touch Microfiber Lining", "True Wireless Pods Included", "Mag-Safe Ring Alignment", "20W USB-C Cable"],
      image: "assets/images/products/tech-bundle.jpg",
      gallery: [
        "assets/images/products/tech-bundle.jpg",
        "assets/images/categories/mobiles-accessories.jpg",
        "assets/images/products/earbuds-pro.jpg"
      ]
    },
    {
      id: "best-4",
      title: "Pebbled Leather Satchel Bag",
      category: "bags-accessories",
      extraCategories: ["fashion", "womens-fashion"],
      categoryLabel: "Bags & Accessories",
      brand: "Monarch Carry",
      priceNum: 3599,
      price: "3,599",
      originalNum: 4899,
      original: "4,899",
      discount: "27% OFF",
      discountNum: 27,
      rating: 4.9,
      reviews: 148,
      badge: "Best Seller",
      badgeStyle: "navy",
      inStock: true,
      variants: ["Stone Taupe", "Espresso"],
      variantLabel: "Leather Shade",
      description:
        "Structured twin-buckle pebbled leather satchel featuring brushed brass hardware, divided compartments, and detachable shoulder strap.",
      specs: ["Top-Grain Pebbled Leather", "Brushed Brass Buckles", "Three Organized Compartments", "Protective Dust Bag"],
      image: "assets/images/categories/bags-accessories.jpg",
      gallery: [
        "assets/images/categories/bags-accessories.jpg",
        "assets/images/products/handbag-tote.jpg",
        "assets/images/products/backpack-urban.jpg"
      ]
    },
    {
      id: "cat-foot-1",
      title: "Suede Chelsea Heritage Boots",
      category: "footwear",
      extraCategories: ["mens-fashion", "womens-fashion"],
      categoryLabel: "Footwear",
      brand: "Rydale Heritage",
      priceNum: 5499,
      price: "5,499",
      originalNum: 7499,
      original: "7,499",
      discount: "27% OFF",
      discountNum: 27,
      rating: 4.9,
      reviews: 83,
      badge: "Craft Edit",
      badgeStyle: "navy",
      inStock: true,
      variants: ["Sandstone UK 8", "Espresso UK 9", "Navy UK 10"],
      variantLabel: "Shade & Size",
      description:
        "Supple water-treated suede Chelsea boots built on a Goodyear-style stacked sole with elastic gussets and pull tabs.",
      specs: ["Treated Genuine Suede", "Cushioned Leather Footbed", "Stacked Crepe-Look Outsole", "Elasticated Side Panels"],
      image: "assets/images/inner/story-footwear-boots.jpg",
      gallery: [
        "assets/images/inner/story-footwear-boots.jpg",
        "assets/images/categories/footwear.jpg",
        "assets/images/products/sneakers-sport.jpg"
      ]
    },
    {
      id: "cat-home-1",
      title: "Precision Pour-Over Brew Bar",
      category: "home-kitchen",
      extraCategories: ["grocery"],
      categoryLabel: "Home & Kitchen",
      brand: "Kanso Living",
      priceNum: 4799,
      price: "4,799",
      originalNum: 6299,
      original: "6,299",
      discount: "24% OFF",
      discountNum: 24,
      rating: 4.8,
      reviews: 72,
      badge: "Kitchen Pick",
      badgeStyle: "royal",
      inStock: true,
      variants: ["Matte Slate Set", "Warm Ceramic Set"],
      variantLabel: "Finish",
      description:
        "Complete countertop coffee station featuring temperature-stable brewing hardware, double-walled carafe, and minimalist storage tray.",
      specs: ["304 Stainless Hardware", "Precision Flow Spout", "Heat-Safe Borosilicate Carafe", "Dishwasher-Safe Components"],
      image: "assets/images/products/coffee-setup.jpg",
      gallery: [
        "assets/images/products/coffee-setup.jpg",
        "assets/images/categories/home-kitchen.jpg",
        "assets/images/inner/story-home-interior.jpg"
      ]
    },
    {
      id: "cat-home-2",
      title: "Nordic Ceramic Dining Trio",
      category: "home-kitchen",
      categoryLabel: "Home & Kitchen",
      brand: "Kanso Living",
      priceNum: 3299,
      price: "3,299",
      originalNum: 4499,
      original: "4,499",
      discount: "27% OFF",
      discountNum: 27,
      rating: 4.7,
      reviews: 54,
      badge: "Space Edit",
      badgeStyle: "royal",
      inStock: true,
      variants: ["Oatmeal Glaze", "Slate Mist"],
      variantLabel: "Glaze",
      description:
        "Hand-glazed stoneware serving bowls, deep plates, and matte wood accents shaped for quiet modern dining rooms.",
      specs: ["Lead-Free Matte Glaze", "Microwave & Oven Safe", "Stackable Profile", "12-Piece Table Set"],
      image: "assets/images/categories/home-kitchen.jpg",
      gallery: [
        "assets/images/categories/home-kitchen.jpg",
        "assets/images/inner/story-home-interior.jpg",
        "assets/images/products/eyewear-minimal.jpg"
      ]
    },
    {
      id: "cat-jew-2",
      title: "Faceted Crystal Pendant Charm",
      category: "jewellery",
      categoryLabel: "Jewellery",
      brand: "Aurelia Fine",
      priceNum: 4899,
      price: "4,899",
      originalNum: 6499,
      original: "6,499",
      discount: "25% OFF",
      discountNum: 25,
      rating: 4.9,
      reviews: 51,
      badge: "Atelier",
      badgeStyle: "orange",
      inStock: true,
      variants: ["18-inch Snake Chain", "20-inch Snake Chain"],
      variantLabel: "Chain Length",
      description:
        "Multi-faceted bezel-set crystal orb suspended on a solid sterling silver herringbone snake chain crafted for layered evening sparkle.",
      specs: ["925 Sterling Silver Setting", "Precision Cushion-Facet Stones", "Lobster Clasp with Extender", "Polishing Cloth Included"],
      image: "assets/images/inner/story-jewellery-3.jpg",
      gallery: [
        "assets/images/inner/story-jewellery-3.jpg",
        "assets/images/categories/jewellery.jpg",
        "assets/images/banners/promo-bg.jpg"
      ]
    },
    {
      id: "cat-groc-1",
      title: "Harvest Organic Pantry Basket",
      category: "grocery",
      categoryLabel: "Grocery",
      brand: "Terra & Harvest",
      priceNum: 1499,
      price: "1,499",
      originalNum: 1899,
      original: "1,899",
      discount: "21% OFF",
      discountNum: 21,
      rating: 4.8,
      reviews: 109,
      badge: "Fresh Pick",
      badgeStyle: "orange",
      inStock: true,
      variants: ["Weekly Essentials Box", "Family Pantry Box"],
      variantLabel: "Pack",
      description:
        "Farm-fresh seasonal produce, single-estate grains, and pantry staples packed safely in breathable craft boxes.",
      specs: ["Farm-Harvested Weekly", "Zero Artificial Preservatives", "Plastic-Minimal Packaging", "Temperature-Controlled Transit"],
      image: "assets/images/categories/grocery.jpg",
      gallery: [
        "assets/images/categories/grocery.jpg",
        "assets/images/products/coffee-setup.jpg",
        "assets/images/categories/home-kitchen.jpg"
      ]
    },
    {
      id: "cat-toys-1",
      title: "Montessori Wooden Woodland Tiles",
      category: "toys-baby",
      categoryLabel: "Toys & Baby Products",
      brand: "Sprout & Birch",
      priceNum: 1799,
      price: "1,799",
      originalNum: 2399,
      original: "2,399",
      discount: "25% OFF",
      discountNum: 25,
      rating: 4.9,
      reviews: 63,
      badge: "Safe Play",
      badgeStyle: "royal",
      inStock: true,
      variants: ["8-Piece Story Set", "16-Piece Extended Set"],
      variantLabel: "Edition",
      description:
        "Sustainably harvested beechwood storytelling blocks finished with water-based organic paints for sensory play and imaginative learning.",
      specs: ["Smooth Rounded Edges", "Non-Toxic Water Finishes", "FSC Certified Timber", "Cotton Drawstring Bag"],
      image: "assets/images/inner/prod-wooden-toys.jpg",
      gallery: [
        "assets/images/inner/prod-wooden-toys.jpg",
        "assets/images/categories/toys-baby.jpg",
        "assets/images/categories/home-kitchen.jpg"
      ]
    },
    {
      id: "cat-sport-1",
      title: "AeroPro Performance Training Pack",
      category: "sports-fitness",
      extraCategories: ["footwear"],
      categoryLabel: "Sports & Fitness",
      brand: "Kinetic Athletics",
      priceNum: 3899,
      price: "3,899",
      originalNum: 5199,
      original: "5,199",
      discount: "25% OFF",
      discountNum: 25,
      rating: 4.8,
      reviews: 91,
      badge: "Active Pick",
      badgeStyle: "orange",
      inStock: true,
      variants: ["Standard Kit", "Pro Endurance Kit"],
      variantLabel: "Kit Option",
      description:
        "High-density workout mat, resistance bands, and ergonomic grip trainers paired cleanly for home circuits and gym sessions.",
      specs: ["High-Grip TPE Cushioning", "Progressive Resistance Bands", "Sweat-Resistant Carry Strap", "Compact Roll-Up Design"],
      image: "assets/images/categories/sports-fitness.jpg",
      gallery: [
        "assets/images/categories/sports-fitness.jpg",
        "assets/images/products/sneakers-sport.jpg",
        "assets/images/products/backpack-urban.jpg"
      ]
    },
    {
      id: "cat-beauty-2",
      title: "Nocturne Amethyst Eau de Parfum",
      category: "beauty",
      categoryLabel: "Beauty",
      brand: "Verdant Lab",
      priceNum: 3699,
      price: "3,699",
      originalNum: 4699,
      original: "4,699",
      discount: "21% OFF",
      discountNum: 21,
      rating: 4.7,
      reviews: 44,
      badge: "Fragrance",
      badgeStyle: "navy",
      inStock: true,
      variants: ["50ml Glass Flacon", "100ml Glass Flacon"],
      variantLabel: "Volume",
      description:
        "Warm evening fragrance opening with bergamot and crushed iris over creamy cedarwood and brushed amber notes.",
      specs: ["18% Pure Fragrance Oil", "Fine Mist Atomizer", "Sculpted Crystal Vessel", "Lasting Sillage"],
      image: "assets/images/inner/prod-perfume.jpg",
      gallery: [
        "assets/images/inner/prod-perfume.jpg",
        "assets/images/categories/beauty.jpg",
        "assets/images/products/skincare-set.jpg"
      ]
    },
    {
      id: "cat-mob-2",
      title: "Omnidesk USB-C Hub & Stand Kit",
      category: "mobiles",
      extraCategories: ["electronics"],
      categoryLabel: "Mobiles & Accessories",
      brand: "NovaTech Select",
      priceNum: 2199,
      price: "2,199",
      originalNum: 2999,
      original: "2,999",
      discount: "27% OFF",
      discountNum: 27,
      rating: 4.7,
      reviews: 52,
      badge: "Desk Tech",
      badgeStyle: "royal",
      inStock: true,
      variants: ["Space Grey", "Silver Alloy"],
      variantLabel: "Finish",
      description:
        "Precision-milled aluminium foldable stand paired with a multi-port power-delivery hub for smartphones and tablets.",
      specs: ["100W PD Pass-Through", "4K HDMI Output", "Anti-Slip Silicone Pads", "Pocket-Foldable Hinge"],
      image: "assets/images/categories/mobiles-accessories.jpg",
      gallery: [
        "assets/images/categories/mobiles-accessories.jpg",
        "assets/images/products/tech-bundle.jpg",
        "assets/images/banners/deals-bg.jpg"
      ]
    },
    {
      id: "cat-fashion-1",
      title: "Cashmere-Touch Tailored Coat",
      category: "fashion",
      extraCategories: ["womens-fashion", "mens-fashion"],
      categoryLabel: "Fashion",
      brand: "Maison Elan",
      priceNum: 7999,
      price: "7,999",
      originalNum: 10999,
      original: "10,999",
      discount: "27% OFF",
      discountNum: 27,
      rating: 4.9,
      reviews: 77,
      badge: "Editorial",
      badgeStyle: "orange",
      inStock: false,
      variants: ["S", "M", "L"],
      variantLabel: "Size",
      description:
        "Double-faced brushed wool-blend overcoat tailored with notched lapels, welt handwarmer pockets, and smooth satin lining.",
      specs: ["Brushed Wool Blend", "Smooth Twill Half-Lining", "Notched Architectural Lapel", "Seasonal Layering Fit"],
      image: "assets/images/categories/fashion.jpg",
      gallery: [
        "assets/images/categories/fashion.jpg",
        "assets/images/banners/promo-bg.jpg",
        "assets/images/categories/mens-fashion.jpg"
      ]
    }
  ];

  function safeReadJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota / private-browsing errors cleanly
    }
  }

  function formatINR(num) {
    const n = Math.max(0, Math.round(Number(num) || 0));
    return n.toLocaleString("en-IN");
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  }

  function getProductsForCategory(slug) {
    if (!slug || slug === "all") return PRODUCTS.slice();
    return PRODUCTS.filter(
      (p) =>
        p.category === slug ||
        (Array.isArray(p.extraCategories) && p.extraCategories.includes(slug))
    );
  }

  function getCart() {
    return safeReadJson(CART_KEY, []);
  }

  function saveCart(items) {
    safeWriteJson(CART_KEY, items);
    window.dispatchEvent(new CustomEvent("novamart:store-sync"));
  }

  function getCartTotalQty() {
    return getCart().reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
  }

  function addToCart(productOrId, qty = 1, variant = "") {
    const product =
      typeof productOrId === "string"
        ? getProductById(productOrId)
        : productOrId || PRODUCTS[0];
    if (!product) return getCart();

    const chosenVariant =
      variant || (Array.isArray(product.variants) && product.variants[0]) || "";
    const cart = getCart();
    const existing = cart.find(
      (item) => item.id === product.id && (item.variant || "") === chosenVariant
    );
    const amount = Math.max(1, Number.parseInt(qty, 10) || 1);

    if (existing) {
      existing.qty += amount;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        categoryLabel: product.categoryLabel || product.category || "",
        priceNum: Number(product.priceNum) || Number(String(product.price).replace(/,/g, "")) || 0,
        price: product.price || formatINR(product.priceNum),
        original: product.original || "",
        discount: product.discount || "",
        image: product.image || "",
        variant: chosenVariant,
        qty: amount
      });
    }

    saveCart(cart);
    return cart;
  }

  function updateCartQty(id, variant, deltaOrValue, absolute = false) {
    const cart = getCart();
    const idx = cart.findIndex(
      (item) => item.id === id && (item.variant || "") === (variant || "")
    );
    if (idx === -1) return cart;

    const nextQty = absolute
      ? Number.parseInt(deltaOrValue, 10) || 0
      : (cart[idx].qty || 1) + (Number.parseInt(deltaOrValue, 10) || 0);

    if (nextQty <= 0) {
      cart.splice(idx, 1);
    } else {
      cart[idx].qty = Math.min(20, nextQty);
    }

    saveCart(cart);
    return cart;
  }

  function removeFromCart(id, variant = "") {
    const cart = getCart().filter(
      (item) => !(item.id === id && (item.variant || "") === variant)
    );
    saveCart(cart);
    return cart;
  }

  function getWishlist() {
    return safeReadJson(WISHLIST_KEY, []);
  }

  function saveWishlist(items) {
    safeWriteJson(WISHLIST_KEY, items);
    window.dispatchEvent(new CustomEvent("novamart:store-sync"));
  }

  function isWishlisted(id) {
    return getWishlist().some((item) => item.id === id);
  }

  function toggleWishlist(productOrId) {
    const product =
      typeof productOrId === "string"
        ? getProductById(productOrId)
        : productOrId || PRODUCTS[0];
    if (!product) return { saved: false, items: getWishlist() };

    const list = getWishlist();
    const idx = list.findIndex((item) => item.id === product.id);
    let saved = false;

    if (idx >= 0) {
      list.splice(idx, 1);
      saved = false;
    } else {
      list.push({
        id: product.id,
        title: product.title,
        categoryLabel: product.categoryLabel || product.category || "",
        priceNum: Number(product.priceNum) || Number(String(product.price).replace(/,/g, "")) || 0,
        price: product.price || formatINR(product.priceNum),
        original: product.original || "",
        discount: product.discount || "",
        image: product.image || "",
        rating: product.rating || 4.8,
        reviews: product.reviews || 0,
        inStock: product.inStock !== false
      });
      saved = true;
    }

    saveWishlist(list);
    return { saved, items: list };
  }

  function removeFromWishlist(id) {
    const list = getWishlist().filter((item) => item.id !== id);
    saveWishlist(list);
    return list;
  }

  function clearCart() {
    saveCart([]);
    return [];
  }

  const SAMPLE_ORDERS = [
    {
      orderId: "NVM-2026-7391",
      isSample: true,
      createdAt: "2026-11-25T10:15:00+05:30",
      estimatedDelivery: "29 Nov 2026",
      statusStep: 2,
      customer: {
        fullName: "Aarav Mehta",
        email: "aarav.mehta@example.in",
        phone: "+91 98201 44512",
        address: "402, Sapphire Heights, Linking Road, Bandra West",
        city: "Mumbai",
        state: "Maharashtra",
        pinCode: "400050"
      },
      paymentMethod: "UPI",
      items: [
        {
          id: "feat-1",
          title: "Wireless ANC Headphones",
          categoryLabel: "Electronics",
          priceNum: 4999,
          image: "assets/images/products/headphones-anc.jpg",
          variant: "Midnight Plum",
          qty: 1
        },
        {
          id: "feat-4",
          title: "Urban Commuter Backpack",
          categoryLabel: "Bags & Accessories",
          priceNum: 2199,
          image: "assets/images/products/backpack-urban.jpg",
          variant: "Charcoal",
          qty: 1
        }
      ],
      pricing: {
        subtotal: 7198,
        shipping: 0,
        discount: 360,
        total: 6838
      }
    },
    {
      orderId: "NVM-2026-5104",
      isSample: true,
      createdAt: "2026-11-23T16:40:00+05:30",
      estimatedDelivery: "27 Nov 2026 (Today)",
      statusStep: 3,
      customer: {
        fullName: "Diya Sharma",
        email: "diya.sharma@example.in",
        phone: "+91 98114 77290",
        address: "18B, Green Park Extension, Near Metro Gate 2",
        city: "New Delhi",
        state: "Delhi",
        pinCode: "110016"
      },
      paymentMethod: "Credit / Debit Card",
      items: [
        {
          id: "feat-2",
          title: "Classic Chronograph Watch",
          categoryLabel: "Men's Fashion",
          priceNum: 3799,
          image: "assets/images/products/watch-classic.jpg",
          variant: "42mm Gold/Silver",
          qty: 1
        }
      ],
      pricing: {
        subtotal: 3799,
        shipping: 0,
        discount: 0,
        total: 3799
      }
    }
  ];

  function getOrders() {
    return safeReadJson(ORDERS_KEY, []);
  }

  function getSampleOrders() {
    return SAMPLE_ORDERS.slice();
  }

  function findOrderById(orderId) {
    const normalized = String(orderId || "").trim().toUpperCase();
    if (!normalized) return null;
    const localMatch = getOrders().find((o) => String(o.orderId || "").toUpperCase() === normalized);
    if (localMatch) return localMatch;
    return SAMPLE_ORDERS.find((o) => String(o.orderId || "").toUpperCase() === normalized) || null;
  }

  function generateOrderId() {
    const existing = new Set(getOrders().map((o) => o.orderId));
    let candidate = "";
    let attempts = 0;
    do {
      const num = Math.floor(1000 + Math.random() * 9000);
      candidate = `NVM-2026-${num}`;
      attempts += 1;
    } while (existing.has(candidate) && attempts < 25);
    return candidate;
  }

  function calculateOrderPricing(items) {
    const subtotal = items.reduce(
      (sum, item) => sum + (Number(item.priceNum) || 0) * (Number(item.qty) || 1),
      0
    );
    const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 79;
    const discount = subtotal >= 5000 ? Math.round(subtotal * 0.05) : 0;
    const total = Math.max(0, subtotal + shipping - discount);
    return { subtotal, shipping, discount, total };
  }

  function createOrder({ customer, paymentMethod, items }) {
    const orderItems = Array.isArray(items) && items.length ? items.map((item) => ({ ...item })) : getCart();
    const pricing = calculateOrderPricing(orderItems);
    const now = new Date();
    const estDate = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);
    const estimatedDelivery = estDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    const order = {
      orderId: generateOrderId(),
      isSample: false,
      createdAt: now.toISOString(),
      estimatedDelivery,
      statusStep: 0,
      customer: {
        fullName: String(customer?.fullName || "").trim(),
        email: String(customer?.email || "").trim(),
        phone: String(customer?.phone || "").trim(),
        address: String(customer?.address || "").trim(),
        city: String(customer?.city || "").trim(),
        state: String(customer?.state || "").trim(),
        pinCode: String(customer?.pinCode || "").trim()
      },
      paymentMethod: String(paymentMethod || "UPI"),
      items: orderItems,
      pricing
    };

    const orders = getOrders();
    orders.unshift(order);
    safeWriteJson(ORDERS_KEY, orders.slice(0, 20));
    clearCart();
    return order;
  }

  window.NovaMartStore = {
    CART_KEY,
    WISHLIST_KEY,
    ORDERS_KEY,
    ROUTE_MAP,
    CATEGORY_PAGES,
    PRODUCTS,
    formatINR,
    getProductById,
    getProductsForCategory,
    getCart,
    getCartTotalQty,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    removeFromWishlist,
    getOrders,
    getSampleOrders,
    findOrderById,
    calculateOrderPricing,
    createOrder
  };
})();
