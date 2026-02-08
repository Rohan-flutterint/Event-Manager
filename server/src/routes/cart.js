const express = require("express");
const { z } = require("zod");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

const addItemSchema = z.object({
  itemType: z.string().min(2),
  itemId: z.string().uuid(),
  quantity: z.number().int().positive(),
  price: z.number().int().nonnegative()
});

router.get("/", auth(), async (req, res) => {
  const cartResult = await db.query("SELECT * FROM carts WHERE user_id = $1", [req.user.id]);
  const cart = cartResult.rows[0];
  if (!cart) {
    return res.json({ items: [], total: 0 });
  }
  const itemsResult = await db.query("SELECT * FROM cart_items WHERE cart_id = $1", [cart.id]);
  const total = itemsResult.rows.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return res.json({ items: itemsResult.rows, total });
});

router.post("/items", auth(), async (req, res) => {
  const parsed = addItemSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid cart item" });
  }

  const { itemType, itemId, quantity, price } = parsed.data;
  const cartResult = await db.query(
    "INSERT INTO carts (user_id) VALUES ($1) ON CONFLICT (user_id) DO UPDATE SET user_id = $1 RETURNING id",
    [req.user.id]
  );
  const cartId = cartResult.rows[0].id;

  const itemResult = await db.query(
    `INSERT INTO cart_items (cart_id, item_type, item_id, quantity, price)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [cartId, itemType, itemId, quantity, price]
  );
  return res.status(201).json(itemResult.rows[0]);
});

router.delete("/items/:id", auth(), async (req, res) => {
  await db.query("DELETE FROM cart_items WHERE id = $1", [req.params.id]);
  return res.status(204).send();
});

module.exports = router;
