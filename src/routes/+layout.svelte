<script>
  import '../app.css';
  import { base } from '#lib/paths.js';
  import { page } from '$app/state';
  import Logo from '#lib/components/Logo.svelte';
  import { course } from '#lib/data/content.js';

  let { children } = $props();
  let open = $state(false);
  const nav = [
    ['/', 'Home'],
    ['/lectures/', 'Lecture Plan'],
    ['/notes/', 'Notes'],
    ['/assignments/', 'Assignments'],
    ['/syllabus/', 'Syllabus'],
    ['/resources/', 'Resources'],
    ['/faculty/', 'Faculty']
  ];
  const here = (p) => (p === '/' ? page.url.pathname === `${base}/` : page.url.pathname.startsWith(`${base}${p}`));
</script>

<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="wrap bar">
    <a class="brand" href="{base}/" onclick={() => (open = false)}>
      <Logo size={38} />
      <span><b>ROS</b> · {course.code}</span>
    </a>
    <button class="burger" aria-label="Menu" aria-expanded={open} onclick={() => (open = !open)}>
      <span></span><span></span><span></span>
    </button>
    <nav class:open>
      {#each nav as [p, t]}
        <a href="{base}{p}" class:active={here(p)} onclick={() => (open = false)}>{t}</a>
      {/each}
    </nav>
  </div>
</header>

<main id="main">{@render children()}</main>

<footer>
  <div class="wrap foot">
    <img src="{base}/vnrvjiet-logo-gold.png" alt="VNR Vignana Jyothi Institute of Engineering and Technology" height="54" />
    <div>
      <p><b>{course.title}</b> · {course.code} · {course.programme} · {course.year}</p>
      <p class="small">{course.institute}, Hyderabad</p>
    </div>
  </div>
</footer>

<style>
  .skip { position: absolute; left: -999px; top: 0; background: var(--accent); color: var(--navy); padding: 8px 14px; z-index: 50; }
  .skip:focus { left: 8px; top: 8px; }
  header { position: sticky; top: 0; z-index: 30; background: var(--navy); border-bottom: 3px solid var(--accent); }
  .bar { display: flex; align-items: center; justify-content: space-between; min-height: 62px; gap: 16px; }
  .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: #fff; font-family: var(--font-head); font-size: 1.05rem; letter-spacing: 0.02em; }
  .brand b { color: var(--accent); letter-spacing: 0.12em; }
  nav { display: flex; gap: 4px; flex-wrap: wrap; }
  nav a { color: #fff; text-decoration: none; font-family: var(--font-head); font-weight: 500; font-size: 0.95rem; padding: 7px 12px; border-radius: 999px; }
  nav a:hover { background: #ffffff18; color: #fff; }
  nav a.active { background: var(--accent); color: var(--foreground); }
  .burger { display: none; background: none; border: 0; padding: 8px; cursor: pointer; }
  .burger span { display: block; width: 24px; height: 2.5px; background: var(--accent); margin: 5px 0; }
  @media (max-width: 860px) {
    .burger { display: block; }
    nav { display: none; position: absolute; left: 0; right: 0; top: 100%; background: var(--navy); padding: 10px 16px 16px; flex-direction: column; border-bottom: 3px solid var(--accent); }
    nav.open { display: flex; }
  }
  main { min-height: 70vh; }
  footer { background: var(--navy); color: #fff; padding: 34px 0; margin-top: 40px; border-top: 3px solid var(--accent); }
  .foot { display: flex; gap: 28px; align-items: center; flex-wrap: wrap; }
  .foot p { margin: 0 0 4px; }
  .small { font-size: 0.88rem; color: hsl(226 30% 80%); }
</style>
