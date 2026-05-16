const express = require("express");

const router = express.Router();

const {
  createCampaign,
  getCampaigns,
} = require("../controllers/campaignController");


// CREATE CAMPAIGN
router.post("/", createCampaign);


// GET ALL CAMPAIGNS
router.get("/", getCampaigns);


module.exports = router;