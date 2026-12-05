export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    const WEBHOOK = "https://discord.com/api/webhooks/1576214216732577894/5_FLh6TB41-EkIL2cYq7WfhJTUsW-HvEeTovoPRN37m2hAltwWY7izucakRVPMbAIM5g"; // webhook caché ici

    try {
      const body = await request.json();
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      return new Response("ok", { 
        status: 200,
        headers: { "Access-Control-Allow-Origin": "*" }
      });
    } catch (e) {
      return new Response("error", { status: 500 });
    }
  }
};
