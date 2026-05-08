const express = require("express");
const router = express.Router();
const districts = require("../data/bd-districts.json").districts;
const divisions = require("../data/bd-divisions.json").divisions;
const upazilas = require("../data/bd-upazilas.json").upazilas;

// GET /api/districts — Get all districts (optionally filter by division_id)
router.get("/", (req, res) => {
  const { division_id } = req.query;
  let result = districts;

  if (division_id) {
    result = districts.filter((d) => d.division_id === division_id);
    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No districts found for division_id "${division_id}".`,
      });
    }
  }

  res.json({
    success: true,
    count: result.length,
    data: result,
  });
});

// GET /api/districts/:id — Get a single district by ID
router.get("/:id", (req, res) => {
  const district = districts.find((d) => d.id === req.params.id);

  if (!district) {
    return res.status(404).json({
      success: false,
      message: `District with id "${req.params.id}" not found.`,
    });
  }

  // Attach the parent division name
  const division = divisions.find((d) => d.id === district.division_id);

  res.json({
    success: true,
    data: {
      ...district,
      division_name: division ? division.name : null,
      division_bn_name: division ? division.bn_name : null,
    },
  });
});

// GET /api/districts/:id/upazilas — Get all upazilas under a district
router.get("/:id/upazilas", (req, res) => {
  const district = districts.find((d) => d.id === req.params.id);

  if (!district) {
    return res.status(404).json({
      success: false,
      message: `District with id "${req.params.id}" not found.`,
    });
  }

  const districtUpazilas = upazilas.filter(
    (u) => u.district_id === req.params.id
  );

  res.json({
    success: true,
    district: district.name,
    count: districtUpazilas.length,
    data: districtUpazilas,
  });
});

module.exports = router;
