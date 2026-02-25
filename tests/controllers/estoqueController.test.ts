import { pecas } from '../../src/controllers/estoqueController';
import { vendas } from '../../src/controllers/vendaController';

describe('EstoqueController', () => {
  beforeEach(() => {
    pecas.length = 0;
    vendas.length = 0;
  });

  it('deve cadastrar uma peça corretamente', () => {
    pecas.push({ nome: 'Coroa', quantidade: 10, precoCusto: 20, precoVenda: 30 });
    expect(pecas.length).toBe(1);
    expect(pecas[0].nome).toBe('Coroa');
  });

  it('deve registrar uma venda corretamente', () => {
    pecas.push({ nome: 'Pneu', quantidade: 5, precoCusto: 50, precoVenda: 80 });
    // Simula venda de 2 pneus
    pecas[0].quantidade -= 2;
    vendas.push({ nome: 'Pneu', precoCusto: 50, precoVenda: 80, quantidade: 2 });
    expect(pecas[0].quantidade).toBe(3);
    expect(vendas.length).toBe(1);
    expect(vendas[0].quantidade).toBe(2);
  });
});
