// Menu Controller

// Verificar autenticação
if (localStorage.getItem('motopecas_logged_in') !== 'true') {
    window.location.href = '/login';
}

// Exibir nome do usuário
const userName = localStorage.getItem('motopecas_usuario');
document.getElementById('userName').textContent = userName || 'Usuário';

// Logout
document.getElementById('btnLogout').addEventListener('click', () => {
    if (confirm('Deseja realmente sair do sistema?')) {
        localStorage.removeItem('motopecas_logged_in');
        localStorage.removeItem('motopecas_usuario');
        localStorage.removeItem('motopecas_cliente_venda');
        window.location.href = '/login';
    }
});

// Carregar estatísticas rápidas
async function carregarEstatisticas() {
    try {
        const pecas = await getPecas();
        const vendas = await getVendas();
        const lucro = await getLucro();
        
        document.getElementById('totalPecas').textContent = pecas.length;
        document.getElementById('vendasHoje').textContent = vendas.length;
        document.getElementById('lucroTotal').textContent = `R$ ${lucro.lucro.toFixed(2)}`;
    } catch (error) {
        console.error('Erro ao carregar estatísticas:', error);
        document.getElementById('totalPecas').textContent = '0';
        document.getElementById('vendasHoje').textContent = '0';
        document.getElementById('lucroTotal').textContent = 'R$ 0,00';
    }
}

// Carregar ao iniciar
carregarEstatisticas();
setInterval(carregarEstatisticas, 10000); // Atualizar a cada 10 segundos
