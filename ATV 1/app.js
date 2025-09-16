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

// Rota para criação de novos usuários
app.post('/usuarios/novo', (req, res) => { 
    try {
        // Extrai os dados enviados no corpo da requisição
        const { usuario, email, senha } = req.body;
        
        // Validação: usuário deve ter no mínimo 3 caracteres
        if (usuario.length < 3) {
            return res.status(400).json({ error: "O usuario deve conter pelo menos 3 caracteres." });
        }

        // Validação: email precisa conter o caractere '@'
        if (!email.includes('@')) {
            return res.status(400).json({ error: "O email deve conter @."});
        }

        // Validação: senha deve ter no mínimo 4 caracteres
        if (senha.length < 4) {
            return res.status(400).json({ error: "A senha deve conter pelo menos 4 caracteres." });
        }
        
        let usuarios = [];
        
        // Se o arquivo 'usuarios.json' já existe, carrega os usuários salvos
        if (fs.existsSync('usuarios.json')) {
            const data = fs.readFileSync('usuarios.json', 'utf-8');
            usuarios = JSON.parse(data);
        } else {
            // Caso contrário, inicia um array vazio
            usuarios = [];
        }

        // Cria um objeto com os dados do novo usuário
        const usuarioCriado = { usuario, email, senha };

        // Adiciona esse usuário ao array
        usuarios.push(usuarioCriado);

        // Salva os usuários de volta no arquivo 'usuarios.json'
        fs.writeFileSync('usuarios.json', JSON.stringify( usuarios, null, 2 ));

        // Retorna resposta de sucesso com o usuário criado
        res.status(201).json(usuarioCriado);

    } catch (error) {
        // Caso aconteça algum erro inesperado, registra no console e retorna erro 500
        console.error("Erro ao procesar a requisição:", error);
        res.status(500).send("Erro interno do servidor");
    }
});

// Inicia o servidor e escuta na porta definida
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})
