let clientesData = [];

const CLIENTE_VENDA_STORAGE_KEY = 'motopecas_cliente_venda';
const formCadastro = document.getElementById('formCadastroClienteVenda');
const formSelecao = document.getElementById('formSelecionarClienteVenda');
const selectCliente = document.getElementById('clienteVendaSelect');
const notificacao = document.getElementById('notificacao');

document.addEventListener('DOMContentLoaded', () => {
    carregarClientes();
    setupCadastro();
    setupSelecao();
});

async function carregarClientes() {
    try {
        clientesData = await getClientes();
        preencherSelectClientes();
        aplicarClienteJaSelecionado();
    } catch (error) {
        console.error('Erro ao carregar clientes:', error);
        mostrarNotificacao('❌ Erro ao carregar clientes', 'erro');
    }
}

function setupCadastro() {
    formCadastro.addEventListener('submit', async (e) => {
        e.preventDefault();

        const cliente = {
            nome: document.getElementById('clienteNome').value,
            oficina: document.getElementById('clienteOficina').value,
            telefone: document.getElementById('clienteTelefone').value || null,
            email: document.getElementById('clienteEmail').value || null,
            endereco: document.getElementById('clienteEndereco').value || null
        };

        try {
            const response = await createCliente(cliente);
            mostrarNotificacao('✅ Cliente cadastrado com sucesso!', 'sucesso');
            formCadastro.reset();
            await carregarClientes();

            if (response?.cliente?.id) {
                selectCliente.value = String(response.cliente.id);
            }
        } catch (error) {
            mostrarNotificacao('❌ Erro ao cadastrar cliente: ' + error.message, 'erro');
        }
    });
}

function setupSelecao() {
    formSelecao.addEventListener('submit', (e) => {
        e.preventDefault();

        const clienteId = parseInt(selectCliente.value, 10);
        if (!clienteId) {
            mostrarNotificacao('❌ Selecione um cliente', 'erro');
            return;
        }

        const cliente = clientesData.find(c => c.id === clienteId);
        if (!cliente) {
            mostrarNotificacao('❌ Cliente inválido', 'erro');
            return;
        }

        localStorage.setItem(CLIENTE_VENDA_STORAGE_KEY, JSON.stringify({
            id: cliente.id,
            nome: cliente.nome,
            oficina: cliente.oficina
        }));

        window.location.href = '/vendas';
    });
}

function preencherSelectClientes() {
    const firstOption = '<option value="">-- Selecione o cliente --</option>';
    const options = clientesData
        .map(cliente => `<option value="${cliente.id}">${cliente.nome} - ${cliente.oficina}</option>`)
        .join('');

    selectCliente.innerHTML = firstOption + options;
}

function aplicarClienteJaSelecionado() {
    const clienteSalvo = localStorage.getItem(CLIENTE_VENDA_STORAGE_KEY);
    if (!clienteSalvo) {
        return;
    }

    try {
        const cliente = JSON.parse(clienteSalvo);
        if (cliente?.id) {
            selectCliente.value = String(cliente.id);
        }
    } catch {
        localStorage.removeItem(CLIENTE_VENDA_STORAGE_KEY);
    }
}

function mostrarNotificacao(mensagem, tipo) {
    notificacao.textContent = mensagem;
    notificacao.className = 'notificacao ' + tipo;
    setTimeout(() => {
        notificacao.className = 'notificacao';
    }, 3000);
}
