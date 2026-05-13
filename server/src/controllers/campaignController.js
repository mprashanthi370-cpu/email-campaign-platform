const prisma = require("../config/prisma");

exports.createCampaign = async (req, res) => {
  try {
    const campaign = await prisma.campaign.create({
      data: req.body,
    });

    res.status(201).json(campaign);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCampaigns = async (req, res) => {
  try {
    const campaigns = await prisma.campaign.findMany();

    res.json(campaigns);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCampaignById = async (req, res) => {
  try {
    const campaign = await prisma.campaign.findUnique({
      where: { id: Number(req.params.id) },
    });

    res.json(campaign);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateCampaign = async (req, res) => {
  try {
    const campaign = await prisma.campaign.update({
      where: { id: Number(req.params.id) },
      data: req.body,
    });

    res.json(campaign);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteCampaign = async (req, res) => {
  try {
    await prisma.campaign.delete({
      where: { id: Number(req.params.id) },
    });

    res.json({ message: "Campaign deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};