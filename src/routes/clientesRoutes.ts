import { Router } from 'express';
import { 
  listarClientes, 
  criarCliente, 
  obterCliente, 
  atualizarCliente, 
  deletarCliente 
} from '../controllers/clienteController';

const router = Router();

// Rota para listar todos os clientes
router.get('/', listarClientes);

// Rota para criar um novo cliente
router.post('/', criarCliente);

// Rota para obter cliente por ID
router.get('/:id', obterCliente);

// Rota para atualizar cliente
router.put('/:id', atualizarCliente);

// Rota para deletar cliente
router.delete('/:id', deletarCliente);

export default router;
