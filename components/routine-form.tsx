/**
 * Routine Form Component
 * Form for creating new routines with dynamic exercises
 */

'use client';

import { useState } from 'react';
import { Routine, Exercise } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Trash2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface RoutineFormProps {
  onSubmit: (data: Omit<Routine, 'id'>) => Promise<void>;
  onCancel: () => void;
}

export function RoutineForm({ onSubmit, onCancel }: RoutineFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    nivel: 'Principiante',
    duracion: 60,
    gruposMusculares: '',
  });
  
  const [exercises, setExercises] = useState<Exercise[]>([
    { nombre: '', series: 3, repeticiones: '10-12', descanso: '60s', equipo: '' }
  ]);

  const handleAddExercise = () => {
    setExercises([
      ...exercises,
      { nombre: '', series: 3, repeticiones: '10-12', descanso: '60s', equipo: '' }
    ]);
  };

  const handleRemoveExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const handleExerciseChange = (index: number, field: keyof Exercise, value: any) => {
    const newExercises = [...exercises];
    newExercises[index] = { ...newExercises[index], [field]: value };
    setExercises(newExercises);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await onSubmit({
        ...formData,
        nivel: formData.nivel as any,
        gruposMusculares: formData.gruposMusculares.split(',').map(s => s.trim()),
        ejercicios: exercises,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="nombre">Nombre de la Rutina *</Label>
          <Input
            id="nombre"
            value={formData.nombre}
            onChange={e => setFormData({ ...formData, nombre: e.target.value })}
            required
            placeholder="Ej: Hipertrofia Pierna"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="descripcion">Descripción</Label>
          <Textarea
            id="descripcion"
            value={formData.descripcion}
            onChange={e => setFormData({ ...formData, descripcion: e.target.value })}
            placeholder="Breve descripción del objetivo de la rutina"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="nivel">Nivel *</Label>
            <Select
              value={formData.nivel}
              onValueChange={(value) => setFormData({ ...formData, nivel: value })}
            >
              <SelectTrigger id="nivel">
                <SelectValue placeholder="Seleccionar nivel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Principiante">Principiante</SelectItem>
                <SelectItem value="Intermedio">Intermedio</SelectItem>
                <SelectItem value="Avanzado">Avanzado</SelectItem>
                <SelectItem value="Todos">Todos</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duracion">Duración (min) *</Label>
            <Input
              id="duracion"
              type="number"
              value={formData.duracion}
              onChange={e => setFormData({ ...formData, duracion: parseInt(e.target.value) })}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="grupos">Grupos Musculares (separados por coma)</Label>
          <Input
            id="grupos"
            value={formData.gruposMusculares}
            onChange={e => setFormData({ ...formData, gruposMusculares: e.target.value })}
            placeholder="Ej: Pecho, Tríceps, Hombros"
            required
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-base">Ejercicios</Label>
          <Button type="button" variant="outline" size="sm" onClick={handleAddExercise}>
            <Plus className="w-4 h-4 mr-2" /> Agregar Ejercicio
          </Button>
        </div>

        <ScrollArea className="h-[300px] pr-4">
          <div className="space-y-4">
            {exercises.map((exercise, index) => (
              <div key={index} className="p-4 border rounded-lg bg-muted/30 space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium text-muted-foreground">Ejercicio {index + 1}</span>
                  {exercises.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-destructive"
                      onClick={() => handleRemoveExercise(index)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <Input
                      placeholder="Nombre del ejercicio"
                      value={exercise.nombre}
                      onChange={e => handleExerciseChange(index, 'nombre', e.target.value)}
                      required
                    />
                  </div>
                  <Input
                    placeholder="Series (ej: 3)"
                    type="number"
                    value={exercise.series}
                    onChange={e => handleExerciseChange(index, 'series', parseInt(e.target.value))}
                    required
                  />
                  <Input
                    placeholder="Reps (ej: 10-12)"
                    value={exercise.repeticiones}
                    onChange={e => handleExerciseChange(index, 'repeticiones', e.target.value)}
                    required
                  />
                  <Input
                    placeholder="Descanso (ej: 60s)"
                    value={exercise.descanso}
                    onChange={e => handleExerciseChange(index, 'descanso', e.target.value)}
                    required
                  />
                  <Input
                    placeholder="Equipo (ej: Mancuernas)"
                    value={exercise.equipo}
                    onChange={e => handleExerciseChange(index, 'equipo', e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="flex gap-3 justify-end pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : 'Crear Rutina'}
        </Button>
      </div>
    </form>
  );
}
