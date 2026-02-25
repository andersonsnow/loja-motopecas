import { Request, Response } from 'express';
import { ClienteService } from '../services/clienteService';

export function listarClientes(req: Request, res: Response) {
  try {
    const clientes = ClienteService.listarClientes();
    res.json(clientes);
  } catch (error) {
    console.error('Erro ao listar clientes:', error);
    res.status(500).json({ error: 'Erro ao listar clientes' });
  }
}

export function criarCliente(req: Request, res: Response) {
  try {
    const { nome, oficina, telefone, email, endereco } = req.body;
    
    if (!nome || !oficina) {
      return res.status(400).json({ error: 'Nome e oficina são obrigatórios.' });
    }
    
    const id = ClienteService.criarCliente({
      nome,
      oficina,
      telefone,
      email,
      endereco
    });
    
    res.status(201).json({ 
      message: 'Cliente cadastrado com sucesso!', 
      id,
      cliente: {
        id,
        nome,
        oficina,
        telefone,
        email,
        endereco
      }
    });
  } catch (error) {
    console.error('Erro ao criar cliente:', error);
    res.status(500).json({ error: 'Erro ao cadastrar cliente' });
  }
}

export function obterCliente(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const cliente = ClienteService.buscarClientePorId(parseInt(id));
    
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente não encontrado.' });
    }
    
    res.json(cliente);
  } catch (error) {
    console.error('Erro ao obter cliente:', error);
    res.status(500).json({ error: 'Erro ao obter cliente' });
  }
}

export function atualizarCliente(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { nome, oficina, telefone, email, endereco } = req.body;
    
    const cliente = ClienteService.buscarClientePorId(parseInt(id));
    
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente não encontrado.' });
    }
    
    ClienteService.atualizarCliente(parseInt(id), {
      nome,
      oficina,
      telefone,
      email,
      endereco
    });
    
    res.json({ message: 'Cliente atualizado com sucesso!' });
  } catch (error) {
    console.error('Erro ao atualizar cliente:', error);
    res.status(500).json({ error: 'Erro ao atualizar cliente' });
  }
}

export function deletarCliente(req: Request, res: Response) {
  try {
    const { id } = req.params;
    
    const cliente = ClienteService.buscarClientePorId(parseInt(id));
    
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente não encontrado.' });
    }
    
    ClienteService.deletarCliente(parseInt(id));
    
    res.json({ message: 'Cliente deletado com sucesso!' });
  } catch (error) {
    console.error('Erro ao deletar cliente:', error);
    res.status(500).json({ error: 'Erro ao deletar cliente' });
  }
}
