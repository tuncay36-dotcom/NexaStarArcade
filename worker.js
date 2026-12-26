export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method === "POST") {
      try {
        const body = await request.json();
        const userId = body.userId;
        const packId = body.packId;

        const packs = {
          energy5: { title: "Starter Energy", desc: "+5 Race Energy", stars: 15 },
          spin5:   { title: "Lucky Wheel Pack", desc: "+5 VIP Wheel Spins", stars: 35 },
          turbo:   { title: "Super Turbo Kit", desc: "+10 Energy + 5 Spins + 1000 Gems", stars: 60 },
          miner2:  { title: "Quantum Miner", desc: "+2 Mining Rig Levels", stars: 100 },
          mult1:   { title: "Gold Multiplier Pack", desc: "+1 Score Multiplier + 2500 Gems", stars: 150 },
          vip:     { title: "EMPEROR VIP PACK", desc: "VIP Status + Energy + Spins + Gems", stars: 250 }
        };

        const selected = packs[packId];
        if (!selected) {
          return new Response(JSON.stringify({ ok: false, error: "Invalid pack" }), { headers: corsHeaders });
        }

        const BOT_TOKEN = env.BOT_TOKEN || "9054742664:AAHO-baIXr5K5EDhRgki28EgLdR0mPY-KZo";
        const host = "api.telegram.org";
        const endpoint = "https://" + host + "/bot" + BOT_TOKEN + "/createInvoiceLink";

        const tgRes = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: selected.title,
            description: selected.desc,
            payload: JSON.stringify({ userId: userId, packId: packId }),
            currency: "XTR",
            prices: [{ label: selected.title, amount: selected.stars }]
          })
        });

        const data = await tgRes.json();
        return new Response(JSON.stringify(data), {
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      } catch (err) {
        return new Response(JSON.stringify({ ok: false, error: err.message }), { headers: corsHeaders });
      }
    }

    return new Response("NexaStar 3D Worker Active", { headers: corsHeaders });
  }
};
