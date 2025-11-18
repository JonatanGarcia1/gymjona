'use client';

import { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RoutineCard } from '@/components/routine-card';
import { RoutineDetails } from '@/components/routine-details';
import { RoutineForm } from '@/components/routine-form';
import { useRoutines } from '@/hooks/use-routines';
import { Routine } from '@/lib/types';

export default function RoutinesPage() {
  const { routines, isLoading, addRoutine } = useRoutines();
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedRoutine, setSelectedRoutine] = useState<Routine | null>(null);

  const filteredRoutines = routines.filter(routine => {
    const matchesSearch = 
      routine.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      routine.gruposMusculares.some(g => g.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesLevel = levelFilter === 'all' || routine.nivel === levelFilter;
    
    return matchesSearch && matchesLevel;
  });

  const handleCreateRoutine = async (data: Omit<Routine, 'id'>) => {
    await addRoutine(data);
    setIsCreateOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Generador de Rutinas"
        description="Biblioteca de entrenamientos y creador de planes"
        action={
          <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" aria-hidden="true" />
            Nueva Rutina
          </Button>
        }
      />

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
          <Input
            placeholder="Buscar por nombre o grupo muscular..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="pl-10"
            aria-label="Buscar rutinas"
          />
        </div>
        <div className="w-full md:w-48">
          <Select value={levelFilter} onValueChange={setLevelFilter}>
            <SelectTrigger>
              <Filter className="w-4 h-4 mr-2" aria-hidden="true" />
              <SelectValue placeholder="Filtrar nivel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los niveles</SelectItem>
              <SelectItem value="Principiante">Principiante</SelectItem>
              <SelectItem value="Intermedio">Intermedio</SelectItem>
              <SelectItem value="Avanzado">Avanzado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Cargando rutinas...</p>
        </div>
      ) : filteredRoutines.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {searchTerm || levelFilter !== 'all' 
              ? 'No se encontraron rutinas con estos filtros' 
              : 'No hay rutinas creadas'}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRoutines.map(routine => (
            <RoutineCard
              key={routine.id}
              routine={routine}
              onViewDetails={setSelectedRoutine}
            />
          ))}
        </div>
      )}

      {/* Modal de Detalles */}
      <Dialog open={!!selectedRoutine} onOpenChange={(open) => !open && setSelectedRoutine(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedRoutine?.nombre}</DialogTitle>
          </DialogHeader>
          {selectedRoutine && <RoutineDetails routine={selectedRoutine} />}
        </DialogContent>
      </Dialog>

      {/* Modal de Creación */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Crear Nueva Rutina</DialogTitle>
          </DialogHeader>
          <RoutineForm
            onSubmit={handleCreateRoutine}
            onCancel={() => setIsCreateOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
