import chatHandler from '../../api/chat.js';
import {createCloudflareHandler} from '../../server/cloudflare.js';

export const onRequest = createCloudflareHandler(chatHandler);
