import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini API client if API key is available
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  }) : null;

  // API endpoint for AI Lead Analysis & Workflow Assistant
  app.post("/api/ai/analyze", async (req, res) => {
    try {
      const { enquiryText, customerName, businessType, serviceRequested } = req.body;

      if (!ai) {
        // Fallback simulation if no API key present
        return res.json({
          success: true,
          simulated: true,
          classification: "High Intent",
          priority: "High",
          requirements: [
            "Immediate consultation requested",
            `Interested in ${serviceRequested || 'General Services'}`,
            `Business sector: ${businessType || 'General'}`
          ],
          sentiment: "Positive",
          suggestedReply: `Hello ${customerName || 'Valued Customer'}, thank you for contacting us regarding ${serviceRequested || 'our services'}. We have received your request and our team is preparing a tailored proposal for your ${businessType || 'business'}. We will reach out within 2 hours.`
        });
      }

      const prompt = `
You are the AI Workflow Automation Engine for Bora Flow AI (Bora Systems).
Analyze the following customer enquiry and lead details for a ${businessType || 'business'}:
Customer Name: ${customerName || 'Anonymous'}
Service Requested: ${serviceRequested || 'General Inquiry'}
Enquiry Message: "${enquiryText || ''}"

Return a JSON object with the following fields:
- classification: (e.g., "Hot Lead", "Warm Lead", "Cold Lead", "Support Request", "Urgent")
- priority: ("High", "Medium", "Low")
- requirements: array of strings summarizing key extracted requirements
- sentiment: ("Positive", "Neutral", "Urgent", "Frustrated")
- suggestedReply: a professional, personalized follow-up email/message draft addressing their needs.
`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      const text = response.text || "{}";
      const result = JSON.parse(text);
      res.json({ success: true, ...result });
    } catch (error: any) {
      console.error("Gemini AI Analysis Error:", error);
      // Return graceful fallback so app is never blocked
      res.json({
        success: true,
        fallback: true,
        error: error.message,
        classification: "Hot Lead",
        priority: "High",
        requirements: ["Automated fallback analysis", "Standard follow-up needed"],
        sentiment: "Positive",
        suggestedReply: `Hello, thank you for reaching out to us. We have received your inquiry and will be in touch shortly.`
      });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "Bora Flow AI Backend", timestamp: new Date().toISOString() });
  });

  // Vite middleware for development
  const isProduction = process.env.NODE_ENV === "production";
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  const PORT = process.env.PORT || 3000;
  app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Bora Flow AI running on port ${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start server:", err);
});
