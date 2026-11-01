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

import { Scheduler } from "../Jobs/weeklyNutritionJob.js";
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

export const sendEmail = async () => {
  try {
    const info = await transporter.sendMail({
      from: `"PregEnat" <${process.env.EMAIL_USER}>`,
      to: "paulosgirmachew28@gmail.com",
      subject: "PregEnat Email Test",
      html: `
        <h2>Welcome to PregEnat!</h2>
        <p>Your email service is working successfully.</p>
        <p>You'll receive weekly nutrition updates here.</p>
      `,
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
    await sendEmail();

    console.log("Gmail SMTP connection successful!");
  } catch (error) {
    console.error("Gmail connection failed:", error);
  }
};
// check by sending the email to your self and later the inteded user
