<script>
  import { onMount } from 'svelte';
  import CTAButton from '$lib/components/ui/CTAButton.svelte';
  import {
    SITE_NAME,
    DEFAULT_OG_IMAGE,
    DEFAULT_OG_IMAGE_WIDTH,
    DEFAULT_OG_IMAGE_HEIGHT,
    canonicalUrl
  } from '$lib/config/seo.js';

  const PAGE_TITLE = 'Luna Pura – How We Harvest Moon Water | Hand-Collected Under Full Moon';
  const PAGE_DESCRIPTION = 'Explore how Luna Pura moon water is hand-collected beneath the full moon and infused with pure intention in the Oregon Mountains.';
  const PAGE_URL = canonicalUrl('/process');

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Process', item: PAGE_URL }
    ]
  };

  let scrollY = 0;
  let activePhase = 'new';
  let currentIntentionCard = 0;
  
  const moonPhases = [
    { id: 'new', icon: '🌑', name: 'New Moon', description: 'Water rests, absorbing silence' },
    { id: 'waxing', icon: '🌒', name: 'Waxing Crescent', description: 'Energy Rises' },
    { id: 'first', icon: '🌓', name: 'First Quarter', description: 'Building momentum' },
    { id: 'gibbous', icon: '🌔', name: 'Waxing Gibbous', description: 'Energy builds; we filter and re-tune' },
    { id: 'full', icon: '🌕', name: 'Full Moon', description: 'Harvest & infuse with intention' },
    { id: 'waning-gibbous', icon: '🌖', name: 'Waning Gibbous', description: 'Manifestation complete' },
    { id: 'last', icon: '🌗', name: 'Last Quarter', description: 'Release begins' },
    { id: 'waning', icon: '🌘', name: 'Waning Crescent', description: 'Bottles sealed and stored beneath starlight' }
  ];
  
  const intentionCards = [
    { step: 1, title: 'Breathe Deeply', description: 'Take three slow breaths and center yourself in this moment.' },
    { step: 2, title: 'Hold & Focus', description: 'Hold the bottle and name what you seek — clarity, peace, or renewal.' },
    { step: 3, title: 'Visualize', description: 'Imagine moonlight flowing through you, illuminating every cell.' },
    { step: 4, title: 'Seal with a Sip', description: 'Drink mindfully, sealing that energy within you.' }
  ];
  
  function nextIntentionCard() {
    if (currentIntentionCard < intentionCards.length - 1) {
      currentIntentionCard++;
      if (currentIntentionCard === intentionCards.length - 1) {
        playCompletionChime();
      }
    }
  }
  
  function prevIntentionCard() {
    if (currentIntentionCard > 0) {
      currentIntentionCard--;
    }
  }
  
  function playCompletionChime() {
    // Subtle chime effect (visual feedback)
    const cards = document.querySelector('.intention-cards');
    if (cards) {
      cards.classList.add('completed');
      setTimeout(() => cards.classList.remove('completed'), 1000);
    }
  }
  
  onMount(() => {
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });
</script>

<svelte:head>
  <title>{PAGE_TITLE}</title>
  <meta name="description" content={PAGE_DESCRIPTION} />
  <link rel="canonical" href={PAGE_URL} />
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
  {@html `<script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>`}
</svelte:head>

<!-- Navigation -->
<nav class="nav">
  <div class="nav-container">
    <a href="/" class="brand">
      <div class="crest" aria-hidden="true"><div class="crescent"></div></div>
      <div class="name">Luna Pura</div>
      <div class="tag">Columbia Gorge • Moon Water</div>
    </a>
    <ul class="nav-links">
      <li><a href="/#products">Products</a></li>
      <li><a href="/#benefits">Benefits</a></li>
      <li><a href="/#story">Our Story</a></li>
      <li><a href="/faq">FAQ</a></li>
      <li><a href="/process">Process</a></li>
      <li><a href="/">Home</a></li>
    </ul>
  </div>
</nav>

