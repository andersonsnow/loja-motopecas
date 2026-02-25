export interface Venda {
  id?: number;
  peca_id?: number;
  cliente_id?: number;
  nome_peca?: string;
  nome?: string;
  quantidade: number;
  precoCusto?: number;
  precoVenda?: number;
  preco_custo?: number;
  preco_venda?: number;
  lucro?: number;
  usuario?: string;
  tipo_cliente?: string;
  created_at?: Date;
}
