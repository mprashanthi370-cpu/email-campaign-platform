const prisma = require("../prisma");


// =========================================
// CREATE TEMPLATE
// =========================================

exports.createTemplate = async (req, res) => {

  try {

    const {
      name,
      category,
      design,
      html,
      thumbnailUrl,
    } = req.body;

    const template = await prisma.template.create({

      data: {
        name,
        category,
        design,
        html,
        thumbnailUrl,
      },

    });

    res.status(201).json({
      message: "Template created successfully",
      data: template,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

};


// =========================================
// GET ALL TEMPLATES
// =========================================

exports.getTemplates = async (req, res) => {

  try {

    const templates = await prisma.template.findMany({

      orderBy: {
        createdAt: "desc",
      },

    });

    res.status(200).json({
      total: templates.length,
      data: templates,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

};


// =========================================
// GET TEMPLATE BY ID
// =========================================

exports.getTemplateById = async (req, res) => {

  try {

    const { id } = req.params;

    const template = await prisma.template.findUnique({

      where: {
        id: parseInt(id),
      },

    });

    if (!template) {

      return res.status(404).json({
        message: "Template not found",
      });

    }

    res.status(200).json(template);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

};


// =========================================
// UPDATE TEMPLATE
// =========================================

exports.updateTemplate = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      name,
      category,
      design,
      html,
      thumbnailUrl,
    } = req.body;

    const template = await prisma.template.update({

      where: {
        id: parseInt(id),
      },

      data: {
        name,
        category,
        design,
        html,
        thumbnailUrl,
      },

    });

    res.status(200).json({
      message: "Template updated successfully",
      data: template,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

};


// =========================================
// DELETE TEMPLATE
// =========================================

exports.deleteTemplate = async (req, res) => {

  try {

    const { id } = req.params;

    await prisma.template.delete({

      where: {
        id: parseInt(id),
      },

    });

    res.status(200).json({
      message: "Template deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

};