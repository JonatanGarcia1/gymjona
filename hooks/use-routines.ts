/**
 * Custom hook for routine management
 */

'use client';

import { useState } from 'react';
import useSWR from 'swr';
import { Routine } from '@/lib/types';
import { getRoutines, createRoutine, filterRoutines } from '@/services/routines.service';

export function useRoutines() {
  const { data, error, isLoading, mutate } = useSWR('routines', getRoutines);

  const addRoutine = async (routine: Omit<Routine, 'id'>) => {
    const newRoutine = await createRoutine(routine);
    mutate();
    return newRoutine;
  };

  return {
    routines: data || [],
    isLoading,
    error,
    addRoutine,
    refresh: mutate,
  };
}

export function useRoutineFilters() {
  const [filters, setFilters] = useState<{
    nivel?: string[];
    gruposMusculares?: string[];
    duracionMax?: number;
  }>({});

  const { data, error, isLoading } = useSWR(
    ['routines-filtered', JSON.stringify(filters)],
    () => filterRoutines(filters)
  );

  return {
    routines: data || [],
    isLoading,
    error,
    filters,
    setFilters,
  };
}
