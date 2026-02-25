import { Request, Response } from 'express';
import { VendaService } from '../services/vendaService';
import { PecaService } from '../services/pecaService';
import { rl } from '../utils/readline';
import { Venda } from '../models/venda';
import { pecas } from './estoqueController';

export let vendas: Venda[] = [];

// HTTP Handlers
export function registrarVendaHttp(req: Request, res: Response) {
  try {
    const { pecaId, quantidade, tipoCliente, clienteId } = req.body;
    
    const peca = PecaService.buscarPecaPorId(pecaId);
    
    if (!peca) {
      return res.status(404).json({ error: 'Peça não encontrada.' });
    }
    
    if (quantidade <= 0 || quantidade > peca.quantidade) {
      return res.status(400).json({ error: 'Quantidade inválida ou insuficiente.' });
    }
    
    // Reduzir estoque
    PecaService.reduzirEstoque(pecaId, quantidade);
    
    // Registrar venda
    VendaService.registrarVenda({
      peca_id: pecaId,
      nome_peca: peca.nome,
      quantidade,
      preco_custo: peca.precoCusto,
      preco_venda: peca.precoVenda,
      tipo_cliente: tipoCliente || 'balcao',
      cliente_id: clienteId
    });
    
    res.status(201).json({ message: 'Venda registrada com sucesso!' });
  } catch (error) {
    console.error('Erro ao registrar venda:', error);
    res.status(500).json({ error: 'Erro ao registrar venda' });
  }
}

export function listarVendas(req: Request, res: Response) {
  try {
    const vendas = VendaService.listarVendas();
    
    // Formatar para manter compatibilidade com frontend
    const vendasFormatadas = vendas.map(v => ({
      nome: v.nome_peca,
      quantidade: v.quantidade,
      precoCusto: v.preco_custo,
      precoVenda: v.preco_venda
    }));
    
    res.json(vendasFormatadas);
  } catch (error) {
    console.error('Erro ao listar vendas:', error);
    res.status(500).json({ error: 'Erro ao listar vendas' });
  }
}

// CLI Handlers
export function registrarVenda(callback: () => void) {
  if (pecas.length === 0) {
    console.log('Nenhuma peça cadastrada.');
    return callback();
  }
  
  listarEstoqueInterno();
  rl.question('\nDigite o número da peça vendida: ', (numStr: string) => {
    const idx = parseInt(numStr, 10) - 1;
    if (!pecas[idx]) {
      console.log('Peça não encontrada.');
      return callback();
    }
    rl.question(`Quantidade vendida de "${pecas[idx].nome}": `, (qtdStr: string) => {
      const qtd = parseInt(qtdStr, 10);
      if (isNaN(qtd) || qtd <= 0 || qtd > pecas[idx].quantidade) {
        console.log('Quantidade inválida ou insuficiente.');
        return callback();
      }
      pecas[idx].quantidade -= qtd;
      vendas.push({
        nome: pecas[idx].nome,
        precoCusto: pecas[idx].precoCusto,
        precoVenda: pecas[idx].precoVenda,
        quantidade: qtd
      });
      console.log('Venda registrada com sucesso!');
      callback();
    });
  });
}

function listarEstoqueInterno() {
  console.log('\n--- Estoque ---');
  if (pecas.length === 0) {
    console.log('Nenhuma peça cadastrada.');
  } else {
    pecas.forEach((peca, idx) => {
      console.log(`${idx + 1}. ${peca.nome} - Qtd: ${peca.quantidade} | Custo: R$${peca.precoCusto.toFixed(2)} | Venda: R$${peca.precoVenda.toFixed(2)}`);
    });
  }
}
