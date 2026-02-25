#!/bin/bash
echo "🚀 Iniciando Loja de Motopeças - Sistema Web"
echo "📦 Instalando dependências..."
npm install

echo ""
echo "🔨 Compilando TypeScript..."
npm run build

echo ""
echo "✅ Build concluído!"
echo ""
echo "Para iniciar o servidor em desenvolvimento:"
echo "  npm run dev"
echo ""
echo "Para iniciar o servidor em produção:"
echo "  npm start"
echo ""
echo "A API estará disponível em: http://localhost:3000"
