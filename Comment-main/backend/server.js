import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 3000);
const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const API_KEY = process.env.GEMINI_API_KEY;

app.use(cors({
  origin(origin, callback) {
    // Allow extension origins for the MVP. Set ALLOWED_ORIGIN to lock this
    // to the exact extension ID after deployment.
    const allowed = process.env.ALLOWED_ORIGIN;
    if (!origin || origin === allowed || (!allowed && origin.startsWith("chrome-extension://")) || origin.startsWith("http://localhost:")) {
      return callback(null, true);
    }
    return callback(new Error("Origin not allowed"));
  }
}));
app.use(express.json({ limit: "32kb" }));

const requestCounts = new Map();
function rateLimit(req, res, next) {
  const key = req.ip || "unknown";
  const now = Date.now();
  const windowMs = 60_000;
  const entry = requestCounts.get(key) || { count: 0, start: now };
  if (now - entry.start > windowMs) {
    entry.count = 0;
    entry.start = now;
  }
  entry.count += 1;
  requestCounts.set(key, entry);
  if (entry.count > 12) return res.status(429).json({ error: "Too many requests. Please wait a minute and try again." });
  next();
}

let promptCache;
async function loadPrompt() {
  if (promptCache) return promptCache;
  const root = path.resolve(__dirname, "..");
  const [rules, formatGuide] = await Promise.all([
    fs.readFile(path.join(root, "COMMENT_GENERATION_PROMPT.md"), "utf8"),
    fs.readFile(path.join(root, "COMMENT_FORMAT_GUIDE.md"), "utf8")
  ]);
  promptCache = { rules, formatGuide };
  return promptCache;
}

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.post("/api/generate-comment", rateLimit, async (req, res) => {
  try {
    if (!API_KEY) return res.status(503).json({ error: "Backend is missing GEMINI_API_KEY." });
    const transcript = typeof req.body?.transcript === "string" ? req.body.transcript.trim() : "";
    if (!transcript) return res.status(400).json({ error: "Transcript is required." });
    if (transcript.length > 8000) return res.status(413).json({ error: "Transcript is too long. Please keep it under 8,000 characters." });

    const { rules, formatGuide } = await loadPrompt();
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": API_KEY
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: rules + "\\n\\nREFERENCE GUIDE:\\n" + formatGuide }]
          },
          contents: [{ role: "user", parts: [{ text: "Convert these spoken call notes into the required comment. If a critical detail is missing, ask one short clarification question.\\n\\nCALL NOTES:\\n" + transcript }] }],
          generationConfig: { temperature: 0.1, maxOutputTokens: 700 }
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      const message = data?.error?.message || "Gemini request failed.";
      console.error("Gemini API error:", response.status, message);
      return res.status(response.status === 429 ? 429 : 502).json({ error: "Gemini could not generate the comment. " + message });
    }

    const comment = data?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();
    if (!comment) return res.status(502).json({ error: "Gemini returned an empty response. Please try again." });
    return res.json({ comment });
  } catch (error) {
    console.error("Comment generation error:", error.message);
    return res.status(500).json({ error: "Something went wrong while generating the comment." });
  }
});

app.listen(PORT, () => console.log(`Comment backend listening on port ${PORT}`));
