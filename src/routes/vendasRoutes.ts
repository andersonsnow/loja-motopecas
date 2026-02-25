import { Router } from 'express';
import { registrarVendaHttp, listarVendas } from '../controllers/vendaController';

const router = Router();

// Rota para listar todas as vendas
router.get('/', listarVendas);

// Rota para registrar uma nova venda
router.post('/', registrarVendaHttp);

export default router;
