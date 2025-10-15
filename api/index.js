const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rota de login
app.post('/login', async (req, res) => {
    const { email, senha } = req.body;

    try {
        const professor = await prisma.professor.findUnique({
            where: { email }
        });

        if (!professor) {
            return res.status(401).json({ message: 'Credenciais inválidas' });
        }

        const senhaValida = await bcrypt.compare(senha, professor.senha);
        if (!senhaValida) {
            return res.status(401).json({ message: 'Credenciais inválidas' });
        }

        res.json({
            professor: {
                id: professor.id,
                nome: professor.nome,
                email: professor.email
            }
        });
    } catch (error) {
        console.error('Erro no login:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// Rota para obter turmas do professor
app.get('/professores/:id/turmas', async (req, res) => {
    const { id } = req.params;

    try {
        const turmas = await prisma.turma.findMany({
            where: { professorId: parseInt(id) }
        });

        res.json(turmas);
    } catch (error) {
        console.error('Erro ao buscar turmas:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// Rota para criar uma nova turma
app.post('/turmas', async (req, res) => {
    const { nome, professorId } = req.body;

    try {
        const turma = await prisma.turma.create({
            data: {
                nome,
                professorId: parseInt(professorId)
            }
        });

        res.status(201).json(turma);
    } catch (error) {
        console.error('Erro ao criar turma:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// Rota para excluir uma turma
app.delete('/turmas/:id', async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.turma.delete({
            where: { id: parseInt(id) }
        });

        res.json({ message: 'Turma excluída com sucesso' });
    } catch (error) {
        console.error('Erro ao excluir turma:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// Rota para obter atividades de uma turma
app.get('/turmas/:id/atividades', async (req, res) => {
    const { id } = req.params;

    try {
        const atividades = await prisma.atividade.findMany({
            where: { turmaId: parseInt(id) }
        });

        res.json({ atividades });
    } catch (error) {
        console.error('Erro ao buscar atividades:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// Rota para criar uma nova atividade
app.post('/atividades', async (req, res) => {
    const { descricao, turmaId } = req.body;

    try {
        const atividade = await prisma.atividade.create({
            data: {
                descricao,
                turmaId: parseInt(turmaId)
            }
        });

        res.status(201).json(atividade);
    } catch (error) {
        console.error('Erro ao criar atividade:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
