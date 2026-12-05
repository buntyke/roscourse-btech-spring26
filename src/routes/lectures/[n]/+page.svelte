<script>
  import { base } from '#lib/paths.js';
  import Refs from '#lib/components/Refs.svelte';
  import LectureLinks from '#lib/components/LectureLinks.svelte';
  import { lectures } from '#lib/lectures.js';

  let { data } = $props();
  const l = $derived(lectures.find((x) => x.n === Number(data.n)));
  const prev = $derived(lectures.find((x) => x.n === l.n - 1));
  const next = $derived(lectures.find((x) => x.n === l.n + 1));
</script>

<svelte:head><title>Lecture {l.n} · Robot Operating System</title></svelte:head>

<div class="wrap section">
  <h1>Lecture {l.n}</h1>
  <ul class="tp">
    {#each l.topics as t}
      <li>{t.name}{#if t.new} <span class="chip new">Optional</span>{/if}</li>
    {/each}
  </ul>

  {#if l.slides}
    <h2>Slides</h2>
    <LectureLinks {l} />
  {/if}

  <h2>References</h2>
  <Refs refs={l.refs} />

  <nav class="pn">
    {#if prev}<a href="{base}/lectures/{prev.n}/">← Lecture {prev.n}</a>{:else}<span></span>{/if}
    {#if next}<a href="{base}/lectures/{next.n}/">Lecture {next.n} →</a>{/if}
  </nav>
</div>

<style>
  h2 { font-size: 1.15rem; margin: 28px 0 10px; }
  .tp { font-size: 1.2rem; line-height: 1.6; padding-left: 22px; margin: 0; }
  .pn { display: flex; justify-content: space-between; margin-top: 40px; font-weight: 600; }
</style>
