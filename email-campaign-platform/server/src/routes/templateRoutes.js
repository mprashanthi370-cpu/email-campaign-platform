const express = require("express");

const router = express.Router();

const {

  createTemplate,
  getTemplates,
  getTemplateById,
  updateTemplate,
  deleteTemplate,

} = require("../controllers/templateController");


// =========================================
// CREATE TEMPLATE
// =========================================

router.post(
  "/templates",
  createTemplate
);


// =========================================
// GET ALL TEMPLATES
// =========================================

router.get(
  "/templates",
  getTemplates
);


// =========================================
// GET TEMPLATE BY ID
// =========================================

router.get(
  "/templates/:id",
  getTemplateById
);


// =========================================
// UPDATE TEMPLATE
// =========================================

router.put(
  "/templates/:id",
  updateTemplate
);


// =========================================
// DELETE TEMPLATE
// =========================================

router.delete(
  "/templates/:id",
  deleteTemplate
);


module.exports = router;