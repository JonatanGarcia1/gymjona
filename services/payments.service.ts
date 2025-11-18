/**
 * Payment management service
 * Mock implementation - replace with real API calls to Visero
 */

import { Payment } from '@/lib/types';
import paymentsData from '@/mocks/payments.json';

// In-memory store for demo purposes
let payments: Payment[] = [...paymentsData];

/**
 * Obtiene todos los pagos
 */
export async function getPayments(): Promise<Payment[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return payments;
}

/**
 * Obtiene pagos por cliente ID
 */
export async function getPaymentsByClientId(clientId: string): Promise<Payment[]> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return payments.filter(payment => payment.clienteId === clientId);
}

/**
 * Crea un nuevo pago
 */
export async function createPayment(payment: Omit<Payment, 'id'>): Promise<Payment> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const newPayment: Payment = {
    ...payment,
    id: `p${Date.now()}`,
  };
  payments.push(newPayment);
  return newPayment;
}

/**
 * Actualiza el estado de un pago
 */
export async function updatePaymentStatus(
  id: string,
  estado: Payment['estado'],
  metodoPago?: string
): Promise<Payment> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const index = payments.findIndex(p => p.id === id);
  if (index === -1) {
    throw new Error('Pago no encontrado');
  }
  payments[index] = {
    ...payments[index],
    estado,
    ...(metodoPago && { metodoPago }),
  };
  return payments[index];
}

/**
 * Calcula estadísticas de pagos
 */
export async function getPaymentStats(): Promise<{
  totalIngresado: number;
  totalPendiente: number;
  totalVencido: number;
  pagosMes: number;
}> {
  await new Promise(resolve => setTimeout(resolve, 200));
  
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  const totalIngresado = payments
    .filter(p => p.estado === 'pagado')
    .reduce((sum, p) => sum + p.monto, 0);
  
  const totalPendiente = payments
    .filter(p => p.estado === 'pendiente')
    .reduce((sum, p) => sum + p.monto, 0);
  
  const totalVencido = payments
    .filter(p => p.estado === 'vencido')
    .reduce((sum, p) => sum + p.monto, 0);
  
  const pagosMes = payments.filter(p => {
    const paymentDate = new Date(p.fecha);
    return (
      p.estado === 'pagado' &&
      paymentDate.getMonth() === currentMonth &&
      paymentDate.getFullYear() === currentYear
    );
  }).length;
  
  return {
    totalIngresado,
    totalPendiente,
    totalVencido,
    pagosMes,
  };
}
