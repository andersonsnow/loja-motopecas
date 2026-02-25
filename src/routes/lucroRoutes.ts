import { Router } from 'express';
import { obterLucro } from '../controllers/lucroController';

const router = Router();

// Rota para mostrar lucro total
router.get('/', obterLucro);

export default router;
