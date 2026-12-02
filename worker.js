import chatHandler from './api/chat.js';
import contactHandler from './api/contact.js';
import {createCloudflareHandler} from './server/cloudflare.js';

const apiHandlers = {
  '/api/chat': createCloudflareHandler(chatHandler),
  '/api/contact': createCloudflareHandler(contactHandler),
};

export default {
  async fetch(request, env) {
    const pathname = new URL(request.url).pathname.replace(/\/+$/, '') || '/';
    const handler = apiHandlers[pathname];

    if (handler) {
      return handler({request, env});
    }

    if (pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({error: 'API route not found.'}), {
        status: 404,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
