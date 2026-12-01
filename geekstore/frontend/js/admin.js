const API_URL = "http://localhost:3000/produtos";

const tabelaProdutos = document.getElementById("tabelaProdutos");
const pesquisa = document.getElementById("pesquisa");
const mensagem = document.getElementById("mensagem");
const mensagemVazia = document.getElementById("mensagemVazia");
const modal = document.getElementById("modalProduto");
const form = document.getElementById("formProduto");
const btnNovoProduto = document.getElementById("btnNovoProduto");
const btnCancelar = document.getElementById("btnCancelar");
const tituloModal = document.getElementById("tituloModal");

let produtos = [];
let idEdicao = null;

const listarProdutos = async () => {
    try {
        const resposta = await fetch(`${API_URL}/listar`);

        if (!resposta.ok) {
            throw new Error("Erro ao carregar produtos.");
        }

        produtos = await resposta.json();
        mostrarProdutos(produtos);

    } catch (error) {
        mensagem.textContent = error.message;
    }
};

const mostrarProdutos = (lista) => {
    tabelaProdutos.innerHTML = "";
    mensagemVazia.textContent = "";

    if (lista.length === 0) {
        mensagemVazia.textContent = "Nenhum produto encontrado.";
        return;
    }

    lista.forEach((produto) => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.id}</td>
            <td>
                <img src="${produto.imagem_url}" alt="${produto.nome}">
            </td>
            <td>${produto.nome}</td>
            <td>${produto.categoria}</td>
            <td>${produto.marca}</td>
            <td>${Number(produto.preco).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}</td>
            <td>${produto.quantidade}</td>
            <td>
                <button onclick="editarProduto(${produto.id})">Editar</button>
                <button onclick="excluirProduto(${produto.id})">Excluir</button>
            </td>
        `;

        tabelaProdutos.appendChild(linha);
    });
};

const abrirModal = () => {
    form.reset();
    idEdicao = null;
    tituloModal.textContent = "Cadastrar produto";
    modal.showModal();
};

btnNovoProduto.addEventListener("click", abrirModal);

btnCancelar.addEventListener("click", () => {
    modal.close();
});

const editarProduto = (id) => {
    const produto = produtos.find((item) => item.id === id);

    if (!produto) {
        return;
    }

    idEdicao = id;

    document.getElementById("nome").value = produto.nome;
    document.getElementById("categoria").value = produto.categoria;
    document.getElementById("descricao").value = produto.descricao;
    document.getElementById("marca").value = produto.marca;
    document.getElementById("preco").value = produto.preco;
    document.getElementById("quantidade").value = produto.quantidade;
    document.getElementById("imagem_url").value = produto.imagem_url;
    document.getElementById("data_lancamento").value =
        produto.data_lancamento
            ? String(produto.data_lancamento).substring(0, 10)
            : "";

    document.querySelector(
        `input[name="condicao"][value="${produto.condicao}"]`
    ).checked = true;

    document.getElementById("destaque").checked =
        Boolean(produto.destaque);

    tituloModal.textContent = "Editar produto";
    modal.showModal();
};

const excluirProduto = async (id) => {
    const confirmar = confirm("Deseja realmente excluir este produto?");

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/deletar/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível excluir o produto.");
        }

        mensagem.textContent = "Produto excluído com sucesso!";
        listarProdutos();

    } catch (error) {
        mensagem.textContent = error.message;
    }
};

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const produto = {
        nome: document.getElementById("nome").value,
        categoria: document.getElementById("categoria").value,
        descricao: document.getElementById("descricao").value,
        marca: document.getElementById("marca").value,
        preco: Number(document.getElementById("preco").value),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem_url: document.getElementById("imagem_url").value,
        data_lancamento: document.getElementById("data_lancamento").value || null,
        condicao: document.querySelector(
            'input[name="condicao"]:checked'
        ).value,
        destaque: document.getElementById("destaque").checked
    };

    try {
        let resposta;

        if (idEdicao === null) {
            resposta = await fetch(`${API_URL}/cadastrar`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(produto)
            });
        } else {
            resposta = await fetch(`${API_URL}/atualizar/${idEdicao}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(produto)
            });
        }

        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.mensagem || "Erro ao salvar produto.");
        }

        mensagem.textContent = idEdicao === null
            ? "Produto cadastrado com sucesso!"
            : "Produto atualizado com sucesso!";

        modal.close();
        listarProdutos();

    } catch (error) {
        mensagem.textContent = error.message;
    }
});

pesquisa.addEventListener("input", () => {
    const termo = pesquisa.value.toLowerCase();

    const resultado = produtos.filter((produto) =>
        produto.nome.toLowerCase().includes(termo)
    );

    mostrarProdutos(resultado);
});

listarProdutos();