

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      try {
        await env.DB.prepare("SELECT 1").first();

        return Response.json({
          success: true,
          message: "DEM CASH INTERNATIONAL backend is running",
          database: "Connected"
        });
      } catch (error) {
        return Response.json({
          success: false,
          message: "Database connection failed"
        }, { status: 500 });
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json({
        success: false,
        message: "API route not available yet"
      }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  }
};
