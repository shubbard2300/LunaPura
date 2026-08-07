<script lang="ts">
  import CTAButton from '$lib/components/ui/CTAButton.svelte';
  import {
    SITE_NAME,
    DEFAULT_OG_IMAGE,
    DEFAULT_OG_IMAGE_WIDTH,
    DEFAULT_OG_IMAGE_HEIGHT,
    canonicalUrl
  } from '$lib/config/seo.js';

  const PAGE_TITLE = 'Moon Water FAQ - Luna Pura | Ancient Wisdom & Modern Science';
  const PAGE_DESCRIPTION = "Discover the ancient practice of moon water collection, its benefits, and how lunar energy influences water's molecular structure. Learn about the science and spirituality behind Luna Pura.";
  const PAGE_URL = canonicalUrl('/faq');

  let openQuestion: number | null = null;

  function toggleQuestion(index: number) {
    openQuestion = openQuestion === index ? null : index;
  }

  // Condensed, plain-text answers for FAQPage structured data — paraphrased
  // from the visible accordion copy below so the two stay in sync.
  const faqEntries = [
    {
      question: 'What is Moon Water?',
      answer: 'Moon water is a traditional practice of leaving water under the light of the full moon so it can be energetically charged. Luna Pura hand-collects pristine spring water from Mt Hood\'s rivers during the peak lunar hour.'
    },
    {
      question: "How Does the Moon's Energy Work?",
      answer: "The moon's gravitational pull drives ocean tides and is said to similarly influence the body's internal waters, including circulation and hydration. Moon water traditions draw on this connection between lunar cycles and water."
    },
    {
      question: 'Why is Water the Perfect Medium for Lunar Energy?',
      answer: "Water is considered a universal medium that can be energetically charged and restructured overnight under moonlight. Luna Pura sources its water from pristine, naturally alkaline Mt Hood spring sources."
    },
    {
      question: 'When Should Moon Water Be Prepared?',
      answer: 'Moon water is traditionally prepared during the full moon phase, when lunar energy is considered strongest. Luna Pura tracks lunar calendars so each bottle is collected during the peak lunar hour of the appropriate phase.'
    },
    {
      question: 'How Do You Make Moon Water at Home?',
      answer: 'Fill a glass vessel with pure spring or filtered water, set an intention, and leave it under the full moon overnight, then strain and enjoy in the morning. Luna Pura offers professionally prepared moon water for those who prefer convenience.'
    },
    {
      question: 'What Are the Benefits of Moon Water?',
      answer: 'Moon water is associated with manifestation, emotional healing, energetic cleansing, heightened intuition, and optimal hydration from its restructured water molecules.'
    },
    {
      question: 'How Can I Use Moon Water Creatively?',
      answer: 'Moon water can be consumed directly, added to ritual baths, used as a base for flower or gem essences, misted as a facial spray, used in space clearing, or used to water plants.'
    },
    {
      question: 'What Makes Luna Pura Different?',
      answer: "Luna Pura hand-collects water from pristine Mt Hood glacial springs during peak lunar hours using traditional copper vessels, with naturally alkaline pH 8.2-8.5 and sustainable harvesting practices."
    }
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqEntries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer
      }
    }))
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: PAGE_URL }
    ]
  };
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
  {@html `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`}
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
      <li><a href="/">Home</a></li>
    </ul>
  </div>
</nav>

