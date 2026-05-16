const {
  ReceiveMessageCommand,
  DeleteMessageCommand,
} = require("@aws-sdk/client-sqs");

const { sqsClient } = require("../config/aws");

const { sendEmail } = require("../services/sesService");

const startWorker = async () => {

  while (true) {

    const messages = await sqsClient.send(
      new ReceiveMessageCommand({
        QueueUrl: process.env.SQS_QUEUE_URL,
        MaxNumberOfMessages: 1,
        WaitTimeSeconds: 20,
      })
    );

    if (!messages.Messages) continue;

    for (const message of messages.Messages) {

      const body = JSON.parse(message.Body);

      await sendEmail(
        body.email,
        "Campaign Subject",
        "<h1>Hello</h1>"
      );

      await sqsClient.send(
        new DeleteMessageCommand({
          QueueUrl: process.env.SQS_QUEUE_URL,
          ReceiptHandle: message.ReceiptHandle,
        })
      );
    }
  }
};

module.exports = startWorker;