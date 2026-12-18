
const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const app = express();
app.use(express.json({ limit: "20kb" }));

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.GEMINI_API_KEY;

const ai = API_KEY
  ? new GoogleGenAI({ apiKey: API_KEY })
  : null;

app.get("/", (req, res) => {
  res.json({
    name: "ULTRA AI",
    version: "2.0",
    status: "online"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Envie uma mensagem válida."
      });
    }

    if (message.length > 4000) {
      return res.status(400).json({
        error: "Mensagem muito longa."
      });
    }

    if (!ai) {
      return res.status(503).json({
        error: "Motor de IA ainda não configurado."
      });
    }

    const response = await ai.interactions.create({
      model: "gemini-3.8-flash",
      input:
        "Você é a ULTRA AI, uma assistente avançada, " +
        "objetiva e profissional. Responda em português brasileiro.\n\n" +
        "Usuário: " + message
    });

    res.json({
      reply: response.output_text || "Não consegui gerar uma resposta."
    });

  } catch (error) {
    console.error("Erro na IA:", error.message);
    res.status(500).json({
      error: "Não foi possível responder agora."
    });
  }
});

app.listen(PORT, () => {
  console.log("ULTRA AI ativa na porta " + PORT);
});
