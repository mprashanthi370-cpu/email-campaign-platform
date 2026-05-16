const prisma = require("../prisma");


// =========================================
// CREATE CAMPAIGN
// =========================================

const createCampaign = async (req, res) => {

  try {

    const {
      name,
      subject,
      fromName,
      fromEmail,
    } = req.body;

    if (!name || !subject || !fromName || !fromEmail) {

      return res.status(400).json({
        message: "All fields are required",
      });

    }

    const campaign = await prisma.campaign.create({

      data: {
        name,
        subject,
        fromName,
        fromEmail,
      },

    });

    res.status(201).json({

      message: "Campaign created successfully",
      data: campaign,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

};


// =========================================
// GET ALL CAMPAIGNS
// =========================================

const getCampaigns = async (req, res) => {

  try {

    const campaigns = await prisma.campaign.findMany({

      orderBy: {
        createdAt: "desc",
      },

    });

    res.status(200).json({

      total: campaigns.length,
      data: campaigns,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

};


module.exports = {
  createCampaign,
  getCampaigns,
};