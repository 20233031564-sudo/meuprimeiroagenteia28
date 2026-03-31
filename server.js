require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(express.json());
app.use(cors());

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

// 🔥 ROTA PRINCIPAL
app.post('/api/chat', async (req, res) => {
    try {
        const { pergunta } = req.body;

        if (!pergunta) {
            return res.status(400).json({
                erro: "Envie uma pergunta!"
            });
        }

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash"
        });

        // 👉 MUDE A PERSONALIDADE AQUI
        const prompt = `Responda como um professor engraçado: ${pergunta}`;

        const result = await model.generateContent(prompt);
        const resposta = result.response.text();

        return res.json({
            sucesso: true,
            resposta: resposta
        });

    } catch (erro) {
        return res.status(500).json({
            erro: "Erro no servidor"
        });
    }
});

// 🚀 iniciar servidor
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});