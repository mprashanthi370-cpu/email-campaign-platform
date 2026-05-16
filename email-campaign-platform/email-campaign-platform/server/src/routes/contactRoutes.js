const express = require("express");

const router = express.Router();

const {
  createList,
  getLists,
  addContact,
  getContactsByList,
} = require("../controllers/contactController");

router.post("/lists", createList);

router.get("/lists", getLists);

router.post("/contacts", addContact);

router.get("/lists/:id/contacts", getContactsByList);

module.exports = router;