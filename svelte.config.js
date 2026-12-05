import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const dev = process.argv.includes('dev');

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// Static build for GitHub Pages. `fallback` makes GitHub Pages serve the
		// SvelteKit error page for unknown URLs.
		adapter: adapter({ fallback: '404.html' }),
		paths: {
			// Set by the deploy workflow to `/<repo-name>` (project pages live under a sub-path).
			base: dev ? '' : (process.env.BASE_PATH ?? '')
		}
	}
};

export default config;
