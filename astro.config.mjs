// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages: https://maisondev.github.io/seguranca-da-informacao
export default defineConfig({
	site: 'https://maisondev.github.io',
	base: '/seguranca-da-informacao',
	prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
	integrations: [
		starlight({
			title: 'Segurança da Informação',
			description:
				'Curadoria de teoria de segurança da informação organizada pela CompTIA Security+ (SY0-701), com foco no que mais cai em concursos.',
			defaultLocale: 'root',
			locales: { root: { label: 'Português', lang: 'pt-BR' } },
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/maisondev/seguranca-da-informacao' },
			],
			sidebar: [
				{
					label: '1. Fundamentos',
					items: [{ autogenerate: { directory: 'fundamentos' } }],
				},
			],
		}),
	],
});
