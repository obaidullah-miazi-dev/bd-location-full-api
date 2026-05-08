const express = require("express");
const router = express.Router();
const upazilas = require("../data/bd-upazilas.json").upazilas;
const districts = require("../data/bd-districts.json").districts;

// GET /api/upazilas — Get all upazilas (optionally filter by district_id)
router.get("/", (req, res) => {
  const { district_id } = req.query;
  let result = upazilas;

  if (district_id) {
    result = upazilas.filter((u) => u.district_id === district_id);
    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No upazilas found for district_id "${district_id}".`,
      });
    }
  }

  res.json({
    success: true,
    count: result.length,
    data: result,
  });
});

// GET /api/upazilas/:id — Get a single upazila by ID
router.get("/:id", (req, res) => {
  const upazila = upazilas.find((u) => u.id === req.params.id);

  if (!upazila) {
    return res.status(404).json({
      success: false,
      message: `Upazila with id "${req.params.id}" not found.`,
    });
  }

  // Attach parent district name
  const district = districts.find((d) => d.id === upazila.district_id);

  res.json({
    success: true,
    data: {
      ...upazila,
      district_name: district ? district.name : null,
      district_bn_name: district ? district.bn_name : null,
    },
  });
});

module.exports = router;
