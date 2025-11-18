/**
 * Custom hook for payment management
 */

'use client';

import useSWR from 'swr';
import { Payment } from '@/lib/types';
import { getPayments, createPayment, updatePaymentStatus as updatePaymentStatusService, getPaymentsByClientId, getPaymentStats as getPaymentStatsService } from '@/services/payments.service';

export function usePayments() {
  const { data, error, isLoading, mutate } = useSWR('payments', getPayments);

  const addPayment = async (payment: Omit<Payment, 'id'>) => {
    const newPayment = await createPayment(payment);
    mutate();
    return newPayment;
  };

  const updatePaymentStatus = async (
    id: string,
    estado: Payment['estado'],
    metodoPago?: string
  ) => {
    const updated = await updatePaymentStatusService(id, estado, metodoPago);
    mutate();
    return updated;
  };

  return {
    payments: data || [],
    isLoading,
    error,
    addPayment,
    updatePaymentStatus,
    refresh: mutate,
  };
}

export function usePaymentsByClient(clientId: string) {
  const { data, error, isLoading } = useSWR(
    `payments-client-${clientId}`,
    () => getPaymentsByClientId(clientId)
  );

  return {
    payments: data || [],
    isLoading,
    error,
  };
}

export function usePaymentStats() {
  const { data, error, isLoading } = useSWR('payment-stats', getPaymentStatsService);

  return {
    stats: data,
    isLoading,
    error,
  };
}
