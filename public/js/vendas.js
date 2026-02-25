// Vendas Controller
let pecasData = [];
let vendasData = [];
let clientesData = [];
let carrinho = [];
let clienteSelecionado = null;
const CLIENTE_VENDA_STORAGE_KEY = 'motopecas_cliente_venda';

const formVenda = document.getElementById('formVenda');
const notificacao = document.getElementById('notificacao');
const clienteSelect = document.getElementById('clienteSelect');
const clienteRow = document.getElementById('clienteRow');
const clienteResumo = document.getElementById('clienteResumo');
const clienteResumoNome = document.getElementById('clienteResumoNome');
const btnTrocarCliente = document.getElementById('btnTrocarCliente');
const buscaPecaInput = document.getElementById('buscaPeca');

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    if (!formVenda || !notificacao) {
        console.error('Elementos obrigatórios da página de vendas não foram encontrados.');
        return;
    }

    if (!validarClienteSelecionado()) {
        return;
    }

    carregarDados();
    setupFormVenda();
    setupClienteResumo();
    setupBuscaProduto();
    setupCarrinho();
    setInterval(carregarDados, 5000);
});

// CARREGAR DADOS
async function carregarDados() {
    try {
        const pecasResponse = await getPecas();
        pecasData = normalizarPecas(pecasResponse);
        clientesData = await getClientes();
        if (!sincronizarClienteSelecionado()) {
            return;
        }
        vendasData = await getVendas();
        preencherSelectPecas(getTermoBuscaPeca());
        preencherSelectClientes();
        atualizarListaVendas();
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
    }
}

function normalizarPecas(pecas) {
    if (!Array.isArray(pecas)) {
        return [];
    }

    return pecas.map((peca) => ({
        ...peca,
        id: Number(peca.id),
        quantidade: Number(peca.quantidade) || 0,
        precoCusto: Number(peca.precoCusto ?? peca.preco_custo) || 0,
        precoVenda: Number(peca.precoVenda ?? peca.preco_venda) || 0
    }));
}

// SETUP FORMULÁRIO VENDA
function setupFormVenda() {
    formVenda.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const clienteId = clienteSelecionado || parseInt(document.getElementById('clienteSelect').value, 10);
        const pecaId = parseInt(document.getElementById('vendaPecaId').value, 10);
        const quantidade = parseInt(document.getElementById('vendaQtd').value, 10);
        
        if (!clienteId) {
            mostrarNotificacao('❌ Selecione um cliente', 'erro');
            return;
        }

        if (isNaN(pecaId) || isNaN(quantidade) || quantidade <= 0) {
            mostrarNotificacao('❌ Informe peça e quantidade válidas', 'erro');
            return;
        }

        const peca = pecasData.find(p => p.id === pecaId);
        
        if (!peca) {
            mostrarNotificacao('❌ Peça não encontrada', 'erro');
            return;
        }

        if (quantidade > peca.quantidade) {
            mostrarNotificacao('❌ Quantidade insuficiente', 'erro');
            return;
        }

        // Adicionar ao carrinho
        adicionarAoCarrinho(pecaId, quantidade);
        clienteSelecionado = clienteId;
        salvarClienteSelecionado(clienteId);
        atualizarResumoCliente();
        formVenda.reset();
        if (buscaPecaInput) {
            buscaPecaInput.value = '';
        }
        preencherSelectPecas('');
        mostrarNotificacao('✅ Item adicionado ao carrinho!', 'sucesso');
    });
}

function setupBuscaProduto() {
    if (!buscaPecaInput) {
        return;
    }

    buscaPecaInput.addEventListener('input', () => {
        preencherSelectPecas(getTermoBuscaPeca());
    });
}

function getTermoBuscaPeca() {
    if (!buscaPecaInput) {
        return '';
    }

    return buscaPecaInput.value.trim().toLowerCase();
}

function setupClienteResumo() {
    if (!btnTrocarCliente) {
        return;
    }

    btnTrocarCliente.addEventListener('click', () => {
        localStorage.removeItem(CLIENTE_VENDA_STORAGE_KEY);
        window.location.href = '/cliente-venda.html';
    });
}

// ADICIONAR AO CARRINHO
function adicionarAoCarrinho(pecaId, quantidade) {
    const peca = pecasData.find(p => p.id === pecaId);
    
    const itemExistente = carrinho.find(item => item.id === pecaId);
    
    if (itemExistente) {
        itemExistente.quantidade += quantidade;
    } else {
        carrinho.push({
            id: pecaId,
            nome: peca.nome,
            quantidade,
            precoCusto: peca.precoCusto,
            precoVenda: peca.precoVenda
        });
    }
    
    atualizarCarrinho();
}

