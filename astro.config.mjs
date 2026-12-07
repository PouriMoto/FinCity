// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: process.env.SITE_URL || 'https://financecity.example',
	redirects: { '/': '/fa/' },
	integrations: [
		sitemap({
			filter: (page) => !/\/me\/?$/.test(page),
			i18n: { defaultLocale: 'fa', locales: { fa: 'fa-IR', en: 'en-US' } },
		}),
		starlight({
			title: { fa: 'شهر مالی', en: 'Finance City' },
			defaultLocale: 'fa',
			locales: {
				fa: { label: 'فارسی', lang: 'fa', dir: 'rtl' },
				en: { label: 'English', lang: 'en', dir: 'ltr' },
			},
			customCss: [
				'@fontsource/vazirmatn/400.css',
				'@fontsource/vazirmatn/600.css',
				'@fontsource/vazirmatn/800.css',
				'./src/styles/fc.css',
			],
			components: {
				Footer: './src/components/Footer.astro',
				SocialIcons: './src/components/SocialIcons.astro',
			},
			routeMiddleware: './src/routeData.ts',
			lastUpdated: false,
			pagination: true,
			favicon: '/favicon.svg',
			sidebar: [
				{
					label: 'مسیرها',
					translations: { en: 'Paths' },
					items: [{ autogenerate: { directory: 'paths' } }],
				},
				{
					label: 'تاب‌آوری مالی',
					translations: { en: 'Financial Resilience' },
					items: [{ autogenerate: { directory: 'learn/resilience' } }],
				},
			],
		}),
	],
});
