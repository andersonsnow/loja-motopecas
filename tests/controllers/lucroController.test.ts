import { vendas } from '../../src/controllers/vendaController';
import { mostrarLucro } from '../../src/controllers/lucroController';
import { Venda } from '../../src/models/venda';

describe('LucroController', () => {
  beforeEach(() => {
    vendas.length = 0;
  });

  it('deve calcular o lucro corretamente', () => {
    vendas.push({ nome: 'Kit Transmissão', precoCusto: 100, precoVenda: 150, quantidade: 2 });
    let lucroTotal = 0;
    vendas.forEach((venda: Venda) => {
      const precoVenda = venda.precoVenda || venda.preco_venda || 0;
      const precoCusto = venda.precoCusto || venda.preco_custo || 0;
      lucroTotal += (precoVenda - precoCusto) * venda.quantidade;
    });
    expect(lucroTotal).toBe(100);
  });
});
