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

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

const formatList = (items) =>
  `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;

export const sendMotherNutritionEmail = async ({ to, motherName, guide }) => {
  if (!guide || !guide.weeklyFocus) {
    throw new Error("A mother's weekly nutrition guide is required.");
  }

  const greeting = motherName
    ? `Dear ${escapeHtml(motherName)},`
    : "Hello,";
  const html = `
    <h1>Your pregnancy nutrition guide for week ${guide.week}</h1>
    <p>${greeting}</p>
    <p><strong>This week's focus:</strong> ${escapeHtml(guide.weeklyFocus)}</p>
    <h2>Key nutrients</h2>
    ${formatList(guide.priorityNutrients)}
    <h2>Foods to enjoy</h2>
    ${formatList(guide.recommendedFoods)}
    <h2>Foods to limit or avoid</h2>
    ${formatList(guide.foodsToLimitOrAvoid)}
    <h2>Sample meal</h2>
    <p>${escapeHtml(guide.sampleMeal)}</p>
    <h2>Hydration</h2>
    <p>${escapeHtml(guide.hydration)}</p>
    <h2>Supplement reminders</h2>
    ${formatList(guide.supplementReminders)}
    <p><strong>Tip:</strong> ${escapeHtml(guide.tip)}</p>
    <p><em>Educational guidance only. Please review individual dietary needs
    and supplements with a qualified healthcare professional.</em></p>
  `;

  return sendEmail({
    to,
    subject: `Your week ${guide.week} pregnancy nutrition guide`,
    html,
  });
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
