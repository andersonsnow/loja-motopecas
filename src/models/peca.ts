export interface Peca {
  id?: number;
  codigo?: string;
  nome: string;
  quantidade: number;
  precoCusto: number;
  precoVenda: number;
  preco_custo?: number;
  preco_venda?: number;
  created_at?: Date;
  updated_at?: Date;
}
