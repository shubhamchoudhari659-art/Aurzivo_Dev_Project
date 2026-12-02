export function createCloudflareHandler(handler) {
  return async function onRequest({request, env}) {
    const headers = new Headers();
    const response = {
      statusCode: 200,
      setHeader(name, value) {
        headers.set(name, value);
      },
      end(body) {
        this.body = body;
      },
    };

    await handler(request, response, env);
    return new Response(response.body, {
      status: response.statusCode,
      headers,
    });
  };
}
