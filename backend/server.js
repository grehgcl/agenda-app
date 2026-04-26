// Importações principais
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

// Middlewares
app.use(express.json()); // trabalhar com JSON
app.use(cors());         // habilitar CORS
app.use(morgan("dev"));  // log de requisições

// Rota raiz de teste
app.get("/", (req, res) => {
    res.send("API funcionando 🚀");
});

// Exemplo de rota de agenda
app.get("/api/events", (req, res) => {
    res.json([
        { id: 1, title: "Reunião", date: "2026-04-26" },
        { id: 2, title: "Dentista", date: "2026-04-27" }
    ]);
});

// Porta configurada via .env ou padrão 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

const eventsRouter = require("./routes/events");
app.use("/api/events", eventsRouter);

const connectDB = require("./config/db");
connectDB();
