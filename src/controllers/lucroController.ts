import { Request, Response } from 'express';
import { VendaService } from '../services/vendaService';
import { vendas } from './vendaController';

export function obterLucro(req: Request, res: Response) {
  try {
    const lucroTotal = VendaService.calcularLucroTotal();
    res.json({ lucro: lucroTotal });
  } catch (error) {
    console.error('Erro ao obter lucro:', error);
    res.status(500).json({ error: 'Erro ao calcular lucro' });
  }
}

export function mostrarLucro(callback: () => void) {
  let lucroTotal = 0;
  vendas.forEach((venda: any) => {
    const precoVenda = venda.precoVenda || 0;
    const precoCusto = venda.precoCusto || 0;
    lucroTotal += (precoVenda - precoCusto) * venda.quantidade;
  });
  console.log(`\nLucro obtido: R$${lucroTotal.toFixed(2)}`);
  callback();
}
