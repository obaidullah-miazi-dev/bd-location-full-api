const express = require("express");
const router = express.Router();
const divisions = require("../data/bd-divisions.json").divisions;
const districts = require("../data/bd-districts.json").districts;
const upazilas = require("../data/bd-upazilas.json").upazilas;
const dhakaCity = require("../data/dhaka-city.json").dhaka;

// GET /api/search?q=<query> — Search across all location data
router.get("/", (req, res) => {
  const { q } = req.query;

  if (!q || q.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: "Query parameter 'q' is required and must be at least 2 characters.",
    });
  }

  const query = q.trim().toLowerCase();

  // Search divisions
  const matchedDivisions = divisions.filter(
    (d) =>
      d.name.toLowerCase().includes(query) ||
      d.bn_name.includes(q.trim())
  );

  // Search districts
  const matchedDistricts = districts.filter(
    (d) =>
      d.name.toLowerCase().includes(query) ||
      d.bn_name.includes(q.trim())
  );

  // Search upazilas
  const matchedUpazilas = upazilas.filter(
    (u) =>
      u.name.toLowerCase().includes(query) ||
      u.bn_name.includes(q.trim())
  );

  // Search Dhaka city areas
  const matchedDhakaAreas = dhakaCity.filter(
    (a) =>
      a.name.toLowerCase().includes(query) ||
      a.bn_name.includes(q.trim())
  );

  const totalResults =
    matchedDivisions.length +
    matchedDistricts.length +
    matchedUpazilas.length +
    matchedDhakaAreas.length;

  if (totalResults === 0) {
    return res.status(404).json({
      success: false,
      message: `No results found for "${q}".`,
    });
  }

  res.json({
    success: true,
    query: q,
    total_results: totalResults,
    results: {
      divisions: {
        count: matchedDivisions.length,
        data: matchedDivisions,
      },
      districts: {
        count: matchedDistricts.length,
        data: matchedDistricts,
      },
      upazilas: {
        count: matchedUpazilas.length,
        data: matchedUpazilas,
      },
      dhaka_city_areas: {
        count: matchedDhakaAreas.length,
        data: matchedDhakaAreas,
      },
    },
  });
});

module.exports = router;
