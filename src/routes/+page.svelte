<script>
  import { base } from '#lib/paths.js';
  import GraphBanner from '#lib/components/GraphBanner.svelte';
  import Terminal from '#lib/components/Terminal.svelte';
  import { course, faculty } from '#lib/data/content.js';
</script>

<svelte:head><title>Robot Operating System · {course.code} · VNR VJIET</title></svelte:head>

<section class="hero">
  <GraphBanner />
  <div class="wrap grid">
    <h1>Robot <span>Operating</span> System</h1>
    <Terminal />
  </div>
</section>

<section class="wrap section">
  <h2>Faculty</h2>
  <div class="fac">
    {#each faculty as f}
      <a class="person" href={f.url} target="_blank" rel="noopener noreferrer" aria-label="{f.name}, VNR VJIET profile">
        <img src="{base}/{f.photo}" alt={f.name} width="160" height="160" />
        <b>{f.name}</b>
        <span>{f.role}</span>
      </a>
    {/each}
  </div>
</section>

<style>
  .hero { position: relative; background: var(--navy); overflow: hidden; border-bottom: 3px solid var(--accent); }
  .hero::after { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 25% 50%, hsl(226 63% 20% / 0.85) 0%, hsl(226 63% 20% / 0) 65%); pointer-events: none; }
  .grid { position: relative; z-index: 2; display: grid; grid-template-columns: 1.1fr 1fr; gap: 40px; align-items: center; padding-top: 90px; padding-bottom: 90px; }
  h1 { color: #fff; font-size: clamp(2.4rem, 5.5vw, 4rem); margin: 0; }
  h1 span { color: var(--accent); }
  @media (max-width: 880px) { .grid { grid-template-columns: 1fr; padding-top: 48px; padding-bottom: 48px; } }

  .fac { display: flex; flex-wrap: wrap; gap: 40px; margin-top: 18px; }
  .person { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 200px; text-align: center; text-decoration: none; color: var(--foreground); }
  .person img { width: 160px; height: 160px; border-radius: 50%; object-fit: cover; border: 4px solid var(--card); box-shadow: 0 0 0 3px var(--secondary); transition: box-shadow .2s, transform .2s; margin-bottom: 8px; }
  .person:hover img, .person:focus-visible img { box-shadow: 0 0 0 4px var(--accent); transform: translateY(-3px); }
  .person b { font-family: var(--font-head); font-weight: 600; color: var(--navy); line-height: 1.3; }
  .person span { font-size: 0.85rem; color: var(--muted-fg); }
</style>