<div class="main-content">
  <!-- Hero Section -->
  <section class="hero">
    <div class="container">
      <span class="hero-badge">Ancient Wisdom • Modern Practice</span>
      <h1 class="hero-title">Moon Water <strong>Frequently Asked Questions</strong></h1>
      <p class="hero-subtitle">
        Discover the sacred practice of lunar water collection, the science behind its properties, and how to harness the moon's transformative energy for wellness and spiritual growth.
      </p>
    </div>
  </section>

  <!-- FAQ Content -->
  <section class="faq-section">
    <div class="container">
      <!-- What is Moon Water -->
      <div class="faq-item" class:open={openQuestion === 1}>
        <button class="faq-question" on:click={() => toggleQuestion(1)}>
          <span class="icon">🌝</span>
          <h2>What is Moon Water?</h2>
          <span class="toggle">{openQuestion === 1 ? '−' : '+'}</span>
        </button>
        {#if openQuestion === 1}
          <div class="faq-answer">
            <p>Moon water is a <strong>traditional magical practice with ancient roots</strong> spanning cultures worldwide. At its essence, moon water is simply water that has been left under the light of the full moon, allowing it to be energetically cleansed and charged with lunar energy.</p>
            
            <p>This sacred practice transforms ordinary water into a potent elixir ready to imbibe or use in ritual the following morning. The process is beautifully simple yet profoundly powerful.</p>
            
            <div class="highlight-box">
              <h3>🌝 Moon Water Properties</h3>
              <ul>
                <li><strong>Brings immense blessings</strong> to all who consume it</li>
                <li><strong>Illuminates and clears</strong> hidden emotions and beliefs</li>
                <li><strong>Brings wisdom</strong> and heightens intuition</li>
                <li><strong>Energetically cleanses</strong> the body and environment</li>
                <li>Can be used in preparing <strong>herbal teas, vibrational essences, and elixirs</strong></li>
              </ul>
            </div>

            <p class="wisdom-note">💫 At Luna Pura, we honor this ancient tradition by hand-collecting pristine spring water from Mt Hood's sacred rivers during the peak lunar hour, when the moon's energetic influence is at its strongest.</p>
          </div>
        {/if}
      </div>

      <!-- The Energy of the Moon -->
      <div class="faq-item" class:open={openQuestion === 2}>
        <button class="faq-question" on:click={() => toggleQuestion(2)}>
          <span class="icon">🌙</span>
          <h2>How Does the Moon's Energy Work?</h2>
          <span class="toggle">{openQuestion === 2 ? '−' : '+'}</span>
        </button>
        {#if openQuestion === 2}
          <div class="faq-answer">
            <p>The moon has a <strong>powerful relationship to both the waters and fertile nature of our Earth</strong>. Understanding this connection reveals why moon water is so potent.</p>

            <div class="science-box">
              <h3>🌊 Scientific Foundation</h3>
              <p>The Moon's gravitational pull causes the ocean's tides to rise and fall, while moderating the degree of wobble in Earth's axial tilt – effectively <strong>stabilizing our climate over billions of years</strong>, allowing life on Earth to flourish.</p>
            </div>

            <h3>The Moon & Internal Waters</h3>
            <p>Similarly, the moon affects our <strong>internal waters</strong>, including:</p>
            <ul>
              <li>Blood circulation</li>
              <li>Lymphatic fluid</li>
              <li>Gastric juices</li>
              <li>Cellular hydration</li>
            </ul>

            <p>The moon has a particularly <strong>strong effect on the womb, menstrual cycle, and fertility</strong>. The length of the menstrual cycle is comparable with the lunar cycle (both around 28 days), and many report the onset of menses with either the new or full moon.</p>

            <div class="lunar-fact">
              <p><strong>Full Moon Energy:</strong> A full moon occurs when the moon is positioned directly opposite the sun, reflecting back its light. Its energy is powerful – you may notice your <strong>intuition, emotions, and dreams all heighten</strong> under the full moon's influence.</p>
            </div>

            <h3>Spiritual & Emotional Dimensions</h3>
            <p>The moon is seen across cultures as influencing our:</p>
            <ul>
              <li><strong>Emotional body</strong> – pulling deep feelings to the surface</li>
              <li><strong>Deep psyche</strong> – illuminating shadow aspects ready for transformation</li>
              <li><strong>Intuition</strong> – heightening receptivity to subtle energies</li>
            </ul>

            <div class="tarot-note">
              <p>🔮 <strong>Tarot Connection:</strong> The moon corresponds to the High Priestess – the mysterious, feminine, receptive archetype associated with intuition, wisdom, and higher knowledge.</p>
            </div>

            <p class="energy-summary">The moon's energy is deeply <strong>receptive and feminine</strong>, associated with fertility, fluidity, movement, change, cleansing, purification, moods, emotions, intuition, illumination, clarity, and enlightenment.</p>
          </div>
        {/if}
      </div>

      <!-- Water as Universal Medium -->
      <div class="faq-item" class:open={openQuestion === 3}>
        <button class="faq-question" on:click={() => toggleQuestion(3)}>
          <span class="icon">💧</span>
          <h2>Why is Water the Perfect Medium for Lunar Energy?</h2>
          <span class="toggle">{openQuestion === 3 ? '−' : '+'}</span>
        </button>
        {#if openQuestion === 3}
          <div class="faq-answer">
            <p>Water acts as the <strong>universal medium</strong> – a living substance that becomes attuned with celestial forces.</p>

            <div class="water-property">
              <h3>Water's Unique Properties</h3>
              <p>As water sits under the moon all night, it becomes <strong>energetically charged and restructured</strong> at the molecular level. In the morning, you're left with a potent, healing, spiritual elixir.</p>
            </div>

            <div class="research-note">
              <h3>🔬 Scientific Perspective</h3>
              <p>Dr. Masaru Emoto's groundbreaking research demonstrated that water acts as a <strong>"psychic sponge"</strong> – capable of absorbing and storing energetic information from its environment. His crystallography studies showed that water's molecular structure visibly changes when exposed to different energies, intentions, and environmental influences.</p>
              
              <p>This research provides a scientific framework for understanding how water can be <strong>imprinted with lunar energy</strong>, intentions, and the properties of herbs or crystals added during the charging process.</p>
            </div>

            <p>At Luna Pura, we collect our water from <strong>pristine Mt Hood spring sources</strong> specifically chosen for their purity and natural alkalinity, providing the perfect foundation for lunar charging.</p>
          </div>
        {/if}
      </div>

      <!-- When to Prepare -->
      <div class="faq-item" class:open={openQuestion === 4}>
        <button class="faq-question" on:click={() => toggleQuestion(4)}>
          <span class="icon">🌝</span>
          <h2>When Should Moon Water Be Prepared?</h2>
          <span class="toggle">{openQuestion === 4 ? '−' : '+'}</span>
        </button>
        {#if openQuestion === 4}
          <div class="faq-answer">
            <p>Traditionally, moon water is prepared during the <strong>full moon phase</strong>, when lunar energy is at its peak intensity.</p>

            <div class="timing-box">
              <h3>🌕 Optimal Collection Times</h3>
              <ul>
                <li><strong>Full Moon:</strong> Maximum energy and vitality – ideal for peak manifestation</li>
                <li><strong>New Moon:</strong> Fresh starts and intention-setting – perfect for new beginnings</li>
                <li><strong>Crescent Moon:</strong> Gentle transformation – excellent for intuition and reflection</li>
              </ul>
            </div>

            <div class="warning-box">
              <h3>⚠️ Important Timing Note</h3>
              <p><strong>Avoid preparing moon water during lunar eclipses.</strong> Eclipse energy can be disruptive and chaotic, potentially imprinting negative or unstable energy onto your lunar infusion. Wait for a regular moon phase for optimal results.</p>
            </div>

            <p>At Luna Pura, our expert collectors track lunar calendars meticulously, ensuring each bottle is gathered during the <strong>peak lunar hour</strong> of the appropriate moon phase for maximum energetic potency.</p>
          </div>
        {/if}
      </div>

      <!-- How to Make Moon Water -->
      <div class="faq-item" class:open={openQuestion === 5}>
        <button class="faq-question" on:click={() => toggleQuestion(5)}>
          <span class="icon">🧙‍♀️</span>
          <h2>How Do You Make Moon Water at Home?</h2>
          <span class="toggle">{openQuestion === 5 ? '−' : '+'}</span>
        </button>
        {#if openQuestion === 5}
          <div class="faq-answer">
            <p>Creating your own moon water can be <strong>beautifully simple</strong>, or you can enhance it with intention, herbs, and crystals for added potency.</p>

            <div class="recipe-box">
              <h3>✨ Basic Moon Water Recipe</h3>
              <p><strong>You'll need:</strong></p>
              <ul>
                <li>Pure spring water or filtered water</li>
                <li>A glass jar or vessel</li>
                <li>A powerful intention</li>
                <li>The light of a full moon</li>
                <li><em>Optional:</em> Herbs, flowers, and water-safe crystals</li>
              </ul>
            </div>

            <h3>Step-by-Step Process</h3>
            <ol class="steps-list">
              <li><strong>Select Your Vessel:</strong> Choose a glass container (glass conducts energy better than plastic or metal)</li>
              <li><strong>Fill with Pure Water:</strong> Use spring water or filtered water for best results</li>
              <li><strong>Add Intention:</strong> Meditate over your vessel for a few minutes. You may label it with your specific intent (e.g., "clarity," "emotional healing," "abundance")</li>
              <li><strong>Optional Enhancements:</strong> Add fresh herbs, flowers, or water-safe crystals</li>
              <li><strong>Place Under Moonlight:</strong> Leave uncovered or use a clear glass lid/fine muslin to keep critters out</li>
              <li><strong>Leave Overnight:</strong> Allow the water to charge through the full lunar cycle</li>
              <li><strong>Harvest in Morning:</strong> Strain plant material if used, filter if desired, and enjoy!</li>
            </ol>

            <div class="herb-guide">
              <h3>🌿 Recommended Herbs & Their Properties</h3>
              <div class="herb-grid">
                <div class="herb-category">
                  <h4>For Manifestation:</h4>
                  <p>Dandelion, Cinnamon, Clover</p>
                </div>
                <div class="herb-category">
                  <h4>Moon-Associated:</h4>
                  <p>Marshmallow, Passionflower, Chickweed</p>
                </div>
                <div class="herb-category">
                  <h4>Enhanced Intuition:</h4>
                  <p>Clary Sage, Cinnamon, Gotu Kola</p>
                </div>
                <div class="herb-category">
                  <h4>Prophetic Dreams:</h4>
                  <p>Rose, Mugwort, Jasmine</p>
                </div>
              </div>
            </div>

            <div class="crystal-guide">
              <h3>💎 Water-Safe Crystals</h3>
              <p>If adding crystals for extra positive energy, use only water-safe stones:</p>
              <ul>
                <li><strong>Clear Quartz</strong> – amplification and clarity</li>
                <li><strong>Rose Quartz</strong> – love and emotional healing</li>
                <li><strong>Citrine</strong> – abundance and joy</li>
                <li><strong>Amethyst</strong> – spiritual connection and intuition</li>
              </ul>
            </div>

            <p class="luna-pure-note">💫 <strong>Prefer convenience?</strong> Luna Pura moon water is hand-collected from pristine Mt Hood springs during peak lunar hours, using traditional copper vessels and sacred rituals – providing you with professionally prepared lunar water without the wait.</p>
          </div>
        {/if}
      </div>

      <!-- Benefits -->
      <div class="faq-item" class:open={openQuestion === 6}>
        <button class="faq-question" on:click={() => toggleQuestion(6)}>
          <span class="icon">💫</span>
          <h2>What Are the Benefits of Moon Water?</h2>
          <span class="toggle">{openQuestion === 6 ? '−' : '+'}</span>
        </button>
        {#if openQuestion === 6}
          <div class="faq-answer">
            <p>Moon water offers <strong>profound benefits</strong> for physical, emotional, and spiritual wellness:</p>

            <div class="benefits-grid">
              <div class="benefit-box">
                <h3>🌟 Blessings & Manifestation</h3>
                <p>Bless your body and bring all creative and vocational projects to fruition. Moon water amplifies intentions and accelerates manifestation.</p>
              </div>

              <div class="benefit-box">
                <h3>🌊 Shadow Work & Emotional Healing</h3>
                <p>Bring buried emotions to the surface, illuminate them, then help shift them. This process, known as shadow work, facilitates deep emotional transformation.</p>
              </div>

              <div class="benefit-box">
                <h3>🔮 Enhanced Awareness</h3>
                <p>Bring awareness to that which is hidden, helping you understand more of your unconscious patterning and subconscious beliefs.</p>
              </div>

              <div class="benefit-box">
                <h3>✨ Energetic Cleansing</h3>
                <p>Cleanse your body, auric field, home environment, or spiritual tools of stagnant or negative energy.</p>
              </div>

              <div class="benefit-box">
                <h3>🌙 Heightened Intuition</h3>
                <p>Enhance your natural intuitive abilities and connection to subtle energies, making it easier to receive guidance and wisdom.</p>
              </div>

              <div class="benefit-box">
                <h3>💧 Optimal Hydration</h3>
                <p>The restructured water molecules provide enhanced cellular hydration and improved nutrient absorption at the biological level.</p>
              </div>
            </div>
          </div>
        {/if}
      </div>

      <!-- Creative Uses -->
      <div class="faq-item" class:open={openQuestion === 7}>
        <button class="faq-question" on:click={() => toggleQuestion(7)}>
          <span class="icon">🛀</span>
          <h2>How Can I Use Moon Water Creatively?</h2>
          <span class="toggle">{openQuestion === 7 ? '−' : '+'}</span>
        </button>
        {#if openQuestion === 7}
          <div class="faq-answer">
            <p>Moon water is incredibly <strong>versatile</strong> and can be incorporated into many aspects of your daily life and spiritual practice:</p>

            <div class="uses-grid">
              <div class="use-card">
                <div class="use-icon">💧</div>
                <h3>Direct Consumption</h3>
                <p>Imbibe your moon water to bless your body from within. Drink it mindfully in the morning to set intentions for the day.</p>
              </div>

              <div class="use-card">
                <div class="use-icon">🛁</div>
                <h3>Ritual Baths</h3>
                <p>Add moon water to your bath for an energetic cleansing and rejuvenation experience. Perfect for full moon rituals.</p>
              </div>

              <div class="use-card">
                <div class="use-icon">🌸</div>
                <h3>Flower & Gem Essences</h3>
                <p>Use moon water as a base to create vibrational flower essences or gem elixirs, amplifying their energetic properties.</p>
              </div>

              <div class="use-card">
                <div class="use-icon">🪄</div>
                <h3>Spell Work & Ritual</h3>
                <p>Incorporate moon water into your magical practice, spell work, or ceremonial rituals for enhanced potency.</p>
              </div>

              <div class="use-card">
                <div class="use-icon">✨</div>
                <h3>Facial Mist</h3>
                <p>Use a spray bottle to mist moon water over your face for a refreshing, energetically uplifting beauty ritual.</p>
              </div>

              <div class="use-card">
                <div class="use-icon">🏠</div>
                <h3>Space Clearing</h3>
                <p>Create a cleansing spray to clear and shift stagnant energy throughout your home or workspace.</p>
              </div>

              <div class="use-card">
                <div class="use-icon">🌱</div>
                <h3>Plant Watering</h3>
                <p>Water your houseplants and garden with moon water to infuse them with lunar energy and support their growth.</p>
              </div>

              <div class="use-card">
                <div class="use-icon">🫖</div>
                <h3>Herbal Tea Base</h3>
                <p>Use moon water to prepare your herbal teas, adding an extra layer of energetic support to your wellness practice.</p>
              </div>
            </div>

            <p class="creative-note">🎨 The only limit is your imagination! Moon water is a <strong>sacred tool</strong> that can be adapted to support any intention or practice that resonates with you.</p>
          </div>
        {/if}
      </div>

      <!-- Luna Pure Difference -->
      <div class="faq-item" class:open={openQuestion === 8}>
        <button class="faq-question" on:click={() => toggleQuestion(8)}>
          <span class="icon">⛰️</span>
          <h2>What Makes Luna Pure Different?</h2>
          <span class="toggle">{openQuestion === 8 ? '−' : '+'}</span>
        </button>
        {#if openQuestion === 8}
          <div class="faq-answer">
            <p>Luna Pura represents the <strong>pinnacle of moon water preparation</strong>, combining ancient wisdom with the pristine natural environment of the Pacific Northwest.</p>

            <div class="difference-grid">
              <div class="difference-item">
                <h3>🏔️ Sacred Source</h3>
                <p>Hand-collected from pristine rivers flowing directly from Mt Hood's glacial springs – some of the purest water sources in North America.</p>
              </div>

              <div class="difference-item">
                <h3>🌕 Peak Lunar Hours</h3>
                <p>Our collectors journey to collection sites during the precise peak lunar hour, when the moon's gravitational pull and energetic influence is at maximum strength.</p>
              </div>

              <div class="difference-item">
                <h3>⚱️ Traditional Methods</h3>
                <p>We use traditional copper vessels for collection, honoring ancient practices that have been refined over millennia.</p>
              </div>

              <div class="difference-item">
                <h3>🙏 Sacred Ritual</h3>
                <p>Each collection includes intention-setting, prayer, and energetic blessing – treating the water with the reverence it deserves.</p>
              </div>

              <div class="difference-item">
                <h3>🌿 Naturally Alkaline</h3>
                <p>Our source water naturally maintains an alkaline pH (8.2-8.5), providing optimal cellular hydration and mineral content.</p>
              </div>

              <div class="difference-item">
                <h3>♻️ Sustainable Practice</h3>
                <p>We practice gratitude and sustainable harvesting, taking only what's needed and giving back to the land through conservation efforts.</p>
              </div>
            </div>

            <p class="quality-note">Each bottle of Luna Pura moon water is a <strong>sacred offering</strong> – professionally prepared, energetically potent, and ready to support your wellness journey from the moment you open it.</p>
          </div>
        {/if}
      </div>

    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta-section">
    <div class="container">
      <h2>Experience Luna Pura Moon Water</h2>
      <p>Harvested with intention from the Oregon Mountains during optimal lunar phases. Each bottle carries the essence of ancient wisdom and pristine mountain springs.</p>
      <CTAButton href="/#products" size="lg" variant="primary" ariaLabel="Explore our moon water collection">
        Explore our lunar-cycle batches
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
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  /* Hero Section */
  .hero {
    padding: 6rem 0 4rem;
    text-align: center;
    background: linear-gradient(180deg, #fdfcfa 0%, #f5f3f0 100%);
  }

  .hero-badge {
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

  .hero-title {
    font-size: clamp(2.5rem, 5vw, 3.5rem);
    font-weight: 300;
    line-height: 1.2;
    margin-bottom: 1.5rem;
    color: #2c3828;
  }

  .hero-title strong {
    font-weight: 600;
    color: #5a6b47;
  }

  .hero-subtitle {
    font-size: 1.1rem;
    color: #6b7759;
    line-height: 1.8;
    max-width: 800px;
    margin: 0 auto;
  }

  /* FAQ Section */
  .faq-section {
    padding: 4rem 0 6rem;
    background: #fdfcfa;
  }

  .faq-item {
    background: white;
    border-radius: 15px;
    margin-bottom: 1.5rem;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
  }

  .faq-item:hover {
    box-shadow: 0 8px 25px rgba(122, 143, 95, 0.15);
  }

  .faq-item.open {
    box-shadow: 0 8px 30px rgba(122, 143, 95, 0.2);
  }

  .faq-question {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 2rem;
    background: none;
    border: none;
    text-align: left;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .faq-question:hover {
    background: rgba(218, 225, 203, 0.1);
  }

  .faq-question .icon {
    font-size: 2rem;
    flex-shrink: 0;
  }

  .faq-question h2 {
    flex: 1;
    font-size: 1.5rem;
    font-weight: 500;
    margin: 0;
    color: #2c3828;
  }

  .faq-question .toggle {
    font-size: 2rem;
    color: #7a8f5f;
    font-weight: 300;
    flex-shrink: 0;
  }

  .faq-answer {
    padding: 0 2rem 2rem 2rem;
    animation: fadeIn 0.3s ease;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .faq-answer p {
    margin-bottom: 1.5rem;
    color: #6b7759;
    line-height: 1.8;
  }

  .faq-answer h3 {
    font-size: 1.3rem;
    margin: 2rem 0 1rem;
    color: #5a6b47;
  }

  .faq-answer ul, .faq-answer ol {
    margin: 1rem 0 1.5rem 1.5rem;
    color: #6b7759;
  }

  .faq-answer li {
    margin-bottom: 0.75rem;
    line-height: 1.7;
  }

  /* Highlight Boxes */
  .highlight-box, .science-box, .water-property, .research-note,
  .timing-box, .warning-box, .recipe-box, .herb-guide, .crystal-guide {
    background: linear-gradient(135deg, #f5f3f0 0%, #ebe8e3 100%);
    border-left: 4px solid #7a8f5f;
    padding: 1.5rem;
    border-radius: 10px;
    margin: 1.5rem 0;
  }

  .warning-box {
    background: linear-gradient(135deg, #fff5f0 0%, #ffe8e0 100%);
    border-left-color: #d97757;
  }

  .lunar-fact, .tarot-note, .wisdom-note, .luna-pure-note, 
  .quality-note, .creative-note, .energy-summary {
    background: rgba(218, 225, 203, 0.3);
    padding: 1rem 1.5rem;
    border-radius: 10px;
    margin: 1.5rem 0;
    border-left: 3px solid #7a8f5f;
  }

  .steps-list {
    background: white;
    padding: 1.5rem 1.5rem 1.5rem 3rem;
    border-radius: 10px;
    margin: 1.5rem 0;
  }

  .steps-list li {
    margin-bottom: 1rem;
    padding-left: 0.5rem;
  }

  /* Grids */
  .herb-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-top: 1rem;
  }

  .herb-category {
    background: white;
    padding: 1rem;
    border-radius: 8px;
  }

  .herb-category h4 {
    font-size: 0.9rem;
    color: #7a8f5f;
    margin-bottom: 0.5rem;
    font-weight: 600;
  }

  .herb-category p {
    font-size: 0.85rem;
    margin: 0;
    color: #6b7759;
  }

  .benefits-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-top: 1.5rem;
  }

  .benefit-box {
    background: white;
    padding: 1.5rem;
    border-radius: 10px;
    border-top: 3px solid #7a8f5f;
  }

  .benefit-box h3 {
    font-size: 1.1rem;
    margin: 0 0 0.75rem 0;
    color: #5a6b47;
  }

  .benefit-box p {
    margin: 0;
    font-size: 0.9rem;
  }

  .uses-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
    margin-top: 1.5rem;
  }

  .use-card {
    background: white;
    padding: 1.5rem;
    border-radius: 10px;
    text-align: center;
    transition: all 0.3s ease;
  }

  .use-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(122, 143, 95, 0.15);
  }

  .use-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  .use-card h3 {
    font-size: 1.1rem;
    margin: 0 0 0.75rem 0;
    color: #5a6b47;
  }

  .use-card p {
    margin: 0;
    font-size: 0.85rem;
  }

  .difference-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-top: 1.5rem;
  }

  .difference-item {
    background: white;
    padding: 1.5rem;
    border-radius: 10px;
    border-left: 3px solid #7a8f5f;
  }

  .difference-item h3 {
    font-size: 1.1rem;
    margin: 0 0 0.75rem 0;
    color: #5a6b47;
  }

  .difference-item p {
    margin: 0;
    font-size: 0.9rem;
  }

  /* CTA Section */
  .cta-section {
    padding: 5rem 0;
    text-align: center;
    background: linear-gradient(135deg, #7a8f5f 0%, #6b7e52 100%);
    color: white;
  }

  .cta-section h2 {
    font-size: 2.5rem;
    color: white;
    margin-bottom: 1rem;
  }

  .cta-section p {
    font-size: 1.1rem;
    margin-bottom: 2rem;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
    color: rgba(255, 255, 255, 0.9);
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
  @media (max-width: 768px) {
    .nav-links {
      display: none;
    }

    .tag {
      display: none;
    }

    .hero-title {
      font-size: 2rem;
    }

    .faq-question {
      padding: 1.5rem;
    }

    .faq-question h2 {
      font-size: 1.2rem;
    }

    .faq-answer {
      padding: 0 1.5rem 1.5rem 1.5rem;
    }
  }
</style>
