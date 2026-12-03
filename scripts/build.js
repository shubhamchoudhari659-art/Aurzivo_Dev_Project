import {build} from 'vite';

process.env.VITE_COMING_SOON = 'false';

await build({mode: 'production'});
await import('./generate-static-seo.js');
await import('./validate-static-seo.js');
