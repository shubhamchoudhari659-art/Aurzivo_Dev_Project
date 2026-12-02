import {defineConfig, loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
import chatHandler from './api/chat.js';
import contactHandler from './api/contact.js';

function localApiPlugin() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res, next) => {
        Promise.resolve(contactHandler(req, res)).catch(next);
      });
      server.middlewares.use('/api/chat', (req, res, next) => {
        Promise.resolve(chatHandler(req, res)).catch(next);
      });
    },
  };
}

export default defineConfig(({mode}) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return {
    plugins: [react(), localApiPlugin()],
  };
});