// Estoque Controller
let pecasData = [];
const formPeca = document.getElementById('formPeca');
const formAjuste = document.getElementById('formAjuste');
const notificacao = document.getElementById('notificacao');

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    carregarPecas();
    setupFormPeca();
    setupFormAjuste();
    setInterval(carregarPecas, 5000);
});

// CARREGAR PEÇAS
async function carregarPecas() {
    try {
        pecasData = await getPecas();
        atualizarListaPecas();
        atualizarSelectPecas();
    } catch (error) {
        console.error('Erro ao carregar peças:', error);
    }
}

// SETUP FORMULÁRIO CADASTRO
function setupFormPeca() {
    formPeca.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const peca = {
            nome: document.getElementById('pecaNome').value,
            quantidade: parseInt(document.getElementById('pecaQtd').value),
            precoCusto: parseFloat(document.getElementById('pecaCusto').value),
            precoVenda: parseFloat(document.getElementById('pecaVenda').value)
        };

        try {
            const resposta = await createPeca(peca);
            const codigoGerado = resposta.codigo ? ` Código: ${resposta.codigo}` : '';
            mostrarNotificacao(`✅ Peça cadastrada com sucesso!${codigoGerado}`, 'sucesso');
            formPeca.reset();
            carregarPecas();
        } catch (error) {
            mostrarNotificacao('❌ Erro ao cadastrar peça: ' + error.message, 'erro');
        }
    });
}

// SETUP FORMULÁRIO AJUSTE
function setupFormAjuste() {
    formAjuste.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const pecaId = parseInt(document.getElementById('selectPeca').value);
        const ajuste = parseInt(document.getElementById('ajusteValor').value);
        const motivo = document.getElementById('ajusteMotivo').value;

        if (!pecaId) {
            mostrarNotificacao('❌ Selecione uma peça', 'erro');
            return;
        }

        try {
            await ajustarEstoque(pecaId, ajuste, motivo);
            mostrarNotificacao(`✅ Estoque ajustado com sucesso! (${ajuste > 0 ? '+' : ''}${ajuste})`, 'sucesso');
            formAjuste.reset();
            carregarPecas();
        } catch (error) {
            mostrarNotificacao('❌ Erro ao ajustar estoque: ' + error.message, 'erro');
        }
    });
}

// ATUALIZAR SELECT DE PEÇAS
function atualizarSelectPecas() {
    const selectPeca = document.getElementById('selectPeca');
    const optionsHtml = pecasData.map((peca) => {
        return `<option value="${peca.id}">${peca.nome} (${peca.quantidade} un.)</option>`;
    }).join('');
    
    selectPeca.innerHTML = '<option value="">-- Selecione a peça --</option>' + optionsHtml;
}

// ATUALIZAR LISTA
function atualizarListaPecas() {
    const tbody = document.getElementById('tbody-pecas');
    
    if (pecasData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">Nenhuma peça cadastrada</td></tr>';
        return;
    }

    tbody.innerHTML = pecasData.map((peca) => {
        const margem = ((peca.precoVenda - peca.precoCusto) / peca.precoCusto * 100).toFixed(1);
        const statusCor = peca.quantidade > 10 ? '#27ae60' : peca.quantidade > 0 ? '#f39c12' : '#e74c3c';
        return `
            <tr>
                <td>${peca.id}</td>
                <td>${peca.codigo || '--'}</td>
                <td><strong>${peca.nome}</strong></td>
                <td><span style="color: ${statusCor}; font-weight: bold;">${peca.quantidade}</span></td>
                <td>R$ ${peca.precoCusto.toFixed(2)}</td>
                <td>R$ ${peca.precoVenda.toFixed(2)}</td>
                <td><span class="badge">${margem}%</span></td>
            </tr>
        `;
    }).join('');
}

// NOTIFICAÇÃO
function mostrarNotificacao(mensagem, tipo) {
    notificacao.textContent = mensagem;
    notificacao.className = 'notificacao ' + tipo;
    setTimeout(() => {
        notificacao.className = 'notificacao';
    }, 3000);
}

// Estilos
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
`;
document.head.appendChild(style);
