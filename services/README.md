# Guía de Migración a Visero (Visers by Berserk)

Este documento explica cómo migrar los servicios mock actuales a la API real de Visero.

## Configuración Inicial

### 1. Instalar dependencias necesarias

\`\`\`bash
npm install axios
# o
yarn add axios
\`\`\`

### 2. Configurar variables de entorno

Crear archivo `.env.local` en la raíz del proyecto:

\`\`\`env
NEXT_PUBLIC_VISERO_API_URL=https://api.visero.com/v1
VISERO_API_KEY=tu_clave_api_aqui
\`\`\`

### 3. Crear cliente HTTP configurado

Crear archivo `lib/api-client.ts`:

\`\`\`typescript
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_VISERO_API_URL,
  headers: {
    'Authorization': `Bearer ${process.env.VISERO_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejo de errores
apiClient.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);
\`\`\`

## Migración por Servicio

### Clientes (clients.service.ts)

\`\`\`typescript
import { apiClient } from '@/lib/api-client';
import { Client } from '@/lib/types';

export async function getClients(): Promise<Client[]> {
  const response = await apiClient.get('/clients');
  return response.data;
}

export async function getClientById(id: string): Promise<Client | undefined> {
  try {
    const response = await apiClient.get(`/clients/${id}`);
    return response.data;
  } catch (error) {
    return undefined;
  }
}

export async function createClient(client: Omit<Client, 'id'>): Promise<Client> {
  const response = await apiClient.post('/clients', client);
  return response.data;
}

export async function updateClient(id: string, updates: Partial<Client>): Promise<Client> {
  const response = await apiClient.patch(`/clients/${id}`, updates);
  return response.data;
}

export async function deleteClient(id: string): Promise<void> {
  await apiClient.delete(`/clients/${id}`);
}
\`\`\`

### Pagos (payments.service.ts)

\`\`\`typescript
import { apiClient } from '@/lib/api-client';
import { Payment } from '@/lib/types';

export async function getPayments(): Promise<Payment[]> {
  const response = await apiClient.get('/payments');
  return response.data;
}

export async function getPaymentsByClientId(clientId: string): Promise<Payment[]> {
  const response = await apiClient.get(`/payments?clientId=${clientId}`);
  return response.data;
}

export async function createPayment(payment: Omit<Payment, 'id'>): Promise<Payment> {
  const response = await apiClient.post('/payments', payment);
  return response.data;
}

export async function updatePaymentStatus(
  id: string,
  estado: Payment['estado'],
  metodoPago?: string
): Promise<Payment> {
  const response = await apiClient.patch(`/payments/${id}`, {
    estado,
    metodoPago,
  });
  return response.data;
}

export async function getPaymentStats() {
  const response = await apiClient.get('/payments/stats');
  return response.data;
}
\`\`\`

### Rutinas (routines.service.ts)

\`\`\`typescript
import { apiClient } from '@/lib/api-client';
import { Routine } from '@/lib/types';

export async function getRoutines(): Promise<Routine[]> {
  const response = await apiClient.get('/routines');
  return response.data;
}

export async function getRoutineById(id: string): Promise<Routine | undefined> {
  try {
    const response = await apiClient.get(`/routines/${id}`);
    return response.data;
  } catch (error) {
    return undefined;
  }
}

export async function filterRoutines(filters: {
  nivel?: string[];
  gruposMusculares?: string[];
  duracionMax?: number;
}): Promise<Routine[]> {
  const params = new URLSearchParams();
  
  if (filters.nivel) {
    filters.nivel.forEach(n => params.append('nivel', n));
  }
  if (filters.gruposMusculares) {
    filters.gruposMusculares.forEach(m => params.append('musculo', m));
  }
  if (filters.duracionMax) {
    params.append('duracionMax', filters.duracionMax.toString());
  }
  
  const response = await apiClient.get(`/routines?${params.toString()}`);
  return response.data;
}

export async function createRoutine(routine: Omit<Routine, 'id'>): Promise<Routine> {
  const response = await apiClient.post('/routines', routine);
  return response.data;
}
\`\`\`

## Checklist de Migración

- [ ] Configurar variables de entorno en Vercel/plataforma de deployment
- [ ] Crear archivo `lib/api-client.ts` con configuración de axios
- [ ] Reemplazar implementaciones mock en `services/clients.service.ts`
- [ ] Reemplazar implementaciones mock en `services/payments.service.ts`
- [ ] Reemplazar implementaciones mock en `services/routines.service.ts`
- [ ] Probar endpoints uno por uno
- [ ] Actualizar manejo de errores según respuestas de Visero
- [ ] Implementar reintentos automáticos si es necesario
- [ ] Agregar logs para debugging
- [ ] Actualizar documentación con endpoints reales de Visero

## Notas Importantes

1. **Autenticación**: Visero puede requerir tokens JWT en lugar de API keys. Consulta su documentación.
2. **Paginación**: Si Visero pagina resultados, actualiza las funciones `getClients()`, `getPayments()`, etc.
3. **Rate Limiting**: Implementa throttling si Visero tiene límites de requests.
4. **Validación**: Visero puede tener validaciones específicas. Ajusta los tipos TypeScript según sea necesario.
