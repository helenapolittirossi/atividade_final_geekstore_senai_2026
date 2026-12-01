const API_URL = "http://localhost:3000/produtos/listar";

const listaProdutos = document.getElementById("listaProdutos");

const listarProdutos = async () => {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar produtos.");
        }

        const produtos = await resposta.json();

        listaProdutos.innerHTML = "";

        if (produtos.length === 0) {
            listaProdutos.innerHTML = "<p>Nenhum produto cadastrado.</p>";
            return;
        }

        produtos.forEach((produto) => {
            const card = document.createElement("div");
            card.classList.add("card-produto");

            card.innerHTML = `
                <img src="${produto.imagem_url}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
                <p><strong>Marca:</strong> ${produto.marca}</p>
                <p class="preco">
                    ${Number(produto.preco).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </p>
            `;

            listaProdutos.appendChild(card);
        });

    } catch (error) {
        listaProdutos.innerHTML = "<p>Não foi possível carregar os produtos.</p>";
        console.log(error);
    }
};

listarProdutos();