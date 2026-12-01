# 🎮 Geekverse

**Seu universo de colecionáveis!**

Aplicação web desenvolvida para divulgação e gerenciamento de produtos do universo geek.

---


## 1. Sobre o projeto

A Geekverse é uma loja virtual fictícia especializada na comercialização de produtos do universo geek, como action figures, games, mangás, colecionáveis e acessórios.

O projeto foi desenvolvido com o objetivo de facilitar a divulgação dos produtos e o gerenciamento do catálogo e do estoque, substituindo o controle manual por uma aplicação web integrada a um banco de dados.

A plataforma possui uma página inicial, na qual os visitantes podem conhecer a loja e visualizar os produtos disponíveis, e um painel administrativo, que permite cadastrar, consultar, pesquisar, editar e excluir produtos.

O sistema também conta com validação dos dados, formulário modal para cadastro e edição e atualização automática da listagem após as operações realizadas.

## 2. Identidade visual

A identidade visual da Geekverse foi desenvolvida para transmitir modernidade, organização e conexão com o universo geek.

- **Nome:** Geekverse
- **Segmento:** Produtos do universo geek.
- **Público-alvo:** Fãs de filmes, séries, jogos, animes, mangás e colecionáveis.
- **Tipografia:** Arial.
- **Estilo visual:** Moderno e organizado.

### Logotipo

![Logotipo da Geekverse](frontend/img/logo.jpeg)

### Banner

![Banner da Geekverse](frontend/img/banner.jpeg)

### Paleta de cores

| Cor | Código | Aplicação |
|---|---|---|
| Azul principal | `#44749D` | Cabeçalhos, títulos e botões |
| Azul claro | `#C6D4E1` | Áreas de destaque |
| Branco | `#FFFFFF` | Fundos e textos |
| Bege claro | `#EBE7E0` | Cards e elementos secundários |
| Bege acinzentado | `#BDB8AD` | Bordas e detalhes |

## 3. Planejamento e wireframes

Antes do desenvolvimento, foram planejadas as duas principais telas da aplicação: a página inicial e o painel administrativo.

### Wireframe — Página inicial

![Wireframe da página inicial](documentacao/wireframe-inicial.png)

### Wireframe — Painel administrativo

![Wireframe do painel administrativo](documentacao/wireframe-admin.png)

## 4. Tecnologias utilizadas

### Front-end

- **HTML5:** estruturação e organização das páginas.
- **CSS3:** estilização, identidade visual e responsividade.
- **JavaScript:** interatividade, manipulação do DOM e comunicação com a API.

### Back-end

- **Node.js:** ambiente de execução JavaScript.
- **Express:** criação do servidor e gerenciamento das rotas.
- **Cors:** habilitação da comunicação entre front-end e back-end.
- **MySQL2:** conexão e execução de consultas no banco de dados.

### Banco de dados

- **MySQL:** armazenamento permanente das informações dos produtos.

## 5. Banco de dados

O projeto utiliza o banco de dados `db_geekstore`, contendo a tabela `produtos`.

### Estrutura da tabela

| Campo | Tipo | Descrição |
|---|---|---|
| id | INT | Identificador do produto |
| nome | VARCHAR(100) | Nome do produto |
| categoria | VARCHAR(50) | Categoria |
| descricao | TEXT | Descrição |
| marca | VARCHAR(100) | Marca |
| preco | DECIMAL(10,2) | Preço |
| quantidade | INT | Quantidade em estoque |
| imagem_url | TEXT | Endereço da imagem |
| data_lancamento | DATE | Data de lançamento |
| condicao | VARCHAR(10) | Novo ou usado |
| destaque | BOOLEAN | Indica se está em destaque |
| data_cadastro | TIMESTAMP | Data do cadastro |

O arquivo `backend/schema.sql` contém os comandos para criação do banco de dados, criação da tabela e inserção de cinco produtos iniciais.

## 6. Desenvolvimento da API

A API foi desenvolvida utilizando Node.js, Express, Cors e MySQL2.

As operações são realizadas diretamente no banco de dados, utilizando consultas parametrizadas.

### Rotas disponíveis

| Método | Rota | Funcionalidade |
|---|---|---|
| GET | `/produtos/listar` | Listar produtos |
| POST | `/produtos/cadastrar` | Cadastrar produto |
| PUT | `/produtos/atualizar/:id` | Atualizar produto |
| DELETE | `/produtos/deletar/:id` | Excluir produto |

## 7. Como executar o projeto

### Pré-requisitos

- Node.js instalado;
- XAMPP instalado;
- MySQL em funcionamento;
- Navegador web;
- Editor de código.

### 1. Configurar o banco de dados

1. Inicie o MySQL pelo XAMPP.
2. Acesse o phpMyAdmin.
3. Importe o arquivo `backend/schema.sql`.
4. Verifique se o banco `db_geekstore` e a tabela `produtos` foram criados.

### 2. Configurar a conexão

Verifique as informações de conexão no arquivo `backend/config/db.js`;

Configure o host, a porta, o usuário, a senha e o nome do banco conforme o ambiente local.

Não publique senhas ou credenciais pessoais no GitHub!

### 3. Instalar as dependências

Abra o terminal na pasta `backend` e execute:

```bash
npm install cors mysql2
```

### 4. Iniciar a API

Ainda na pasta `backend`, execute:

```bash
node server.js
```

O servidor será iniciado na porta 3000.

Endereço local:

`http://localhost:3000`

### 5. Acessar o front-end

Abra o arquivo `frontend/index.html` no navegador.

## 8. Testes da API

As operações da API foram testadas utilizando o Insomnia.

Foram realizados testes de:

- Listagem de produtos.
- Cadastro de produtos.
- Atualização de produtos.
- Exclusão de produtos.
- Validação de campos obrigatórios.
- Validação de preços e quantidades.

**Geekverse — Seu universo de colecionáveis!**