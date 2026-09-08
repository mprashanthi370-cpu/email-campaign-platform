const prisma = require("../prisma");

exports.recordOpenEvent = async ({
  campaignId,
  contactId,
  ip,
  userAgent,
}) => {

  return prisma.emailEvent.create({
    data: {
      campaignId,
      contactId,
      eventType: "opened",
      ip,
      userAgent,
    },
  });
};

exports.recordClickEvent = async ({
  campaignId,
  contactId,
  url,
  ip,
  userAgent,
}) => {

  return prisma.emailEvent.create({
    data: {
      campaignId,
      contactId,
      eventType: "clicked",
      ip,
      userAgent,

      metadata: {
        url,
      },
    },
  });
};