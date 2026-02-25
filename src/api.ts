import express from 'express';
import path from 'path';
import { initDatabase, testConnection, closeDatabase } from './config/database';
import pecasRoutes from './routes/pecasRoutes';
import vendasRoutes from './routes/vendasRoutes';
import lucroRoutes from './routes/lucroRoutes';
import clientesRoutes from './routes/clientesRoutes';

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Rotas API
app.use('/api/pecas', pecasRoutes);
app.use('/api/vendas', vendasRoutes);
app.use('/api/lucro', lucroRoutes);
app.use('/api/clientes', clientesRoutes);

// Rota raiz API
app.get('/api', (req, res) => {
  res.json({
    mensagem: 'Bem-vindo à API da Motopeças SC',
    endpoints: {
      pecas: '/api/pecas',
      vendas: '/api/vendas',
      lucro: '/api/lucro'
    }
  });
});

// Rotas HTML
app.get('/', (req, res) => {
  res.redirect('/login');
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/login.html'));
});

app.get('/menu', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/menu.html'));
});

app.get('/estoque', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/estoque.html'));
});

app.get('/clientes', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/clientes.html'));
});

app.get('/cliente-venda', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/cliente-venda.html'));
});

app.get('/vendas', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/vendas.html'));
});

app.get('/relatorio', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/relatorio.html'));
});

// Fallback para arquivos estáticos
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

const PORT = process.env.PORT || 3000;

// Inicializar banco de dados e servidor
function startServer() {
  try {
    console.log('🔄 Inicializando banco de dados SQLite...');
    initDatabase();
    testConnection();
    
    app.listen(PORT, () => {
      console.log(`\n${'='.repeat(60)}`);
      console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
      console.log(`💾 SQLite conectado com sucesso`);
      console.log(`📦 API: http://localhost:${PORT}/api`);
      console.log(`🔐 Login: http://localhost:${PORT}/login`);
      console.log(`🌐 Páginas:`);
      console.log(`   - Menu: http://localhost:${PORT}/menu`);
      console.log(`   - Estoque: http://localhost:${PORT}/estoque`);
      console.log(`   - Vendas: http://localhost:${PORT}/vendas`);
      console.log(`   - Relatório: http://localhost:${PORT}/relatorio`);
      console.log(`${'='.repeat(60)}\n`);
    });

    // Graceful shutdown
    process.on('SIGINT', () => {
      console.log('\n🛑 Encerrando servidor...');
      closeDatabase();
      process.exit(0);
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
}

startServer();

export default app;
