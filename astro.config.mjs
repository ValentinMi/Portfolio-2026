// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://valentin.webxfactory.fr',
    output: 'static',
    integrations: [sitemap()],
    image: {
        // Skill icon hosts used by Skills.astro (inferSize only fetches allowed domains)
        domains: [
            'cdn.jsdelivr.net',
            'tanstack.com',
            'elysiajs.com',
            'avatars.githubusercontent.com',
        ],
    },
    build: {
        format: 'directory'
    }
});
