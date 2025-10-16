<script>
  export let href = undefined;
  export let onClick = undefined;
  export let size = 'md';
  export let variant = 'primary';
  export let ariaLabel = undefined;
  export let disabled = false;

  const sizeCls = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-3 text-base',
    lg: 'px-6 py-3.5 text-lg'
  }[size];
</script>

{#if href}
  <a
    class="cta {sizeCls} {variant}"
    {href}
    aria-label={ariaLabel}
    on:click={(e) => { if (onClick) { e.preventDefault(); onClick(); } }}
  >
    <slot />
    <span class="stars" aria-hidden="true"></span>
  </a>
{:else}
  <button
    class="cta {sizeCls} {variant}"
    on:click={onClick}
    aria-label={ariaLabel}
    {disabled}
  >
    <slot />
    <span class="stars" aria-hidden="true"></span>
  </button>
{/if}

<style>
  /* Base reset */
  .cta {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: .5rem;
    border-radius: 9999px;
    border: 1px solid transparent;
    cursor: pointer;
    text-decoration: none;
    font-weight: 600;
    outline: none;
    transition: transform .2s ease, box-shadow .3s ease;
    /* Moon-cycle gradient handled via --ctaBg / animation */
    background: var(--ctaBg, linear-gradient(90deg,#0b1020,#1a2740));
    color: var(--ctaFg, #f4f8ff);
    box-shadow: 0 6px 20px rgba(0,0,0,.25);
    isolation: isolate;
    overflow: hidden; /* contain stars */
    font-family: "Inter", sans-serif;
  }
  .cta.primary { border-color: rgba(255,255,255,.14); }
  .cta.ghost   { background: transparent; border-color: rgba(255,255,255,.25); color: #eaf0ff; }

  .cta:focus-visible {
    box-shadow: 0 0 0 3px rgba(173, 216, 230, .7), 0 6px 20px rgba(0,0,0,.25);
  }

  .cta:hover:not(:disabled) { transform: translateY(-1px); }
  .cta:active:not(:disabled) { transform: translateY(0); }

  /* Moon cycle: cycle through deep navy → indigo → silver → lavender → back */
  @keyframes moonCycle {
    0%   { --ctaBg: linear-gradient(135deg,#0b1020,#1a2740); }
    25%  { --ctaBg: linear-gradient(135deg,#141a33,#3a4e80); }
    50%  { --ctaBg: linear-gradient(135deg,#1e2948,#bfc7d9); }
    75%  { --ctaBg: linear-gradient(135deg,#2a3052,#a8a1c8); }
    100% { --ctaBg: linear-gradient(135deg,#0b1020,#1a2740); }
  }

  .cta {
    animation: moonCycle 9s linear infinite;
  }

  /* Shooting stars layer (appears on hover/focus) */
  .stars {
    pointer-events: none;
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity .25s ease;
  }
  .cta:hover .stars,
  .cta:focus-visible .stars {
    opacity: 1;
  }

  /* We create "meteors" via gradients animated across */
  .stars::before,
  .stars::after {
    content: '';
    position: absolute;
    top: -20%;
    left: -10%;
    width: 200%;
    height: 200%;
    background:
      radial-gradient(2px 2px at 10% 20%, rgba(255,255,255,.85) 0%, rgba(255,255,255,0) 60%),
      radial-gradient(1.5px 1.5px at 40% 30%, rgba(255,255,255,.9) 0%, rgba(255,255,255,0) 60%),
      radial-gradient(2px 2px at 70% 60%, rgba(255,255,255,.9) 0%, rgba(255,255,255,0) 60%),
      radial-gradient(1.5px 1.5px at 20% 80%, rgba(255,255,255,.9) 0%, rgba(255,255,255,0) 60%);
    mask: linear-gradient(180deg, #000 0 30%, transparent 60%); /* subtle density fade */
    animation: drift 2.8s linear infinite;
  }
  .stars::after {
    animation-delay: .9s;
    opacity: .8;
    filter: blur(.3px);
  }

  @keyframes drift {
    from { transform: translate3d(-8%, -6%, 0) rotate(0.001deg); }
    to   { transform: translate3d(8%, 6%, 0) rotate(0.001deg); }
  }

  /* Comet streaks on hover using repeating linear-gradient sweep */
  .cta:hover::after,
  .cta:focus-visible::after {
    content: '';
    position: absolute;
    inset: -20%;
    background:
      repeating-linear-gradient( 75deg,
        rgba(255,255,255,0) 0 18px,
        rgba(255,255,255,.08) 18px 22px,
        rgba(255,255,255,0) 22px 40px
      );
    mix-blend-mode: screen;
    animation: sweep 1.8s ease-in-out infinite;
    opacity: .55;
  }

  @keyframes sweep {
    0%   { transform: translateX(-6%) translateY(2%); }
    50%  { transform: translateX(6%)  translateY(-2%); }
    100% { transform: translateX(-6%) translateY(2%); }
  }

  /* Respect reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .cta, .stars, .cta::after {
      animation: none !important;
      transition: none !important;
    }
  }

  .cta:disabled {
    opacity: .6; cursor: not-allowed;
  }
</style>
