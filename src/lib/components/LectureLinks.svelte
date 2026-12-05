<script>
  import { base } from '#lib/paths.js';
  let { l } = $props();
</script>

{#if l.slides}
  <div class="links">
    <a class="btn gold sm" href="{base}/{l.slides}" target="_blank" rel="noopener">Slides</a>
    <a class="btn ghost sm" href="{base}/{l.pdf}" target="_blank" rel="noopener">PDF</a>
  </div>
{/if}

<style>
  .links { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  :global(.btn.sm) { padding: 5px 14px; font-size: 0.88rem; }
</style>
