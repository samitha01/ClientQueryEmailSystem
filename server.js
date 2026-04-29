const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.post("/send-query", async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.json({
      success: false,
      message: "All fields are required."
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const adminMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Client Query: ${subject}`,
      html: `
        <h2>New Client Query Received</h2>
        <p><strong>Client Name:</strong> ${name}</p>
        <p><strong>Client Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    };

    const clientMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Query Received Confirmation",
      html: `
        <h2>Thank you for contacting us</h2>
        <p>Dear ${name},</p>
        <p>We have received your query about <strong>${subject}</strong>.</p>
        <p>Our admin team will review your message and get back to you soon.</p>
        <br>
        <p>Best regards,</p>
        <p>Support Team</p>
      `
    };

    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(clientMailOptions);

    res.json({
      success: true,
      message: "Query submitted and emails sent successfully."
    });
  } catch (error) {
    console.error("Email sending error:", error);

    res.json({
      success: false,
      message: "Email sending failed."
    });
  }
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});