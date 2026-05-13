const prisma = require("../config/prisma");

exports.getLists = async (req, res) => {
  try {
    const lists = await prisma.list.findMany({
      include: {
        contacts: true
      }
    });

    res.json(lists);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};