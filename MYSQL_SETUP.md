# 🗄️ MySQL - Configuração e Inicialização

## ⚠️ MySQL não está rodando

O sistema tentou conectar ao MySQL mas não conseguiu. Você tem duas opções:

### Opção 1: Instalar e Iniciar MySQL

#### Windows (XAMPP - Recomendado):
1. Baixe XAMPP: https://www.apachefriends.org/
2. Instale e abra o painel de controle XAMPP
3. Clique em "Start" ao lado de **MySQL**
4. Aguarde o MySQL iniciar (ficará verde)
5. Execute novamente: `npm run dev`

#### Windows (MySQL Standalone):
1. Baixe MySQL: https://dev.mysql.com/downloads/mysql/
2. Instale e configure
3. Inicie o serviço MySQL:
   - Abra "Serviços" do Windows
   - Procure por "MySQL"
   - Clique com botão direito > Iniciar

### Opção 2: Usar SQLite (mais simples)

Se preferir não instalar MySQL, podemos usar SQLite (banco de dados em arquivo):

```bash
npm install better-sqlite3
```

## Verificar se MySQL está rodando

### Via Terminal:
```bash
mysql -u root -p
```

Se conectar com sucesso, o MySQL está funcionando!

### Via Navegador (se usar XAMPP):
Acesse: http://localhost/phpmyadmin

## Configuração Padrão

```
Host: localhost
Port: 3306
User: root
Password: (vazio ou senha definida na instalação)
Database: motopecas_sc (criado automaticamente)
```

## Problemas Comuns

### "ECONNREFUSED" ou "connect ECONNREFUSED"
- **Causa**: MySQL não está rodando
- **Solução**: Inicie o serviço MySQL (veja opções acima)

### "Access denied for user"
- **Causa**: Senha incorreta
- **Solução**: Configure a senha correta no arquivo `.env`

### "Unknown database"
- **Causa**: Banco não criado (raro, pois criamos automaticamente)
- **Solução**: O sistema cria automaticamente, verifique as permissões do usuário

## Precisa de Ajuda?

Entre em contato ou use a Opção 2 (SQLite) para começar rapidamente sem configurar MySQL.
