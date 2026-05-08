const express = require("express");
const cors = require("cors");

const divisionsRouter = require("./routes/divisions");
const districtsRouter = require("./routes/districts");
const upazilasRouter = require("./routes/upazilas");
const unionsRouter = require("./routes/unions");
const postcodesRouter = require("./routes/postcodes");
const dhakaCityRouter = require("./routes/dhaka-city");
const searchRouter = require("./routes/search");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ─── API Info ────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    name: "BD Location API",
    version: "1.0.0",
    description:
      "A comprehensive REST API for all Bangladesh administrative locations.",
    endpoints: {
      divisions: "/api/divisions",
      districts: "/api/districts",
      upazilas: "/api/upazilas",
      unions: "/api/unions",
      postcodes: "/api/postcodes",
      dhaka_city: "/api/dhaka-city",
      search: "/api/search?q=<query>",
    },
    documentation: "See api-doc.md for full documentation.",
  });
});

// ─── Routes ──────────────────────────────────────────────────
app.use("/api/divisions", divisionsRouter);
app.use("/api/districts", districtsRouter);
app.use("/api/upazilas", upazilasRouter);
app.use("/api/unions", unionsRouter);
app.use("/api/postcodes", postcodesRouter);
app.use("/api/dhaka-city", dhakaCityRouter);
app.use("/api/search", searchRouter);

// ─── 404 Handler ─────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found.`,
  });
});

// ─── Error Handler ───────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 BD Location API running on http://localhost:${PORT}`);
});
