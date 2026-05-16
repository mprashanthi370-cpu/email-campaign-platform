const { SendMessageCommand } = require("@aws-sdk/client-sqs");
const { sqsClient } = require("../config/aws");

const addToQueue = async (data) => {
  const command = new SendMessageCommand({
    QueueUrl: process.env.SQS_QUEUE_URL,
    MessageBody: JSON.stringify(data),
  });

  return await sqsClient.send(command);
};

module.exports = { addToQueue };