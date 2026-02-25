import Database from 'better-sqlite3';
import path from 'path';

// Caminho do banco de dados SQLite
const dbPath = path.join(__dirname, '../../data/motopecas_sc.db');

// Criar instância do banco de dados
export const db: Database.Database = new Database(dbPath, {
  verbose: console.log
});

// Habilitar foreign keys
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Função para inicializar o banco de dados
export function initDatabase() {
  try {
    createTables();
    console.log('✅ Banco de dados SQLite inicializado com sucesso');
    return true;
  } catch (error) {
    console.error('❌ Erro ao inicializar banco de dados:', error);
    throw error;
  }
}

// Criar tabelas
function createTables() {
  // Tabela de usuários
  db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario TEXT UNIQUE NOT NULL,
      senha TEXT NOT NULL,
      nome TEXT,
      role TEXT DEFAULT 'vendedor',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tabela de clientes
  db.exec(`
    CREATE TABLE IF NOT EXISTS clientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      oficina TEXT NOT NULL,
      telefone TEXT,
      email TEXT,
      endereco TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tabela de peças
  db.exec(`
    CREATE TABLE IF NOT EXISTS pecas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      codigo TEXT UNIQUE,
      nome TEXT NOT NULL,
      quantidade INTEGER NOT NULL DEFAULT 0,
      preco_custo REAL NOT NULL,
      preco_venda REAL NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tabela de vendas
  db.exec(`
    CREATE TABLE IF NOT EXISTS vendas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      peca_id INTEGER NOT NULL,
      cliente_id INTEGER,
      nome_peca TEXT NOT NULL,
      quantidade INTEGER NOT NULL,
      preco_custo REAL NOT NULL,
      preco_venda REAL NOT NULL,
      lucro REAL NOT NULL,
      usuario TEXT,
      tipo_cliente TEXT DEFAULT 'balcao',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (peca_id) REFERENCES pecas(id) ON DELETE CASCADE,
      FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL
    )
  `);

  // Inserir usuário admin padrão se não existir
  try {
    db.exec(`
      INSERT OR IGNORE INTO usuarios (usuario, senha, nome, role) 
      VALUES ('admin', 'admin', 'Administrador', 'admin')
    `);
  } catch (error) {
    // Ignorar se já existe
  }

  // Migração: adicionar coluna codigo em bases antigas
  try {
    const colunas = db.prepare("PRAGMA table_info(pecas)").all() as Array<{ name: string }>;
    const temCodigo = colunas.some((coluna) => coluna.name === 'codigo');

    if (!temCodigo) {
      db.exec('ALTER TABLE pecas ADD COLUMN codigo TEXT');
      db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_pecas_codigo ON pecas(codigo)');
    }
  } catch (error) {
    console.error('Erro ao executar migração da coluna codigo em pecas:', error);
  }

  console.log('✅ Tabelas criadas/verificadas');
}

// Testar conexão
export function testConnection(): boolean {
  try {
    const result = db.prepare('SELECT 1').get();
    console.log('✅ Conexão com SQLite estabelecida com sucesso');
    return true;
  } catch (error) {
    console.error('❌ Erro ao conectar ao SQLite:', error);
    return false;
  }
}

// Fechar conexão (para graceful shutdown)
export function closeDatabase() {
  try {
    db.close();
    console.log('✅ Conexão com banco de dados fechada');
  } catch (error) {
    console.error('Erro ao fechar banco de dados:', error);
  }
}
