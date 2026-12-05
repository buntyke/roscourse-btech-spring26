export const prerender = true;

export function entries() {
  return Array.from({ length: 31 }, (_, n) => ({ n: String(n) }));
}

export function load({ params }) {
  return { n: params.n };
}
