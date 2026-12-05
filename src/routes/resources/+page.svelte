<script>
  import BookList from '#lib/components/BookList.svelte';
  import { resources } from '#lib/data/content.js';
</script>

<svelte:head><title>Resources · Robot Operating System</title></svelte:head>

<div class="wrap section">
  <h1>Resources</h1>

  <h2>Books</h2>
  <BookList />

  {#each resources as g}
    <h2>{g.group}</h2>
    <div class="list">
      {#each g.items as i}
        <div class="row">
          <a href={i.url} target="_blank" rel="noopener noreferrer">{i.text} ↗</a>
          <span class="muted">{i.note}</span>
        </div>
      {/each}
    </div>
  {/each}
</div>

<style>
  h2 { font-size: 1.25rem; margin-top: 40px; }
  .list { border-top: 2px solid var(--navy); }
  .row { display: grid; grid-template-columns: 330px 1fr; gap: 20px; padding: 14px 6px; border-bottom: 1.5px solid var(--border); }
  .row a { font-family: var(--font-head); font-weight: 600; }
  @media (max-width: 640px) { .row { grid-template-columns: 1fr; gap: 2px; } }
</style>
