<script>
  import { base } from '#lib/paths.js';
  import { faculty } from '#lib/data/content.js';
</script>

<svelte:head><title>Faculty · Robot Operating System</title></svelte:head>

<div class="wrap section">
  <h1>Faculty</h1>
  <div class="fac">
    {#each faculty as f}
      <a class="person" href={f.url} target="_blank" rel="noopener noreferrer" aria-label="{f.name}, VNR VJIET profile">
        <img src="{base}/{f.photo}" alt={f.name} width="160" height="160" />
        <b>{f.name}</b>
        <span>{f.role}</span>
      </a>
    {/each}
  </div>
</div>

<style>
  .fac { display: flex; flex-wrap: wrap; gap: 40px; margin-top: 26px; }
  .person { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 200px; text-align: center; text-decoration: none; color: var(--foreground); }
  .person img { width: 160px; height: 160px; border-radius: 50%; object-fit: cover; border: 4px solid var(--card); box-shadow: 0 0 0 3px var(--secondary); transition: box-shadow .2s, transform .2s; margin-bottom: 8px; }
  .person:hover img, .person:focus-visible img { box-shadow: 0 0 0 4px var(--accent); transform: translateY(-3px); }
  .person b { font-family: var(--font-head); font-weight: 600; color: var(--navy); line-height: 1.3; }
  .person span { font-size: 0.85rem; color: var(--muted-fg); }
</style>
