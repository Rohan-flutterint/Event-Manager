const express = require("express");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/dashboard", auth(["admin"]), async (req, res) => {
  const users = await db.query("SELECT id, email, full_name, role FROM users ORDER BY created_at DESC");
  const orders = await db.query("SELECT * FROM orders ORDER BY created_at DESC LIMIT 10");
  return res.json({ users: users.rows, recentOrders: orders.rows });
});

router.get("/ratings", auth(["admin"]), async (req, res) => {
  const ratings = await db.query("SELECT * FROM ratings ORDER BY created_at DESC LIMIT 50");
  return res.json(ratings.rows);
});

module.exports = router;
