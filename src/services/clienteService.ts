import { db } from '../config/database';
import { Cliente } from '../models/cliente';

export class ClienteService {
  // Listar todos os clientes
  static listarClientes(): Cliente[] {
    const stmt = db.prepare('SELECT * FROM clientes ORDER BY nome ASC');
    return stmt.all() as Cliente[];
  }

  // Buscar cliente por ID
  static buscarClientePorId(id: number): Cliente | null {
    const stmt = db.prepare('SELECT * FROM clientes WHERE id = ?');
    const cliente = stmt.get(id) as Cliente | undefined;
    return cliente || null;
  }

  // Criar novo cliente
  static criarCliente(cliente: Omit<Cliente, 'id'>): number {
    const stmt = db.prepare(
      'INSERT INTO clientes (nome, oficina, telefone, email, endereco) VALUES (?, ?, ?, ?, ?)'
    );
    const result = stmt.run(
      cliente.nome,
      cliente.oficina,
      cliente.telefone || null,
      cliente.email || null,
      cliente.endereco || null
    );
    return result.lastInsertRowid as number;
  }

  // Atualizar cliente
  static atualizarCliente(id: number, cliente: Partial<Cliente>): void {
    const updates: string[] = [];
    const values: any[] = [];

    if (cliente.nome !== undefined) {
      updates.push('nome = ?');
      values.push(cliente.nome);
    }
    if (cliente.oficina !== undefined) {
      updates.push('oficina = ?');
      values.push(cliente.oficina);
    }
    if (cliente.telefone !== undefined) {
      updates.push('telefone = ?');
      values.push(cliente.telefone);
    }
    if (cliente.email !== undefined) {
      updates.push('email = ?');
      values.push(cliente.email);
    }
    if (cliente.endereco !== undefined) {
      updates.push('endereco = ?');
      values.push(cliente.endereco);
    }

    if (updates.length === 0) return;

    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    const stmt = db.prepare(`UPDATE clientes SET ${updates.join(', ')} WHERE id = ?`);
    stmt.run(...values);
  }

  // Deletar cliente
  static deletarCliente(id: number): void {
    const stmt = db.prepare('DELETE FROM clientes WHERE id = ?');
    stmt.run(id);
  }
}
