export class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function readJsonBody(req, maxBytes = 12000) {
  let raw;

  if (req.body !== undefined) {
    raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
  } else {
    const chunks = [];
    let size = 0;

    for await (const chunk of req) {
      size += chunk.length;
      if (size > maxBytes) {
        throw new RequestError(413, 'Request is too large.');
      }
      chunks.push(chunk);
    }

    raw = Buffer.concat(chunks).toString('utf8');
  }

  if (Buffer.byteLength(raw || '', 'utf8') > maxBytes) {
    throw new RequestError(413, 'Request is too large.');
  }

  let body;
  try {
    body = JSON.parse(raw || '');
  } catch {
    throw new RequestError(400, 'Please submit valid JSON.');
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new RequestError(400, 'Please submit a valid request.');
  }

  return body;
}

export function respond(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

export function cleanText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}
