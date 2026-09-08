const cron = require("node-cron");

const prisma = require("../prisma");

const {
  addToQueue,
} = require("./sqsService");

cron.schedule("* * * * *", async () => {

  console.log("=================================");
  console.log("Checking schedules...");
  console.log("Current time:", new Date());

  try {

    const campaigns = await prisma.campaign.findMany({
      where: {
        status: "SCHEDULED",
        scheduledAt: {
          lte: new Date(),
        },
      },
    });

    console.log("Scheduled campaigns found:", campaigns.length);

    for (const campaign of campaigns) {

      console.log(
        "Processing campaign:",
        campaign.id,
        campaign.name
      );

      const contacts = await prisma.contact.findMany({
        where: {
          status: "active",
        },
      });

      console.log("Active contacts found:", contacts.length);

      for (const contact of contacts) {

        console.log(
          "Creating CampaignSend:",
          campaign.id,
          contact.id
        );

        await prisma.campaignSend.upsert({
          where: {
            campaignId_contactId: {
              campaignId: campaign.id,
              contactId: contact.id,
            },
          },

          update: {
            status: "pending",
          },

          create: {
            campaignId: campaign.id,
            contactId: contact.id,
            status: "pending",
          },
        });

        console.log("CampaignSend created");

        await addToQueue({
          campaignId: campaign.id,
          contactId: contact.id,
          email: contact.email,
          subject: campaign.subject,
          html: "<h1>Scheduled Email</h1>",
        });

        console.log("Added to SQS:", contact.email);
      }

      await prisma.campaign.update({
        where: {
          id: campaign.id,
        },

        data: {
          status: "SENDING",
          totalRecipients: contacts.length,
        },
      });

      console.log(
        "Campaign changed to SENDING:",
        campaign.id
      );
    }

  } catch (error) {

    console.log("SCHEDULE SERVICE ERROR:");
    console.log(error);
  }

  console.log("=================================");
});