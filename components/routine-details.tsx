/**
 * Routine Details Component
 * Shows full details of a routine including exercises
 */

import { Routine } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Clock, Target, BarChart } from 'lucide-react';

interface RoutineDetailsProps {
  routine: Routine;
}

export function RoutineDetails({ routine }: RoutineDetailsProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="flex flex-col items-center p-4 bg-muted rounded-lg">
          <Clock className="w-5 h-5 mb-2 text-primary" />
          <span className="text-sm text-muted-foreground">Duración</span>
          <span className="font-bold">{routine.duracion} min</span>
        </div>
        <div className="flex flex-col items-center p-4 bg-muted rounded-lg">
          <BarChart className="w-5 h-5 mb-2 text-primary" />
          <span className="text-sm text-muted-foreground">Nivel</span>
          <span className="font-bold">{routine.nivel}</span>
        </div>
        <div className="flex flex-col items-center p-4 bg-muted rounded-lg">
          <Target className="w-5 h-5 mb-2 text-primary" />
          <span className="text-sm text-muted-foreground">Enfoque</span>
          <span className="font-bold text-center text-xs mt-1">
            {routine.gruposMusculares.join(', ')}
          </span>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Ejercicios</h3>
        <ScrollArea className="h-[300px] rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ejercicio</TableHead>
                <TableHead className="text-center">Series</TableHead>
                <TableHead className="text-center">Reps</TableHead>
                <TableHead className="text-center">Descanso</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {routine.ejercicios.map((ejercicio, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">
                    <div>
                      {ejercicio.nombre}
                      <p className="text-xs text-muted-foreground">{ejercicio.equipo}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">{ejercicio.series}</TableCell>
                  <TableCell className="text-center">{ejercicio.repeticiones}</TableCell>
                  <TableCell className="text-center">{ejercicio.descanso}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </div>
    </div>
  );
}
