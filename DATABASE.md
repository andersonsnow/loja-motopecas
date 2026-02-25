# 🗄️ Configuração do Banco de Dados MySQL

## Requisitos
- MySQL 5.7+ ou MariaDB 10+

## Instalação

### 1. Instalar MySQL
Baixe e instale o MySQL em: https://dev.mysql.com/downloads/mysql/

### 2. Configurar o Banco de Dados

O sistema cria automaticamente o banco de dados e as tabelas na primeira execução.

#### Configuração padrão:
```
Host: localhost
User: root
Password: (vazio)
Database: motopecas_sc
```

### 3. Personalizar Configuração

Copie o arquivo `.env.example` para `.env` e ajuste conforme necessário:

```bash
cp .env.example .env
```

Edite o arquivo `.env`:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=motopecas_sc
PORT=3000
```

## Estrutura do Banco de Dados

### Tabela: usuarios
```sql
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- usuario (VARCHAR(50), UNIQUE)
- senha (VARCHAR(255))
- nome (VARCHAR(100))
- role (VARCHAR(20))
- created_at (TIMESTAMP)
```

### Tabela: pecas
```sql
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- nome (VARCHAR(100))
- quantidade (INT)
- preco_custo (DECIMAL(10,2))
- preco_venda (DECIMAL(10,2))
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Tabela: vendas
```sql
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- peca_id (INT, FOREIGN KEY)
- nome_peca (VARCHAR(100))
- quantidade (INT)
- preco_custo (DECIMAL(10,2))
- preco_venda (DECIMAL(10,2))
- lucro (DECIMAL(10,2))
- usuario (VARCHAR(50))
- created_at (TIMESTAMP)
```

## Comandos Úteis

### Acessar MySQL via terminal:
```bash
mysql -u root -p
```

### Ver bancos de dados:
```sql
SHOW DATABASES;
```

### Usar o banco de dados:
```sql
USE motopecas_sc;
```

### Ver tabelas:
```sql
SHOW TABLES;
```

### Ver estrutura de uma tabela:
```sql
DESCRIBE pecas;
```

### Consultar dados:
```sql
SELECT * FROM pecas;
SELECT * FROM vendas;
```

## Troubleshooting

### Erro de conexão com MySQL
- Verifique se o MySQL está rodando
- Confirme usuário e senha no arquivo `.env`
- Teste a conexão: `mysql -u root -p`

### Tabelas não criadas
- O sistema cria automaticamente na primeira execução
- Execute: `npm run dev` ou `npm start`

### Resetar banco de dados
```sql
DROP DATABASE motopecas_sc;
```
Reinicie o servidor para recriar automaticamente.
