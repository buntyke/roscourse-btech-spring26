<script>
  import { base } from '#lib/paths.js';
  import Refs from '#lib/components/Refs.svelte';
  import LectureLinks from '#lib/components/LectureLinks.svelte';
  import { lectures, units } from '#lib/lectures.js';
  import { notes } from '#lib/data/content.js';

  let q = $state('');
  const text = (l) => (`Lecture ${l.n} ` + l.topics.map((t) => t.name + (t.new ? ' optional' : '')).join(' ') + ' ' + JSON.stringify(l.refs)).toLowerCase();
  const words = $derived(q.toLowerCase().split(/\s+/).filter(Boolean));
  const shown = $derived(lectures.filter((l) => words.every((w) => text(l).includes(w))));
  const intro = $derived(shown.filter((l) => l.unit === 'Intro'));
  const byUnit = $derived(units.map((u) => ({ ...u, items: shown.filter((l) => l.unit === u.id) })).filter((u) => u.items.length));
  const anchor = (id) => id.replace(' ', '-');
</script>

<svelte:head><title>Lecture plan · Robot Operating System</title></svelte:head>

<div class="wrap section">
  <h1>Lecture Plan</h1>

  <input class="search" type="search" placeholder="Search topics, references or lecture number" aria-label="Search the lecture plan" bind:value={q} />
  {#if q && !shown.length}<p class="muted">No lecture matches "{q}".</p>{/if}

  <nav class="units" aria-label="Jump to unit">
    <a href="#Intro">Lecture 0</a>
    {#each units as u}<a href="#{anchor(u.id)}">{u.id}</a>{/each}
  </nav>

  {#snippet row(l)}
    <div class="row" id={l.n === 0 ? undefined : `L${l.n}`}>
      <div class="num"><a href="{base}/lectures/{l.n}/">{l.n}</a></div>
      <div class="topics">
        {#each l.topics as t}
          <span class="topic">{t.name}{#if t.new} <span class="chip new">Optional</span>{/if}</span>
        {/each}
      </div>
      <div class="refs"><Refs refs={l.refs} /></div>
      <div class="mat"><LectureLinks {l} /></div>
    </div>
  {/snippet}

  {#if intro.length}
  <section id="Intro" class="unit">
    <h2>Introduction</h2>
    <div class="head"><span>Lecture</span><span>Topics</span><span>References</span><span>Materials</span></div>
    {#each intro as l}{@render row(l)}{/each}
  </section>
  {/if}

  {#each byUnit as u}
    <section id={anchor(u.id)} class="unit">
      <h2><span class="chip">{u.id}</span> {u.title} <small>{u.count} lectures</small>{#if notes[u.id]}<a class="btn ghost sm" href="{base}/{notes[u.id].file}" target="_blank" rel="noopener">Unit notes</a>{/if}</h2>
      <div class="head"><span>Lecture</span><span>Topics</span><span>References</span><span>Materials</span></div>
      {#each u.items as l}{@render row(l)}{/each}
    </section>
  {/each}
</div>

<style>
  .callout { background: var(--secondary); border: 1.5px solid var(--accent); border-radius: 14px; padding: 18px 22px; margin: 26px 0 18px; }
  .callout h3 { margin-bottom: 6px; }
  .callout ul { margin: 8px 0 12px; padding-left: 20px; }
  .small { font-size: 0.88rem; margin: 0; }
  .search { width: 100%; max-width: 460px; margin-top: 18px; padding: 10px 16px; font: inherit; border: 1.5px solid var(--border); border-radius: 999px; background: #fff; color: var(--foreground); }
  .search:focus { outline: 2px solid var(--primary); border-color: var(--primary); }
  .units { position: sticky; top: 65px; z-index: 10; display: flex; flex-wrap: wrap; gap: 8px; padding: 10px 0; background: var(--background); border-bottom: 1.5px solid var(--border); margin-bottom: 6px; margin-top: 18px; }
  .units a { font-family: var(--font-head); font-weight: 600; font-size: 0.92rem; text-decoration: none; padding: 5px 14px; border-radius: 999px; border: 1.5px solid var(--primary); color: var(--primary); }
  .units a:hover { background: var(--primary); color: #fff; }
  .unit { padding-top: 36px; scroll-margin-top: 120px; }
  .unit h2 .btn { margin-left: 12px; vertical-align: middle; }
  .unit h2 small { font-family: var(--font-mono); font-size: 0.8rem; font-weight: 400; color: var(--muted-fg); margin-left: 8px; }
  .head, .row { display: grid; grid-template-columns: 64px 1.15fr 1.35fr 190px; gap: 18px; }
  .head { font-family: var(--font-mono); font-size: 0.74rem; text-transform: uppercase; letter-spacing: .12em; color: var(--muted-fg); padding: 0 6px 8px; border-bottom: 2px solid var(--navy); }
  .row { padding: 14px 6px; border-bottom: 1.5px solid var(--border); align-items: start; }
  .row:hover { background: #fff; }
  .num a { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: var(--primary); color: #fff; font-family: var(--font-head); font-weight: 600; text-decoration: none; }
  .num a:hover { background: var(--accent); color: var(--foreground); }
  .topics { display: flex; flex-direction: column; gap: 4px; font-weight: 500; }
  @media (max-width: 880px) {
    .head { display: none; }
    .row { grid-template-columns: 52px 1fr; }
    .refs, .mat { grid-column: 2; }
  }
</style>
