const express = require("express");
const router = express.Router();
const unionsData = require("../data/bd-unions.json");

// GET /api/unions — Get all unions (optionally filter by district_id or upazila_id)
router.get("/", (req, res) => {
  const { district_id, upazila_id } = req.query;
  let result = unionsData;

  if (district_id) {
    result = unionsData.filter((d) => d.id === district_id);
    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No unions found for district_id "${district_id}".`,
      });
    }
  }

  if (upazila_id) {
    // Search across all districts for the matching upazila
    const matched = [];
    unionsData.forEach((district) => {
      const upazila = district.upazilas.find((u) => u.id === upazila_id);
      if (upazila) {
        matched.push({
          district_id: district.id,
          district_name: district.name,
          upazila_id: upazila.id,
          upazila_name: upazila.name,
          unions: upazila.unions,
        });
      }
    });

    if (matched.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No unions found for upazila_id "${upazila_id}".`,
      });
    }

    return res.json({
      success: true,
      count: matched.reduce((acc, m) => acc + m.unions.length, 0),
      data: matched,
    });
  }

  res.json({
    success: true,
    count: result.length,
    data: result,
  });
});

// GET /api/unions/:districtId — Get all unions of a specific district
router.get("/:districtId", (req, res) => {
  const district = unionsData.find((d) => d.id === req.params.districtId);

  if (!district) {
    return res.status(404).json({
      success: false,
      message: `District with id "${req.params.districtId}" not found in union data.`,
    });
  }

  res.json({
    success: true,
    district: district.name,
    upazila_count: district.upazilas.length,
    data: district.upazilas,
  });
});

// GET /api/unions/:districtId/:upazilaId — Get unions of a specific upazila
router.get("/:districtId/:upazilaId", (req, res) => {
  const district = unionsData.find((d) => d.id === req.params.districtId);

  if (!district) {
    return res.status(404).json({
      success: false,
      message: `District with id "${req.params.districtId}" not found in union data.`,
    });
  }

  const upazila = district.upazilas.find(
    (u) => u.id === req.params.upazilaId
  );

  if (!upazila) {
    return res.status(404).json({
      success: false,
      message: `Upazila with id "${req.params.upazilaId}" not found under district "${district.name}".`,
    });
  }

  res.json({
    success: true,
    district: district.name,
    upazila: upazila.name,
    count: upazila.unions.length,
    data: upazila.unions,
  });
});

module.exports = router;
