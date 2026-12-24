
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify the Gmail SMTP connection.
export const verifyEmailConnection = async () => {
  return await transporter.verify();
};

// Send an email.
export const sendEmail = async ({ to, subject, html, text }) => {
  return await transporter.sendMail({
    from: `"BotWise" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
    text,
  });
};
