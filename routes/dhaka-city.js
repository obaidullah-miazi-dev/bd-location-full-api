const express = require("express");
const router = express.Router();
const dhakaCity = require("../data/dhaka-city.json").dhaka;

// GET /api/dhaka-city — Get all Dhaka city areas (filter by city_corporation)
router.get("/", (req, res) => {
  const { city_corporation } = req.query;
  let result = dhakaCity;

  if (city_corporation) {
    result = dhakaCity.filter(
      (a) => a.city_corporation.toLowerCase() === city_corporation.toLowerCase()
    );

    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No areas found for city_corporation "${city_corporation}". Use "Dhaka North" or "Dhaka South".`,
      });
    }
  }

  res.json({
    success: true,
    count: result.length,
    data: result,
  });
});

// GET /api/dhaka-city/north — Get Dhaka North City Corporation areas
router.get("/north", (req, res) => {
  const result = dhakaCity.filter(
    (a) => a.city_corporation === "Dhaka North"
  );

  res.json({
    success: true,
    city_corporation: "Dhaka North",
    count: result.length,
    data: result,
  });
});

// GET /api/dhaka-city/south — Get Dhaka South City Corporation areas
router.get("/south", (req, res) => {
  const result = dhakaCity.filter(
    (a) => a.city_corporation === "Dhaka South"
  );

  res.json({
    success: true,
    city_corporation: "Dhaka South",
    count: result.length,
    data: result,
  });
});

module.exports = router;
