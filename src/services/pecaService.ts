import { db } from '../config/database';
import { Peca } from '../models/peca';

export class PecaService {
  private static gerarCodigoPeca(): string {
    const sufixo = Math.floor(1000 + Math.random() * 9000);
    return `PCA-${new Date().getFullYear()}-${sufixo}`;
  }

  private static gerarCodigoPecaUnico(): string {
    let codigo = this.gerarCodigoPeca();
    const stmt = db.prepare('SELECT id FROM pecas WHERE codigo = ? LIMIT 1');

    while (stmt.get(codigo)) {
      codigo = this.gerarCodigoPeca();
    }

    return codigo;
  }

  // Listar todas as peças
  static listarPecas(): Peca[] {
    const stmt = db.prepare('SELECT * FROM pecas ORDER BY id DESC');
    return stmt.all() as Peca[];
  }

  // Buscar peça por ID
  static buscarPecaPorId(id: number): Peca | null {
    const stmt = db.prepare('SELECT * FROM pecas WHERE id = ?');
    const peca = stmt.get(id) as Peca | undefined;
    return peca || null;
  }

  // Criar nova peça
  static criarPeca(peca: Omit<Peca, 'id' | 'codigo'>): { id: number; codigo: string } {
    const codigo = this.gerarCodigoPecaUnico();
    const stmt = db.prepare(
      'INSERT INTO pecas (codigo, nome, quantidade, preco_custo, preco_venda) VALUES (?, ?, ?, ?, ?)'
    );
    const result = stmt.run(codigo, peca.nome, peca.quantidade, peca.precoCusto, peca.precoVenda);
    return {
      id: result.lastInsertRowid as number,
      codigo
    };
  }

  // Atualizar quantidade de peça
  static atualizarQuantidade(id: number, quantidade: number): void {
    const stmt = db.prepare('UPDATE pecas SET quantidade = ? WHERE id = ?');
    stmt.run(quantidade, id);
  }

  // Reduzir estoque (para venda)
  static reduzirEstoque(id: number, quantidadeVendida: number): void {
    const stmt = db.prepare('UPDATE pecas SET quantidade = quantidade - ? WHERE id = ?');
    stmt.run(quantidadeVendida, id);
  }

  // Ajustar estoque (aumentar ou diminuir)
  static ajustarEstoque(id: number, ajuste: number): void {
    const stmt = db.prepare('UPDATE pecas SET quantidade = quantidade + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
    stmt.run(ajuste, id);
  }

  // Deletar peça
  static deletarPeca(id: number): void {
    const stmt = db.prepare('DELETE FROM pecas WHERE id = ?');
    stmt.run(id);
  }
}
