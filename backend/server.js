require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const connectDB = require("./config/db");
const eventsRouter = require("./routes/events");

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Rota raiz de teste
app.get("/", (req, res) => {
    res.send("API funcionando 🚀");
});

// Rotas de eventos
app.use("/api/events", eventsRouter);

// Conexão com banco
connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
