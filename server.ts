import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to get AI client or return null if key is missing
function getAIClient() {
    return null;
  }

// 1. API Health Check
app.get("/api/health", (req, res) => {
  res.json({
  status: "ok",
  aiConfigured: false,
});
});

// 2. AI Insurance Expert Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array." });
    }

    const ai = getAIClient();
    let mockReply = "";

    if (!ai) {
      // Elegant fallback if no API key is set yet
      const lastMessage = messages[messages.length - 1];
      const question = (lastMessage?.content || "").toLowerCase();

      if (question.includes("claim")) {
        mockReply = `I can help you with your claim.

• Click "File New Claim"
• Upload hospital bills/documents
• Track claim status in real time
• Typical processing: 24-48 hours

Would you like assistance with a Health, Motor, Travel or Home Insurance claim?`;
      } else if (
        question.includes("prime") ||
        question.includes("lite") ||
        question.includes("compare")
      ) {
        mockReply = `Comparison

Indus Health Prime
• ₹10L Coverage
• Maternity Benefits
• 12,000+ Cashless Hospitals
• Premium ₹599/month

Indus Health Lite
• ₹5L Coverage
• Affordable Premium
• 8,500+ Hospitals
• Premium ₹349/month

For families, I recommend Indus Health Prime because of its wider coverage and maternity benefits.`;
      } else if (
        question.includes("premium") ||
        question.includes("price")
      ) {
        mockReply = `Estimated Premiums

• Health Lite : ₹349/month
• Health Prime : ₹599/month
• Motor Insurance starts from ₹2,999/year
• Travel Insurance starts from ₹599/trip

Premium depends on age, city and coverage.`;
      } else if (question.includes("renew")) {
        mockReply = `Policy Renewal

• Renew online within 2 minutes
• No paperwork
• Instant policy download
• Loyalty discounts may apply

Would you like to renew your existing policy?`;
      } else {
        mockReply = `Welcome to IndusInd Insurance AI Assistant.

I can help you with:

• Choosing the best insurance plan
• Comparing policies
• Premium estimates
• Claim assistance
• Policy renewal
• Coverage explanation

How may I assist you today?`;
      }

      return res.json({
        content: mockReply,
        isMock: true,
      });
    }

    return res.status(501).json({
      error: "AI client is configured, but real AI processing is not implemented.",
    });

  } catch (error: any) {
    console.error("AI Chat API Error:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred in AI processing." });
  }
});

// 3. AI Personalized Recommendation API (structured JSON output)
app.post("/api/recommend", async (req, res) => {
  try {
    const { familySize, age, budget, priorities } = req.body;

    const ai = getAIClient();
    if (!ai) {
      // Elegant fallback if no key is set yet
      return res.json({
        planName: budget > 10000 ? "Indus Health Prime" : "Indus Health Lite",
        recommendationReason: "Recommended based on your budget and profile. This plan offers maximum peace of mind with cashless hospital network coverage across major cities in India.",
        estimatedPremium: budget > 10000 ? "₹14,499/year" : "₹8,250/year",
        additionalBenefits: [
          "Complimentary annual health checkups",
          "24/7 priority customer helpline support",
          "Digital claims approval within record hours"
        ],
        isMock: true
      });
    }

    return res.json({
  planName: budget > 10000 ? "Indus Health Prime" : "Indus Health Lite",
  recommendationReason:
    "Recommended based on your budget, age and family profile.",
  estimatedPremium:
    budget > 10000 ? "₹14,499/year" : "₹8,250/year",
  additionalBenefits: [
    "Cashless hospital network",
    "24×7 customer support",
    "Fast digital claims"
  ],
  isMock: true
});

  } catch (error: any) {
    console.error("AI Recommend API Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate AI recommendation." });
  }
});

// Vite & Static file handling
async function startServer() {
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
