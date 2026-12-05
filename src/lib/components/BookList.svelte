<script>
  import { books } from '#lib/data/content.js';
</script>

<div class="books">
  {#each books as b}
    <div class="book">
      <div class="role">{b.role}</div>
      <div class="info">
        <a class="title" href={b.url} target="_blank" rel="noopener noreferrer">{b.title} ↗</a>
        <div class="detail">{b.detail}</div>
        {#if b.code}<a class="code" href={b.code} target="_blank" rel="noopener noreferrer">Code on GitHub ↗</a>{/if}
      </div>
    </div>
  {/each}
</div>

<style>
  .books { border-top: 2px solid var(--navy); }
  .book { display: grid; grid-template-columns: 330px 1fr; gap: 20px; padding: 16px 6px; border-bottom: 1.5px solid var(--border); }
  .role { font-family: var(--font-mono); font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--muted-fg); padding-top: 4px; }
  .info { display: flex; flex-direction: column; gap: 4px; }
  .title { font-family: var(--font-head); font-weight: 600; font-size: 1.08rem; line-height: 1.35; }
  .detail { color: var(--muted-fg); font-size: 0.95rem; }
  .code { font-size: 0.92rem; font-weight: 500; }
  @media (max-width: 640px) { .book { grid-template-columns: 1fr; gap: 4px; } }
</style>
