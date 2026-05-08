const express = require("express");
const router = express.Router();
const divisions = require("../data/bd-divisions.json").divisions;
const districts = require("../data/bd-districts.json").districts;

// GET /api/divisions — Get all divisions
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: divisions.length,
    data: divisions,
  });
});

// GET /api/divisions/:id — Get a single division by ID
router.get("/:id", (req, res) => {
  const division = divisions.find((d) => d.id === req.params.id);

  if (!division) {
    return res.status(404).json({
      success: false,
      message: `Division with id "${req.params.id}" not found.`,
    });
  }

  res.json({
    success: true,
    data: division,
  });
});

// GET /api/divisions/:id/districts — Get all districts under a division
router.get("/:id/districts", (req, res) => {
  const division = divisions.find((d) => d.id === req.params.id);

  if (!division) {
    return res.status(404).json({
      success: false,
      message: `Division with id "${req.params.id}" not found.`,
    });
  }

  const divisionDistricts = districts.filter(
    (d) => d.division_id === req.params.id
  );

  res.json({
    success: true,
    division: division.name,
    count: divisionDistricts.length,
    data: divisionDistricts,
  });
});

module.exports = router;
