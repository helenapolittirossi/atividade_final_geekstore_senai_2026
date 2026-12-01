const produtoModel = require("../models/produto.model");

const cadastrar = async (req, res) => {
    try {
        const {
            nome,
            categoria,
            descricao,
            marca,
            preco,
            quantidade,
            imagem_url,
            condicao
        } = req.body;

        if (!nome || !categoria || !descricao || !marca ||
            preco === undefined || quantidade === undefined ||
            !imagem_url || !condicao) {

            return res.status(400).json({
                mensagem: "Preencha todos os campos obrigatórios."
            });
        }

        if (Number(preco) < 0 || !Number.isFinite(Number(preco))) {
            return res.status(400).json({
                mensagem: "O preço deve ser um número maior ou igual a zero."
            });
        }

        if (!Number.isInteger(Number(quantidade)) || Number(quantidade) < 0) {
            return res.status(400).json({
                mensagem: "A quantidade deve ser um número inteiro maior ou igual a zero."
            });
        }

        const resposta = await produtoModel.cadastrar(req.body);

        res.status(201).json(resposta).end();

    } catch (error) {
        res.status(500).json({
            erro: error.message
        }).end();
    }
};

const listar = async (req, res) => {
    try {
        const resposta = await produtoModel.listar();

        res.status(200).json(resposta).end();

    } catch (error) {
        res.status(500).json({
            erro: error.message
        }).end();
    }
};

const atualizar = async (req, res) => {
    try {
        const {
            nome,
            categoria,
            descricao,
            marca,
            preco,
            quantidade,
            imagem_url,
            condicao
        } = req.body;

        if (!nome || !categoria || !descricao || !marca ||
            preco === undefined || quantidade === undefined ||
            !imagem_url || !condicao) {

            return res.status(400).json({
                mensagem: "Preencha todos os campos obrigatórios."
            });
        }

        if (Number(preco) < 0 || !Number.isFinite(Number(preco))) {
            return res.status(400).json({
                mensagem: "O preço deve ser um número maior ou igual a zero."
            });
        }

        if (!Number.isInteger(Number(quantidade)) || Number(quantidade) < 0) {
            return res.status(400).json({
                mensagem: "A quantidade deve ser um número inteiro maior ou igual a zero."
            });
        }

        const resposta = await produtoModel.atualizar(
            req.params.id,
            req.body
        );

        if (resposta === 0) {
            return res.status(404).json({
                mensagem: "Produto não encontrado."
            });
        }

        res.status(200).json({
            mensagem: "Produto atualizado com sucesso!"
        });

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

const excluir = async (req, res) => {
    try {
        const resposta = await produtoModel.excluir(req.params.id);

        if (resposta === 0) {
            return res.status(404).json({
                mensagem: "Produto não encontrado."
            });
        }

        res.status(200).json({
            mensagem: "Produto excluído com sucesso!"
        });

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

module.exports = {
    cadastrar,
    listar,
    atualizar,
    excluir
};