// REMOVER DO CARRINHO
function removerDoCarrinho(pecaId) {
    carrinho = carrinho.filter(item => item.id !== pecaId);
    atualizarCarrinho();
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    const carrinhoItens = document.getElementById('carrinhoItens');
    const carrinhoVazio = document.getElementById('carrinhoVazio');
    const carrinhoTotal = document.getElementById('carrinhoTotal');
    
    if (carrinho.length === 0) {
        carrinhoItens.innerHTML = '';
        carrinhoVazio.style.display = 'block';
        carrinhoTotal.style.display = 'none';
        return;
    }
    
    carrinhoVazio.style.display = 'none';
    carrinhoTotal.style.display = 'block';
    
    let totalItens = 0;
    let totalVenda = 0;
    let lucroTotal = 0;
    
    carrinhoItens.innerHTML = carrinho.map(item => {
        const subtotal = (item.precoVenda * item.quantidade).toFixed(2);
        const lucroItem = ((item.precoVenda - item.precoCusto) * item.quantidade).toFixed(2);
        
        totalItens += item.quantidade;
        totalVenda += parseFloat(subtotal);
        lucroTotal += parseFloat(lucroItem);
        
        return `
            <div class="item-carrinho">
                <div style="flex: 1;">
                    <strong>${item.nome}</strong> <br>
                    <small>${item.quantidade} un × R$ ${item.precoVenda.toFixed(2)} = R$ ${subtotal}</small>
                </div>
                <button onclick="removerDoCarrinho(${item.id})" class="btn-remover">🗑️</button>
            </div>
        `;
    }).join('');
    
    document.getElementById('totalItens').textContent = totalItens;
    document.getElementById('totalVenda').textContent = 'R$ ' + totalVenda.toFixed(2);
    document.getElementById('lucroTotal').textContent = 'R$ ' + lucroTotal.toFixed(2);
}

// SETUP CARRINHO
function setupCarrinho() {
    const btnLimpar = document.getElementById('btnLimparCarrinho');
    const btnFinalizar = document.getElementById('btnFinalizarVenda');
    
    btnLimpar.addEventListener('click', () => {
        carrinho = [];
        atualizarCarrinho();
        mostrarNotificacao('🗑️ Carrinho limpo', 'sucesso');
    });
    
    btnFinalizar.addEventListener('click', finalizarVenda);
}

// FINALIZAR VENDA
async function finalizarVenda() {
    if (carrinho.length === 0) {
        mostrarNotificacao('❌ Carrinho vazio', 'erro');
        return;
    }
    
    if (!clienteSelecionado) {
        mostrarNotificacao('❌ Selecione um cliente', 'erro');
        return;
    }
    
    try {
        const tipoCliente = document.getElementById('tipoCliente').value;
        
        for (const item of carrinho) {
            await createVenda({
                pecaId: item.id,
                quantidade: item.quantidade,
                tipoCliente,
                clienteId: clienteSelecionado
            });
        }
        
        mostrarNotificacao('✅ Venda finalizada com sucesso!', 'sucesso');
        carrinho = [];
        atualizarCarrinho();
        carregarDados();
    } catch (error) {
        mostrarNotificacao('❌ Erro ao finalizar venda: ' + error.message, 'erro');
    }
}

function validarClienteSelecionado() {
    const clienteSalvo = localStorage.getItem(CLIENTE_VENDA_STORAGE_KEY);

    if (!clienteSalvo) {
        window.location.href = '/cliente-venda.html';
        return false;
    }

    try {
        const cliente = JSON.parse(clienteSalvo);
        clienteSelecionado = Number(cliente?.id);

        if (!clienteSelecionado || isNaN(clienteSelecionado)) {
            localStorage.removeItem(CLIENTE_VENDA_STORAGE_KEY);
            window.location.href = '/cliente-venda.html';
            return false;
        }

        return true;
    } catch {
        localStorage.removeItem(CLIENTE_VENDA_STORAGE_KEY);
        window.location.href = '/cliente-venda.html';
        return false;
    }
}

function sincronizarClienteSelecionado() {
    const cliente = clientesData.find(c => c.id === clienteSelecionado);

    if (!cliente) {
        localStorage.removeItem(CLIENTE_VENDA_STORAGE_KEY);
        mostrarNotificacao('❌ Cliente selecionado não encontrado. Selecione novamente.', 'erro');
        setTimeout(() => {
            window.location.href = '/cliente-venda.html';
        }, 600);
        return false;
    }

    return true;
}

function salvarClienteSelecionado(clienteId) {
    const cliente = clientesData.find(c => c.id === clienteId);

    if (!cliente) {
        return;
    }

    localStorage.setItem(CLIENTE_VENDA_STORAGE_KEY, JSON.stringify({
        id: cliente.id,
        nome: cliente.nome,
        oficina: cliente.oficina
    }));
}

