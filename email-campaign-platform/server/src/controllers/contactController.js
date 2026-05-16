const prisma = require("../prisma");


// =========================================
// CREATE CONTACT
// =========================================

const createContact = async (req, res) => {

  try {

    const {
      email,
      firstName,
      lastName,
      phone,
    } = req.body;

    // Validation
    if (!email) {

      return res.status(400).json({
        message: "Email is required",
      });

    }

    // Check existing contact
    const existingContact = await prisma.contact.findUnique({

      where: {
        email,
      },

    });

    if (existingContact) {

      return res.status(400).json({
        message: "Contact already exists",
      });

    }

    // Create contact
    const contact = await prisma.contact.create({

      data: {
        email,
        firstName,
        lastName,
        phone,
      },

    });

    res.status(201).json({

      message: "Contact created successfully",
      data: contact,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

};


// =========================================
// CREATE CONTACT LIST
// =========================================

const createList = async (req, res) => {

  try {

    const { name, description } = req.body;

    if (!name) {

      return res.status(400).json({
        message: "List name is required",
      });

    }

    const list = await prisma.contactList.create({

      data: {
        name,
        description,
      },

    });

    res.status(201).json({

      message: "Contact list created successfully",
      data: list,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

};


// =========================================
// GET ALL LISTS
// =========================================

const getLists = async (req, res) => {

  try {

    const lists = await prisma.contactList.findMany({

      include: {

        contacts: {
          include: {
            contact: true,
          },
        },

      },

      orderBy: {
        createdAt: "desc",
      },

    });

    const formattedLists = lists.map((list) => ({

      id: list.id,
      name: list.name,
      description: list.description,

      contacts: list.contacts.map((item) => ({
        id: item.contact.id,
        firstName: item.contact.firstName,
        email: item.contact.email,
      })),

    }));

    res.status(200).json({

      total: formattedLists.length,
      data: formattedLists,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

};


// =========================================
// ADD CONTACT TO LIST
// =========================================

const addContact = async (req, res) => {

  try {

    const {
      email,
      firstName,
      lastName,
      phone,
      listId,
    } = req.body;

    if (!email || !listId) {

      return res.status(400).json({
        message: "Email and listId are required",
      });

    }

    let existingContact = await prisma.contact.findUnique({

      where: {
        email,
      },

    });

    let contact;

    if (existingContact) {

      contact = existingContact;

    } else {

      contact = await prisma.contact.create({

        data: {
          email,
          firstName,
          lastName,
          phone,
        },

      });

    }

    const existingMembership =
      await prisma.contactListMember.findFirst({

        where: {
          contactId: contact.id,
          listId: parseInt(listId),
        },

      });

    if (existingMembership) {

      return res.status(400).json({
        message: "Contact already exists in this list",
      });

    }

    await prisma.contactListMember.create({

      data: {
        contactId: contact.id,
        listId: parseInt(listId),
      },

    });

    res.status(201).json({

      message: "Contact added successfully",
      data: contact,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

};


// =========================================
// GET CONTACTS BY LIST
// =========================================

const getContactsByList = async (req, res) => {

  try {

    const { id } = req.params;

    const contacts = await prisma.contactListMember.findMany({

      where: {
        listId: parseInt(id),
      },

      include: {
        contact: true,
      },

      orderBy: {
        subscribedAt: "desc",
      },

    });

    res.status(200).json({

      total: contacts.length,
      data: contacts,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

};


// =========================================
// SEND CAMPAIGN
// =========================================

const sendCampaign = async (req, res) => {

  try {

    const { id } = req.params;

    res.status(200).json({

      message: "Campaign sent successfully",
      campaignId: id,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

};


module.exports = {
  createContact,
  createList,
  getLists,
  addContact,
  getContactsByList,
  sendCampaign,
};