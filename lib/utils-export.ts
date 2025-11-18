/**
 * Export utilities for CSV generation
 */

import { Payment } from './types';

/**
 * Convierte un array de pagos a formato CSV
 */
export function paymentsToCSV(payments: Payment[]): string {
  const headers = [
    'ID',
    'Cliente',
    'Monto',
    'Concepto',
    'Fecha',
    'Vencimiento',
    'Estado',
    'Método de Pago',
  ];

  const rows = payments.map(payment => [
    payment.id,
    payment.clienteNombre,
    payment.monto.toFixed(2),
    payment.concepto,
    payment.fecha,
    payment.fechaVencimiento,
    payment.estado,
    payment.metodoPago || 'N/A',
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  return csvContent;
}

/**
 * Descarga un string CSV como archivo
 */
export function downloadCSV(csvContent: string, filename: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
