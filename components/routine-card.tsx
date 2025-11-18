/**
 * Routine Card Component
 * Displays routine summary and details
 */

import { Routine } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Dumbbell, ChevronRight } from 'lucide-react';

interface RoutineCardProps {
  routine: Routine;
  onViewDetails: (routine: Routine) => void;
}

export function RoutineCard({ routine, onViewDetails }: RoutineCardProps) {
  return (
    <Card className="flex flex-col h-full hover:border-primary/50 transition-colors">
      <CardHeader>
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-xl line-clamp-1">{routine.nombre}</CardTitle>
          <Badge variant={
            routine.nivel === 'Principiante' ? 'secondary' :
            routine.nivel === 'Intermedio' ? 'default' : 'destructive'
          }>
            {routine.nivel}
          </Badge>
        </div>
        <CardDescription className="line-clamp-2 h-10">
          {routine.descripcion}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{routine.duracion} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Dumbbell className="w-4 h-4" />
            <span>{routine.ejercicios.length} ejercicios</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          {routine.gruposMusculares.map(grupo => (
            <Badge key={grupo} variant="outline" className="text-xs">
              {grupo}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="secondary" onClick={() => onViewDetails(routine)}>
          Ver Detalles <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </CardFooter>
    </Card>
  );
}
