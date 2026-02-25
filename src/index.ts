
import { rl } from './utils/readline';
import { cadastrarPeca, listarEstoque } from './controllers/estoqueController';
import { registrarVenda } from './controllers/vendaController';
import { mostrarLucro } from './controllers/lucroController';

function menu() {
  console.log('\n=== Loja de Motopeças ===');
  console.log('1. Cadastrar peça');
  console.log('2. Listar estoque');
  console.log('3. Registrar venda');
  console.log('4. Mostrar lucro');
  console.log('5. Sair');
  rl.question('Escolha uma opção: ', (opcao: string) => {
    switch(opcao.trim()) {
      case '1':
        cadastrarPeca(menu);
        break;
      case '2':
        listarEstoque(menu);
        break;
      case '3':
        registrarVenda(menu);
        break;
      case '4':
        mostrarLucro(menu);
        break;
      case '5':
        rl.close();
        break;
      default:
        console.log('Opção inválida!');
        menu();
    }
  });
}

menu();
