const express = require("express");
const { z } = require("zod");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

const venueSchema = z.object({
  name: z.string().min(2),
  city: z.string().min(2),
  capacity: z.number().int().positive(),
  pricePerDay: z.number().int().positive(),
  features: z.array(z.string()).optional()
});

router.get("/listings", auth(["vendor"]), async (req, res) => {
  const result = await db.query(
    `SELECT venues.* FROM venues
     JOIN vendors ON venues.vendor_id = vendors.id
     WHERE vendors.user_id = $1`,
    [req.user.id]
  );
  return res.json(result.rows);
});

router.post("/venues", auth(["vendor"]), async (req, res) => {
  const parsed = venueSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid venue data" });
  }

  const vendorResult = await db.query("SELECT id FROM vendors WHERE user_id = $1", [req.user.id]);
  const vendor = vendorResult.rows[0];
  if (!vendor) {
    return res.status(404).json({ message: "Vendor profile not found" });
  }

  const { name, city, capacity, pricePerDay, features } = parsed.data;
  const result = await db.query(
    `INSERT INTO venues (vendor_id, name, city, capacity, price_per_day, features)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [vendor.id, name, city, capacity, pricePerDay, features ?? []]
  );
  return res.status(201).json(result.rows[0]);
});

module.exports = router;
