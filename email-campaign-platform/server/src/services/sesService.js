const { SendEmailCommand } = require("@aws-sdk/client-ses");
const { sesClient } = require("../config/aws");

const sendEmail = async (to, subject, html) => {
  const params = {
    Source: process.env.FROM_EMAIL,
    Destination: {
      ToAddresses: [to],
    },
    Message: {
      Subject: {
        Data: subject,
      },
      Body: {
        Html: {
          Data: html,
        },
      },
    },
  };

  const command = new SendEmailCommand(params);

  return await sesClient.send(command);
};

module.exports = { sendEmail };