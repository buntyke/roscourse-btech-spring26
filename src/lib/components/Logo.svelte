<script>
  let { size = 40, mono = false } = $props();
</script>

<!-- Course mark: a robot head made of dots (a nod to the dotted VNR VJIET logo) with a ROS-style graph for a mouth. -->
<svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="ROS course robot logo">
  <line x1="32" y1="4" x2="32" y2="13" stroke={mono ? 'currentColor' : 'hsl(35 100% 64%)'} stroke-width="3" stroke-linecap="round" />
  <circle cx="32" cy="5" r="4" fill={mono ? 'currentColor' : 'hsl(35 100% 64%)'} />
  <rect x="8" y="13" width="48" height="42" rx="12" fill={mono ? 'none' : 'hsl(226 63% 20%)'} stroke={mono ? 'currentColor' : 'hsl(35 100% 64%)'} stroke-width="3" />
  <circle cx="22" cy="30" r="5.5" fill={mono ? 'currentColor' : 'hsl(35 100% 64%)'} />
  <circle cx="42" cy="30" r="5.5" fill={mono ? 'currentColor' : 'hsl(35 100% 64%)'} />
  <path d="M20 44 L32 48 L44 44" fill="none" stroke={mono ? 'currentColor' : 'hsl(35 100% 64%)'} stroke-width="2.2" stroke-linejoin="round" />
  <circle cx="20" cy="44" r="2.6" fill={mono ? 'currentColor' : 'hsl(35 100% 64%)'} />
  <circle cx="32" cy="48" r="2.6" fill={mono ? 'currentColor' : 'hsl(35 100% 64%)'} />
  <circle cx="44" cy="44" r="2.6" fill={mono ? 'currentColor' : 'hsl(35 100% 64%)'} />
</svg>
