const prisma = require("../prisma");


// =========================================
// STEP 4 — CREATE CONTACT LIST
// =========================================

exports.createList = async (req, res) => {

  try {

    const { name, description } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({
        message: "List name is required",
      });
    }

    // Create list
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
// STEP 5 — GET ALL CONTACT LISTS
// =========================================

exports.getLists = async (req, res) => {

  try {

    const lists = await prisma.contactList.findMany({

      orderBy: {
        createdAt: "desc",
      },

    });

    res.status(200).json({
      total: lists.length,
      data: lists,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

};



// =========================================
// STEP 6 — ADD CONTACT
// =========================================

exports.addContact = async (req, res) => {

  try {

    const {
      email,
      firstName,
      lastName,
      phone,
      listId,
    } = req.body;

    // Validation
    if (!email || !listId) {

      return res.status(400).json({
        message: "Email and listId are required",
      });

    }

    // Check if contact already exists
    let existingContact = await prisma.contact.findUnique({

      where: {
        email,
      },

    });

    let contact;

    // If contact already exists
    if (existingContact) {

      contact = existingContact;

    } else {

      // Create contact
      contact = await prisma.contact.create({

        data: {
          email,
          firstName,
          lastName,
          phone,
        },

      });

    }

    // Check if membership already exists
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

    // Create membership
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
// STEP 7 — GET CONTACTS BY LIST ID
// =========================================

exports.getContactsByList = async (req, res) => {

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