// Importa o framework Express para criar o servidor
const express = require('express');
// Cria uma aplicação Express
const app = express();
// Define a porta onde o servidor vai rodar
const PORT = 8081;
// Importa o módulo 'fs' (não está sendo usado aqui, mas deixei pois você colocou)
const fs = require('fs');

// Middleware para permitir que o servidor entenda JSON no corpo das requisições
app.use(express.json());

// Rota POST /soma
app.post('/soma', (req, res) => { // URL para testar no Insomnia
    try {
        const { numeros } = req.body;

        // Verifica se todos os elementos são números
        if (numeros.some(num => isNaN(Number(num)))) {
            return res.status(400).send("Algum Valor Inválido");
        }

        // Cálculo da soma usando reduce
        const soma = numeros.reduce((valorAcumulado, atual) => valorAcumulado + atual, 0);

        // Retorna a resposta com o resultado da soma
        res.status(200).json({ resultado: soma });

    } catch (error) {
        // Caso aconteça algum erro inesperado, registra no console e retorna erro 500
        console.error("Erro ao processar a requisição:", error);
        res.status(500).json({ errorMessage: error.message });
    }
});

// Inicia o servidor e escuta na porta definida
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
});
