/**
 * Routine management service
 * Mock implementation - replace with real API calls to Visero
 */

import { Routine } from '@/lib/types';
import routinesData from '@/mocks/routines.json';

// In-memory store for demo purposes
let routines: Routine[] = [...routinesData];

/**
 * Obtiene todas las rutinas
 */
export async function getRoutines(): Promise<Routine[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return routines;
}

/**
 * Obtiene una rutina por ID
 */
export async function getRoutineById(id: string): Promise<Routine | undefined> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return routines.find(routine => routine.id === id);
}

/**
 * Filtra rutinas por criterios
 */
export async function filterRoutines(filters: {
  nivel?: string[];
  gruposMusculares?: string[];
  duracionMax?: number;
}): Promise<Routine[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return routines.filter(routine => {
    if (filters.nivel && filters.nivel.length > 0) {
      if (!filters.nivel.includes(routine.nivel)) return false;
    }
    
    if (filters.gruposMusculares && filters.gruposMusculares.length > 0) {
      const hasMatchingMuscle = routine.gruposMusculares.some(muscle =>
        filters.gruposMusculares!.includes(muscle)
      );
      if (!hasMatchingMuscle) return false;
    }
    
    if (filters.duracionMax) {
      if (routine.duracion > filters.duracionMax) return false;
    }
    
    return true;
  });
}

/**
 * Crea una rutina nueva
 */
export async function createRoutine(routine: Omit<Routine, 'id'>): Promise<Routine> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const newRoutine: Routine = {
    ...routine,
    id: `r${Date.now()}`,
  };
  routines.push(newRoutine);
  return newRoutine;
}