function atualizarResumoCliente() {
    if (!clienteRow || !clienteResumo || !clienteResumoNome) {
        return;
    }

    const cliente = clientesData.find(c => c.id === clienteSelecionado);

    if (!cliente) {
        clienteRow.style.display = 'flex';
        clienteResumo.style.display = 'none';
        return;
    }

    clienteResumoNome.textContent = `${cliente.nome} - ${cliente.oficina}`;
    clienteRow.style.display = 'none';
    clienteResumo.style.display = 'flex';
}

// PREENCHER SELECT CLIENTES
function preencherSelectClientes() {
    if (!clienteSelect) {
        return;
    }

    const firstOption = '<option value="">-- Selecione o cliente --</option>';
    
    const options = clientesData
        .map((c) => `<option value="${c.id}">${c.nome} - ${c.oficina}</option>`)
        .join('');
    
    clienteSelect.innerHTML = firstOption + options;

    if (clienteSelecionado) {
        clienteSelect.value = String(clienteSelecionado);
        clienteSelect.disabled = true;
        atualizarResumoCliente();
    } else {
        clienteSelect.disabled = false;
        clienteRow.style.display = 'flex';
        clienteResumo.style.display = 'none';
    }
}

// PREENCHER SELECT PEÇAS
function preencherSelectPecas(termoBusca = '') {
    const select = document.getElementById('vendaPecaId');
    if (!select) {
        return;
    }

    const valorSelecionadoAtual = select.value;

    const firstOption = '<option value="">Selecione a peça</option>';

    const pecasDisponiveis = pecasData
        .filter(p => p.quantidade > 0)
        .filter(p => p.nome.toLowerCase().includes(termoBusca))
        .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

    const options = pecasDisponiveis
        .map((p) => `<option value="${p.id}">${p.nome} (${p.quantidade} em estoque)</option>`)
        .join('');

    if (!options) {
        select.innerHTML = termoBusca
            ? '<option value="">Nenhuma peça encontrada para a busca</option>'
            : '<option value="">Nenhuma peça disponível em estoque</option>';
        select.disabled = true;
        return;
    }

    select.innerHTML = firstOption + options;
    select.disabled = false;

    if (valorSelecionadoAtual) {
        const aindaExiste = pecasDisponiveis.some((peca) => String(peca.id) === valorSelecionadoAtual);
        if (aindaExiste) {
            select.value = valorSelecionadoAtual;
        }
    }
}

// ATUALIZAR LISTA VENDAS
function atualizarListaVendas() {
    const tbody = document.getElementById('tbody-vendas');
    
    if (vendasData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">Nenhuma venda registrada</td></tr>';
        return;
    }

    tbody.innerHTML = vendasData.map(venda => {
        const totalVenda = (venda.precoVenda * venda.quantidade).toFixed(2);
        const lucroUnit = (venda.precoVenda - venda.precoCusto).toFixed(2);
        const lucroTotal = (lucroUnit * venda.quantidade).toFixed(2);
        const tipoIcon = venda.tipo_cliente === 'atacado' ? '📦' : '💳';
        const tipoLabel = venda.tipo_cliente === 'atacado' ? 'Atacado' : 'Balcão';
        
        return `
            <tr>
                <td><strong>${venda.nome}</strong></td>
                <td>${venda.quantidade}</td>
                <td>R$ ${venda.precoVenda.toFixed(2)}</td>
                <td>R$ ${totalVenda}</td>
                <td class="lucro">R$ ${lucroTotal}</td>
                <td><span class="badge-cliente">${tipoIcon} ${tipoLabel}</span></td>
            </tr>
        `;
    }).join('');
}

// NOTIFICAÇÃO
function mostrarNotificacao(mensagem, tipo) {
    if (!notificacao) {
        return;
    }

    notificacao.textContent = mensagem;
    notificacao.className = 'notificacao ' + tipo;
    setTimeout(() => {
        notificacao.className = 'notificacao';
    }, 3000);
}

// Estilos
const style = document.createElement('style');
style.textContent = `
    .lucro {
        font-weight: 700;
        color: #27ae60;
    }
    .badge-cliente {
        display: inline-block;
        padding: 4px 8px;
        background: #c41e3a;
        color: white;
        border-radius: 4px;
        font-size: 0.85em;
        font-weight: 600;
    }
    .item-carrinho {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px;
        margin: 5px 0;
        background: #f9f9f9;
        border-radius: 4px;
        border-left: 4px solid #c41e3a;
    }
    .btn-remover {
        background: #e74c3c;
        color: white;
        border: none;
        padding: 5px 10px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.9em;
    }
    .btn-remover:hover {
        background: #c0392b;
    }
    .btn-secondary {
        background: #95a5a6;
        color: white;
        border: none;
        padding: 8px 12px;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 600;
    }
    .btn-secondary:hover {
        background: #7f8c8d;
    }
    .carrinho {
        background: white;
        border: 1px solid #ddd;
        border-radius: 4px;
        padding: 15px;
    }
    .cliente-resumo {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        margin-bottom: 15px;
        background: #f5f5f5;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-weight: 600;
    }
`;
document.head.appendChild(style);
