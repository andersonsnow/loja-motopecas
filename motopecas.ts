// ...existing code...
// ...existing code...
// ...existing code...
// rl já foi declarado anteriormente

// ...existing code...

// ...existing code...
// ...existing code...
// ...existing code...
// ...existing code...
// Permitir sair com 'q' ou Ctrl+C
process.stdin.on('data', (data) => {
  if (data.toString().trim().toLowerCase() === 'q') {
    console.log(chalk.magenta('\nSaindo do sistema...'));
    rl.close();
  }
});
rl.on('close', function () {
  console.log(chalk.magenta('Programa encerrado.'));
  process.exit(0);
});
import { existsSync, readFileSync, writeFileSync } from 'fs';
import Table from 'cli-table3';
// Sistema de Motopeças para o terminal
// Uso: node sistema.js

import * as readline from 'readline';
import chalk from 'chalk';
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

type Peca = {
  nome: string;
  quantidade: number;
  precoCusto: number;
  precoVenda: number;
};
type Venda = {
  nome: string;
  precoCusto: number;
  precoVenda: number;
  quantidade: number;
};
let pecas: Peca[] = [];
let vendas: Venda[] = [];

function menu() {
  console.log(chalk.blueBright('\n=== Loja de Motopeças ==='));
  console.log(chalk.yellow('1.') + ' Cadastrar peça');
  console.log(chalk.yellow('2.') + ' Listar estoque');
  console.log(chalk.yellow('3.') + ' Registrar venda');
  console.log(chalk.yellow('4.') + ' Mostrar lucro');
  console.log(chalk.yellow('5.') + ' Sair');
  rl.question('Escolha uma opção: ', (opcao: string) => {
    switch(opcao.trim()) {
      case '1':
        cadastrarPeca();
        break;
      case '2':
        listarEstoque();
        break;
      case '3':
        registrarVenda();
        break;
      case '4':
        mostrarLucro();
        break;
      case '5':
        rl.close();
        break;
      default:
        console.log(chalk.red('Opção inválida!'));
        menu();
    }
  });
}
  const PECAS_FILE = 'pecas.json';
  const VENDAS_FILE = 'vendas.json';

  function salvarDados() {
    writeFileSync(PECAS_FILE, JSON.stringify(pecas, null, 2), 'utf-8');
    writeFileSync(VENDAS_FILE, JSON.stringify(vendas, null, 2), 'utf-8');
  }

  function carregarDados() {
    if (existsSync(PECAS_FILE)) {
      try {
        pecas = JSON.parse(readFileSync(PECAS_FILE, 'utf-8'));
      } catch (e) {
        pecas = [];
      }
    }
    if (existsSync(VENDAS_FILE)) {
      try {
        vendas = JSON.parse(readFileSync(VENDAS_FILE, 'utf-8'));
      } catch (e) {
        vendas = [];
      }
    }
  }

function cadastrarPeca() {
  rl.question('Nome da peça: ', (nome: string) => {
    if (!nome.trim()) {
      console.log(chalk.red('Nome não pode ser vazio!'));
      return cadastrarPeca();
    }
    function perguntarQuantidade() {
      rl.question('Quantidade em estoque: ', (qtdStr: string) => {
        const quantidade = parseInt(qtdStr, 10);
        if (isNaN(quantidade) || quantidade < 0) {
          console.log(chalk.red('Quantidade inválida!'));
          return perguntarQuantidade();
        }
        perguntarPrecoCusto(quantidade);
      });
    }
    function perguntarPrecoCusto(quantidade: number) {
      rl.question('Preço de custo: ', (custoStr: string) => {
        const precoCusto = parseFloat(custoStr.replace(',', '.'));
        if (isNaN(precoCusto) || precoCusto < 0) {
          console.log(chalk.red('Preço de custo inválido!'));
          return perguntarPrecoCusto(quantidade);
        }
        perguntarPrecoVenda(quantidade, precoCusto);
      });
    }
    function perguntarPrecoVenda(quantidade: number, precoCusto: number) {
      rl.question('Preço de venda: ', (precoStr: string) => {
        const precoVenda = parseFloat(precoStr.replace(',', '.'));
        if (isNaN(precoVenda) || precoVenda < 0) {
          console.log(chalk.red('Preço de venda inválido!'));
          return perguntarPrecoVenda(quantidade, precoCusto);
        }
        pecas.push({
          nome,
          quantidade,
          precoCusto,
          precoVenda
        });
          salvarDados();
        console.log(chalk.green('Peça cadastrada com sucesso!'));
        menu();
      });
    }
    perguntarQuantidade();
  });
}

