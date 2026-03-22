import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", env: process.env.NODE_ENV });
  });

  // API Route for Contact Form
  app.post("/api/contact", async (req, res) => {
    console.log("POST /api/contact hit with body:", req.body);
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const emailUser = (process.env.EMAIL_USER || "").trim();
    const emailPass = (process.env.EMAIL_PASS || "").replace(/\s+/g, ""); // Strip all spaces

    if (!emailUser || !emailPass) {
      console.error("Email configuration missing: EMAIL_USER or EMAIL_PASS not set.");
      return res.status(500).json({ 
        error: "Email configuration is missing on the server. Please set EMAIL_USER and EMAIL_PASS in the AI Studio Secrets panel (Settings > Secrets)." 
      });
    }

    // Masked logging for verification
    const maskedUser = emailUser.length > 3 ? emailUser.substring(0, 3) + "..." + (emailUser.split('@')[1] || "") : emailUser;
    const maskedPass = emailPass.length >= 16 
      ? emailPass.substring(0, 2) + "************" + emailPass.substring(14)
      : emailPass.substring(0, 2) + "...(too short)";
    
    console.log(`Attempting to send email:`);
    console.log(`- User: ${maskedUser}`);
    console.log(`- Pass: ${maskedPass} (Length: ${emailPass.length})`);

    if (emailPass.length !== 16) {
      console.warn("CRITICAL: Your EMAIL_PASS is not 16 characters long. Google App Passwords MUST be exactly 16 characters.");
    }

    try {
      // Use EMAIL_SERVICE from secrets, default to "gmail"
      const emailService = process.env.EMAIL_SERVICE || "gmail";
      
      const transporter = nodemailer.createTransport({
        service: emailService,
        auth: {
          user: emailUser,
          pass: emailPass,
        },
        debug: true,
        logger: true
      });

      const mailOptions = {
        from: `"${name}" <${emailUser}>`,
        replyTo: email,
        to: process.env.EMAIL_TO || emailUser, // Use EMAIL_TO or fallback to EMAIL_USER
        subject: `Portfolio Contact: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
            <h3 style="color: #4f46e5;">New Message from Portfolio</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: "Email sent successfully" });
    } catch (error: any) {
      console.error("Error sending email:", error);
      let errorMessage = "Failed to send email. Please check server configuration.";
      
      if (error.code === 'EAUTH') {
        errorMessage = "Email authentication failed. Please ensure you are using a Gmail App Password, not your regular password.";
      } else if (error.code === 'ESOCKET') {
        errorMessage = "Could not connect to the email server. Please check your EMAIL_SERVICE setting.";
      } else if (error.message) {
        errorMessage = `Email Error: ${error.message}`;
      }
      
      res.status(500).json({ error: errorMessage });
    }
  });

  // Catch-all for API routes to prevent falling through to Vite/SPA fallback
  app.all("/api/*", (req, res) => {
    res.status(404).json({ error: `API route not found: ${req.method} ${req.url}` });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
