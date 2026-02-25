import { Request, Response } from 'express';
import { PecaService } from '../services/pecaService';
import { rl } from '../utils/readline';
import { Peca } from '../models/peca';

export let pecas: Peca[] = [];

// HTTP Handlers
export function listarPecas(req: Request, res: Response) {
  try {
    const pecas = PecaService.listarPecas();
    res.json(pecas);
  } catch (error) {
    console.error('Erro ao listar peças:', error);
    res.status(500).json({ error: 'Erro ao listar peças' });
  }
}

export function criarPeca(req: Request, res: Response) {
  try {
    const { nome, quantidade, precoCusto, precoVenda } = req.body;
    
    if (!nome || quantidade == null || precoCusto == null || precoVenda == null) {
      return res.status(400).json({ error: 'Dados obrigatórios ausentes.' });
    }
    
    const { id, codigo } = PecaService.criarPeca({
      nome,
      quantidade,
      precoCusto,
      precoVenda
    });
    
    res.status(201).json({ message: 'Peça cadastrada com sucesso!', id, codigo });
  } catch (error) {
    console.error('Erro ao criar peça:', error);
    res.status(500).json({ error: 'Erro ao cadastrar peça' });
  }
}


export function ajustarEstoque(req: Request, res: Response) {
  try {
    const { pecaId, ajuste, motivo } = req.body;
    
    const peca = PecaService.buscarPecaPorId(pecaId);
    
    if (!peca) {
      return res.status(404).json({ error: 'Peça não encontrada.' });
    }
    
    const novaQuantidade = peca.quantidade + ajuste;
    
    if (novaQuantidade < 0) {
      return res.status(400).json({ error: 'Ajuste resultaria em quantidade negativa.' });
    }
    
    PecaService.ajustarEstoque(pecaId, ajuste);
    
    res.status(200).json({ 
      message: 'Estoque ajustado com sucesso!',
      pecaId,
      ajuste,
      novaQuantidade,
      motivo: motivo || 'Ajuste manual'
    });
  } catch (error) {
    console.error('Erro ao ajustar estoque:', error);
    res.status(500).json({ error: 'Erro ao ajustar estoque' });
  }
}


export function cadastrarPeca(callback: () => void) {
  rl.question('Nome da peça: ', (nome: string) => {
    rl.question('Quantidade em estoque: ', (qtdStr: string) => {
      const quantidade = parseInt(qtdStr, 10);
      if (isNaN(quantidade) || quantidade < 0) {
        console.log('Quantidade inválida!');
        return callback();
      }
      rl.question('Preço de custo: ', (custoStr: string) => {
        const precoCusto = parseFloat(custoStr.replace(',', '.'));
        if (isNaN(precoCusto) || precoCusto < 0) {
          console.log('Preço de custo inválido!');
          return callback();
        }
        rl.question('Preço de venda: ', (precoStr: string) => {
          const precoVenda = parseFloat(precoStr.replace(',', '.'));
          if (isNaN(precoVenda) || precoVenda < 0) {
            console.log('Preço de venda inválido!');
            return callback();
          }
          pecas.push({ nome, quantidade, precoCusto, precoVenda });
          console.log('Peça cadastrada com sucesso!');
          callback();
        });
      });
    });
  });
}

export function listarEstoque(callback: () => void) {
  console.log('\n--- Estoque ---');
  if (pecas.length === 0) {
    console.log('Nenhuma peça cadastrada.');
  } else {
    pecas.forEach((peca, idx) => {
      console.log(`${idx + 1}. ${peca.nome} - Qtd: ${peca.quantidade} | Custo: R$${peca.precoCusto.toFixed(2)} | Venda: R$${peca.precoVenda.toFixed(2)}`);
    });
  }
  callback();
}

export function listarEstoqueInterno() {
  console.log('\n--- Estoque ---');
  if (pecas.length === 0) {
    console.log('Nenhuma peça cadastrada.');
  } else {
    pecas.forEach((peca, idx) => {
      console.log(`${idx + 1}. ${peca.nome} - Qtd: ${peca.quantidade} | Custo: R$${peca.precoCusto.toFixed(2)} | Venda: R$${peca.precoVenda.toFixed(2)}`);
    });
  }
}
