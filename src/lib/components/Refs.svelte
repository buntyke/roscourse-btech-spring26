<script>
  import { base } from '#lib/paths.js';
  let { refs = [] } = $props();
  const label = { S: 'Textbook', M: 'Reference' };
</script>

<ul class="refs">
  {#each refs as r}
    <li>
      {#if r.kind === 'book'}
        <span class="chip soft" title={r.src === 'S' ? 'ROS 2 from Scratch (Renard)' : 'Mastering ROS 2 (Joseph and Cacace)'}>{label[r.src]}</span> {r.text}
      {:else if r.kind === 'ros1'}
        <span class="chip ros1">ROS 1</span> <a href={r.url} target="_blank" rel="noopener noreferrer">{r.text}</a>
      {:else if r.kind === 'web'}
        <span class="chip soft">Web</span> <a href={r.url} target="_blank" rel="noopener noreferrer">{r.text}</a>
      {:else}
        {r.text}
      {/if}
    </li>
  {/each}
</ul>

<style>
  .refs { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; font-size: 0.93rem; }
  li { line-height: 1.4; }
</style>
