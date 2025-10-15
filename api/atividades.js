const API_URL = 'http://localhost:3000';

// Verificar se o professor está autenticado
const professor = JSON.parse(localStorage.getItem('professor'));
const token = localStorage.getItem('token');
if (!professor || !token) {
    window.location.href = 'index.html';
}

// Verificar se há uma turma selecionada
const turmaSelecionada = JSON.parse(localStorage.getItem('turmaSelecionada'));
if (!turmaSelecionada) {
    window.location.href = 'dashboard.html';
}

// Exibir nome do professor e da turma
document.getElementById('professorNome').textContent = professor.nome;
document.getElementById('turmaNome').textContent = turmaSelecionada.nome;

// Função para carregar atividades
async function carregarAtividades() {
    try {
        const response = await fetch(`${API_URL}/turmas/${turmaSelecionada.id}/atividades`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        const data = await response.json();

        const atividadesList = document.getElementById('atividadesList');
        atividadesList.innerHTML = '';

        if (data.atividades.length === 0) {
            atividadesList.innerHTML = '<div class="empty-state"><p>Nenhuma atividade cadastrada ainda.</p></div>';
            return;
        }

        data.atividades.forEach((atividade, index) => {
            const atividadeItem = document.createElement('div');
            atividadeItem.className = 'atividade-item';
            atividadeItem.innerHTML = `
                <div class="atividade-info">
                    <h3>Atividade ${index + 1}</h3>
                    <p>${atividade.descricao}</p>
                </div>
            `;
            atividadesList.appendChild(atividadeItem);
        });
    } catch (error) {
        console.error('Erro ao carregar atividades:', error);
    }
}

// Abrir modal de cadastro de atividade
document.getElementById('cadastrarAtividadeBtn').addEventListener('click', () => {
    document.getElementById('cadastroAtividadeMessage').textContent = '';
    document.getElementById('cadastrarAtividadeForm').reset();
    document.getElementById('cadastrarAtividadeModal').style.display = 'flex';
});

// Fechar modal de cadastro de atividade
document.getElementById('cancelarCadastroAtividadeBtn').addEventListener('click', () => {
    document.getElementById('cadastrarAtividadeModal').style.display = 'none';
});

// Cadastrar atividade
document.getElementById('cadastrarAtividadeForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const descricaoAtividade = document.getElementById('descricaoAtividade').value;

    try {
        const response = await fetch(`${API_URL}/atividades`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ descricao: descricaoAtividade, turmaId: turmaSelecionada.id }),
        });

        if (response.ok) {
            document.getElementById('cadastroAtividadeMessage').textContent = 'Atividade cadastrada com sucesso!';
            setTimeout(() => {
                document.getElementById('cadastrarAtividadeModal').style.display = 'none';
                carregarAtividades();
            }, 1500);
        } else {
            document.getElementById('cadastroAtividadeMessage').textContent = 'Erro ao cadastrar atividade';
        }
    } catch (error) {
        console.error('Erro ao cadastrar atividade:', error);
        document.getElementById('cadastroAtividadeMessage').textContent = 'Erro ao conectar com o servidor';
    }
});

// Voltar para o dashboard
document.getElementById('voltarBtn').addEventListener('click', () => {
    window.location.href = 'dashboard.html';
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('professor');
    localStorage.removeItem('turmaSelecionada');
    localStorage.removeItem('token');
    window.location.href = 'index.html';
});

// Carregar atividades ao iniciar
carregarAtividades();

