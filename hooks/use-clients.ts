/**
 * Custom hook for client management
 */

'use client';

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import { Client } from '@/lib/types';
import { getClients, getClientById, createClient, updateClient as updateClientService, deleteClient } from '@/services/clients.service';

export function useClients() {
  const { data, error, isLoading, mutate } = useSWR('clients', getClients);

  const addClient = async (client: Omit<Client, 'id'>) => {
    const newClient = await createClient(client);
    mutate();
    return newClient;
  };

  const updateClient = async (id: string, updates: Partial<Client>) => {
    const updated = await updateClientService(id, updates);
    mutate();
    return updated;
  };

  const removeClient = async (id: string) => {
    await deleteClient(id);
    mutate();
  };

  return {
    clients: data || [],
    isLoading,
    error,
    addClient,
    updateClient,
    removeClient,
    refresh: mutate,
  };
}

export function useClient(id: string) {
  const [client, setClient] = useState<Client | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    getClientById(id)
      .then(data => {
        if (mounted) {
          setClient(data);
          setIsLoading(false);
        }
      })
      .catch(err => {
        if (mounted) {
          setError(err);
          setIsLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  return { client, isLoading, error };
}
