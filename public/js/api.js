// API Service
const API_BASE_URL = 'http://localhost:3000/api';

async function fetchAPI(endpoint, method = 'GET', data = null) {
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (data) {
            options.body = JSON.stringify(data);
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Erro na requisição');
        }

        return await response.json();
    } catch (error) {
        console.error('Erro na API:', error);
        throw error;
    }
}

// PEÇAS
async function getPecas() {
    return fetchAPI('/pecas');
}

async function createPeca(peca) {
    return fetchAPI('/pecas', 'POST', peca);
}

async function ajustarEstoque(pecaId, ajuste, motivo = '') {
    return fetchAPI(`/pecas/ajuste/${pecaId}`, 'PATCH', { ajuste, motivo });
}

// CLIENTES
async function getClientes() {
    return fetchAPI('/clientes');
}

async function createCliente(cliente) {
    return fetchAPI('/clientes', 'POST', cliente);
}

// VENDAS
async function getVendas() {
    return fetchAPI('/vendas');
}

async function createVenda(venda) {
    return fetchAPI('/vendas', 'POST', venda);
}

// LUCRO
async function getLucro() {
    return fetchAPI('/lucro');
}
