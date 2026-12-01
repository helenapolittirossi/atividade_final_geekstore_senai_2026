const express = require("express");
const cors = require("cors");
const con = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Importar rotas
const produtoRoutes = require("./routes/produto.routes");

app.use("/produtos", produtoRoutes);

const PORTA = 3000;

app.get("/", (req, res) => {
    res.send("API Geekverse funcionando!");
});

app.listen(PORTA, async () => {
    try {
        await con.query("SELECT 1");

        console.log("Conectado ao banco de dados!");
        console.log("Servidor Geekverse online na porta " + PORTA);
    } catch (error) {
        console.log("Erro ao conectar com o banco:", error.message);
    }
});