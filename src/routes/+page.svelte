<script>
  import CartDrawer from '$lib/components/CartDrawer.svelte';
  import CTAButton from '$lib/components/ui/CTAButton.svelte';
  import { cart } from '$lib/stores/cart.js';
  import {
    SITE_URL,
    SITE_NAME,
    DEFAULT_OG_IMAGE,
    DEFAULT_OG_IMAGE_WIDTH,
    DEFAULT_OG_IMAGE_HEIGHT,
    LOGO_URL,
    canonicalUrl
  } from '$lib/config/seo.js';

  const PAGE_TITLE = 'Luna Pura - Organic Moon Water | Collected Under Mt Hood Skies';
  const PAGE_DESCRIPTION = 'Organic moon water hand-collected from pristine Oregon rivers under the full moon at Mt Hood. Available at Erewhon and premium natural retailers.';
  const PAGE_URL = canonicalUrl('/');

  let cartOpen = false;
  $: cartItems = $cart;
  $: cartItemCount = cart.getItemCount(cartItems);

  const products = [
    {
      id: 'new-moon',
      name: 'New Beginnings',
      phase: 'New Moon',
      price: '$18',
      image: '/img/ourCars/newMoon.png',
      description: 'Hand-collected during the new moon for fresh starts and intention-setting. 750ml Mt Hood spring water, naturally alkaline pH 8.2.'
    },
    {
      id: 'full-moon',
      name: 'Peak Vitality',
      phase: 'Full Moon',
      price: '$22',
      image: '/img/ourCars/peakVitality.png',
      description: 'Gathered at the height of the full moon with enhanced mineral content. 750ml Mt Hood spring water, alkaline pH 8.5.'
    },
    {
      id: 'lunar-cycle',
      name: 'Complete Journey',
      phase: 'Lunar Cycle',
      price: '$68',
      image: '/img/ourCars/CompleteJourny.png',
      description: "A full month's supply featuring water hand-collected across all lunar phases. 12 bottles (750ml each), free shipping."
    }
  ];

  // Organization schema — describes the Luna Pura brand for search engines.
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    description: 'Luna Pura hand-collects organic moon water from pristine mountain springs near Mt Hood, Oregon, gathered under the full moon and bottled with intention.'
  };

  // Product list schema — mirrors the `products` array above so it can't drift out of sync.
  const productListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: `Luna Pura ${product.name}`,
        description: product.description,
        image: `${SITE_URL}${product.image}`,
        url: `${PAGE_URL}#products`,
        brand: {
          '@type': 'Brand',
          name: SITE_NAME
        },
        offers: {
          '@type': 'Offer',
          price: product.price.replace('$', ''),
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `${PAGE_URL}#products`
        }
      }
    }))
  };

  function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  }

  function scrollToStory() {
    document.getElementById('story').scrollIntoView({ behavior: 'smooth' });
  }

  function handleNewsletterSubmit(event) {
    event.preventDefault();
    const email = event.target.email.value;
    alert('🌙 Welcome to the Lunar Community! Check your email for your 15% discount code.');
    event.target.reset();
  }

  function handleAddToCart(product) {
    cart.addItem(product);
    cartOpen = true;
  }
  
  function toggleCart() {
    cartOpen = !cartOpen;
  }
</script>

<svelte:head>
  <title>{PAGE_TITLE}</title>
  <meta name="description" content={PAGE_DESCRIPTION} />
  <link rel="canonical" href={PAGE_URL} />
  <link rel="icon" href="🌙" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />

  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:title" content={PAGE_TITLE} />
  <meta property="og:description" content={PAGE_DESCRIPTION} />
  <meta property="og:url" content={PAGE_URL} />
  <meta property="og:image" content={DEFAULT_OG_IMAGE} />
  <meta property="og:image:width" content={String(DEFAULT_OG_IMAGE_WIDTH)} />
  <meta property="og:image:height" content={String(DEFAULT_OG_IMAGE_HEIGHT)} />
  <meta property="og:image:alt" content="Mason jars of Luna Pura moon water hanging under a full moon over Mt Hood, Oregon" />

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={PAGE_TITLE} />
  <meta name="twitter:description" content={PAGE_DESCRIPTION} />
  <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />

  <!-- JSON-LD -->
  {@html `<script type="application/ld+json">${JSON.stringify(organizationSchema)}</script>`}
  {@html `<script type="application/ld+json">${JSON.stringify(productListSchema)}</script>`}
</svelte:head>

<!-- Cart Drawer -->
<CartDrawer bind:isOpen={cartOpen} />

