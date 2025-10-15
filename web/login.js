const API_URL = 'http://localhost:3000';

// Verificar se o professor já está logado
const professor = JSON.parse(localStorage.getItem('professor'));
if (professor) {
    window.location.href = 'dashboard.html';
}

// Formulário de login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, senha }),
        });

        const data = await response.json();

        if (response.ok) {
            // Salvar dados do professor e token no localStorage
            localStorage.setItem('professor', JSON.stringify(data.professor));
            localStorage.setItem('token', data.token);

            // Redirecionar para o dashboard
            window.location.href = 'dashboard.html';
        } else {
            document.getElementById('errorMessage').textContent = data.message || 'Erro no login';
        }
    } catch (error) {
        console.error('Erro no login:', error);
        document.getElementById('errorMessage').textContent = 'Erro ao conectar com o servidor';
    }
});
