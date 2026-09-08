const prisma = require("../prisma");

// ===============================
// OPEN TRACKING
// ===============================

exports.trackOpen = async (req, res) => {
  try {
    console.log("TRACK OPEN API HIT");

    const { trackingId } = req.params;

    console.log("Tracking ID:", trackingId);

    // Find tracking record
    const tracking = await prisma.tracking.findUnique({
      where: {
        trackingId: trackingId,
      },
    });

    if (!tracking) {
      return res.status(404).json({
        message: "Tracking ID not found",
      });
    }

    // Create OPENED event
    const event = await prisma.emailEvent.create({
      data: {
        eventType: "OPENED",
        campaignId: tracking.campaignId,
        contactId: tracking.contactId,
      },
    });

    console.log("OPEN EVENT SAVED:", event.id);

    // 1x1 transparent PNG
    const img = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO2Z0X8AAAAASUVORK5CYII=",
      "base64"
    );

    res.set("Content-Type", "image/png");

    return res.send(img);

  } catch (error) {
    console.log("OPEN TRACKING ERROR:", error);

    return res.status(500).json({
      message: "Tracking failed",
      error: error.message,
    });
  }
};


// ===============================
// CLICK TRACKING
// ===============================

exports.trackClick = async (req, res) => {
  try {
    console.log("TRACK CLICK API HIT");

    const { trackingId } = req.params;
    const { url } = req.query;

    console.log("Tracking ID:", trackingId);
    console.log("URL:", url);

    if (!url) {
      return res.status(400).json({
        message: "URL is required",
      });
    }

    // Find tracking record
    const tracking = await prisma.tracking.findUnique({
      where: {
        trackingId: trackingId,
      },
    });

    if (!tracking) {
      return res.status(404).json({
        message: "Tracking ID not found",
      });
    }

    // Create CLICKED event
    const event = await prisma.emailEvent.create({
      data: {
        eventType: "CLICKED",
        campaignId: tracking.campaignId,
        contactId: tracking.contactId,
      },
    });

    console.log("CLICK EVENT SAVED:", event.id);

    // Redirect to original URL
    return res.redirect(url);

  } catch (error) {
    console.log("CLICK TRACKING ERROR:", error);

    return res.status(500).json({
      message: "Click tracking failed",
      error: error.message,
    });
  }
};