<script>
  import { base } from '#lib/paths.js';
  import { assignments } from '#lib/data/content.js';
</script>

<svelte:head><title>Assignments · Robot Operating System</title></svelte:head>

<div class="wrap section">
  <h1>Assignments</h1>

  {#if assignments.length === 0}
    <p class="muted empty">No assignments yet.</p>
  {:else}
    <div class="list">
      {#each assignments as a}
        <div class="item">
          <span class="chip">{a.unit}</span>
          <h3>{a.title}</h3>
          {#if a.description}<p>{a.description}</p>{/if}
          <p class="muted">{#if a.due}Due {a.due}{/if}</p>
          {#if a.file}<a class="btn gold sm" href="{base}/{a.file}" target="_blank" rel="noopener">Open</a>{/if}
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .empty { margin-top: 18px; }
  .list { margin-top: 20px; border-top: 2px solid var(--navy); }
  .item { padding: 14px 6px; border-bottom: 1.5px solid var(--border); }
  .item h3 { margin: 6px 0; }
</style>
