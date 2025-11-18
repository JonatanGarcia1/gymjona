'use client';

import { useState } from 'react';
import { Plus, Search, Download, Filter } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
import { StatusBadge } from '@/components/status-badge';
import { PaymentForm } from '@/components/payment-form';
import { usePayments } from '@/hooks/use-payments';
import { Payment, PaymentStatus } from '@/lib/types';
import { paymentsToCSV, downloadCSV } from '@/lib/utils-export';

export default function AccountingPage() {
  const { payments, isLoading, addPayment, updatePaymentStatus } = usePayments();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = 
      payment.clienteNombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.concepto.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || payment.estado === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleCreatePayment = async (data: Omit<Payment, 'id'>) => {
    await addPayment(data);
    setIsDialogOpen(false);
  };

  const handleStatusChange = async (id: string, newStatus: PaymentStatus) => {
    await updatePaymentStatus(id, newStatus);
  };

  const handleExportCSV = () => {
    const csvContent = paymentsToCSV(filteredPayments);
    const filename = `pagos_fitadmin_${new Date().toISOString().split('T')[0]}.csv`;
    downloadCSV(csvContent, filename);
  };

  const totalRevenue = filteredPayments
    .filter(p => p.estado === 'pagado')
    .reduce((sum, p) => sum + p.monto, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Contabilidad"
        description="Gestión de pagos y control financiero"
        action={
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExportCSV} className="gap-2">
              <Download className="w-4 h-4" aria-hidden="true" />
              Exportar CSV
            </Button>
            <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
              <Plus className="w-4 h-4" aria-hidden="true" />
              Registrar Pago
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card className="p-4 flex flex-col justify-center">
          <p className="text-sm text-muted-foreground mb-1">Total Ingresado (Filtrado)</p>
          <p className="text-2xl font-bold text-primary">€{totalRevenue.toFixed(2)}</p>
        </Card>
        <Card className="p-4 flex flex-col justify-center">
          <p className="text-sm text-muted-foreground mb-1">Pagos Pendientes</p>
          <p className="text-2xl font-bold text-secondary">
            {filteredPayments.filter(p => p.estado === 'pendiente').length}
          </p>
        </Card>
        <Card className="p-4 flex flex-col justify-center">
          <p className="text-sm text-muted-foreground mb-1">Pagos Vencidos</p>
          <p className="text-2xl font-bold text-destructive">
            {filteredPayments.filter(p => p.estado === 'vencido').length}
          </p>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input
              placeholder="Buscar por cliente o concepto..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-10"
              aria-label="Buscar pagos"
            />
          </div>
          <div className="w-full md:w-48">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <Filter className="w-4 h-4 mr-2" aria-hidden="true" />
                <SelectValue placeholder="Filtrar estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="pagado">Pagados</SelectItem>
                <SelectItem value="pendiente">Pendientes</SelectItem>
                <SelectItem value="vencido">Vencidos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Cargando pagos...</p>
          </div>
        ) : filteredPayments.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {searchTerm || statusFilter !== 'all' 
                ? 'No se encontraron pagos con estos filtros' 
                : 'No hay pagos registrados'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Concepto</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Vencimiento</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map(payment => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.clienteNombre}</TableCell>
                    <TableCell>{payment.concepto}</TableCell>
                    <TableCell>€{payment.monto.toFixed(2)}</TableCell>
                    <TableCell>{new Date(payment.fecha).toLocaleDateString('es-ES')}</TableCell>
                    <TableCell>{new Date(payment.fechaVencimiento).toLocaleDateString('es-ES')}</TableCell>
                    <TableCell>{payment.metodoPago || '-'}</TableCell>
                    <TableCell>
                      <StatusBadge status={payment.estado} />
                    </TableCell>
                    <TableCell className="text-right">
                      {payment.estado !== 'pagado' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs"
                          onClick={() => handleStatusChange(payment.id, 'pagado')}
                        >
                          Marcar Pagado
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Registrar Nuevo Pago</DialogTitle>
          </DialogHeader>
          <PaymentForm
            onSubmit={handleCreatePayment}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
