import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
	const base = (site ?? new URL('https://financecity.example')).href.replace(/\/$/, '');
	return new Response(`User-agent: *\nAllow: /\nDisallow: /fa/me/\nDisallow: /en/me/\n\nSitemap: ${base}/sitemap-index.xml\n# LLM-friendly index: ${base}/llms.txt\n# Full public text: ${base}/llms-full.txt\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
