const {
  generateOpenTrackingUrl,
  generateClickTrackingUrl,
} = require("./tracking");

function generateEmailHtml({
  html,
  baseUrl,
  trackingId,
}) {

  let trackedHtml = html || "";

  // Track links
  trackedHtml = trackedHtml.replace(
    /href=["']([^"']+)["']/gi,
    (match, originalUrl) => {

      if (
        originalUrl.startsWith("#") ||
        originalUrl.startsWith("mailto:") ||
        originalUrl.startsWith("tel:") ||
        originalUrl.startsWith("javascript:")
      ) {
        return match;
      }

      const trackingUrl = generateClickTrackingUrl(
        baseUrl,
        trackingId,
        originalUrl
      );

      return `href="${trackingUrl}"`;
    }
  );

  // Open tracking pixel
  const openTrackingUrl = generateOpenTrackingUrl(
    baseUrl,
    trackingId
  );

  const trackingPixel = `
<img
  src="${openTrackingUrl}"
  width="1"
  height="1"
  alt=""
  style="display:block;width:1px;height:1px;border:0;"
/>
`;

  // Add tracking pixel
  if (trackedHtml.includes("</body>")) {

    trackedHtml = trackedHtml.replace(
      "</body>",
      `${trackingPixel}</body>`
    );

  } else {

    trackedHtml += trackingPixel;

  }

  return trackedHtml;
}

module.exports = {
  generateEmailHtml,
};