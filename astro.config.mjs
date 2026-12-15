import { defineConfig } from 'astro/config';

const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repository?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;
const base = process.env.GITHUB_ACTIONS === 'true' && repository && !isUserSite
	? `/${repository}`
	: '/';

export default defineConfig({ 
<<<<<<< HEAD
	site: 'https://losagency.co.za',
	base: '/' });
=======
	site: 'http://losagency.co.za',
	base: '/',
});
>>>>>>> c4e49dcba03cdaa4eea1683562972931e362d63e
