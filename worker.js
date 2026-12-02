


export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (url.pathname === "/api/health") {
      try {
        await env.DB.prepare("SELECT 1").first();

        return Response.json({
          success: true,
          message: "DEM CASH INTERNATIONAL backend is running",
          database: "Connected"
        }, { headers: corsHeaders });

      } catch (error) {
        return Response.json({
          success: false,
          message: "Database connection failed"
        }, {
          status: 500,
          headers: corsHeaders
        });
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json({
        success: false,
        message: "API route not available yet"
      }, {
        status: 404,
        headers: corsHeaders
      });
    }

  return new Response("App files are not configured yet.", {
  status: 503,
  headers: corsHeaders
});
  }
};

