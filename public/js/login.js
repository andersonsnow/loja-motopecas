// Login Controller
const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');

// Verificar se já está logado
if (localStorage.getItem('motopecas_logged_in') === 'true') {
    window.location.href = '/menu';
}

// Usuários do sistema (em produção, isso deveria estar no backend)
const usuarios = {
    'admin': 'admin',
    'gerente': '123456',
    'vendedor': '123456'
};

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;
    
    // Validar credenciais
    if (usuarios[usuario] && usuarios[usuario] === senha) {
        // Salvar sessão
        localStorage.setItem('motopecas_logged_in', 'true');
        localStorage.setItem('motopecas_usuario', usuario);
        
        // Redirecionar para menu
        window.location.href = '/menu';
    } else {
        // Mostrar erro
        errorMessage.textContent = '❌ Usuário ou senha incorretos!';
        errorMessage.classList.add('show');
        
        // Limpar campos
        document.getElementById('senha').value = '';
        document.getElementById('senha').focus();
        
        // Esconder erro após 3 segundos
        setTimeout(() => {
            errorMessage.classList.remove('show');
        }, 3000);
    }
});
