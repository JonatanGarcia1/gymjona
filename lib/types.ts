/**
 * Type definitions for the gym management system
 */

export interface Client {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  fechaInicio: string;
  plan: 'Básico' | 'Intermedio' | 'Premium';
  estado: 'activo' | 'inactivo';
  notas?: string;
}

export interface Payment {
  id: string;
  clienteId?: string;
  clienteNombre: string;
  monto: number;
  concepto: string;
  fecha: string;
  fechaVencimiento: string;
  estado: 'pagado' | 'pendiente' | 'vencido';
  metodoPago: string;
}

export interface Exercise {
  nombre: string;
  series: number;
  repeticiones: string;
  descanso: string;
  equipo: string;
}

export interface Routine {
  id: string;
  nombre: string;
  descripcion: string;
  nivel: 'Principiante' | 'Intermedio' | 'Avanzado' | 'Todos';
  duracion: number;
  gruposMusculares: string[];
  ejercicios: Exercise[];
}

export type PaymentStatus = 'pagado' | 'pendiente' | 'vencido';
export type ClientStatus = 'activo' | 'inactivo';
export type PlanType = 'Básico' | 'Intermedio' | 'Premium';