<div class="main-content">
  <!-- Hero Section: Where Water Meets Light -->
  <section class="hero-process">
    <div class="moon-background">
      <div class="moon-orb" style="transform: rotate({scrollY * 0.05}deg)"></div>
      <div class="stars-parallax" style="transform: translateY({scrollY * 0.3}px)"></div>
    </div>
    
    <div class="container hero-content">
      <div class="hero-badge">Where Water Meets Light</div>
      <h1 class="hero-title">How We Harvest the <strong>Moon's Light</strong></h1>
      <p class="hero-subtitle">
        Every drop of Luna Pura begins beneath the full moon — charged with intention and gathered by hand in the Oregon Mountains.
      </p>
      <div class="hero-body">
        <p>At Luna Pura, water isn't bottled — it's <em>invited</em>.</p>
        <p>Our team hikes into the Cascades under the glow of a full moon, where the air is still and clean enough to hear your own breath. There, spring water is collected in glass vessels and left to bathe in lunar light — untouched, unhurried, and alive with possibility.</p>
      </div>
      
      <div class="scroll-indicator">
        <div class="crescent-icon">🌙</div>
        <span>Scroll to explore</span>
      </div>
    </div>
  </section>

  <!-- Section 1: The Collection Ritual -->
  <section class="ritual-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Gathered Under the <strong>Full Moon</strong></h2>
      </div>
      
      <div class="ritual-content">
        <p class="ritual-intro">
          Each harvest begins with silence. Our collectors align their timing with the lunar calendar, gathering pure mountain spring water when the moon's energy peaks.
        </p>
        <p>
          The jars rest in open air — surrounded by pine, quartz, and night sky. The full moon reflects on the surface, transferring its quiet radiance molecule by molecule.
        </p>
        <p class="ritual-result">
          The result? <strong>Water that feels awake.</strong>
        </p>
      </div>
      
      <div class="moon-phases-grid">
        {#each moonPhases.slice(0, 4) as phase}
          <div class="phase-card" on:mouseenter={() => activePhase = phase.id}>
            <div class="phase-icon">{phase.icon}</div>
            <h3 class="phase-name">{phase.name}</h3>
            <p class="phase-description">{phase.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Section 2: Purification & Energy Infusion -->
  <section class="purification-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Purified by Nature, <strong>Perfected by Light</strong></h2>
      </div>
      
      <div class="purification-grid">
        <div class="purification-content">
          <p>
            After its night beneath the moon, every batch flows through a triple-stage glass-and-quartz filtration system designed to preserve natural minerals while clarifying energy.
          </p>
          <p>
            No plastics, no haste, no industrial noise — only gravity, glass, and stillness.
          </p>
          <p>
            We then infuse the water with trace vibrations of selenite, amethyst, and sound frequencies calibrated to <strong>528 Hz</strong> — the tone of renewal.
          </p>
          <p class="tagline">
            <em>Science meets ritual; purity meets purpose.</em>
          </p>
        </div>
        
        <div class="purification-visual">
          <div class="water-pour">
            <div class="water-stream"></div>
            <div class="light-particles"></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 3: Setting Intentions -->
  <section class="intentions-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">The Final Infusion: <strong>Yours</strong></h2>
      </div>
      
      <div class="intentions-intro">
        <p>Luna Pura is more than hydration — it's <strong>participation</strong>.</p>
        <p>Before sealing each bottle, we pause to breathe, focus, and infuse gratitude. We invite you to do the same.</p>
        <p><em>Flip through the steps below to set your own intention:</em></p>
      </div>
      
      <div class="intention-cards">
        <div class="card-wrapper">
          {#each intentionCards as card, i}
            <div 
              class="intention-card" 
              class:active={i === currentIntentionCard}
              class:completed={i < currentIntentionCard}
              style="--index: {i}"
            >
              <div class="card-number">{card.step}</div>
              <h3 class="card-title">{card.title}</h3>
              <p class="card-description">{card.description}</p>
            </div>
          {/each}
        </div>
        
        <div class="card-navigation">
          <button 
            class="card-nav-btn" 
            on:click={prevIntentionCard}
            disabled={currentIntentionCard === 0}
            aria-label="Previous step"
          >
            ← Previous
          </button>
          <div class="card-dots">
            {#each intentionCards as _, i}
              <button 
                class="dot"
                class:active={i === currentIntentionCard}
                on:click={() => currentIntentionCard = i}
                aria-label="Go to step {i + 1}"
              />
            {/each}
          </div>
          <button 
            class="card-nav-btn" 
            on:click={nextIntentionCard}
            disabled={currentIntentionCard === intentionCards.length - 1}
            aria-label="Next step"
          >
            Next →
          </button>
        </div>
        
        <p class="intentions-footer">
          Every bottle is an invitation to align your mind, body, and moon.
        </p>
      </div>
    </div>
  </section>

  <!-- Section 4: The Lunar Cycle -->
  <section class="lunar-cycle-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">The Moon Is a Calendar <strong>We Still Honor</strong></h2>
      </div>
      
      <div class="cycle-intro">
        <p>Our process never repeats — it <strong>evolves with each phase</strong>:</p>
      </div>
      
      <div class="lunar-timeline">
        {#each moonPhases as phase, i}
          <div class="timeline-phase" style="--phase-index: {i}">
            <div class="phase-icon-large">{phase.icon}</div>
            <h3 class="phase-title">{phase.name}</h3>
            <p class="phase-desc">{phase.description}</p>
          </div>
        {/each}
        <div class="timeline-line"></div>
      </div>
      
      <div class="cycle-footer">
        <p>
          We harvest only during select full moons each season.<br/>
          Each run is limited, dated, and hand-numbered — <strong>a collector's edition of the sky itself</strong>.
        </p>
      </div>
    </div>
  </section>

  <!-- Footer CTA -->
  <section class="footer-cta">
    <div class="container">
      <h2 class="cta-title">Taste the Light. <strong>Drink with Intention.</strong></h2>
      <p class="cta-description">
        Each bottle of Luna Pura is a moment of clarity — drawn from Oregon mountains, bathed in moonlight, and sealed with gratitude.
      </p>
      <CTAButton href="/#products" size="lg" variant="primary" ariaLabel="Shop current harvest of Luna Pura moon water">
        Shop Current Harvest
      </CTAButton>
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
  }

  .nav-container {
    max-width: 1300px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    text-decoration: none;
  }

  .crest {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .crescent {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: linear-gradient(135deg, #e8e5df 0%, #c9c4ba 50%, #a8a39a 100%);
    box-shadow: 
      inset -4px -4px 8px rgba(0, 0, 0, 0.3),
      inset 2px 2px 4px rgba(255, 255, 255, 0.4),
      0 2px 8px rgba(0, 0, 0, 0.2);
  }

  .name {
    font-family: "Cormorant", serif;
    font-size: 1.4rem;
    font-weight: 500;
    color: #5a6b47;
    letter-spacing: 0.05em;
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
  }

  .nav-links a:hover {
    color: #5a6b47;
  }

  /* Main Content */
  .main-content {
    margin-top: 90px;
  }

  .container {
    max-width: 1300px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  /* Hero Section */
  .hero-process {
    min-height: 100vh;
    position: relative;
    display: flex;
    align-items: center;
    background: linear-gradient(180deg, #0a0f19 0%, #1a2332 100%);
    overflow: hidden;
  }

  .moon-background {
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  .moon-orb {
    position: absolute;
    top: 15%;
    right: 10%;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, #f5f2ec 0%, #e8e5df 50%, #c9c4ba 100%);
    box-shadow: 
      0 0 80px rgba(245, 242, 236, 0.4),
      inset -10px -10px 30px rgba(0, 0, 0, 0.2),
      inset 5px 5px 20px rgba(255, 255, 255, 0.3);
    animation: gentleFloat 8s ease-in-out infinite;
  }

  @keyframes gentleFloat {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(5deg); }
  }

  .stars-parallax {
    position: absolute;
    inset: 0;
    background-image: 
      radial-gradient(2px 2px at 20% 30%, white, transparent),
      radial-gradient(2px 2px at 60% 70%, white, transparent),
      radial-gradient(1px 1px at 50% 50%, white, transparent),
      radial-gradient(1px 1px at 80% 10%, white, transparent),
      radial-gradient(2px 2px at 90% 60%, white, transparent),
      radial-gradient(1px 1px at 30% 80%, white, transparent),
      radial-gradient(1.5px 1.5px at 45% 25%, rgba(255, 255, 255, 0.8), transparent);
    background-size: 200% 200%;
    animation: twinkle 4s ease-in-out infinite;
  }

  @keyframes twinkle {
    0%, 100% { opacity: 0.6; }
    50% { opacity: 1; }
  }

  .hero-content {
    position: relative;
    z-index: 2;
    max-width: 800px;
    color: #f5f2ec;
    padding: 4rem 0;
  }

  .hero-badge {
    display: inline-block;
    padding: 0.5rem 1.5rem;
    background: rgba(218, 225, 203, 0.15);
    border: 1px solid rgba(218, 225, 203, 0.3);
    backdrop-filter: blur(10px);
    color: #dae1cb;
    border-radius: 50px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    margin-bottom: 2rem;
  }

  .hero-title {
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-weight: 300;
    line-height: 1.2;
    margin-bottom: 1.5rem;
    color: #fefaf3;
  }

  .hero-title strong {
    font-weight: 600;
    color: #dae1cb;
  }

  .hero-subtitle {
    font-size: 1.3rem;
    color: #c8d4b5;
    line-height: 1.7;
    margin-bottom: 2rem;
  }

  .hero-body {
    font-size: 1.1rem;
    color: #b8c4a5;
    line-height: 1.8;
    margin-bottom: 3rem;
  }

  .hero-body p {
    margin-bottom: 1.5rem;
  }

  .hero-body em {
    color: #dae1cb;
    font-style: italic;
  }

  .scroll-indicator {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    margin-top: 4rem;
    animation: bounce 2s ease-in-out infinite;
  }

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }

  .crescent-icon {
    font-size: 2rem;
    filter: drop-shadow(0 0 10px rgba(218, 225, 203, 0.5));
  }

  .scroll-indicator span {
    font-size: 0.85rem;
    color: #b8c4a5;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  /* Section Styling */
  .ritual-section,
  .purification-section,
  .intentions-section,
  .lunar-cycle-section {
    padding: 8rem 0;
  }

  .ritual-section {
    background: linear-gradient(180deg, #fdfcfa 0%, #f5f3f0 100%);
  }

  .purification-section {
    background: linear-gradient(180deg, #f5f3f0 0%, #ebe8e3 100%);
  }

  .intentions-section {
    background: linear-gradient(180deg, #ebe8e3 0%, #f5f3f0 100%);
  }

  .lunar-cycle-section {
    background: linear-gradient(180deg, #f5f3f0 0%, #fdfcfa 100%);
  }

  .section-header {
    text-align: center;
    margin-bottom: 4rem;
  }

  .section-title {
    font-size: clamp(2.5rem, 5vw, 3.5rem);
    font-weight: 300;
    line-height: 1.3;
    color: #2c3828;
  }

  .section-title strong {
    font-weight: 600;
    color: #5a6b47;
  }

  /* Ritual Section */
  .ritual-content {
    max-width: 900px;
    margin: 0 auto 4rem;
    text-align: center;
    font-size: 1.15rem;
    color: #6b7759;
    line-height: 1.9;
  }

  .ritual-intro {
    font-size: 1.25rem;
    margin-bottom: 1.5rem;
  }

  .ritual-result {
    font-size: 1.3rem;
    margin-top: 2rem;
    color: #5a6b47;
  }

  .moon-phases-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-top: 4rem;
  }

  .phase-card {
    background: white;
    padding: 3rem 2rem;
    border-radius: 20px;
    text-align: center;
    transition: all 0.4s ease;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
    opacity: 0;
    animation: fadeInUp 0.6s ease forwards;
    animation-delay: calc(var(--index, 0) * 0.1s);
  }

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

  .phase-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 40px rgba(122, 143, 95, 0.2);
  }

  .phase-icon {
    font-size: 4rem;
    margin-bottom: 1.5rem;
    display: block;
  }

  .phase-name {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #2c3828;
  }

  .phase-description {
    font-size: 1rem;
    color: #6b7759;
    line-height: 1.7;
  }

  /* Purification Section */
  .purification-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }

  .purification-content {
    font-size: 1.15rem;
    color: #6b7759;
    line-height: 1.9;
  }

  .purification-content p {
    margin-bottom: 1.5rem;
  }

  .purification-content .tagline {
    font-size: 1.25rem;
    color: #5a6b47;
    margin-top: 2rem;
  }

  .purification-visual {
    position: relative;
    height: 500px;
    background: linear-gradient(180deg, rgba(218, 225, 203, 0.2) 0%, rgba(200, 212, 181, 0.3) 100%);
    border-radius: 20px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .water-pour {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .water-stream {
    position: absolute;
    top: 20%;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 60%;
    background: linear-gradient(180deg, rgba(168, 213, 255, 0.6) 0%, rgba(107, 168, 217, 0.8) 100%);
    border-radius: 40px;
    animation: pourWater 3s ease-in-out infinite;
  }

  @keyframes pourWater {
    0%, 100% { height: 60%; opacity: 0.8; }
    50% { height: 70%; opacity: 1; }
  }

  .light-particles {
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.6) 0%, transparent 50%),
      radial-gradient(circle at 70% 60%, rgba(255, 255, 255, 0.5) 0%, transparent 50%),
      radial-gradient(circle at 50% 80%, rgba(255, 255, 255, 0.7) 0%, transparent 50%);
    animation: shimmer 4s ease-in-out infinite;
  }

  @keyframes shimmer {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 0.8; }
  }

  /* Intentions Section */
  .intentions-intro {
    max-width: 800px;
    margin: 0 auto 4rem;
    text-align: center;
    font-size: 1.15rem;
    color: #6b7759;
    line-height: 1.9;
  }

  .intention-cards {
    max-width: 900px;
    margin: 0 auto;
  }

  .card-wrapper {
    position: relative;
    height: 400px;
    margin-bottom: 3rem;
  }

  .intention-card {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 600px;
    background: white;
    padding: 4rem 3rem;
    border-radius: 25px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
    opacity: 0;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    pointer-events: none;
  }

  .intention-card.active {
    opacity: 1;
    transform: translateX(-50%) translateY(0) scale(1);
    pointer-events: auto;
    z-index: 10;
  }

  .intention-card.completed {
    opacity: 0.3;
    transform: translateX(-50%) translateY(-20px) scale(0.95);
  }

  .card-number {
    position: absolute;
    top: -25px;
    left: 3rem;
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #7a8f5f 0%, #6b7e52 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.8rem;
    font-weight: 700;
    color: white;
    box-shadow: 0 5px 20px rgba(122, 143, 95, 0.4);
  }

  .card-title {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
    color: #2c3828;
  }

  .card-description {
    font-size: 1.2rem;
    color: #6b7759;
    line-height: 1.8;
  }

  .card-navigation {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    margin-bottom: 3rem;
  }

  .card-nav-btn {
    padding: 0.8rem 2rem;
    background: white;
    border: 2px solid #dae1cb;
    border-radius: 50px;
    font-family: "Inter", sans-serif;
    font-size: 0.95rem;
    font-weight: 500;
    color: #5a6b47;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .card-nav-btn:hover:not(:disabled) {
    background: linear-gradient(135deg, #7a8f5f 0%, #6b7e52 100%);
    color: white;
    border-color: #7a8f5f;
    transform: translateY(-2px);
  }

  .card-nav-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .card-dots {
    display: flex;
    gap: 0.8rem;
  }

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #dae1cb;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .dot.active {
    background: linear-gradient(135deg, #7a8f5f 0%, #6b7e52 100%);
    transform: scale(1.3);
  }

  .intentions-footer {
    text-align: center;
    font-size: 1.2rem;
    font-style: italic;
    color: #5a6b47;
  }

  .intention-cards.completed {
    animation: glowPulse 1s ease;
  }

  @keyframes glowPulse {
    0%, 100% { filter: brightness(1); }
    50% { filter: brightness(1.1) drop-shadow(0 0 20px rgba(218, 225, 203, 0.6)); }
  }

  /* Lunar Cycle Section */
  .cycle-intro {
    max-width: 800px;
    margin: 0 auto 4rem;
    text-align: center;
    font-size: 1.2rem;
    color: #6b7759;
  }

  .lunar-timeline {
    position: relative;
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    padding: 4rem 0;
    scroll-snap-type: x mandatory;
  }

  .timeline-line {
    position: absolute;
    top: 50%;
    left: 5%;
    right: 5%;
    height: 2px;
    background: linear-gradient(90deg, 
      transparent 0%,
      #dae1cb 10%,
      #c8d4b5 50%,
      #dae1cb 90%,
      transparent 100%
    );
    z-index: 0;
  }

  .timeline-phase {
    flex: 0 0 200px;
    text-align: center;
    position: relative;
    z-index: 1;
    scroll-snap-align: center;
    opacity: 0;
    animation: fadeInScale 0.6s ease forwards;
    animation-delay: calc(var(--phase-index, 0) * 0.1s);
  }

  @keyframes fadeInScale {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .phase-icon-large {
    font-size: 5rem;
    margin-bottom: 1rem;
    filter: drop-shadow(0 5px 15px rgba(0, 0, 0, 0.1));
  }

  .phase-title {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
    color: #2c3828;
  }

  .phase-desc {
    font-size: 0.95rem;
    color: #6b7759;
    line-height: 1.6;
  }

  .cycle-footer {
    max-width: 800px;
    margin: 4rem auto 0;
    text-align: center;
    font-size: 1.15rem;
    color: #6b7759;
    line-height: 1.9;
  }

  /* Footer CTA */
  .footer-cta {
    padding: 8rem 0;
    text-align: center;
    background: linear-gradient(135deg, #7a8f5f 0%, #6b7e52 100%);
    color: white;
    position: relative;
    overflow: hidden;
  }

  .footer-cta::before {
    content: "";
    position: absolute;
    top: -50%;
    right: -20%;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    border-radius: 50%;
    animation: sweep-beam 30s linear infinite;
  }

  @keyframes sweep-beam {
    0% { transform: translateX(0) rotate(0deg); }
    100% { transform: translateX(-100%) rotate(360deg); }
  }

  .footer-cta .container {
    position: relative;
    z-index: 1;
  }

  .cta-title {
    font-size: clamp(2.5rem, 5vw, 3.5rem);
    font-weight: 300;
    margin-bottom: 1.5rem;
    color: white;
  }

  .cta-title strong {
    font-weight: 600;
  }

  .cta-description {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 3rem;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
    line-height: 1.8;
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
    .purification-grid {
      grid-template-columns: 1fr;
      gap: 3rem;
    }

    .purification-visual {
      height: 400px;
    }
  }

  @media (max-width: 768px) {
    .nav-links {
      display: none;
    }

    .tag {
      display: none;
    }

    .hero-process {
      min-height: 80vh;
    }

    .moon-orb {
      width: 200px;
      height: 200px;
    }

    .card-wrapper {
      height: 500px;
    }

    .intention-card {
      padding: 3rem 2rem;
    }

    .lunar-timeline {
      flex-direction: column;
      align-items: center;
    }

    .timeline-line {
      display: none;
    }
  }
</style>
