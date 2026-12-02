export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        status: "ok",
        service: "become-ai-data-engineer",
      });
    }

    return new Response("Become AI Data Engineer", {
      headers: {
        "content-type": "text/plain; charset=utf-8",
      },
    });
  },
};
