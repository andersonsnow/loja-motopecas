// Clientes Controller
let clientesData = [];
const formCadastroCliente = document.getElementById('formCadastroCliente');
const notificacao = document.getElementById('notificacao');

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    carregarClientes();
    setupFormCadastro();
    setInterval(carregarClientes, 5000);
});

// CARREGAR CLIENTES
async function carregarClientes() {
    try {
        clientesData = await getClientes();
        atualizarListaClientes();
    } catch (error) {
        console.error('Erro ao carregar clientes:', error);
    }
}

// SETUP FORMULÁRIO
function setupFormCadastro() {
    formCadastroCliente.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const cliente = {
            nome: document.getElementById('clienteNome').value,
            oficina: document.getElementById('clienteOficina').value,
            telefone: document.getElementById('clienteTelefone').value || null,
            email: document.getElementById('clienteEmail').value || null,
            endereco: document.getElementById('clienteEndereco').value || null
        };

        try {
            await createCliente(cliente);
            mostrarNotificacao('✅ Cliente cadastrado com sucesso!', 'sucesso');
            formCadastroCliente.reset();
            carregarClientes();
        } catch (error) {
            mostrarNotificacao('❌ Erro ao cadastrar cliente: ' + error.message, 'erro');
        }
    });
}

// ATUALIZAR LISTA
function atualizarListaClientes() {
    const tbody = document.getElementById('tbody-clientes');
    
    if (clientesData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">Nenhum cliente cadastrado</td></tr>';
        return;
    }

    tbody.innerHTML = clientesData.map((cliente) => {
        return `
            <tr>
                <td>${cliente.id}</td>
                <td><strong>${cliente.nome}</strong></td>
                <td>${cliente.oficina}</td>
                <td>${cliente.telefone || '-'}</td>
                <td>${cliente.email || '-'}</td>
                <td>
                    <button onclick="editarCliente(${cliente.id})" class="btn-acao">✏️ Editar</button>
                    <button onclick="deletarClienteConfirm(${cliente.id})" class="btn-acao btn-danger">🗑️ Deletar</button>
                </td>
            </tr>
        `;
    }).join('');
}

// DELETAR CLIENTE
async function deletarClienteConfirm(id) {
    if (confirm('Tem certeza que deseja deletar este cliente?')) {
        try {
            await fetch(`/api/clientes/${id}`, { method: 'DELETE' });
            mostrarNotificacao('✅ Cliente deletado com sucesso!', 'sucesso');
            carregarClientes();
        } catch (error) {
            mostrarNotificacao('❌ Erro ao deletar cliente: ' + error.message, 'erro');
        }
    }
}

// EDITAR CLIENTE (futura implementação)
function editarCliente(id) {
    mostrarNotificacao('✏️ Funcionalidade de edição em desenvolvimento', 'info');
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
    .btn-acao {
        display: inline-block;
        padding: 5px 10px;
        margin: 2px;
        background: #3498db;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.9em;
        text-decoration: none;
    }
    .btn-acao:hover {
        background: #2980b9;
    }
    .btn-danger {
        background: #e74c3c;
    }
    .btn-danger:hover {
        background: #c0392b;
    }
`;
document.head.appendChild(style);
