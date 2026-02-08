const express = require("express");
const { z } = require("zod");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

const preferenceSchema = z.object({
  city: z.string().min(2),
  eventType: z.string().min(2),
  budgetMin: z.number().int().nonnegative().optional(),
  budgetMax: z.number().int().nonnegative().optional(),
  guests: z.number().int().positive().optional()
});

router.get("/", auth(), async (req, res) => {
  const result = await db.query("SELECT * FROM preferences WHERE user_id = $1", [req.user.id]);
  return res.json(result.rows[0] ?? null);
});

router.put("/", auth(), async (req, res) => {
  const parsed = preferenceSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid preference data" });
  }
  const { city, eventType, budgetMin, budgetMax, guests } = parsed.data;
  const result = await db.query(
    `INSERT INTO preferences (user_id, city, event_type, budget_min, budget_max, guests)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (user_id)
     DO UPDATE SET city = $2, event_type = $3, budget_min = $4, budget_max = $5, guests = $6
     RETURNING *`,
    [req.user.id, city, eventType, budgetMin ?? null, budgetMax ?? null, guests ?? null]
  );
  return res.json(result.rows[0]);
});

module.exports = router;