<!-- Navigation -->
<nav class="nav">
  <div class="nav-container">
    <header class="brand">
      <div class="crest" aria-hidden="true"><div class="crescent"></div></div>
      <div class="name">Luna Pura</div>
      <div class="tag">Columbia Gorge • Moon Water</div>
    </header>
    <ul class="nav-links">
      <li><a href="#products">Products</a></li>
      <li><a href="#benefits">Benefits</a></li>
      <li><a href="#story">Our Story</a></li>
      <li><a href="/faq">FAQ</a></li>
      <li><a href="/process">Process</a></li>
      <li>
        <button class="cart-button" on:click={toggleCart}>
          🛒 Cart
          {#if cartItemCount > 0}
            <span class="cart-badge">{cartItemCount}</span>
          {/if}
        </button>
      </li>
    </ul>
  </div>
</nav>

<!-- Main Content -->
<div class="main-content">
  <!-- Hero Section -->
  <section class="hero">
    <div class="hero-overlay"></div>
    
    <div class="container hero-content-wrapper">
      <div class="hero-content">
        <h1 class="hero-title">
          Gathered Under <strong>Moonlit Skies</strong> at Mt Hood
        </h1>
        <p class="hero-subtitle">
          Our collectors journey to pristine mountain rivers each full moon, hand-gathering pure spring water infused with lunar energy. Each bottle carries the essence of Oregon's sacred peaks and crystalline waters.
        </p>
        <div class="hero-cta">
          <CTAButton size="lg" variant="primary" onClick={scrollToProducts} ariaLabel="Explore our moon water collection">
            Explore Collection
          </CTAButton>
          <button class="btn-secondary" on:click={scrollToStory}>See how we source under open skies</button>
        </div>
      </div>
    </div>
  </section>

  <!-- Story Section -->
  <section class="story-section" id="story">
    <div class="container">
      <div class="story-content">
        <span class="section-badge">The Ritual</span>
        <h2 class="section-title">Ancient Practice, Pure Results</h2>
        <p class="section-description">
          Under the glow of the full moon, our dedicated collectors make a sacred pilgrimage to the pristine rivers flowing from Mt Hood. Using traditional copper vessels, they gather water at the peak lunar hour, when the moon's gravitational pull is strongest and the water's molecular structure is most receptive to energetic charging.
        </p>
      </div>
    </div>
  </section>

  <!-- Moon Cycles Section -->
  <section class="moon-cycles-section">
    <div class="container">
      <div class="moon-phases">
        <!-- New Moon -->
        <div class="moon-phase">
          <svg class="moon-svg" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="darkGlow" cx="50%" cy="50%">
                <stop offset="0%" style="stop-color:#1a1f28;stop-opacity:1" />
                <stop offset="70%" style="stop-color:#2c3828;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#0a0f14;stop-opacity:1" />
              </radialGradient>
              <filter id="darkGlow">
                <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
              </filter>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#darkGlow)" />
            <circle cx="50" cy="50" r="45" fill="#0a0f14" opacity="0.7" />
          </svg>
          <span class="phase-label">New Moon</span>
          <div class="moon-tooltip">
            <strong>New Beginnings</strong>
            <p>Set intentions, plant seeds, embrace new starts and fresh perspectives</p>
          </div>
        </div>
        
        <!-- Waxing Crescent -->
        <div class="moon-phase">
          <svg class="moon-svg" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="moonBase1" cx="40%" cy="35%">
                <stop offset="0%" style="stop-color:#faf8f3;stop-opacity:1" />
                <stop offset="50%" style="stop-color:#e8e5df;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#c9c4ba;stop-opacity:1" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#moonBase1)" />
            <!-- Craters -->
            <circle cx="60" cy="35" r="3" fill="#c9c4ba" opacity="0.6" />
            <circle cx="55" cy="55" r="2.5" fill="#b8b3a9" opacity="0.5" />
            <circle cx="70" cy="48" r="2" fill="#c9c4ba" opacity="0.6" />
            <!-- Shadow -->
            <ellipse cx="38" cy="50" rx="26" ry="45" fill="#2c3828" />
          </svg>
          <span class="phase-label">Waxing Crescent</span>
          <div class="moon-tooltip">
            <strong>Nurture Growth</strong>
            <p>Take action on intentions, build momentum, cultivate patience and trust</p>
          </div>
        </div>
        
        <!-- First Quarter -->
        <div class="moon-phase">
          <svg class="moon-svg" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="moonBase2" cx="35%" cy="35%">
                <stop offset="0%" style="stop-color:#faf8f3;stop-opacity:1" />
                <stop offset="60%" style="stop-color:#e8e5df;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#c9c4ba;stop-opacity:1" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#moonBase2)" />
            <!-- Craters -->
            <circle cx="35" cy="30" r="4" fill="#c9c4ba" opacity="0.6" />
            <circle cx="38" cy="50" r="3" fill="#b8b3a9" opacity="0.5" />
            <circle cx="42" cy="68" r="2.5" fill="#c9c4ba" opacity="0.6" />
            <circle cx="30" cy="60" r="2" fill="#b8b3a9" opacity="0.5" />
            <!-- Half shadow -->
            <path d="M 50 5 A 45 45 0 0 1 50 95 L 50 5" fill="#2c3828" />
          </svg>
          <span class="phase-label">First Quarter</span>
          <div class="moon-tooltip">
            <strong>Overcome Challenges</strong>
            <p>Face obstacles with courage, make decisions, push through resistance</p>
          </div>
        </div>
        
        <!-- Waxing Gibbous -->
        <div class="moon-phase">
          <svg class="moon-svg" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="moonBase3" cx="40%" cy="35%">
                <stop offset="0%" style="stop-color:#faf8f3;stop-opacity:1" />
                <stop offset="50%" style="stop-color:#e8e5df;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#c9c4ba;stop-opacity:1" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#moonBase3)" />
            <!-- Craters -->
            <circle cx="30" cy="32" r="3.5" fill="#c9c4ba" opacity="0.6" />
            <circle cx="25" cy="50" r="3" fill="#b8b3a9" opacity="0.5" />
            <circle cx="35" cy="65" r="2.5" fill="#c9c4ba" opacity="0.6" />
            <circle cx="45" cy="40" r="2" fill="#b8b3a9" opacity="0.5" />
            <circle cx="42" cy="72" r="2" fill="#c9c4ba" opacity="0.6" />
            <!-- Small shadow -->
            <ellipse cx="62" cy="50" rx="23" ry="45" fill="#2c3828" opacity="0.9" />
          </svg>
          <span class="phase-label">Waxing Gibbous</span>
          <div class="moon-tooltip">
            <strong>Refine & Perfect</strong>
            <p>Fine-tune your efforts, edit and adjust, prepare for culmination</p>
          </div>
        </div>
        
        <!-- Full Moon -->
        <div class="moon-phase">
          <svg class="moon-svg" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="fullMoonGlow" cx="35%" cy="30%">
                <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
                <stop offset="30%" style="stop-color:#faf8f3;stop-opacity:1" />
                <stop offset="60%" style="stop-color:#e8e5df;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#c9c4ba;stop-opacity:1" />
              </radialGradient>
              <filter id="moonGlow">
                <feGaussianBlur in="SourceGraphic" stdDeviation="0.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#fullMoonGlow)" filter="url(#moonGlow)" />
            <!-- Craters and maria -->
            <circle cx="40" cy="35" r="5" fill="#c9c4ba" opacity="0.5" />
            <circle cx="32" cy="52" r="4" fill="#b8b3a9" opacity="0.4" />
            <circle cx="60" cy="45" r="3.5" fill="#c9c4ba" opacity="0.5" />
            <circle cx="55" cy="65" r="3" fill="#b8b3a9" opacity="0.4" />
            <circle cx="45" cy="60" r="2.5" fill="#c9c4ba" opacity="0.5" />
            <circle cx="65" cy="55" r="2" fill="#b8b3a9" opacity="0.4" />
            <circle cx="38" cy="70" r="2" fill="#c9c4ba" opacity="0.5" />
            <!-- Subtle texture -->
            <ellipse cx="48" cy="48" rx="20" ry="25" fill="#e8e5df" opacity="0.15" />
          </svg>
          <span class="phase-label">Full Moon</span>
          <div class="moon-tooltip">
            <strong>Celebrate & Manifest</strong>
            <p>Peak energy, gratitude, celebrate achievements, harvest intentions</p>
          </div>
        </div>
        
        <!-- Waning Gibbous -->
        <div class="moon-phase">
          <svg class="moon-svg" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="moonBase5" cx="35%" cy="35%">
                <stop offset="0%" style="stop-color:#faf8f3;stop-opacity:1" />
                <stop offset="50%" style="stop-color:#e8e5df;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#c9c4ba;stop-opacity:1" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#moonBase5)" />
            <!-- Craters -->
            <circle cx="55" cy="30" r="3.5" fill="#c9c4ba" opacity="0.6" />
            <circle cx="65" cy="50" r="3" fill="#b8b3a9" opacity="0.5" />
            <circle cx="60" cy="68" r="2.5" fill="#c9c4ba" opacity="0.6" />
            <circle cx="72" cy="42" r="2" fill="#b8b3a9" opacity="0.5" />
            <circle cx="58" cy="55" r="2" fill="#c9c4ba" opacity="0.6" />
            <!-- Shadow on left -->
            <ellipse cx="38" cy="50" rx="23" ry="45" fill="#2c3828" opacity="0.9" />
          </svg>
          <span class="phase-label">Waning Gibbous</span>
          <div class="moon-tooltip">
            <strong>Share & Teach</strong>
            <p>Express gratitude, share wisdom, reflect on lessons learned</p>
          </div>
        </div>
        
        <!-- Last Quarter -->
        <div class="moon-phase">
          <svg class="moon-svg" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="moonBase6" cx="45%" cy="35%">
                <stop offset="0%" style="stop-color:#faf8f3;stop-opacity:1" />
                <stop offset="60%" style="stop-color:#e8e5df;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#c9c4ba;stop-opacity:1" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#moonBase6)" />
            <!-- Craters -->
            <circle cx="60" cy="32" r="4" fill="#c9c4ba" opacity="0.6" />
            <circle cx="68" cy="50" r="3" fill="#b8b3a9" opacity="0.5" />
            <circle cx="62" cy="68" r="2.5" fill="#c9c4ba" opacity="0.6" />
            <circle cx="75" cy="60" r="2" fill="#b8b3a9" opacity="0.5" />
            <!-- Half shadow on left -->
            <path d="M 50 5 A 45 45 0 0 0 50 95 L 50 5" fill="#2c3828" />
          </svg>
          <span class="phase-label">Last Quarter</span>
          <div class="moon-tooltip">
            <strong>Release & Forgive</strong>
            <p>Let go of what no longer serves, forgive, create space for new</p>
          </div>
        </div>
        
        <!-- Waning Crescent -->
        <div class="moon-phase">
          <svg class="moon-svg" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="moonBase7" cx="45%" cy="35%">
                <stop offset="0%" style="stop-color:#faf8f3;stop-opacity:1" />
                <stop offset="50%" style="stop-color:#e8e5df;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#c9c4ba;stop-opacity:1" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#moonBase7)" />
            <!-- Craters -->
            <circle cx="70" cy="35" r="3" fill="#c9c4ba" opacity="0.6" />
            <circle cx="75" cy="55" r="2.5" fill="#b8b3a9" opacity="0.5" />
            <circle cx="68" cy="48" r="2" fill="#c9c4ba" opacity="0.6" />
            <!-- Large shadow -->
            <ellipse cx="62" cy="50" rx="30" ry="45" fill="#2c3828" />
          </svg>
          <span class="phase-label">Waning Crescent</span>
          <div class="moon-tooltip">
            <strong>Rest & Restore</strong>
            <p>Surrender, meditate, prepare for renewal, embrace deep rest</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Retailers Section -->
  <!-- <section class="retailers" id="retailers">
    <div class="container">
      <p class="retailers-text">Available at Premium Wellness Retailers</p>
      <div class="retailers-logos">
        <div class="retailer-logo">Erewhon</div>
        <div class="retailer-logo">Whole Foods</div>
        <div class="retailer-logo">Sprouts</div>
        <div class="retailer-logo">Natural Grocers</div>
      </div>
    </div>
  </section> -->

  <!-- Benefits Section -->
  <section class="benefits-section" id="benefits">
    <div class="container">
      <div class="story-content">
        <span class="section-badge">Holistic Wellness</span>
        <h2 class="section-title">Lunar-Enhanced Hydration</h2>
        <p class="section-description">
          Moon water's unique properties support your body's natural rhythms and cellular health.
        </p>
      </div>

      <div class="benefits-grid">
        <div class="benefit-card">
          <div class="benefit-icon">🌊</div>
          <h3 class="benefit-title">Enhanced Absorption</h3>
          <p class="benefit-description">
            Lunar charging restructures water molecules for optimal cellular hydration and nutrient delivery.
          </p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">🌿</div>
          <h3 class="benefit-title">Natural Detox</h3>
          <p class="benefit-description">
            Supports your body's natural cleansing processes with pure, energetically-charged spring water.
          </p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">✨</div>
          <h3 class="benefit-title">Circadian Balance</h3>
          <p class="benefit-description">
            Aligns with your body's natural rhythms, promoting better sleep and metabolic function.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Products Section -->
  <section class="products-section" id="products">
    <div class="container">
      <div class="story-content">
        <span class="section-badge">Pure Collection</span>
        <h2 class="section-title">Moon Water Selection</h2>
        <p class="section-description">
          Each bottle hand-collected during optimal lunar phases for maximum energetic potency.
        </p>
      </div>

      <div class="products-grid">
        {#each products as product}
          <div class="product-card">
            <div class="product-image">
              <img src={product.image} alt="Luna Pura {product.name} moon water bottle, collected during the {product.phase}" />
            </div>
            <div class="product-info">
              <span class="product-badge">{product.phase}</span>
              <h3 class="product-name">{product.name}</h3>
              <p class="product-description">
                {#if product.id === 'new-moon'}
                  Collected during the new moon for fresh starts and intention-setting. Perfect for morning rituals and mindful hydration.
                {:else if product.id === 'full-moon'}
                  Gathered at the height of the full moon for maximum energy and vitality. Ideal for movement, creativity, and celebration.
                {:else}
                  A full month's supply featuring water from all lunar phases. Experience the complete cycle of lunar energy.
                {/if}
              </p>
              <div class="product-price">{product.price}</div>
              <ul class="product-features">
                {#if product.id === 'new-moon'}
                  <li>750ml Mt Hood spring water</li>
                  <li>Hand-collected at new moon</li>
                  <li>Glass bottle with cork seal</li>
                  <li>Naturally alkaline pH 8.2</li>
                  <li>Organic certification</li>
                {:else if product.id === 'full-moon'}
                  <li>750ml Mt Hood spring water</li>
                  <li>Peak full moon collection</li>
                  <li>Enhanced mineral content</li>
                  <li>Alkaline pH 8.5</li>
                  <li>Premium glass packaging</li>
                {:else}
                  <li>12 bottles (750ml each)</li>
                  <li>All lunar phases included</li>
                  <li>Monthly subscription available</li>
                  <li>Complimentary ritual guide</li>
                  <li>Free shipping</li>
                {/if}
              </ul>
              <button class="btn-primary" style="width: 100%;" on:click={() => handleAddToCart(product)}>Add to Cart</button>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Newsletter Section -->
  <section class="newsletter">
    <div class="newsletter-content">
      <h2>Join Our Lunar Community</h2>
      <p>
        Receive moon phase calendars, wellness tips, and exclusive access to limited collection releases. Plus, enjoy 15% off your first order.
      </p>
      <form class="newsletter-form" on:submit={handleNewsletterSubmit}>
        <input
          type="email"
          name="email"
          class="newsletter-input"
          placeholder="Enter your email"
          required
        />
        <button type="submit" class="newsletter-btn">Subscribe</button>
      </form>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <p>🌙 Luna Pura - Hand-collected moon water from the rivers of Mt Hood</p>
      <p>Organic • Sustainable • Energetically Charged</p>
    </div>
  </footer>
</div>

<style>
  :global(body) {
    font-family: "Inter", sans-serif;
    background: #fdfcfa;
    color: #3d4832;
    overflow-x: hidden;
    line-height: 1.7;
    margin: 0;
    padding: 0;
  }

  :global(h1, h2, h3, h4) {
    font-family: "Cormorant", serif;
    font-weight: 400;
    letter-spacing: -0.01em;
    color: #2c3828;
  }

  /* Animations */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes gentleFloat {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-15px);
    }
  }

  /* Navigation */
  .nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: rgba(253, 252, 250, 0.95);
    backdrop-filter: blur(10px);
    padding: 1.5rem 0;
    z-index: 1000;
    border-bottom: 1px solid rgba(139, 147, 116, 0.15);
    transition: all 0.3s ease;
  }

  .nav-container {
    max-width: 1300px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  /* Brand Header */
  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .crest {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .crescent {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    position: relative;
    background: linear-gradient(135deg, #e8e5df 0%, #c9c4ba 50%, #a8a39a 100%);
    box-shadow: 
      inset -4px -4px 8px rgba(0, 0, 0, 0.3),
      inset 2px 2px 4px rgba(255, 255, 255, 0.4),
      0 2px 8px rgba(0, 0, 0, 0.2);
    transition: all 0.4s ease;
    animation: moonPhase 8s ease-in-out infinite;
  }

  .crescent::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 50%;
    background: radial-gradient(
      circle at 30% 30%,
      rgba(255, 255, 255, 0.4) 0%,
      rgba(255, 255, 255, 0.1) 40%,
      transparent 70%
    );
  }

  .crescent::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(90deg, #2c3828 0%, transparent 50%);
    animation: moonShadow 8s ease-in-out infinite;
  }

  @keyframes moonPhase {
    0%, 100% {
      /* Crescent */
      box-shadow: 
        inset -8px -4px 8px rgba(0, 0, 0, 0.4),
        inset 2px 2px 4px rgba(255, 255, 255, 0.4),
        0 2px 8px rgba(0, 0, 0, 0.2);
    }
    25% {
      /* First Quarter (Half Moon) */
      box-shadow: 
        inset -4px 0 8px rgba(0, 0, 0, 0.3),
        inset 2px 2px 4px rgba(255, 255, 255, 0.4),
        0 2px 8px rgba(0, 0, 0, 0.2);
    }
    50% {
      /* Full Moon */
      box-shadow: 
        inset 0 0 4px rgba(0, 0, 0, 0.15),
        inset 2px 2px 6px rgba(255, 255, 255, 0.5),
        0 3px 12px rgba(255, 255, 255, 0.3);
    }
    75% {
      /* Last Quarter (Half Moon) */
      box-shadow: 
        inset 4px 0 8px rgba(0, 0, 0, 0.3),
        inset 2px 2px 4px rgba(255, 255, 255, 0.4),
        0 2px 8px rgba(0, 0, 0, 0.2);
    }
  }

  @keyframes moonShadow {
    0%, 100% {
      /* Crescent - large shadow */
      transform: translateX(0);
      opacity: 0.8;
    }
    25% {
      /* First Quarter */
      transform: translateX(-50%);
      opacity: 0.5;
    }
    50% {
      /* Full Moon - no shadow */
      transform: translateX(-100%);
      opacity: 0;
    }
    75% {
      /* Last Quarter */
      transform: translateX(-50%);
      opacity: 0.5;
    }
  }

  .brand:hover .crescent {
    transform: scale(1.15);
    box-shadow: 
      inset 0 0 4px rgba(0, 0, 0, 0.15),
      inset 2px 2px 6px rgba(255, 255, 255, 0.5),
      0 4px 16px rgba(218, 225, 203, 0.6);
    filter: brightness(1.1);
  }

  .name {
    font-family: "Cormorant", serif;
    font-size: 1.4rem;
    font-weight: 500;
    color: #5a6b47;
    letter-spacing: 0.05em;
    transition: color 0.3s ease;
    line-height: 1;
  }

  .tag {
    font-family: "Inter", sans-serif;
    font-size: 0.7rem;
    color: #8b9374;
    font-weight: 400;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border-left: 1px solid #dae1cb;
    padding-left: 0.75rem;
    line-height: 1;
  }

  .brand:hover .name {
    color: #7a8f5f;
  }

  .nav-links {
    display: flex;
    gap: 2.5rem;
    list-style: none;
  }

  .nav-links a {
    color: #6b7759;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s ease;
    position: relative;
  }

  .nav-links a::after {
    content: "";
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 1px;
    background: #8b9374;
    transition: width 0.3s ease;
  }

  .nav-links a:hover {
    color: #5a6b47;
  }

  .nav-links a:hover::after {
    width: 100%;
  }

  .cart-button {
    background: none;
    border: 2px solid #dae1cb;
    color: #5a6b47;
    padding: 0.6rem 1.2rem;
    border-radius: 50px;
    font-family: "Inter", sans-serif;
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .cart-button:hover {
    background: #dae1cb;
    transform: translateY(-2px);
  }

  .cart-badge {
    position: absolute;
    top: -8px;
    right: -8px;
    background: linear-gradient(135deg, #7a8f5f 0%, #6b7e52 100%);
    color: white;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    font-weight: 600;
  }

  /* Main content */
  .main-content {
    margin-top: 90px;
  }

  .container {
    max-width: 1300px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  /* Hero Section */
  .hero {
    min-height: 95vh;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    background: #0a0f19;
  }

  .hero-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      linear-gradient(
        135deg,
        rgba(10, 15, 25, 0.35) 0%,
        rgba(15, 20, 30, 0.25) 50%,
        rgba(10, 15, 25, 0.4) 100%
      ),
      url('/img/mt-hood-night.png') center center / cover no-repeat;
    background-attachment: fixed;
    z-index: 1;
  }

  .hero-overlay::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(
      ellipse at center,
      transparent 30%,
      rgba(0, 0, 0, 0.3) 100%
    );
  }

  .hero-content-wrapper {
    position: relative;
    z-index: 2;
    width: 100%;
  }

  .hero-content {
    max-width: 650px;
    animation: fadeInUp 1s ease;
  }

  .hero-title {
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    font-weight: 300;
    line-height: 1.2;
    margin-bottom: 1.5rem;
    color: #fefaf3;
    text-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
  }

  .hero-title strong {
    font-weight: 600;
    color: #dae1cb;
  }

  .hero-subtitle {
    font-size: 1.1rem;
    color: #c8d4b5;
    line-height: 1.8;
    margin-bottom: 3rem;
    font-weight: 300;
    text-shadow: 0 1px 10px rgba(0, 0, 0, 0.3);
  }

  .hero-cta {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .btn-primary {
    padding: 1.1rem 2.8rem;
    background: linear-gradient(135deg, #7a8f5f 0%, #6b7e52 100%);
    color: white;
    border: none;
    border-radius: 50px;
    font-family: "Inter", sans-serif;
    font-size: 0.95rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.4s ease;
    text-decoration: none;
    display: inline-block;
    box-shadow: 0 4px 20px rgba(122, 143, 95, 0.4);
  }

  .btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(122, 143, 95, 0.5);
    background: linear-gradient(135deg, #8b9f6f 0%, #7a8f5f 100%);
  }

  .btn-secondary {
    padding: 1.1rem 2.8rem;
    background: rgba(255, 255, 255, 0.05);
    color: #dae1cb;
    border: 2px solid rgba(218, 225, 203, 0.3);
    backdrop-filter: blur(10px);
    border-radius: 50px;
    font-family: "Inter", sans-serif;
    font-size: 0.95rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.4s ease;
    text-decoration: none;
    display: inline-block;
  }

  .btn-secondary:hover {
    border-color: rgba(218, 225, 203, 0.6);
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-3px);
  }

  /* Story Section */
  .story-section {
    padding: 8rem 0;
    background: linear-gradient(180deg, #fdfcfa 0%, #f5f3f0 100%);
  }

  .story-content {
    max-width: 900px;
    margin: 0 auto;
    text-align: center;
  }

  .section-badge {
    display: inline-block;
    padding: 0.5rem 1.5rem;
    background: linear-gradient(135deg, #dae1cb 0%, #c8d4b5 100%);
    color: #5a6b47;
    border-radius: 50px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    margin-bottom: 2rem;
  }

  .section-title {
    font-size: clamp(2.5rem, 4vw, 3.5rem);
    font-weight: 300;
    line-height: 1.3;
    margin-bottom: 2rem;
    color: #2c3828;
  }

  .section-description {
    font-size: 1.15rem;
    color: #6b7759;
    line-height: 1.9;
    font-weight: 300;
  }

  /* Moon Cycles Section */
  .moon-cycles-section {
    padding: 6rem 0;
    background: transparent;
  }

  .moon-phases {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1.5rem;
    max-width: 100%;
    margin: 0 auto;
    padding: 3rem 2rem;
    overflow-x: auto;
    overflow-y: visible;
    flex-wrap: nowrap;
  }

  .moon-phase {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    flex-shrink: 0;
    min-width: 120px;
    opacity: 0;
    animation: fadeInScale 0.6s ease forwards;
    animation-delay: calc(var(--index, 0) * 0.1s);
  }

  .moon-phase:nth-child(1) { animation-delay: 0.1s; }
  .moon-phase:nth-child(2) { animation-delay: 0.2s; }
  .moon-phase:nth-child(3) { animation-delay: 0.3s; }
  .moon-phase:nth-child(4) { animation-delay: 0.4s; }
  .moon-phase:nth-child(5) { animation-delay: 0.5s; }
  .moon-phase:nth-child(6) { animation-delay: 0.6s; }
  .moon-phase:nth-child(7) { animation-delay: 0.7s; }
  .moon-phase:nth-child(8) { animation-delay: 0.8s; }

  @keyframes fadeInScale {
    from {
      opacity: 0;
      transform: scale(0.8) translateY(20px);
    }
    to {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }

  .moon-svg {
    width: 120px;
    height: 120px;
    flex-shrink: 0;
    filter: 
      drop-shadow(0 6px 20px rgba(0, 0, 0, 0.25))
      drop-shadow(0 0 40px rgba(232, 229, 223, 0.2));
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
  }

  .moon-svg circle,
  .moon-svg ellipse,
  .moon-svg path {
    transition: all 0.5s ease;
  }

  /* Enhanced crater details */
  .moon-svg circle[fill="#e8e5df"] {
    filter: url(#moonTexture);
  }

  .moon-phase:hover .moon-svg {
    transform: scale(1.2) translateY(-10px) rotate(5deg);
    filter: 
      drop-shadow(0 12px 35px rgba(122, 143, 95, 0.4))
      drop-shadow(0 0 60px rgba(245, 242, 236, 0.6));
  }

  .moon-phase:hover .moon-svg circle[fill="#e8e5df"],
  .moon-phase:hover .moon-svg circle[fill="url(#fullMoonGlow)"] {
    filter: brightness(1.15) url(#moonTexture);
  }

  /* Gentle rotation + glow animation for full moon */
  .moon-phase:nth-child(5) .moon-svg {
    animation: gentleSpin 25s linear infinite, moonGlow 4s ease-in-out infinite;
  }

  @keyframes gentleSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @keyframes moonGlow {
    0%, 100% {
      filter: 
        drop-shadow(0 6px 20px rgba(0, 0, 0, 0.25))
        drop-shadow(0 0 40px rgba(245, 242, 236, 0.3));
    }
    50% {
      filter: 
        drop-shadow(0 6px 20px rgba(0, 0, 0, 0.25))
        drop-shadow(0 0 60px rgba(245, 242, 236, 0.6));
    }
  }

  /* Subtle pulse for new moon */
  .moon-phase:nth-child(1) .moon-svg {
    animation: subtlePulse 6s ease-in-out infinite;
  }

  @keyframes subtlePulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.85; }
  }

  .phase-label {
    font-family: "Inter", sans-serif;
    font-size: 0.85rem;
    font-weight: 500;
    color: #6b7759;
    text-align: center;
    letter-spacing: 0.05em;
    transition: color 0.3s ease;
  }

  .moon-phase:hover .phase-label {
    color: #5a6b47;
  }

  /* Moon Tooltips */
  .moon-tooltip {
    position: absolute;
    bottom: -120px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(10px);
    padding: 1rem 1.25rem;
    border-radius: 12px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    min-width: 220px;
    opacity: 0;
    pointer-events: none;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 100;
    border: 1px solid rgba(218, 225, 203, 0.3);
  }

  .moon-tooltip::before {
    content: "";
    position: absolute;
    top: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 8px solid rgba(255, 255, 255, 0.98);
  }

  .moon-phase:hover .moon-tooltip {
    opacity: 1;
    bottom: -130px;
    pointer-events: auto;
  }

  .moon-tooltip strong {
    display: block;
    font-family: "Cormorant", serif;
    font-size: 1.1rem;
    font-weight: 600;
    color: #5a6b47;
    margin-bottom: 0.5rem;
  }

  .moon-tooltip p {
    font-size: 0.85rem;
    color: #6b7759;
    line-height: 1.5;
    margin: 0;
  }

  /* Benefits Section */
  .benefits-section {
    padding: 8rem 0;
    background: #fdfcfa;
  }

  .benefits-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 3rem;
    margin-top: 4rem;
  }

  .benefit-card {
    text-align: center;
    padding: 3rem 2rem;
    background: linear-gradient(135deg, #f5f3f0 0%, #ebe8e3 100%);
    border-radius: 20px;
    transition: all 0.4s ease;
  }

  .benefit-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(122, 143, 95, 0.15);
  }

  .benefit-icon {
    width: 70px;
    height: 70px;
    background: linear-gradient(135deg, #dae1cb 0%, #c8d4b5 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    margin: 0 auto 1.5rem;
    box-shadow: 0 8px 20px rgba(122, 143, 95, 0.2);
  }

  .benefit-title {
    font-size: 1.4rem;
    font-weight: 500;
    margin-bottom: 1rem;
    color: #2c3828;
  }

  .benefit-description {
    color: #6b7759;
    line-height: 1.8;
    font-size: 0.95rem;
  }

  /* Products Section */
  .products-section {
    padding: 8rem 0;
    background: linear-gradient(180deg, #f5f3f0 0%, #fdfcfa 100%);
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 3rem;
    margin-top: 4rem;
  }

  .product-card {
    background: white;
    border-radius: 25px;
    overflow: hidden;
    transition: all 0.4s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  }

  .product-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 50px rgba(122, 143, 95, 0.2);
  }

  .product-image {
    width: 100%;
    height: 350px;
    background: linear-gradient(135deg, #e8eee0 0%, #dae1cb 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    transition: all 0.5s ease;
    padding-bottom: 2rem;
  }

  .product-image img {
    width: 85%;
    height: 85%;
    object-fit: contain;
    position: relative;
    z-index: 1;
    transition: all 0.6s ease;
    filter: brightness(1) contrast(1);
  }

  .product-card:hover .product-image {
    background: linear-gradient(135deg, #f0f5e8 0%, #e8eee0 100%);
  }

  .product-card:hover .product-image img {
    transform: scale(1.05);
    filter: brightness(1.15) contrast(1.1);
  }

  .product-image::before {
    content: "";
    position: absolute;
    bottom: -120px;
    left: 50%;
    transform: translateX(-50%);
    width: 120px;
    height: 120px;
    background: radial-gradient(
      circle,
      #fef9f3 0%,
      #f5f0e8 20%,
      #e8e3d8 40%,
      #d4cfc4 60%,
      rgba(212, 207, 196, 0.8) 80%,
      transparent 100%
    );
    border-radius: 50%;
    z-index: 0;
    transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0;
    box-shadow: 
      0 0 30px rgba(254, 249, 243, 0.6),
      0 0 60px rgba(254, 249, 243, 0.4),
      inset -8px -8px 16px rgba(0, 0, 0, 0.1),
      inset 4px 4px 12px rgba(255, 255, 255, 0.8);
  }

  .product-card:hover .product-image::before {
    bottom: 20px;
    opacity: 1;
    box-shadow: 
      0 0 40px rgba(254, 249, 243, 0.8),
      0 0 80px rgba(254, 249, 243, 0.5),
      0 20px 60px rgba(218, 225, 203, 0.3),
      inset -8px -8px 16px rgba(0, 0, 0, 0.15),
      inset 4px 4px 12px rgba(255, 255, 255, 0.9);
  }

  .product-image::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at center, transparent 30%, rgba(218, 225, 203, 0.2) 100%);
    opacity: 0;
    transition: opacity 0.5s ease;
    z-index: 2;
    pointer-events: none;
  }

  .product-card:hover .product-image::after {
    opacity: 1;
  }

  @keyframes moonlightPulse {
    0%, 100% {
      transform: scale(1) translateY(0);
      opacity: 1;
    }
    50% {
      transform: scale(1.2) translateY(-20px);
      opacity: 0.8;
    }
  }

  .product-info {
    padding: 2.5rem;
  }

  .product-badge {
    display: inline-block;
    padding: 0.4rem 1rem;
    background: linear-gradient(135deg, #dae1cb 0%, #c8d4b5 100%);
    color: #5a6b47;
    border-radius: 50px;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 1.5rem;
  }

  .product-name {
    font-size: 1.8rem;
    font-weight: 500;
    color: #2c3828;
    margin-bottom: 1rem;
  }

  .product-description {
    color: #6b7759;
    line-height: 1.8;
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
  }

  .product-price {
    font-size: 2.2rem;
    font-weight: 600;
    color: #5a6b47;
    margin-bottom: 1.5rem;
  }

  .product-features {
    list-style: none;
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid #ebe8e3;
  }

  .product-features li {
    padding: 0.6rem 0;
    color: #6b7759;
    font-size: 0.9rem;
  }

  .product-features li::before {
    content: "✓";
    color: #7a8f5f;
    font-weight: bold;
    margin-right: 0.75rem;
  }

  /* Newsletter Section */
  .newsletter {
    padding: 6rem 0;
    background: linear-gradient(135deg, #7a8f5f 0%, #6b7e52 100%);
    color: white;
    position: relative;
    overflow: hidden;
  }

  .newsletter::before {
    content: "";
    position: absolute;
    top: -50%;
    right: -10%;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    border-radius: 50%;
  }

  .newsletter-content {
    max-width: 700px;
    margin: 0 auto;
    text-align: center;
    position: relative;
    z-index: 1;
  }

  .newsletter h2 {
    font-size: 2.5rem;
    font-weight: 400;
    margin-bottom: 1rem;
    color: white;
  }

  .newsletter p {
    font-size: 1.1rem;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 2.5rem;
    line-height: 1.8;
  }

  .newsletter-form {
    display: flex;
    gap: 1rem;
    max-width: 550px;
    margin: 0 auto;
    flex-wrap: wrap;
  }

  .newsletter-input {
    flex: 1;
    min-width: 280px;
    padding: 1.2rem 1.8rem;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 50px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    color: white;
    font-family: "Inter", sans-serif;
    font-size: 1rem;
    outline: none;
    transition: all 0.3s ease;
  }

  .newsletter-input::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }

  .newsletter-input:focus {
    border-color: rgba(255, 255, 255, 0.6);
    background: rgba(255, 255, 255, 0.15);
  }

  .newsletter-btn {
    padding: 1.2rem 2.8rem;
    background: white;
    color: #5a6b47;
    border: none;
    border-radius: 50px;
    font-family: "Inter", sans-serif;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .newsletter-btn:hover {
    background: #fdfcfa;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  }

  /* Footer */
  .footer {
    padding: 3rem 0;
    background: #f5f3f0;
    text-align: center;
    color: #8b9374;
    font-size: 0.9rem;
    border-top: 1px solid rgba(139, 147, 116, 0.15);
  }

  .footer p {
    margin: 0.5rem 0;
  }

  /* Responsive */
  @media (max-width: 1024px) {
    .hero {
      min-height: 80vh;
    }

    .nav-links {
      gap: 1.5rem;
    }
  }

  @media (max-width: 768px) {
    .container {
      padding: 0 1rem;
    }

    .nav-container {
      padding: 0 1rem;
    }

    .brand {
      flex-shrink: 0;
    }

    .tag {
      display: none;
    }

    .nav-links {
      display: none;
    }

    .benefits-grid,
    .products-grid {
      grid-template-columns: 1fr;
    }

    .newsletter-form {
      flex-direction: column;
    }

    .newsletter-input {
      min-width: 100%;
    }

    .hero-title {
      font-size: 2.5rem;
    }
  }
</style>
