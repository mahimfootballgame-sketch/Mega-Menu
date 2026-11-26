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
    imagePosition: placement === 'homepage' && idx === 0 ? 'top' : 'center',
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
        makeSlide('checkout', 1, {
          badgeText: '7-Day Easy Return',
          mainHeading: 'Authentic Products Backed by Nationwide Warranty',
          highlightText: 'Nationwide Warranty',
          subtitle: 'Track every shipment step live from dispatch to your doorstep.',
          primaryButtonText: '',
          primaryButtonUrl: '',
          destinationUrl: '',
          desktopImageUrl: '/src/assets/images/promo_electronics_bundle_1795621230553.jpg',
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
      price: 32500,
      images: [{ url: '/src/assets/images/product_wireless_earbuds_1795621231733.jpg', alt: 'Sony headphones' }],
      ratingAverage: 4.9,
      ratingCount: 42,
      totalStock: 18,
      status: 'published',
    },
  ];

  await page.route('**/api/**', async (route) => {
    const pathname = new URL(route.request().url()).pathname;
    const method = route.request().method();
    const json = (data, status = 200) =>
      route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(data) });

    if (pathname === '/api/auth/me') {
      return json({
        user: { _id: 'admin-1', name: 'Principal Admin', email: 'admin@novara.test', role: 'super_admin', wishlist: [], savedAddresses: [] },
      });
    }
    if (pathname === '/api/public/slideshows/homepage') return json({ slideshow: slideshowsDb[0] });
    if (pathname === '/api/public/slideshows/checkout') return json({ slideshow: slideshowsDb[1] });
    if (pathname === '/api/cms/public/homepage') {
      return json({
        homepage: {
          sections: [
            { id: 'hero', label: 'Hero Campaign', enabled: true, order: 1 },
            { id: 'categories', label: 'Shop by Category', enabled: true, order: 2 },
          ],
        },
        activePromotions: [],
        storeSettings: { siteName: 'NOVARA COMMERCE', shipping: { freeShippingThreshold: 999, expressSurcharge: 80 }, paymentMethods: [{ key: 'cod', enabled: true }] },
      });
    }
    if (pathname === '/api/cms/public/banners' || (pathname === '/api/cms/admin/banners' && method === 'GET')) {
      return json({ banners: bannersDb });
    }
    if (pathname === '/api/catalog/categories') {
      return json({ categories: [{ _id: 'cat-1', name: 'Electronics', slug: 'electronics', image: { url: '/src/assets/images/promo_electronics_bundle_1795621230553.jpg' } }] });
    }
    if (pathname.startsWith('/api/catalog/products')) return json({ products: sampleProducts, total: 1 });
    if (pathname === '/api/cms/public/checkout-banner') return json({ banner: null, taxRate: 0 });
    if (pathname === '/api/payments/status') return json({ gatewayConfigured: false });
    if (pathname === '/api/cart' || pathname === '/api/cart/sync') {
      return json({
        items: [{ productId: 'prod-1', name: 'Sony WH-1000XM5 Headphones', slug: 'sony-wh-1000xm5', unitPrice: 32500, quantity: 1, imageUrl: '/src/assets/images/product_wireless_earbuds_1795621231733.jpg', availableStock: 10, codEligible: true }],
        subtotal: 32500,
        discountAmount: 0,
      });
    }
    if (pathname === '/api/orders/quote') {
      return json({ subtotal: 32500, discountAmount: 0, shippingCharge: 0, taxAmount: 0, totalAmount: 32500 });
    }
    if (pathname === '/api/cms/public/navigation') return json({ items: [] });
    if (pathname === '/api/cms/public/pages') return json({ pages: [] });
    if (pathname.startsWith('/api/marketing/public/')) return json({ advertisements: [], popups: [] });
    return json({ ok: true });
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.locator('[data-testid="page-slideshow-homepage"]').waitFor({ state: 'visible', timeout: 10000 });
  await page.screenshot({ path: '.playwright-cli/r2-homepage.png' });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(250);
  const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await page.screenshot({ path: '.playwright-cli/r2-mobile-home.png' });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/checkout', { waitUntil: 'networkidle' });
  await page.locator('[data-testid="page-slideshow-checkout"]').waitFor({ state: 'visible', timeout: 10000 });
  await page.screenshot({ path: '.playwright-cli/r2-checkout.png' });

  await page.goto('http://localhost:3000/admin/cms/banners', { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: /Banner Creator/i }).waitFor({ state: 'visible', timeout: 10000 });
  await page.screenshot({ path: '.playwright-cli/r2-banner-creator.png' });

  console.log('VERIFY_R2_RESULT', JSON.stringify({ errors, consoleErrors, mobileOverflow }));
}