function listarEstoque() {
  console.log('\n--- Estoque ---');
  if (pecas.length === 0) {
    console.log(chalk.red('Nenhuma peça cadastrada.'));
  } else {
    let valorTotalEstoque = 0;
    const table = new Table({
      head: [chalk.yellow('Nº'), chalk.yellow('Nome'), chalk.yellow('Qtd'), chalk.yellow('Custo'), chalk.yellow('Venda')],
      colWidths: [5, 20, 8, 12, 12]
    });
    pecas.forEach((peca, idx) => {
      valorTotalEstoque += peca.precoCusto * peca.quantidade;
      table.push([
        chalk.yellow(`${idx + 1}`),
        peca.nome,
        peca.quantidade,
        `R$${peca.precoCusto.toFixed(2)}`,
        `R$${peca.precoVenda.toFixed(2)}`
      ]);
    });
    console.log(table.toString());
    console.log(chalk.cyan(`\nValor total do estoque: R$${valorTotalEstoque.toFixed(2)}`));
  }
  // Exibir vendas totais
  let vendasTotais = 0;
  vendas.forEach(venda => {
    vendasTotais += venda.precoVenda * venda.quantidade;
  });
  if (vendas.length > 0) {
    console.log(chalk.green(`Vendas totais realizadas: R$${vendasTotais.toFixed(2)}`));
  }
  menu();
}

function registrarVenda() {
  if (pecas.length === 0) {
    console.log(chalk.red('Nenhuma peça cadastrada.'));
    return menu();
  }
  listarEstoqueInterno();
  function perguntarPeca() {
    rl.question('\nDigite o número da peça vendida: ', (numStr: string) => {
      const idx = parseInt(numStr, 10) - 1;
      if (!pecas[idx]) {
        console.log(chalk.red('Peça não encontrada.'));
        return perguntarPeca();
      }
      perguntarQuantidade(idx);
    });
  }
  function perguntarQuantidade(idx: number) {
    rl.question(`Quantidade vendida de "${pecas[idx].nome}": `, (qtdStr: string) => {
      const qtd = parseInt(qtdStr, 10);
      if (isNaN(qtd) || qtd <= 0 || qtd > pecas[idx].quantidade) {
        console.log(chalk.red('Quantidade inválida ou insuficiente.'));
        return perguntarQuantidade(idx);
      }
      pecas[idx].quantidade -= qtd;
      vendas.push({
        nome: pecas[idx].nome,
        precoCusto: pecas[idx].precoCusto,
        precoVenda: pecas[idx].precoVenda,
        quantidade: qtd
      });
        salvarDados();
      console.log(chalk.green('Venda registrada com sucesso!'));
      menu();
    });
  }
  perguntarPeca();
}

// Função interna igual à listarEstoque, mas não chama menu()
function listarEstoqueInterno() {
  console.log('\n--- Estoque ---');
  if (pecas.length === 0) {
    console.log(chalk.red('Nenhuma peça cadastrada.'));
  } else {
    const table = new Table({
      head: [chalk.yellow('Nº'), chalk.yellow('Nome'), chalk.yellow('Qtd'), chalk.yellow('Custo'), chalk.yellow('Venda')],
      colWidths: [5, 20, 8, 12, 12]
    });
    pecas.forEach((peca, idx) => {
      table.push([
        chalk.yellow(`${idx + 1}`),
        peca.nome,
        peca.quantidade,
        `R$${peca.precoCusto.toFixed(2)}`,
        `R$${peca.precoVenda.toFixed(2)}`
      ]);
    });
    console.log(table.toString());
  }
}

function mostrarLucro() {
  let lucroTotal = 0;
  let vendasTotais = 0;
  let custoTotalVendido = 0;
  vendas.forEach(venda => {
    lucroTotal += (venda.precoVenda - venda.precoCusto) * venda.quantidade;
    vendasTotais += venda.precoVenda * venda.quantidade;
    custoTotalVendido += venda.precoCusto * venda.quantidade;
  });
  console.log(chalk.cyan(`\nResumo de vendas:`));
  console.log(chalk.cyan(`Total vendido: R$${vendasTotais.toFixed(2)}`));
  console.log(chalk.cyan(`Custo dos produtos vendidos: R$${custoTotalVendido.toFixed(2)}`));
  console.log(chalk.cyan(`Lucro obtido: R$${lucroTotal.toFixed(2)}`));
  menu();
}

carregarDados();
menu();