const express = require("express");

const router = express.Router();

const {
  createContact,
  createList,
  getLists,
  addContact,
  getContactsByList,
  sendCampaign,
} = require("../controllers/contactController");


// CONTACTS
router.post("/create", createContact);


// LISTS
router.post("/lists", createList);

router.get("/lists", getLists);


// ADD CONTACT TO LIST
router.post("/add", addContact);


// GET CONTACTS BY LIST
router.get("/lists/:id/contacts", getContactsByList);


// SEND CAMPAIGN
router.post("/campaign/:id/send", sendCampaign);


module.exports = router;