const prisma = require("../config/prisma");

exports.getSegments = async (req, res) => {
  try {
    const segments = await prisma.segment.findMany();

    res.json(segments);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};