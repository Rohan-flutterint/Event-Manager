const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  const { category, city } = req.query;
  const filters = [];
  const values = [];

  if (category) {
    values.push(category);
    filters.push(`category = $${values.length}`);
  }
  if (city) {
    values.push(city);
    filters.push(`city = $${values.length}`);
  }

  const where = filters.length ? `WHERE ${filters.join(" AND ")}` : "";
  const result = await db.query(`SELECT * FROM services ${where} ORDER BY rating DESC`, values);
  return res.json(result.rows);
});

module.exports = router;
