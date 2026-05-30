export interface TipoCredito {
  codigo: string;
  nombre: string;
}

export interface Estado {
  codigo: string;
  nombre: string;
  color?: string | null;
}

export interface Operacion {
  operacionID: number;
  identificacion: string;
  nombre: string;
  tipoCreditoCodigo: string;
  tipoCreditoNombre: string;
  monto: number;
  fechaInicio: string;
  plazoMeses: number;
  fechaFin: string;
  estadoCodigo: string;
  estadoNombre: string;
  estadoColor?: string | null;
  fechaRegistro: string;
}

export interface OperacionInput {
  identificacion: string;
  nombre: string;
  tipoCreditoCodigo: string;
  monto: number;
  fechaInicio: string;
  plazoMeses: number;
  estadoCodigo: string;
}

export interface DashboardStats {
  totalOperaciones: number;
  montoTotal: number;
  porcentajeAprobacion: number;
  operacionesMesActual: number;
  serieMensual: { mes: string; aprobadas: number; otras: number; total: number }[];
  porTipo: { tipo: string; cantidad: number; monto: number }[];
  porEstado: { estado: string; cantidad: number; color?: string | null }[];
}

export interface ChatRespuesta {
  respuesta: string;
  sqlEjecutado?: string | null;
  datos?: Record<string, unknown>[] | null;
  tokensUsados?: number | null;
}
