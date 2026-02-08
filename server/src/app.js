const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const preferencesRoutes = require("./routes/preferences");
const venuesRoutes = require("./routes/venues");
const servicesRoutes = require("./routes/services");
const cartRoutes = require("./routes/cart");
const checkoutRoutes = require("./routes/checkout");
const adminRoutes = require("./routes/admin");
const vendorRoutes = require("./routes/vendor");

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/preferences", preferencesRoutes);
app.use("/api/venues", venuesRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/vendor", vendorRoutes);

module.exports = app;
