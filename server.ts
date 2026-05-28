import express from "express";
import path from "path";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cors());

  // API route for contact form
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, market, requirements } = req.body;

      if (!name || !email || !market || !requirements) {
        return res.status(400).json({ error: "All fields are required" });
      }

      const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
      const smtpPort = parseInt(process.env.SMTP_PORT || "587");
      const smtpUser = process.env.SMTP_USER;
      const smtpPass = process.env.SMTP_PASS;
      const receiverEmail = process.env.RECEIVER_EMAIL || "vyankateshbangar96565@gmail.com";

      if (!smtpUser || !smtpPass) {
        console.error("SMTP credentials not configured.");
        return res.status(500).json({ 
          error: "Email server is not configured. Please add SMTP_USER and SMTP_PASS variables." 
        });
      }

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailOptions = {
        from: `"${name}" <${smtpUser}>`, // Use authenticated email as sender
        replyTo: email,                   // Allow replying directly to the user
        to: receiverEmail,
        subject: `New Inquiry from ${name} - Bangar Overseas`,
        text: `
You have received a new inquiry from your website.

Name: ${name}
Email: ${email}
Target Market / Destination Port: ${market}

Requirements:
${requirements}
        `,
      };

      await transporter.sendMail(mailOptions);

      res.status(200).json({ success: true, message: "Inquiry sent successfully!" });
    } catch (error) {
      console.error("Email sending error:", error);
      res.status(500).json({ error: "Failed to send inquiry. Please try again later." });
    }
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
    // Fallback all routes to index.html for SPA
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
