const crypto = require("crypto");

function generateTrackingId() {
  return crypto.randomBytes(16).toString("hex");
}

function generateOpenTrackingUrl(baseUrl, trackingId) {
  return `${baseUrl}/api/tracking/open/${trackingId}`;
}

function generateClickTrackingUrl(
  baseUrl,
  trackingId,
  originalUrl
) {
  const encodedUrl = encodeURIComponent(originalUrl);

  return `${baseUrl}/api/tracking/click/${trackingId}?url=${encodedUrl}`;
}

module.exports = {
  generateTrackingId,
  generateOpenTrackingUrl,
  generateClickTrackingUrl,
};