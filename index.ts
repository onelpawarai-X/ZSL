export default {
  fetch(_request: Request): Response {
    return new Response("ZSL — Zyraxon Sovereign License presentation", {
      status: 200,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
