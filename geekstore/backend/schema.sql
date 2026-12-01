CREATE DATABASE IF NOT EXISTS db_geekstore;

USE db_geekstore;

CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    quantidade INT NOT NULL,
    imagem_url TEXT NOT NULL,
    data_lancamento DATE,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO produtos
(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)
VALUES
('Action Figure Naruto', 'Action Figures', 'Figura colecionável do personagem Naruto.', 'Bandai', 189.90, 10, 'https://placehold.co/300x300?text=Naruto', '2025-01-10', 'Novo', TRUE),
('Controle DualSense', 'Games', 'Controle sem fio para PlayStation 5.', 'Sony', 399.90, 15, 'https://placehold.co/300x300?text=DualSense', '2024-05-20', 'Novo', TRUE),
('Mangá One Piece Volume 1', 'Mangás', 'Primeiro volume do mangá One Piece.', 'Panini', 39.90, 30, 'https://placehold.co/300x300?text=One+Piece', '2024-03-15', 'Novo', FALSE),
('Funko Pop Homem-Aranha', 'Colecionáveis', 'Boneco colecionável do Homem-Aranha.', 'Funko', 129.90, 8, 'https://placehold.co/300x300?text=Spider-Man', '2025-02-01', 'Novo', TRUE),
('Camiseta Pikachu', 'Acessórios', 'Camiseta temática do personagem Pikachu.', 'Nintendo', 79.90, 20, 'https://placehold.co/300x300?text=Pikachu', '2024-08-12', 'Novo', FALSE);