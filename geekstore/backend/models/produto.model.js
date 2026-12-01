const con = require("../config/db");

const cadastrar = async (dados) => {
    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem_url,
        data_lancamento,
        condicao,
        destaque
    } = dados;

    const [resultado] = await con.query(
        `INSERT INTO produtos
        (nome, categoria, descricao, marca, preco, quantidade,
        imagem_url, data_lancamento, condicao, destaque)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            nome,
            categoria,
            descricao,
            marca,
            preco,
            quantidade,
            imagem_url,
            data_lancamento || null,
            condicao,
            destaque
        ]
    );

    return {
        id: resultado.insertId,
        ...dados
    };
};

const listar = async () => {
    const [resultado] = await con.query(
        "SELECT * FROM produtos ORDER BY id DESC"
    );

    return resultado;
};

const atualizar = async (id, dados) => {
    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem_url,
        data_lancamento,
        condicao,
        destaque
    } = dados;

    const [resultado] = await con.query(
        `UPDATE produtos SET
        nome = ?, categoria = ?, descricao = ?, marca = ?,
        preco = ?, quantidade = ?, imagem_url = ?,
        data_lancamento = ?, condicao = ?, destaque = ?
        WHERE id = ?`,
        [
            nome,
            categoria,
            descricao,
            marca,
            preco,
            quantidade,
            imagem_url,
            data_lancamento || null,
            condicao,
            destaque,
            id
        ]
    );

    return resultado.affectedRows;
};

const excluir = async (id) => {
    const [resultado] = await con.query(
        "DELETE FROM produtos WHERE id = ?",
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    cadastrar,
    listar,
    atualizar,
    excluir
};