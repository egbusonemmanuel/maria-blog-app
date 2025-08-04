// server.js
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const GROQ_API_KEY = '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';

// 🔐 Store sessions in memory for now (use a DB later)
const sessions = {}; // { sessionId: [ { role, content }, ... ] }

// 🧠 Chat with Groq & save to session
app.post("/api/chat", async (req, res) => {
  const { message, sessionId = "demo_user_001" } = req.body;

  if (!sessions[sessionId]) sessions[sessionId] = [];

  // Add user message to session
  sessions[sessionId].push({ role: "user", content: message });

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama3-70b-8192",
        messages: [
          { role: "system", content: "You are Maria, a helpful AI assistant." },
          ...sessions[sessionId],
        ],
        temperature: 0.7,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
      }
    );

    const reply = response.data.choices[0].message.content;

    // Add assistant reply to session
    sessions[sessionId].push({ role: "assistant", content: reply });

    res.json({ reply });
  } catch (err) {
    console.error("Groq API error:", err.message);
    res.status(500).json({ reply: "Maria encountered a problem talking to Groq." });
  }
});

// 🔍 Get all sessions
app.get("/api/sessions", (req, res) => {
  res.json(sessions);
});

// 📂 Get a specific session
app.get("/api/sessions/:sessionId", (req, res) => {
  const { sessionId } = req.params;
  res.json(sessions[sessionId] || []);
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
