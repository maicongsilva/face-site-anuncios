export interface AdminDashboard {
  totalUsuarios: number;
  totalAnuncios: number;
  totalAnunciosAtivos: number;
  totalFavoritos: number;
}

export interface AdminAnuncio {
  id: number;
  titulo: string;
  categoria: string;
  localizacao: string;
  preco: number;
  imagemUrl: string | null;
  ativo: boolean;
  destaque?: boolean;
  dataCriacao: string;
  anuncianteId: number;
  anuncianteNome: string;
  anuncianteEmail: string;
  totalFavoritos: number;
}

export interface AdminPage<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  last: boolean;
  first: boolean;
  size: number;
  numberOfElements: number;
  empty: boolean;
}
