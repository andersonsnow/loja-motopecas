import { db } from '../config/database';
import { Venda } from '../models/venda';

export class VendaService {
  // Listar todas as vendas
  static listarVendas(): Venda[] {
    const stmt = db.prepare('SELECT * FROM vendas ORDER BY id DESC');
    return stmt.all() as Venda[];
  }

  // Registrar venda
  static registrarVenda(venda: {
    peca_id: number;
    nome_peca: string;
    quantidade: number;
    preco_custo: number;
    preco_venda: number;
    usuario?: string;
    tipo_cliente?: string;
    cliente_id?: number;
  }): number {
    const lucro = (venda.preco_venda - venda.preco_custo) * venda.quantidade;
    
    const stmt = db.prepare(
      `INSERT INTO vendas (peca_id, cliente_id, nome_peca, quantidade, preco_custo, preco_venda, lucro, usuario, tipo_cliente) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    
    const result = stmt.run(
      venda.peca_id,
      venda.cliente_id || null,
      venda.nome_peca,
      venda.quantidade,
      venda.preco_custo,
      venda.preco_venda,
      lucro,
      venda.usuario || 'sistema',
      venda.tipo_cliente || 'balcao'
    );
    
    return result.lastInsertRowid as number;
  }

  // Calcular lucro total
  static calcularLucroTotal(): number {
    const stmt = db.prepare('SELECT SUM(lucro) as lucro_total FROM vendas');
    const result = stmt.get() as any;
    return result.lucro_total || 0;
  }

  // Vendas por período
  static vendasPorPeriodo(dataInicio: Date, dataFim: Date): Venda[] {
    const stmt = db.prepare(
      'SELECT * FROM vendas WHERE created_at BETWEEN ? AND ? ORDER BY created_at DESC'
    );
    return stmt.all(dataInicio, dataFim) as Venda[];
  }
}
