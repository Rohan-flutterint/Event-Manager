const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  const { city, minCapacity, maxPrice, minRating } = req.query;
  const filters = [];
  const values = [];

  if (city) {
    values.push(city);
    filters.push(`city = $${values.length}`);
  }
  if (minCapacity) {
    values.push(Number(minCapacity));
    filters.push(`capacity >= $${values.length}`);
  }
  if (maxPrice) {
    values.push(Number(maxPrice));
    filters.push(`price_per_day <= $${values.length}`);
  }
  if (minRating) {
    values.push(Number(minRating));
    filters.push(`rating >= $${values.length}`);
  }

  const where = filters.length ? `WHERE ${filters.join(" AND ")}` : "";
  const result = await db.query(`SELECT * FROM venues ${where} ORDER BY rating DESC`, values);
  return res.json(result.rows);
});

router.get("/:id/availability", async (req, res) => {
  const result = await db.query(
    "SELECT available_date, status FROM venue_availability WHERE venue_id = $1 ORDER BY available_date",
    [req.params.id]
  );
  return res.json(result.rows);
});

module.exports = router;
