const nodemailer = require('nodemailer');
const config = require('../config/config');

const sendEmail = async (options) => {
  // Create a transporter
  const transporter = nodemailer.createTransport({
    host: config.emailService.host,
    port: config.emailService.port,
    secure: config.emailService.port === 465, // true for 465, false for other ports
    auth: {
      user: config.emailService.user,
      pass: config.emailService.pass,
    },
  });

  // Define email options
  const mailOptions = {
    from: `${config.emailService.from}`,
    to: options.email,
    subject: options.subject,
    html: options.message,
  };

  // Send email
  const info = await transporter.sendMail(mailOptions);

  console.log(`Email sent: ${info.messageId}`);
};

module.exports = sendEmail;