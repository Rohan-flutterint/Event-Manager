const express = require("express");
const { z } = require("zod");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

const checkoutSchema = z.object({
  provider: z.string().min(2),
  amount: z.number().int().positive()
});

router.post("/", auth(), async (req, res) => {
  const parsed = checkoutSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid checkout data" });
  }

  const { provider, amount } = parsed.data;
  const orderResult = await db.query(
    "INSERT INTO orders (user_id, total, status) VALUES ($1, $2, $3) RETURNING *",
    [req.user.id, amount, "pending"]
  );
  const order = orderResult.rows[0];

  const paymentResult = await db.query(
    "INSERT INTO payments (order_id, provider, status, amount) VALUES ($1, $2, $3, $4) RETURNING *",
    [order.id, provider, "initiated", amount]
  );

  return res.status(201).json({
    order,
    payment: paymentResult.rows[0],
    message: "Payment intent created. Redirect client to gateway."
  });
});

module.exports = router;
