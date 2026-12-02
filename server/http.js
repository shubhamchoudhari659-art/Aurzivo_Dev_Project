export class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function decodeChunks(chunks, size) {
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

async function readWebStream(stream, maxBytes) {
  const reader = stream.getReader();
  const chunks = [];
  let size = 0;

  try {
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        throw new RequestError(413, 'Request is too large.');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  return decodeChunks(chunks, size);
}

export async function readJsonBody(req, maxBytes = 12000) {
  let raw;

  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      raw = req.body;
    } else if (req.body && typeof req.body.getReader === 'function') {
      raw = await readWebStream(req.body, maxBytes);
    } else {
      raw = JSON.stringify(req.body);
    }
  } else {
    const chunks = [];
    let size = 0;

    for await (const chunk of req) {
      const bytes = chunk instanceof Uint8Array
        ? chunk
        : new TextEncoder().encode(String(chunk));
      size += bytes.byteLength;
      if (size > maxBytes) {
        throw new RequestError(413, 'Request is too large.');
      }
      chunks.push(bytes);
    }

    raw = decodeChunks(chunks, size);
  }

  if (new TextEncoder().encode(raw || '').byteLength > maxBytes) {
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
