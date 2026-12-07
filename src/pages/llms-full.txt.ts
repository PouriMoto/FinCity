import type { APIRoute } from 'astro';
import { buildFull } from '../lib/llms';
export const GET: APIRoute = async ({ site }) =>
	new Response(await buildFull(site, ['fa', 'en']), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
