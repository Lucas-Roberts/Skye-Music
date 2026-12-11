const express = require("express");
const cors = require("cors");
const { Resend } = require("resend");
require("dotenv").config();

const app = express();

// ✅ Allow both local + live frontend
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://skye-music.co.uk"
  ],
}));

app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

// ✅ Root route (prevents "Cannot GET /")
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// ✅ Health check route
app.get("/api", (req, res) => {
  res.json({ status: "Server is running 🚀" });
});

// 🧪 TEST EMAIL ROUTE
app.get("/test-email", async (req, res) => {
  console.log("TEST ROUTE HIT");

  try {
    const response = await resend.emails.send({
      from: "Portfolio <hello@skye-music.co.uk>",
      to: "davidbb1100sroberts@gmail.com",
      subject: "Test email",
      html: "<p>This is a test email</p>",
    });

    console.log("📧 Resend response:", response);

    res.send("Email sent!");
  } catch (err) {
    console.error("Test email error:", err);
    res.status(500).send("Error sending email");
  }
});
//hello@skye-music.co.uk
// ✅ CONTACT ROUTE
const escapeHtml = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

app.post("/contact", async (req, res) => {
  const { firstName, lastName = "", email, message } = req.body || {};

  if (!firstName || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Missing or invalid fields" });
  }
  if (String(message).length > 5000) {
    return res.status(400).json({ error: "Message too long" });
  }
  const fullName = `${firstName} ${lastName}`.trim();

  try {
    const response = await resend.emails.send({
      from: "Portfolio <hello@skye-music.co.uk>",
      to: "lucasroberts13216@icloud.com",
      reply_to: email,
      subject: `New message from ${fullName}`.replace(/[\r\n]+/g, " "),
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
      text: `
Name: ${fullName}
Email: ${email}
Message: ${message}
      `,
    });

    console.log("📧 Resend response:", response);

    res.json({ success: true });
  } catch (err) {
    console.error("  Contact error:", err);
    res.status(500).json({ error: "Failed to send email" });
  }
});

// ✅ REQUIRED FOR RENDER
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});