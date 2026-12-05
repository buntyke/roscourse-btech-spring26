<script>
  import { onMount } from 'svelte';
  // Two panes, like two terminals running the ROS 2 talker/listener demo.
  let n = $state(0);
  let talk = $state([]);
  let hear = $state([]);
  onMount(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = () => {
      n += 1;
      talk = [...talk, `[INFO] [talker]: Publishing: 'Hello World: ${n}'`].slice(-4);
      setTimeout(() => { hear = [...hear, `[INFO] [listener]: I heard: [Hello World: ${n}]`].slice(-4); }, 420);
    };
    step();
    if (reduce) { step(); step(); return; }
    const id = setInterval(step, 1500);
    return () => clearInterval(id);
  });
</script>

<div class="term" aria-label="Animated terminal showing the ROS 2 talker and listener demo">
  <div class="bar"><span></span><span></span><span></span><em>ros2 · talker ⇄ listener</em></div>
  <div class="pane">
    <div class="cmd">$ ros2 run demo_nodes_cpp talker</div>
    {#each talk as l (l)}<div class="out">{l}</div>{/each}
  </div>
  <div class="pane">
    <div class="cmd">$ ros2 run demo_nodes_cpp listener</div>
    {#each hear as l (l)}<div class="out hear">{l}</div>{/each}
  </div>
</div>

<style>
  .term { background: hsl(226 63% 12%); border: 1px solid #ffffff22; border-radius: 12px; font-family: var(--font-mono); font-size: 0.78rem; color: #e8e2d2; overflow: hidden; box-shadow: 0 20px 50px #0008; }
  .bar { display: flex; align-items: center; gap: 6px; padding: 9px 12px; background: hsl(226 63% 16%); }
  .bar span { width: 10px; height: 10px; border-radius: 50%; background: #444; }
  .bar span:first-child { background: hsl(35 100% 64%); }
  .bar em { margin-left: auto; font-style: normal; color: #8f897a; font-size: 0.72rem; }
  .pane { padding: 10px 14px; min-height: 108px; border-top: 1px solid #ffffff14; }
  .cmd { color: hsl(35 100% 64%); margin-bottom: 4px; }
  .out { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #cfc8b6; animation: in .35s ease; }
  .hear { color: #9ee3bd; }
  @keyframes in { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: none; } }
</style>
