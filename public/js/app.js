// App Controller
let pecasData = [];
let vendasData = [];

// Elementos do DOM
const formPeca = document.getElementById('formPeca');
const formVenda = document.getElementById('formVenda');
const notificacao = document.getElementById('notificacao');

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    setupTabs();
    setupForms();
    carregarDados();
    setInterval(carregarDados, 5000); // Atualizar a cada 5 segundos
});

// SISTEMA DE ABAS
function setupTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            
            // Remover class active de todos
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            // Adicionar class active ao clicado
            tab.classList.add('active');
            document.getElementById(tabName).classList.add('active');
            
            // Atualizar dados da aba
            if (tabName === 'relatorio') {
                atualizarRelatorio();
            }
        });
    });
}

// CONFIGURAR FORMULÁRIOS
function setupForms() {
    formPeca.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const peca = {
            nome: document.getElementById('pecaNome').value,
            quantidade: parseInt(document.getElementById('pecaQtd').value),
            precoCusto: parseFloat(document.getElementById('pecaCusto').value),
            precoVenda: parseFloat(document.getElementById('pecaVenda').value)
        };

        try {
            await createPeca(peca);
            mostrarNotificacao('✅ Peça cadastrada com sucesso!', 'sucesso');
            formPeca.reset();
            carregarDados();
        } catch (error) {
            mostrarNotificacao('❌ Erro ao cadastrar peça: ' + error.message, 'erro');
        }
    });

    formVenda.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const venda = {
            pecaId: parseInt(document.getElementById('vendaPecaId').value),
            quantidade: parseInt(document.getElementById('vendaQtd').value)
        };

        try {
            await createVenda(venda);
            mostrarNotificacao('✅ Venda registrada com sucesso!', 'sucesso');
            formVenda.reset();
            carregarDados();
        } catch (error) {
            mostrarNotificacao('❌ Erro ao registrar venda: ' + error.message, 'erro');
        }
    });
}

// CARREGAR DADOS
async function carregarDados() {
    try {
        pecasData = await getPecas();
        vendasData = await getVendas();
        
        atualizarListaPecas();
        atualizarListaVendas();
        preencherSelectPecas();
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
    }
}

// ATUALIZAR LISTA DE PEÇAS
function atualizarListaPecas() {
    const tbody = document.getElementById('tbody-pecas');
    
    if (pecasData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">Nenhuma peça cadastrada</td></tr>';
        return;
    }

    tbody.innerHTML = pecasData.map((peca, idx) => {
        const margem = ((peca.precoVenda - peca.precoCusto) / peca.precoCusto * 100).toFixed(1);
        return `
            <tr>
                <td>${idx + 1}</td>
                <td>${peca.nome}</td>
                <td><strong>${peca.quantidade}</strong></td>
                <td>R$ ${peca.precoCusto.toFixed(2)}</td>
                <td>R$ ${peca.precoVenda.toFixed(2)}</td>
                <td><span class="badge">${margem}%</span></td>
            </tr>
        `;
    }).join('');
}

// ATUALIZAR LISTA DE VENDAS
function atualizarListaVendas() {
    const tbody = document.getElementById('tbody-vendas');
    
    if (vendasData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">Nenhuma venda registrada</td></tr>';
        return;
    }

    tbody.innerHTML = vendasData.map(venda => {
        const totalVenda = (venda.precoVenda * venda.quantidade).toFixed(2);
        const lucroUnit = (venda.precoVenda - venda.precoCusto).toFixed(2);
        const lucroTotal = (lucroUnit * venda.quantidade).toFixed(2);
        
        return `
            <tr>
                <td>${venda.nome}</td>
                <td>${venda.quantidade}</td>
                <td>R$ ${venda.precoVenda.toFixed(2)}</td>
                <td>R$ ${totalVenda}</td>
                <td class="lucro">R$ ${lucroTotal}</td>
            </tr>
        `;
    }).join('');
}

// PREENCHER SELECT DE PEÇAS
function preencherSelectPecas() {
    const select = document.getElementById('vendaPecaId');
    const firstOption = '<option value="">Selecione a peça</option>';
    
    const options = pecasData
        .filter(p => p.quantidade > 0)
        .map((p, idx) => `<option value="${idx + 1}">${p.nome} (${p.quantidade} em estoque)</option>`)
        .join('');
    
    select.innerHTML = firstOption + options;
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

        // Atualizar tabela de margem
        atualizarAnaliseMargens();
    } catch (error) {
        console.error('Erro ao atualizar relatório:', error);
    }
}

// ATUALIZAR ANÁLISE DE MARGENS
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
                <td><span class="badge badge-success">${margem}%</span></td>
                <td>R$ ${lucroUnit.toFixed(2)}</td>
            </tr>
        `;
    }).join('');
}

// MOSTRAR NOTIFICAÇÃO
function mostrarNotificacao(mensagem, tipo) {
    notificacao.textContent = mensagem;
    notificacao.className = 'notificacao ' + tipo;
    
    setTimeout(() => {
        notificacao.className = 'notificacao';
    }, 3000);
}

// Estilos para badges
const style = document.createElement('style');
style.textContent = `
    .badge {
        display: inline-block;
        padding: 4px 8px;
        background: #c41e3a;
        color: white;
        border-radius: 4px;
        font-size: 0.85em;
        font-weight: 600;
    }
    
    .badge-success {
        background: #27ae60;
    }
    
    .lucro {
        font-weight: 700;
        color: #27ae60;
    }
`;
document.head.appendChild(style);
