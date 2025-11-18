/**
 * Client management service
 * Mock implementation - replace with real API calls to Visero
 */

import { Client } from '@/lib/types';
import clientsData from '@/mocks/clients.json';

// In-memory store for demo purposes
let clients: Client[] = [...clientsData];

/**
 * Obtiene todos los clientes
 */
export async function getClients(): Promise<Client[]> {
  // Simular delay de red
  await new Promise(resolve => setTimeout(resolve, 300));
  return clients;
}

/**
 * Obtiene un cliente por ID
 */
export async function getClientById(id: string): Promise<Client | undefined> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return clients.find(client => client.id === id);
}

/**
 * Crea un nuevo cliente
 */
export async function createClient(client: Omit<Client, 'id'>): Promise<Client> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const newClient: Client = {
    ...client,
    id: `${Date.now()}`,
  };
  clients.push(newClient);
  return newClient;
}

/**
 * Actualiza un cliente existente
 */
export async function updateClient(id: string, updates: Partial<Client>): Promise<Client> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const index = clients.findIndex(c => c.id === id);
  if (index === -1) {
    throw new Error('Cliente no encontrado');
  }
  clients[index] = { ...clients[index], ...updates };
  return clients[index];
}

/**
 * Elimina un cliente
 */
export async function deleteClient(id: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 300));
  clients = clients.filter(c => c.id !== id);
}
