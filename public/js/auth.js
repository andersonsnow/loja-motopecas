// Proteção de autenticação para todas as páginas

function verificarAutenticacao() {
    const paginasPublicas = ['/login', '/login.html'];
    const paginaAtual = window.location.pathname;
    
    // Verificar se não está na página de login
    if (!paginasPublicas.includes(paginaAtual)) {
        // Verificar se está logado
        if (localStorage.getItem('motopecas_logged_in') !== 'true') {
            window.location.href = '/login';
        } else {
            // Exibir nome do usuário no header
            const userName = localStorage.getItem('motopecas_usuario');
            const userNameElement = document.getElementById('userNameHeader');
            if (userNameElement) {
                userNameElement.textContent = `👤 ${userName}`;
            }
        }
    }
}

// Função de logout
function logout() {
    if (confirm('Deseja realmente sair do sistema?')) {
        localStorage.removeItem('motopecas_logged_in');
        localStorage.removeItem('motopecas_usuario');
        localStorage.removeItem('motopecas_cliente_venda');
        window.location.href = '/login';
    }
}

// Executar verificação
verificarAutenticacao();
