// Relatório Controller
let pecasData = [];
let vendasData = [];

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    carregarDados();
    setInterval(carregarDados, 5000);
});

// CARREGAR DADOS
async function carregarDados() {
    try {
        pecasData = await getPecas();
        vendasData = await getVendas();
        await atualizarRelatorio();
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
    }
}

// ATUALIZAR RELATÓRIO
async function atualizarRelatorio() {
    try {
        const lucroData = await getLucro();
        
        // Calcular totais
        const totalPecas = pecasData.length;
        const totalVendas = vendasData.length;
        const valorEstoque = pecasData.reduce((sum, p) => sum + (p.precoCusto * p.quantidade), 0);
        const lucroTotal = lucroData.lucro;

        // Atualizar cards
        document.getElementById('totalPecas').textContent = totalPecas;
        document.getElementById('totalVendas').textContent = totalVendas;
        document.getElementById('valorEstoque').textContent = `R$ ${valorEstoque.toFixed(2)}`;
        document.getElementById('lucroTotal').textContent = `R$ ${lucroTotal.toFixed(2)}`;

        // Atualizar tabela
        atualizarAnaliseMargens();
    } catch (error) {
        console.error('Erro ao atualizar relatório:', error);
    }
}

// ANÁLISE DE MARGENS
function atualizarAnaliseMargens() {
    const tbody = document.getElementById('tbody-margem');
    
    if (pecasData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">Nenhuma peça cadastrada</td></tr>';
        return;
    }

    tbody.innerHTML = pecasData.map(peca => {
        const lucroUnit = peca.precoVenda - peca.precoCusto;
        const margem = ((lucroUnit / peca.precoCusto) * 100).toFixed(1);
        
        return `
            <tr>
                <td><strong>${peca.nome}</strong></td>
                <td>R$ ${peca.precoCusto.toFixed(2)}</td>
                <td>R$ ${peca.precoVenda.toFixed(2)}</td>
                <td><span class="badge-success">${margem}%</span></td>
                <td class="lucro">R$ ${lucroUnit.toFixed(2)}</td>
            </tr>
        `;
    }).join('');
}

// Estilos
const style = document.createElement('style');
style.textContent = `
    .badge-success {
        display: inline-block;
        padding: 4px 8px;
        background: #27ae60;
        color: white;
        border-radius: 4px;
        font-size: 0.85em;
        font-weight: 600;
    }
    
    .lucro {
        font-weight: 700;
        color: #27ae60;
    }
`;
document.head.appendChild(style);
