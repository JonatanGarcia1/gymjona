/**
 * Payment Form Component
 * Form for registering new payments
 */

'use client';

import { useState } from 'react';
import { Payment, PaymentStatus } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useClients } from '@/hooks/use-clients';

interface PaymentFormProps {
  onSubmit: (data: Omit<Payment, 'id'>) => Promise<void>;
  onCancel: () => void;
}

export function PaymentForm({ onSubmit, onCancel }: PaymentFormProps) {
  const { clients } = useClients();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    clienteId: '',
    monto: '',
    concepto: '',
    fecha: new Date().toISOString().split('T')[0],
    fechaVencimiento: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    estado: 'pagado' as PaymentStatus,
    metodoPago: 'Efectivo',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const selectedClient = clients.find(c => c.id === formData.clienteId);
    
    try {
      await onSubmit({
        ...formData,
        monto: parseFloat(formData.monto),
        clienteNombre: selectedClient?.nombre || 'Cliente Desconocido',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="cliente">Cliente *</Label>
        <Select
          value={formData.clienteId}
          onValueChange={(value) => setFormData({ ...formData, clienteId: value })}
          required
        >
          <SelectTrigger id="cliente">
            <SelectValue placeholder="Seleccionar cliente" />
          </SelectTrigger>
          <SelectContent>
            {clients.map(client => (
              <SelectItem key={client.id} value={client.id}>
                {client.nombre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="concepto">Concepto *</Label>
        <Input
          id="concepto"
          value={formData.concepto}
          onChange={e => setFormData({ ...formData, concepto: e.target.value })}
          required
          placeholder="Ej: Mensualidad Enero"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="monto">Monto (€) *</Label>
          <Input
            id="monto"
            type="number"
            step="0.01"
            min="0"
            value={formData.monto}
            onChange={e => setFormData({ ...formData, monto: e.target.value })}
            required
            placeholder="0.00"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="metodoPago">Método de Pago</Label>
          <Select
            value={formData.metodoPago}
            onValueChange={(value) => setFormData({ ...formData, metodoPago: value })}
          >
            <SelectTrigger id="metodoPago">
              <SelectValue placeholder="Seleccionar método" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Efectivo">Efectivo</SelectItem>
              <SelectItem value="Tarjeta">Tarjeta</SelectItem>
              <SelectItem value="Transferencia">Transferencia</SelectItem>
              <SelectItem value="Bizum">Bizum</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fecha">Fecha de Pago *</Label>
          <Input
            id="fecha"
            type="date"
            value={formData.fecha}
            onChange={e => setFormData({ ...formData, fecha: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="fechaVencimiento">Vencimiento *</Label>
          <Input
            id="fechaVencimiento"
            type="date"
            value={formData.fechaVencimiento}
            onChange={e => setFormData({ ...formData, fechaVencimiento: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="estado">Estado *</Label>
        <Select
          value={formData.estado}
          onValueChange={(value: PaymentStatus) => setFormData({ ...formData, estado: value })}
        >
          <SelectTrigger id="estado">
            <SelectValue placeholder="Seleccionar estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pagado">Pagado</SelectItem>
            <SelectItem value="pendiente">Pendiente</SelectItem>
            <SelectItem value="vencido">Vencido</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : 'Registrar Pago'}
        </Button>
      </div>
    </form>
  );
}
