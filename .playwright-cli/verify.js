async (page) => {
  const errors = [];
  const consoleErrors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  const makeSlide = (placement, idx, overrides = {}) => ({
    _id: `${placement}-slide-${idx + 1}`,
    internalName: `${placement} Slide ${idx + 1}`,
    badgeText: 'Big Savings, Big Happiness',
    mainHeading: 'Smart Shopping Bigger Savings!',
    highlightText: 'Bigger',
    subtitle: 'Up to 60% Off on Top Electronics, Fashion & Daily Essentials',
    description: '',
    primaryButtonText: 'Shop Now',
    primaryButtonUrl: '/shop',
    primaryButtonNewTab: false,
    secondaryButtonText: '',
    secondaryButtonUrl: '',
    secondaryButtonNewTab: false,
    destinationUrl: '/shop',
    destinationNewTab: false,
    desktopImageUrl: '/src/assets/images/hero_shopper_bags_1795621229978.jpg',
    desktopImagePublicId: '',
    mobileImageUrl: '',
    mobileImagePublicId: '',
    altText: `${placement} campaign visual`,
    imagePosition: 'center',
    horizontalAlign: 'left',
    verticalAlign: 'center',
    contentMaxWidthPx: 620,
    paddingPx: 40,
    fontFamily: 'Poppins',
    fontWeight: '700',
    headingSizePx: placement === 'checkout' ? 24 : placement === 'cart' ? 28 : 44,
    subtitleSizePx: placement === 'homepage' ? 17 : 14,
    lineHeight: 1.15,
    letterSpacingPx: 0,
    textColor: '#FFFFFF',
    highlightColor: '#A3E635',
    primaryBtnBg: '#A3E635',
    primaryBtnText: '#0F172A',
    secondaryBtnBg: '#FFFFFF',
    secondaryBtnText: '#FFFFFF',
    overlayType: 'gradient',
    overlayColor: '#052E16',
    overlayOpacity: 55,
    gradientStart: '#041E11',
    gradientEnd: '#06381C',
    gradientStartOpacity: 82,
    gradientEndOpacity: 30,
    gradientDirection: 'to right',
    blurPx: 0,
    animationEffect: 'fade',
    animationDurationMs: 600,
    animationDelayMs: 0,
    displayOrder: idx,
    status: 'published',
    isActive: true,
    startsAt: null,
    endsAt: null,
    ...overrides,
  });

  const slideshowsDb = [
    {
      _id: 'sh-homepage',
      name: 'Homepage Slideshow',
      placement: 'homepage',
      targetPage: '/',
      isActive: true,
      autoplay: false,
      infiniteLoop: true,
      pauseOnHover: true,
      animationSpeed: 'normal',
      transitionEffect: 'fade',
      transitionDurationMs: 500,
      autoplayIntervalMs: 5000,
      indicatorStyle: 'dots',
      showIndicators: true,
      showArrows: true,
      desktopHeightPx: 460,
      tabletHeightPx: 360,
      mobileHeightPx: 300,
      borderRadiusPx: 20,
      compactMode: false,
      slides: [
        makeSlide('homepage', 0),
        makeSlide('homepage', 1, {
          mainHeading: 'Upgrade Your Everyday Tech Setup',
          highlightText: 'Tech Setup',
          badgeText: 'Official Warranty Included',
          desktopImageUrl: '/src/assets/images/promo_tech_laptops_1795621230990.jpg',
          destinationUrl: '/category/electronics',
        }),
      ],
    },
    {
      _id: 'sh-cart',
      name: 'Cart Page Slideshow',
      placement: 'cart',
      targetPage: '/cart',
      isActive: true,
      autoplay: false,
      infiniteLoop: true,
      pauseOnHover: true,
      animationSpeed: 'normal',
      transitionEffect: 'fade',
      transitionDurationMs: 500,
      autoplayIntervalMs: 5000,
      indicatorStyle: 'progress',
      showIndicators: true,
      showArrows: true,
      desktopHeightPx: 215,
      tabletHeightPx: 195,
      mobileHeightPx: 180,
      borderRadiusPx: 18,
      compactMode: true,
      slides: [
        makeSlide('cart', 0, {
          badgeText: 'Complimentary Delivery',
          mainHeading: 'Unlock Free Nationwide Shipping Over ৳999',
          highlightText: 'Free Nationwide Shipping',
          subtitle: 'Add one more essential for complimentary dispatch across Bangladesh.',
          primaryButtonText: 'Explore Deals',
          primaryButtonUrl: '/deals',
          desktopImageUrl: '/src/assets/images/promo_electronics_bundle_1795621230553.jpg',
        }),
      ],
    },
    {
      _id: 'sh-wishlist',
      name: 'Wishlist Page Slideshow',
      placement: 'wishlist',
      targetPage: '/wishlist',
      isActive: true,
      autoplay: false,
      infiniteLoop: true,
      pauseOnHover: true,
      animationSpeed: 'normal',
      transitionEffect: 'fade',
      transitionDurationMs: 500,
      autoplayIntervalMs: 5000,
      indicatorStyle: 'numbers',
      showIndicators: true,
      showArrows: true,
      desktopHeightPx: 250,
      tabletHeightPx: 220,
      mobileHeightPx: 190,
      borderRadiusPx: 20,
      compactMode: true,
      slides: [
        makeSlide('wishlist', 0, {
          badgeText: 'Saved Favorites',
          mainHeading: 'My Curated Wishlist Collection',
          highlightText: 'Wishlist',
          subtitle: 'Track flash price drops and restock alerts in one place.',
          primaryButtonText: 'Explore Deals',
          primaryButtonUrl: '/deals',
          desktopImageUrl: '/src/assets/images/promo_fashion_bundle_1795621230765.jpg',
        }),
      ],
    },
    {
      _id: 'sh-checkout',
      name: 'Checkout Page Slideshow',
      placement: 'checkout',
      targetPage: '/checkout',
      isActive: true,
      autoplay: false,
      infiniteLoop: true,
      pauseOnHover: true,
      animationSpeed: 'normal',
      transitionEffect: 'fade',
      transitionDurationMs: 500,
      autoplayIntervalMs: 6500,
      indicatorStyle: 'dots',
      showIndicators: true,
      showArrows: true,
      desktopHeightPx: 170,
      tabletHeightPx: 160,
      mobileHeightPx: 150,
      borderRadiusPx: 18,
      compactMode: true,
      slides: [
        makeSlide('checkout', 0, {
          badgeText: '100% Protected Checkout',
          mainHeading: 'Verified Cash on Delivery & Instant Online Payment',
          highlightText: 'Protected Checkout',
          subtitle: 'Pay safely via Cash on Delivery, bKash, Nagad, or SSLCommerz cards.',
          primaryButtonText: '',
          primaryButtonUrl: '',
          destinationUrl: '',
          desktopImageUrl: '/src/assets/images/promo_tech_laptops_1795621230990.jpg',
        }),
      ],
    },
  ];

  const bannersDb = [
    {
      _id: 'banner-1',
      name: 'Category Spotlight Banner',
      aspectRatio: '21:9',
      customAspectWidth: 21,
      customAspectHeight: 9,
      bannerSize: 'full_width',
      position: 'below_categories',
      displayOrder: 1,
      priority: 10,
      isActive: true,
      status: 'published',
      startsAt: null,
      endsAt: null,
      badgeText: 'Fresh Drop',
      mainHeading: 'Authentic Electronics Festival',
      highlightText: 'Electronics',
      subHeading: 'Up to 50% Off on Headphones & Smartwatches',
      buttonText: 'Explore Now',
      buttonLink: '/shop',
      altText: 'Electronics promo',
      fontFamily: 'Poppins',
      fontWeight: '700',
      textAlignment: 'left',
      letterSpacingPx: 0,
      textColor: '#FFFFFF',
      highlightColor: '#A3E635',
      buttonBgColor: '#A3E635',
      buttonTextColor: '#0F172A',
      backgroundType: 'gradient',
      solidColor: '#15803D',
      gradientStart: '#06381C',
      gradientEnd: '#15803D',
      gradientDirection: '135deg',
      backgroundOpacity: 100,
      desktopImageUrl: '/src/assets/images/promo_electronics_bundle_1795621230553.jpg',
      desktopImagePublicId: '',
      mobileImageUrl: '',
      mobileImagePublicId: '',
      productSelectionMode: 'none',
      selectedProductIds: [],
      targetCategorySlugs: [],
      targetCustomPageSlugs: [],
      animationEffect: 'fade',
      animationSpeed: 'normal',
      autoPlay: true,
      loop: true,
      animationDelaySec: 3,
      bannerWidthPx: 1920,
      bannerHeightPx: 300,
      paddingPx: 32,
      borderRadiusPx: 18,
      boxShadow: true,
      overlayEnabled: true,
      overlayColor: '#052E16',
      overlayOpacity: 40,
      patternEnabled: false,
      patternType: 'dots',
      blurEnabled: false,
      blurPx: 6,
      customCss: '',
    },
  ];

  const sampleProducts = [
    {
      _id: 'prod-1',
      name: 'Sony WH-1000XM5 Wireless Headphones',
      slug: 'sony-wh-1000xm5',
      basePrice: 36000,
      salePrice: 32500,
      images: [{ url: '/src/assets/images/product_wireless_earbuds_1795621231733.jpg', alt: 'Sony headphones' }],
      ratingAverage: 4.9,
      ratingCount: 42,
      totalStock: 18,
      status: 'published',
    },
    {
      _id: 'prod-2',
      name: 'Amazfit GTR 4 AMOLED Smartwatch',
      slug: 'amazfit-gtr-4',
      basePrice: 21500,
      salePrice: 18900,
      images: [{ url: '/src/assets/images/product_smartwatch_black_1795621232296.jpg', alt: 'Amazfit smartwatch' }],
      ratingAverage: 4.8,
      ratingCount: 31,
      totalStock: 12,
      status: 'published',
    },
  ];

  const categoriesDb = [
    { _id: 'cat-1', name: 'Electronics', slug: 'electronics', image: { url: '/src/assets/images/promo_electronics_bundle_1795621230553.jpg' } },
    { _id: 'cat-2', name: 'Fashion', slug: 'fashion', image: { url: '/src/assets/images/promo_fashion_bundle_1795621230765.jpg' } },
  ];

  await page.route('**/api/**', async (route) => {
    const url = new URL(route.request().url());
    const pathname = url.pathname;
    const method = route.request().method();
    const json = (data, status = 200) =>
      route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify(data),
      });

    if (pathname === '/api/auth/me') {
      return json({
        user: {
          _id: 'admin-1',
          name: 'Principal Admin',
          email: 'admin@novara.test',
          role: 'super_admin',
          wishlist: ['prod-1'],
          savedAddresses: [],
        },
      });
    }
    if (pathname === '/api/public/slideshows/homepage' || pathname === '/api/cms/public/slideshows/homepage') {
      return json({ slideshow: slideshowsDb.find((s) => s.placement === 'homepage') });
    }
    if (pathname === '/api/public/slideshows/cart' || pathname === '/api/cms/public/slideshows/cart') {
      return json({ slideshow: slideshowsDb.find((s) => s.placement === 'cart') });
    }
    if (pathname === '/api/public/slideshows/wishlist' || pathname === '/api/cms/public/slideshows/wishlist') {
      return json({ slideshow: slideshowsDb.find((s) => s.placement === 'wishlist') });
    }
    if (pathname === '/api/public/slideshows/checkout' || pathname === '/api/cms/public/slideshows/checkout') {
      return json({ slideshow: slideshowsDb.find((s) => s.placement === 'checkout') });
    }

    if ((pathname === '/api/admin/slideshows' || pathname === '/api/cms/admin/slideshows') && method === 'GET') {
      return json({ slideshows: slideshowsDb });
    }

    const slideAddMatch = pathname.match(/^\/api(?:\/cms)?\/admin\/slideshows\/([^/]+)\/slides$/);
    if (slideAddMatch && method === 'POST') {
      const sh = slideshowsDb.find((s) => s._id === slideAddMatch[1]);
      const payload = route.request().postDataJSON();
      const created = makeSlide(sh.placement, sh.slides.length, {
        ...payload,
        _id: `slide-${Date.now()}`,
      });
      sh.slides.push(created);
      return json({ slideshow: sh, slide: created }, 201);
    }

    const shPatchMatch = pathname.match(/^\/api(?:\/cms)?\/admin\/slideshows\/([^/]+)$/);
    if (shPatchMatch && method === 'PATCH') {
      const sh = slideshowsDb.find((s) => s._id === shPatchMatch[1]);
      Object.assign(sh, route.request().postDataJSON());
      return json({ slideshow: sh });
    }

    if (pathname === '/api/cms/public/homepage') {
      return json({
        homepage: {
          trustPoints: [
            { title: 'Premium Quality', subtitle: 'Best Products', icon: 'gem' },
            { title: 'Secure Payment', subtitle: '100% Secure', icon: 'shield' },
          ],
          sections: [
            { id: 'hero', label: 'Hero Campaign', enabled: true, order: 1 },
            { id: 'categories', label: 'Shop by Category', enabled: true, order: 2 },
            { id: 'featured_products', label: 'Featured Products', enabled: true, order: 3 },
          ],
        },
        activePromotions: [],
        storeSettings: {
          siteName: 'NOVARA COMMERCE',
          shipping: { freeShippingThreshold: 999, expressSurcharge: 80 },
          paymentMethods: [{ key: 'cod', enabled: true }],
        },
      });
    }
    if (pathname === '/api/cms/public/banners') {
      return json({ banners: bannersDb });
    }
    if (pathname === '/api/cms/admin/banners' && method === 'GET') {
      return json({ banners: bannersDb });
    }
    if (pathname === '/api/cms/admin/banners' && method === 'POST') {
      const payload = route.request().postDataJSON();
      const created = { ...bannersDb[0], ...payload, _id: `banner-${Date.now()}` };
      bannersDb.push(created);
      return json({ banner: created }, 201);
    }
    if (pathname === '/api/cms/public/cart-banner' || pathname === '/api/cms/public/checkout-banner') {
      return json({ banner: null, taxRate: 0, shipping: { freeShippingThreshold: 999, expressSurcharge: 80 } });
    }
    if (pathname === '/api/cms/public/wishlist-page') {
      return json({ slides: [], sliderSettings: { autoplay: false, transitionDurationMs: 500 }, bottomPromo: null, sidebarPromo: null });
    }
    if (pathname === '/api/cms/public/advertisements') {
      return json({ advertisements: [] });
    }
    if (pathname === '/api/catalog/categories') {
      return json({ categories: categoriesDb });
    }
    if (pathname.startsWith('/api/catalog/products')) {
      return json({ products: sampleProducts, total: sampleProducts.length });
    }
    if (pathname === '/api/reviews/featured') {
      return json({ reviews: [] });
    }
    if (pathname === '/api/users/wishlist') {
      return json({ items: [sampleProducts[0]], wishlist: ['prod-1'] });
    }
    if (pathname === '/api/cart' || pathname === '/api/cart/sync') {
      return json({ items: [], subtotal: 0, discountAmount: 0 });
    }
    if (pathname === '/api/cart/recommendations') {
      return json({ products: sampleProducts });
    }
    if (pathname === '/api/payments/status') {
      return json({ gatewayConfigured: false });
    }
    if (pathname === '/api/admin/overview' || pathname.startsWith('/api/admin/')) {
      return json({ ok: true });
    }
    return json({ ok: true });
  });

  // 1. Verify Homepage at 1440x900
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.locator('[data-testid="page-slideshow-homepage"]').waitFor({ state: 'visible', timeout: 10000 });

  const homeSlideHeading1 = await page.locator('[data-testid="page-slideshow-homepage"]').innerText();
  const homeImgCount = await page.locator('[data-testid="page-slideshow-homepage"] img').count();
  const arrowMetrics = await page.evaluate(() => {
    const box = document.querySelector('[data-testid="page-slideshow-homepage"]').getBoundingClientRect();
    const prev = document.querySelector('[data-testid="page-slideshow-homepage"] button[aria-label="Previous slide"]').getBoundingClientRect();
    const next = document.querySelector('[data-testid="page-slideshow-homepage"] button[aria-label="Next slide"]').getBoundingClientRect();
    return {
      slideshowWidth: Math.round(box.width),
      slideshowHeight: Math.round(box.height),
      prevCenterDeltaY: Math.round(Math.abs((prev.top + prev.height / 2) - (box.top + box.height / 2))),
      nextCenterDeltaY: Math.round(Math.abs((next.top + next.height / 2) - (box.top + box.height / 2))),
      prevLeftEdgeDist: Math.round(prev.left - box.left),
      nextRightEdgeDist: Math.round(box.right - next.right),
    };
  });

  await page.screenshot({ path: '.playwright-cli/v1-homepage-desktop.png' });

  // Click Next slide arrow and verify slide switches cleanly
  await page.locator('[data-testid="page-slideshow-homepage"] button[aria-label="Next slide"]').click();
  await page.waitForTimeout(250);
  const homeSlideHeading2 = await page.locator('[data-testid="page-slideshow-homepage"]').innerText();

  // Check mobile overflow on homepage at 390x844
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(200);
  const mobileOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );

  // 2. Verify Cart Page Slideshow
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/cart', { waitUntil: 'networkidle' });
  await page.locator('[data-testid="page-slideshow-cart"]').waitFor({ state: 'visible', timeout: 10000 });
  const cartText = await page.locator('[data-testid="page-slideshow-cart"]').innerText();
  const cartHasProgressBar = await page.locator('[data-testid="page-slideshow-cart"] [role="tablist"]').count();
  await page.screenshot({ path: '.playwright-cli/v2-cart-desktop.png' });

  // 3. Verify Wishlist Page Slideshow
  await page.goto('http://localhost:3000/wishlist', { waitUntil: 'networkidle' });
  await page.locator('[data-testid="page-slideshow-wishlist"]').waitFor({ state: 'visible', timeout: 10000 });
  const wishlistText = await page.locator('[data-testid="page-slideshow-wishlist"]').innerText();
  await page.screenshot({ path: '.playwright-cli/v3-wishlist-desktop.png' });

  // 4. Verify Checkout Page Slideshow
  await page.goto('http://localhost:3000/checkout', { waitUntil: 'networkidle' });
  await page.locator('[data-testid="page-slideshow-checkout"]').waitFor({ state: 'visible', timeout: 10000 });
  const checkoutSlideshowRect = await page.evaluate(() => {
    const el = document.querySelector('[data-testid="page-slideshow-checkout"]');
    return el ? { height: Math.round(el.getBoundingClientRect().height), text: el.innerText } : null;
  });

  // 5. Verify Admin Slideshow Management + Slide Creator Modal
  await page.goto('http://localhost:3000/admin/cms/slideshows', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Add Slide/i }).waitFor({ state: 'visible', timeout: 10000 });
  await page.screenshot({ path: '.playwright-cli/v4-admin-slideshows.png' });

  await page.getByRole('button', { name: /Add Slide/i }).click();
  await page.locator('input[placeholder="Smart Shopping Bigger Savings!"]').fill('Eid Mega Festival Offer');
  await page.getByRole('button', { name: /Save Slide/i }).click();
  await page.waitForTimeout(300);
  const adminSlideshowText = await page.locator('body').innerText();

  // 6. Verify Admin Banner Creator route renders cleanly
  await page.goto('http://localhost:3000/admin/cms/banners', { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: /Banner Creator/i }).waitFor({ state: 'visible', timeout: 10000 });
  const bannerCreatorHeading = await page.getByRole('heading', { name: /Banner Creator/i }).innerText();

  return {
    pageErrors: errors,
    consoleErrors,
    homeSlide1Matched: homeSlideHeading1.includes('Smart Shopping'),
    homeSlide2Matched: homeSlideHeading2.includes('Upgrade Your Everyday Tech Setup'),
    homeImgCount,
    arrowMetrics,
    mobileOverflow,
    cartMatched: cartText.includes('Unlock Free Nationwide Shipping'),
    cartHasProgressBar: cartHasProgressBar > 0,
    wishlistMatched: wishlistText.includes('My Curated Wishlist'),
    checkoutSlideshowRect,
    adminSlideCreated: adminSlideshowText.includes('Eid Mega Festival Offer'),
    bannerCreatorHeading,
  };
}
