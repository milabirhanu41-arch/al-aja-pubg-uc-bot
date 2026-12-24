import express from "express";
import crypto from "crypto";

const app = express();
app.use(express.json());

const API_BASE = process.env.TOPUP_API_URL; // e.g. reseller / lookup API base URL
const API_KEY = process.env.TOPUP_API_KEY;

// 1) Automatic PUBG Player ID Check
app.post("/api/pubg/check-id", async (req, res) => {
  const { playerId } = req.body;
  if (!/^\d{6,14}$/.test(String(playerId || "").trim())) {
    return res.status(400).json({ ok: false, message: "Invalid PUBG Player ID format" });
  }

  try {
    const r = await fetch(`${API_BASE}/info`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-key": API_KEY,
      },
      body: JSON.stringify({ player_id: String(playerId).trim() }),
    });
    const data = await r.json();

    if (!r.ok || !data.success || data.is_ban) {
      return res.status(404).json({
        ok: false,
        message: data.is_ban ? "Account is banned" : "Player not found",
      });
    }

    return res.json({
      ok: true,
      nickname: data.nickname,
      zoneId: data.zone_id || "GLOBAL",
    });
  } catch (err) {
    return res.status(500).json({ ok: false, message: "ID check failed" });
  }
});

// 2) Automatic UC Delivery (called AFTER payment is verified)
async function deliverPubgUc({ orderId, playerId, code }) {
  const clientRequestId = crypto
    .createHash("sha256")
    .update(`${orderId}:${playerId}`)
    .digest("hex");

  const r = await fetch(`${API_BASE}/redeem`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-key": API_KEY,
    },
    body: JSON.stringify({
      player_id: String(playerId),
      code,
      client_request_id: clientRequestId,
    }),
  });

  const data = await r.json();
  return { httpStatus: r.status, data };
}

// Example webhook after payment confirmation
app.post("/api/payments/webhook", async (req, res) => {
  const { orderId, status, playerId, stockCode } = req.body;
  if (status !== "PAID") return res.sendStatus(200);

  // Idempotency: check DB so the same orderId is never delivered twice
  const result = await deliverPubgUc({ orderId, playerId, code: stockCode });
  console.log("Delivery result:", orderId, result);

  return res.json({ received: true, result });
});

app.listen(3000, () => console.log("TopUp backend running on :3000"));
