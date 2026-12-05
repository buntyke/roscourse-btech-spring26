<script>
  import { base } from '#lib/paths.js';
  import { units } from '#lib/lectures.js';
  import { notes } from '#lib/data/content.js';
  const first = (i) => units.slice(0, i).reduce((a, u) => a + u.count, 0) + 1;
</script>

<svelte:head><title>Lecture Notes · Robot Operating System</title></svelte:head>

<div class="wrap section">
  <h1>Lecture Notes</h1>
  <div class="list">
    {#each units as u, i}
      <div class="item">
        <span class="chip">{u.id}</span>
        <div class="t">{u.title}<small class="muted">Lectures {first(i)} to {first(i) + u.count - 1}</small></div>
        {#if notes[u.id]}
          <a class="btn gold sm" href="{base}/{notes[u.id].file}" target="_blank" rel="noopener">Open notes</a>
        {/if}
      </div>
    {/each}
  </div>
</div>

<style>
  .list { margin-top: 26px; border-top: 2px solid var(--navy); }
  .item { display: grid; grid-template-columns: 90px 1fr auto; gap: 16px; align-items: center; padding: 14px 6px; border-bottom: 1.5px solid var(--border); }
  .t { font-weight: 500; }
  .t small { display: block; font-size: 0.82rem; font-weight: 400; }
  @media (max-width: 700px) { .item { grid-template-columns: 1fr; gap: 6px; } }
</style>
