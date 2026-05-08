const express = require("express");
const router = express.Router();
const postcodes = require("../data/bd-postcodes.json").postcodes;
const districts = require("../data/bd-districts.json").districts;
const divisions = require("../data/bd-divisions.json").divisions;

// GET /api/postcodes — Get all postcodes (filter by division_id, district_id, or upazila)
router.get("/", (req, res) => {
  const { division_id, district_id, upazila } = req.query;
  let result = postcodes;

  if (division_id) {
    result = result.filter((p) => p.division_id === division_id);
  }

  if (district_id) {
    result = result.filter((p) => p.district_id === district_id);
  }

  if (upazila) {
    result = result.filter(
      (p) => p.upazila.toLowerCase() === upazila.toLowerCase()
    );
  }

  if (result.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No postcodes found matching the given filters.",
    });
  }

  // Enrich with division and district names
  const enriched = result.map((p) => {
    const division = divisions.find((d) => d.id === p.division_id);
    const district = districts.find((d) => d.id === p.district_id);
    return {
      ...p,
      division_name: division ? division.name : null,
      district_name: district ? district.name : null,
    };
  });

  res.json({
    success: true,
    count: enriched.length,
    data: enriched,
  });
});

// GET /api/postcodes/:code — Find location by post code
router.get("/:code", (req, res) => {
  const result = postcodes.filter((p) => p.postCode === req.params.code);

  if (result.length === 0) {
    return res.status(404).json({
      success: false,
      message: `No location found for postcode "${req.params.code}".`,
    });
  }

  // Enrich with division and district names
  const enriched = result.map((p) => {
    const division = divisions.find((d) => d.id === p.division_id);
    const district = districts.find((d) => d.id === p.district_id);
    return {
      ...p,
      division_name: division ? division.name : null,
      district_name: district ? district.name : null,
    };
  });

  res.json({
    success: true,
    count: enriched.length,
    data: enriched,
  });
});

module.exports = router;
