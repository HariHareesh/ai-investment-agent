const express = require("express");
const runResearchAgent = require("../agent/graph");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { companyName } = req.body;

    if (!companyName || companyName.trim() === "") {
      return res.status(400).json({
        error: "Company name is required",
      });
    }

    const result = await runResearchAgent(companyName.trim());

    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: "Something went wrong while researching the company",
      details: error.message,
    });
  }
});

module.exports = router;