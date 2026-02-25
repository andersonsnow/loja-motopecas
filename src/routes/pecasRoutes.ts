import { Router } from 'express';
import { listarPecas, criarPeca, ajustarEstoque } from '../controllers/estoqueController';

const router = Router();

// Rota para listar todas as peças
router.get('/', listarPecas);

// Rota para cadastrar uma nova peça
router.post('/', criarPeca);

// Rota para ajustar estoque
router.patch('/ajuste/:id', ajustarEstoque);

export default router;
