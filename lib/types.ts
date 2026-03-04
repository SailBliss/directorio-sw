export type Categoria = {
  id_categoria: string;
  nombre_categoria: string;
  descripcion?: string | null;
};

export type Servicio = {
  id_servicio: string;
  nombre_servicio: string;
  descripcion?: string | null;
  precio_min?: number | null;
  precio_max?: number | null;
  is_active: boolean;
  categoria?: {
    id_categoria: string;
    nombre_categoria: string;
  } | null;
  aliada?: {
    nombre_completo: string;
    verification_status: string;
  } | null;
};
