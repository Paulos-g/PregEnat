//services/emailService.js

//Responsible for email delivery.
/*
What should the email service handle?

Its responsibilities include:

Preparing the email content.
Formatting the message in HTML or plain text.
Sending the email through the chosen provider.
Reporting whether the provider accepted the request.
Passing errors back to the calling code when sending fails.*/

import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async ({ to, subject, html }) => {
  if (!to || !subject || !html) {
    throw new Error("A recipient, subject, and email content are required.");
  }

  try {
    const info = await transporter.sendMail({
      from: `"PregEnat" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log("Email sent successfully:", info.messageId);

    return info;
  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
};

export const testEmailConnection = async () => {
  try {
    await transporter.verify();
    console.log("Gmail SMTP connection successful!");
  } catch (error) {
    console.error("Gmail connection failed:", error);
  }
};
// check by sending the email to your self and later the inteded user
// trying to send the email to the fetched email testing
