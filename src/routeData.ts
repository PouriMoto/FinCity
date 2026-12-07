// Adds JSON-LD (LearningResource) to lesson pages. Runs for every Starlight page.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import fs from 'node:fs';
import path from 'node:path';

export const onRequest = defineRouteMiddleware((context) => {
	const { entry, head, lang } = context.locals.starlightRoute;
	// og:image: used automatically once public/images/og/default.(png|jpg|jpeg|webp) exists
	const og = ['png', 'jpg', 'jpeg', 'webp'].find((e) => fs.existsSync(path.join(process.cwd(), 'public', 'images', 'og', `default.${e}`)));
	if (og && context.site) {
		const url = new URL(`/images/og/default.${og}`, context.site).href;
		head.push({ tag: 'meta', attrs: { property: 'og:image', content: url } }, { tag: 'meta', attrs: { name: 'twitter:image', content: url } }, { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } });
	}
	const d = entry.data as { title: string; description?: string; path?: string; access?: string };
	if (!d.path || !entry.id.includes('/learn/')) return;
	head.push({
		tag: 'script',
		attrs: { type: 'application/ld+json' },
		content: JSON.stringify({
			'@context': 'https://schema.org', '@type': 'LearningResource',
			name: d.title, description: d.description, inLanguage: lang,
			isAccessibleForFree: d.access !== 'member', url: new URL(context.url.pathname, context.site).href,
			isPartOf: { '@type': 'Course', name: d.path },
		}),
	});
});
