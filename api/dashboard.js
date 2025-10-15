const API_URL = 'http://localhost:3000';

// Verificar se o professor está autenticado
const professor = JSON.parse(localStorage.getItem('professor'));
const token = localStorage.getItem('token');
if (!professor || !token) {
    window.location.href = 'index.html';
}

// Exibir nome do professor
document.getElementById('professorNome').textContent = professor.nome;

// Variável para armazenar o ID da turma a ser excluída
let turmaParaExcluir = null;

// Função para carregar turmas
async function carregarTurmas() {
    try {
        const response = await fetch(`${API_URL}/professores/${professor.id}/turmas`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        const turmas = await response.json();

        const turmasList = document.getElementById('turmasList');
        turmasList.innerHTML = '';

        if (turmas.length === 0) {
            turmasList.innerHTML = '<div class="empty-state"><p>Nenhuma turma cadastrada ainda.</p></div>';
            return;
        }

        turmas.forEach((turma, index) => {
            const turmaItem = document.createElement('div');
            turmaItem.className = 'turma-item';
            turmaItem.innerHTML = `
                <div class="turma-info">
                    <h3>Turma ${index + 1}: ${turma.nome}</h3>
                    <p>ID: ${turma.id}</p>
                </div>
                <div class="turma-actions">
                    <button class="btn btn-primary" onclick="visualizarTurma(${turma.id}, '${turma.nome}')">Visualizar</button>
                    <button class="btn btn-danger" onclick="abrirModalExclusao(${turma.id})">Excluir</button>
                </div>
            `;
            turmasList.appendChild(turmaItem);
        });
    } catch (error) {
        console.error('Erro ao carregar turmas:', error);
    }
}

// Função para visualizar turma (redirecionar para tela de atividades)
function visualizarTurma(turmaId, turmaNome) {
    localStorage.setItem('turmaSelecionada', JSON.stringify({ id: turmaId, nome: turmaNome }));
    window.location.href = 'atividades.html';
}

// Função para abrir modal de exclusão
function abrirModalExclusao(turmaId) {
    turmaParaExcluir = turmaId;
    document.getElementById('exclusaoMessage').textContent = '';
    document.getElementById('confirmarExclusaoModal').style.display = 'flex';
}

// Função para fechar modal de exclusão
function fecharModalExclusao() {
    turmaParaExcluir = null;
    document.getElementById('confirmarExclusaoModal').style.display = 'none';
}

// Função para excluir turma
async function excluirTurma() {
    if (!turmaParaExcluir) return;

    try {
        const response = await fetch(`${API_URL}/turmas/${turmaParaExcluir}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            fecharModalExclusao();
            carregarTurmas();
        } else {
            document.getElementById('exclusaoMessage').textContent = data.message;
        }
    } catch (error) {
        console.error('Erro ao excluir turma:', error);
        document.getElementById('exclusaoMessage').textContent = 'Erro ao conectar com o servidor';
    }
}

// Abrir modal de cadastro de turma
document.getElementById('cadastrarTurmaBtn').addEventListener('click', () => {
    document.getElementById('cadastroMessage').textContent = '';
    document.getElementById('cadastrarTurmaForm').reset();
    document.getElementById('cadastrarTurmaModal').style.display = 'flex';
});

// Fechar modal de cadastro
document.getElementById('cancelarCadastroBtn').addEventListener('click', () => {
    document.getElementById('cadastrarTurmaModal').style.display = 'none';
});

// Cadastrar turma
document.getElementById('cadastrarTurmaForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const nomeTurma = document.getElementById('nomeTurma').value;

    try {
        const response = await fetch(`${API_URL}/turmas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ nome: nomeTurma, professorId: professor.id }),
        });

        if (response.ok) {
            document.getElementById('cadastroMessage').textContent = 'Turma cadastrada com sucesso!';
            setTimeout(() => {
                document.getElementById('cadastrarTurmaModal').style.display = 'none';
                carregarTurmas();
            }, 1500);
        } else {
            document.getElementById('cadastroMessage').textContent = 'Erro ao cadastrar turma';
        }
    } catch (error) {
        console.error('Erro ao cadastrar turma:', error);
        document.getElementById('cadastroMessage').textContent = 'Erro ao conectar com o servidor';
    }
});

// Cancelar exclusão
document.getElementById('cancelarExclusaoBtn').addEventListener('click', fecharModalExclusao);

// Confirmar exclusão
document.getElementById('confirmarExclusaoBtn').addEventListener('click', excluirTurma);

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('professor');
    localStorage.removeItem('turmaSelecionada');
    localStorage.removeItem('token');
    window.location.href = 'index.html';
});

// Carregar turmas ao iniciar
carregarTurmas();

