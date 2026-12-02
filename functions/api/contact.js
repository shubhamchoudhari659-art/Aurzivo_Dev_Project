import contactHandler from '../../api/contact.js';
import {createCloudflareHandler} from '../../server/cloudflare.js';

export const onRequest = createCloudflareHandler(contactHandler);
