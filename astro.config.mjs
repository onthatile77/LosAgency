import { defineConfig } from 'astro/config';

const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repository?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;
const base = process.env.GITHUB_ACTIONS === 'true' && repository && !isUserSite
	? `/${repository}`
	: '/';

export default defineConfig({ 
	site: 'https://losagency.co.za',
	base: '/',
	integrations: [sitemap()],		
});
