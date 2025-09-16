// Importa o framework Express para criar o servidor
const express = require('express');
// Cria uma aplicação Express
const app = express();
// Define a porta onde o servidor vai rodar
const PORT = 8081;
// Importa o módulo 'fs' para manipulação de arquivos
const fs = require(`fs`)

// Middleware para permitir que o servidor entenda JSON no corpo das requisições
app.use(express.json());

// Rota POST /media
app.post('/media', (req, res) => { // URL para testar no Insomnia
    try {
        const { nome, notas } = req.body;

        // Cálculo da média
        const soma = notas.reduce((valorAcumulado, n) => valorAcumulado + n);
        const media = soma / notas.length;

        // Definindo situação
        const situacao = media > 6 ? "APROVADO" : "REPROVADO";

        // Resposta para o usuário
        res.status(201).json({
            nome, media: media.toFixed(2), situacao,
        });

    } catch (error) {
        // Caso aconteça algum erro inesperado, registra no console e retorna erro 500
        console.error("Erro ao procesar a requisição:", error);
        res.status(500).json({ errorMessage: error.message });
    }
});

// Inicia o servidor e escuta na porta definida
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
});
