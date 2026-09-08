const {
  ReceiveMessageCommand,
  DeleteMessageCommand,
} = require("@aws-sdk/client-sqs");

const { sqsClient } = require("../config/aws");

const prisma = require("../prisma");

const { sendEmail } = require("./sesService");

const { generateTrackingId } = require("../utils/tracking");

const { generateEmailHtml } = require("../utils/generateEmailHtml");

const queueUrl = process.env.AWS_SQS_QUEUE_URL;

async function processMessages() {

  while (true) {

    const response = await sqsClient.send(
      new ReceiveMessageCommand({
        QueueUrl: queueUrl,
        MaxNumberOfMessages: 1,
        WaitTimeSeconds: 10,
      })
    );

    if (response.Messages) {

      for (const message of response.Messages) {

        const body = JSON.parse(message.Body);

        try {

          // -----------------------------------------
          // 1. GENERATE UNIQUE TRACKING ID
          // -----------------------------------------

          const trackingId = generateTrackingId();

          // -----------------------------------------
          // 2. SAVE TRACKING RECORD
          // -----------------------------------------

          await prisma.tracking.create({
            data: {
              trackingId: trackingId,
              campaignId: body.campaignId,
              contactId: body.contactId,
            },
          });

          // -----------------------------------------
          // 3. GENERATE TRACKED EMAIL HTML
          // -----------------------------------------

          const trackedHtml = generateEmailHtml({
            html: body.html,
            baseUrl: "http://localhost:5002",
            trackingId: trackingId,
          });

          // -----------------------------------------
          // 4. SEND EMAIL THROUGH SES
          // -----------------------------------------

          await sendEmail(
            body.email,
            body.subject,
            trackedHtml
          );

          console.log(
            "EMAIL SENT:",
            body.email
          );

          console.log(
            "TRACKING ID:",
            trackingId
          );

          // -----------------------------------------
          // 5. UPDATE CAMPAIGN SEND STATUS
          // -----------------------------------------

          await prisma.campaignSend.updateMany({
            where: {
              campaignId: body.campaignId,
              contactId: body.contactId,
            },
            data: {
              status: "sent",
              sentAt: new Date(),
            },
          });

          // -----------------------------------------
          // 6. DELETE MESSAGE FROM SQS
          // -----------------------------------------

          await sqsClient.send(
            new DeleteMessageCommand({
              QueueUrl: queueUrl,
              ReceiptHandle: message.ReceiptHandle,
            })
          );

        } catch (error) {

          console.log("EMAIL WORKER ERROR:", error);
        }
      }
    }
  }
}

processMessages();