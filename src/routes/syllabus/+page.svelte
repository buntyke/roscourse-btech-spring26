<script>
  import BookList from '#lib/components/BookList.svelte';
  import { course, objectives, outcomes } from '#lib/data/content.js';
  import { syllabusUnits } from '#lib/lectures.js';
</script>

<svelte:head><title>Syllabus · Robot Operating System</title></svelte:head>

<div class="wrap section">
  <h1>Syllabus</h1>
  <p class="muted">{course.code} · {course.title} · {course.programme} · {course.scheme}</p>

  <h2>Objectives</h2>
  <ol class="objs">{#each objectives as o}<li>{o}</li>{/each}</ol>

  <h2>Outcomes</h2>
  <p class="muted">After completion of the course, the student should be able to:</p>
  <div class="cos">{#each outcomes as c}<div class="co"><span class="chip">{c.id}</span><span>{c.text}</span></div>{/each}</div>

  <h2>Units and topics</h2>
  <div class="units">
    {#each syllabusUnits as u}
      <details open>
        <summary><span class="chip">{u.id}</span> {u.title}</summary>
        <ul>
          {#each u.topics as t}
            <li>{t.name}{#if t.new} <span class="chip new">Optional</span>{/if}</li>
          {/each}
        </ul>
      </details>
    {/each}
  </div>

  <h2>Books</h2>
  <BookList />
</div>

<style>
  h2 { margin-top: 44px; }
  .objs { padding-left: 22px; display: grid; gap: 8px; }
  .cos { display: grid; gap: 10px; }
  .co { display: grid; grid-template-columns: 64px 1fr; gap: 12px; align-items: start; }
  .units { display: grid; gap: 14px; }
  summary { cursor: pointer; font-family: var(--font-head); font-weight: 600; font-size: 1.1rem; }
  details ul { columns: 2; column-gap: 32px; margin: 14px 0 0; padding-left: 20px; }
  details li { break-inside: avoid; margin-bottom: 4px; }
  @media (max-width: 700px) { details ul { columns: 1; } }
  details { border-top: 1.5px solid var(--border); padding-top: 12px; }
</style>
