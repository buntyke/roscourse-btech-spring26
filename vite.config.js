import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// BASE_PATH is set by the GitHub Pages workflow, e.g. "/ros-course-vnrvjiet".
// Leave it empty for a user site (name.github.io) or local development.
const base = process.env.BASE_PATH ?? '';

export default defineConfig({
  define: { __BASE__: JSON.stringify(base) },
  plugins: [
    sveltekit({
      adapter: adapter({ pages: 'build', assets: 'build', strict: true }),
      paths: { base, relative: false },
      prerender: { handleHttpError: 'warn' }
    })
  ]
});
