# Loja de Motopeças - Sistema Web

Sistema de gerenciamento de loja de motopeças com API REST em Express.js, TypeScript e MySQL.

## 🗄️ Banco de Dados

Este sistema utiliza **MySQL** para armazenar dados de forma persistente.

### Configuração Rápida

1. **Instale o MySQL** (se ainda não tiver)
   - Windows: https://dev.mysql.com/downloads/mysql/
   - Ou use XAMPP: https://www.apachefriends.org/

2. **Configure o banco** (opcional)
   - O sistema cria o banco automaticamente na primeira execução
   - Configuração padrão: `localhost`, usuário `root`, sem senha
   - Para personalizar, copie `.env.example` para `.env` e edite

3. **Inicie o sistema**
   ```bash
   npm install
   npm run dev
   ```

O banco de dados `motopecas_sc` será criado automaticamente com todas as tabelas!

Veja [DATABASE.md](DATABASE.md) para mais detalhes sobre o banco de dados.

## Instalação

1. Instale as dependências:
```bash
npm install
```

2. Para desenvolvimento com auto-reload (requer ts-node):
```bash
npm run dev
```

3. Para produção, compile e execute:
```bash
npm run build
npm start
```

## Endpoints da API

### Peças
- **GET** `/api/pecas` - Listar todas as peças
- **POST** `/api/pecas` - Cadastrar nova peça

Body para POST /api/pecas:
```json
{
  "nome": "Pneu 17\"",
  "quantidade": 10,
  "precoCusto": 50.00,
  "precoVenda": 80.00
}
```

### Vendas
- **GET** `/api/vendas` - Listar todas as vendas
- **POST** `/api/vendas` - Registrar nova venda

Body para POST /api/vendas:
```json
{
  "pecaId": 1,
  "quantidade": 2
}
```

### Lucro
- **GET** `/api/lucro` - Obter lucro total

## Estrutura do Projeto

```
src/
├── api.ts                 # Servidor Express
├── controllers/           # Controladores de negócio
│   ├── estoqueController.ts
│   └── lucroController.ts
├── models/               # Tipos/Interfaces
│   ├── peca.ts
│   └── venda.ts
├── routes/               # Rotas da API
│   ├── pecasRoutes.ts
│   ├── vendasRoutes.ts
│   └── lucroRoutes.ts
├── services/             # Serviços
└── utils/                # Utilitários
    └── readline.ts
```

## Scripts Disponíveis

- `npm run dev` - Inicia em modo desenvolvimento
- `npm start` - Inicia em modo produção
- `npm run build` - Compila TypeScript para JavaScript
- `npm run watch` - Monitora mudanças e compila
- `npm test` - Executa testes
