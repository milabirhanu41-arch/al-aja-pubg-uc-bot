import "dotenv/config";
import express from "express";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.BOT_TOKEN;
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID;
const APP_URL = process.env.APP_URL || `http://localhost:${PORT}`;
const WALIYA_BASE = "https://waliyatopup.com/api";

const pricesPath = path.join(__dirname, "prices.json");
const orders = new Map();
const referrals = new Map();
const userReferrer = new Map();

// Optional: map "Game|Package" -> { topUpId, serviceId } when enabling Waliya auto-order
const WALIYA_MAP = {};

function loadPrices() {
  try {
    return JSON.parse(fs.readFileSync(pricesPath, "utf8"));
  } catch {
    return {};
  }
}

async function tgApi(method, payload) {
  if (!BOT_TOKEN) return null;
  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
}

async function getWaliyaToken() {
  if (!process.env.WALIYA_PUBLIC_KEY || !process.env.WALIYA_SECRET_KEY) return null;
  const res = await fetch(`${WALIYA_BASE}/generate/authorization-token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `PublicKey: ${process.env.WALIYA_PUBLIC_KEY} SecretKey: ${process.env.WALIYA_SECRET_KEY}`
    }
  });
  const data = await res.json();
  return data?.token || data?.data?.token || null;
}

async function placeWaliyaOrder({ topUpId, serviceId, userId, zoneName = "" }) {
  const token = await getWaliyaToken();
  if (!token) throw new Error("Waliya token unavailable");
  const res = await fetch(`${WALIYA_BASE}/top-up/make-order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      topUpId: Number(topUpId),
      serviceId: Number(serviceId),
      User_Id: String(userId),
      Zone_Name: String(zoneName)
    })
  });
  return res.json();
}

app.get("/api/prices", (_req, res) => {
  res.json({ ok: true, prices: loadPrices() });
});

app.get("/api/referral/:userId", (req, res) => {
  const userId = String(req.params.userId);
  const rec = referrals.get(userId) || { count: 0, invited: [] };
  res.json({
    ok: true,
    link: `https://t.me/EthioGamerTopUpbot?start=ref_${userId}`,
    invitedCount: rec.count
  });
});

app.post("/api/orders", async (req, res) => {
  const { game, pkg, price, playerId, payment, receiptRef, buyerTelegramId } = req.body || {};
  if (!game || !pkg || !playerId) {
    return res.status(400).json({ ok: false, message: "Missing required fields" });
  }

  const prices = loadPrices();
  const serverPrice = prices?.[game]?.[pkg] ?? Number(price || 0);
  const orderId = "EG-" + crypto.randomInt(100000, 999999);

  const order = {
    orderId,
    game,
    pkg,
    price: serverPrice,
    playerId: String(playerId).trim(),
    payment: payment || "Telebirr",
    receiptRef: String(receiptRef || "").trim(),
    buyerTelegramId: buyerTelegramId || null,
    status: "PENDING_APPROVAL",
    createdAt: new Date().toISOString()
  };
  orders.set(orderId, order);

  if (ADMIN_CHAT_ID) {
    const text =
      `🎮 <b>ETHIO GAMER TOP UP — New Order</b>\n` +
      `Order: <code>${orderId}</code>\n` +
      `Game: <b>${game}</b> (${pkg})\n` +
      `Player ID: <code>${order.playerId}</code>\n` +
      `Amount: <b>${order.price} ETB</b> via <b>${order.payment}</b>\n` +
      `Receipt Ref: <code>${order.receiptRef || "N/A"}</code>\n\n` +
      `CBE: <code>1000670104994</code> (MELAKU MESAY)\n` +
      `TELEBIRR: <code>0907981883</code> (MASAMO)`;

    await tgApi("sendMessage", {
      chat_id: ADMIN_CHAT_ID,
      text,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [[
          { text: "✅ Approve", callback_data: `approve:${orderId}` },
          { text: "❌ Reject", callback_data: `reject:${orderId}` }
        ]]
      }
    });
  }

  res.json({ ok: true, order });
});

app.post("/api/telegram/webhook", async (req, res) => {
  const msg = req.body?.message;
  if (msg?.text?.startsWith("/start")) {
    const parts = msg.text.trim().split(/\s+/);
    const param = parts[1] || "";
    const buyerId = String(msg.from.id);

    if (param.startsWith("ref_")) {
      const referrerId = param.replace("ref_", "").trim();
      if (referrerId && referrerId !== buyerId && !userReferrer.has(buyerId)) {
        userReferrer.set(buyerId, referrerId);
        const rec = referrals.get(referrerId) || { count: 0, invited: [] };
        rec.count += 1;
        rec.invited.push(buyerId);
        referrals.set(referrerId, rec);
      }
    }

    await tgApi("sendMessage", {
      chat_id: msg.chat.id,
      text:
        `🎮 <b>ETHIO GAMER TOP UP</b>\n` +
        `🔗 <code>https://t.me/EthioGamerTopUpbot?start=ref_${buyerId}</code>`,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [[
          { text: "🚀 Launch Mini App", web_app: { url: APP_URL } }
        ]]
      }
    });
    return res.sendStatus(200);
  }

  const cb = req.body?.callback_query;
  if (cb) {
    const [action, orderId] = String(cb.data || "").split(":");
    const order = orders.get(orderId);
    if (!order) {
      await tgApi("answerCallbackQuery", { callback_query_id: cb.id, text: "Order not found" });
      return res.sendStatus(200);
    }

    if (order.status === "COMPLETED" || order.status === "REJECTED") {
      await tgApi("answerCallbackQuery", { callback_query_id: cb.id, text: `Already ${order.status}` });
      return res.sendStatus(200);
    }

    if (action === "approve") {
      const mapping = WALIYA_MAP[`${order.game}|${order.pkg}`];
      if (mapping && process.env.WALIYA_PUBLIC_KEY && process.env.WALIYA_SECRET_KEY) {
        try {
          await placeWaliyaOrder({ ...mapping, userId: order.playerId });
        } catch (err) {
          await tgApi("answerCallbackQuery", { callback_query_id: cb.id, text: "Waliya error" });
          return res.sendStatus(200);
        }
      }
      order.status = "COMPLETED";
      await tgApi("answerCallbackQuery", { callback_query_id: cb.id, text: "Approved!" });
      if (order.buyerTelegramId) {
        await tgApi("sendMessage", {
          chat_id: order.buyerTelegramId,
          text: `✅ <b>ETHIO GAMER TOP UP</b>: Order <code>${orderId}</code> (${order.pkg}) completed!`,
          parse_mode: "HTML"
        });
      }
    } else if (action === "reject") {
      order.status = "REJECTED";
      await tgApi("answerCallbackQuery", { callback_query_id: cb.id, text: "Rejected" });
      if (order.buyerTelegramId) {
        await tgApi("sendMessage", {
          chat_id: order.buyerTelegramId,
          text: `❌ <b>ETHIO GAMER TOP UP</b>: Order <code>${orderId}</code> rejected.`,
          parse_mode: "HTML"
        });
      }
    }
  }

  res.sendStatus(200);
});

app.get("/api/orders", (_req, res) => {
  res.json({ ok: true, orders: Array.from(orders.values()) });
});

app.listen(PORT, () => console.log(`Running on ${APP_URL}`));
