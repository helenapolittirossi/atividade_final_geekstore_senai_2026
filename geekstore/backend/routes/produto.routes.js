const express = require("express");
const routes = express.Router();

const {
    cadastrar,
    listar,
    atualizar,
    excluir
} = require("../controllers/produto.controller");

routes.post("/cadastrar", cadastrar);
routes.get("/listar", listar);
routes.put("/atualizar/:id", atualizar);
routes.delete("/deletar/:id", excluir);

module.exports = routes;