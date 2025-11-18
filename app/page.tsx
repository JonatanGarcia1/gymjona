'use client';

import { Users, DollarSign, AlertCircle, TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { StatCard } from '@/components/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useClients } from '@/hooks/use-clients';
import { usePaymentStats } from '@/hooks/use-payments';
import { StatusBadge } from '@/components/status-badge';

export default function DashboardPage() {
  const { clients, isLoading: isLoadingClients } = useClients();
  const { stats, isLoading: isLoadingStats } = usePaymentStats();

  const activeClients = clients.filter(c => c.estado === 'activo').length;
  const totalClients = clients.length;
  
  // Calcular crecimiento simulado (en un caso real vendría del backend)
  const clientGrowth = "+12% vs mes anterior";
  const revenueGrowth = "+8% vs mes anterior";

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Dashboard" 
        description="Resumen general del estado de tu gimnasio"
      />

      {/* KPIs Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Users}
          label="Clientes Activos"
          value={isLoadingClients ? "..." : activeClients}
          trend={{ value: clientGrowth, isPositive: true }}
        />
        <StatCard
          icon={DollarSign}
          label="Ingresos del Mes"
          value={isLoadingStats ? "..." : `$${stats?.pagosMes ? (stats.pagosMes * 45).toFixed(2) : '0.00'}`} // Estimado simple para demo
          trend={{ value: revenueGrowth, isPositive: true }}
        />
        <StatCard
          icon={AlertCircle}
          label="Pagos Pendientes"
          value={isLoadingStats ? "..." : `$${stats?.totalPendiente.toFixed(2) || '0.00'}`}
          trend={{ value: "3 pagos por cobrar", isPositive: false }}
        />
        <StatCard
          icon={TrendingUp}
          label="Total Recaudado"
          value={isLoadingStats ? "..." : `$${stats?.totalIngresado.toFixed(2) || '0.00'}`}
          trend={{ value: "Acumulado anual", isPositive: true }}
        />
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Recent Activity / Quick Stats */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Resumen de Membresías</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-sm font-medium">Premium</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {isLoadingClients ? "..." : clients.filter(c => c.plan === 'Premium').length} clientes
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="text-sm font-medium">Intermedio</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {isLoadingClients ? "..." : clients.filter(c => c.plan === 'Intermedio').length} clientes
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-muted-foreground" />
                  <span className="text-sm font-medium">Básico</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {isLoadingClients ? "..." : clients.filter(c => c.plan === 'Básico').length} clientes
                </span>
              </div>
              
              {/* Visual Bar */}
              <div className="h-4 w-full bg-muted rounded-full overflow-hidden flex mt-4">
                <div 
                  className="h-full bg-primary" 
                  style={{ width: `${totalClients ? (clients.filter(c => c.plan === 'Premium').length / totalClients) * 100 : 0}%` }} 
                />
                <div 
                  className="h-full bg-secondary" 
                  style={{ width: `${totalClients ? (clients.filter(c => c.plan === 'Intermedio').length / totalClients) * 100 : 0}%` }} 
                />
                <div 
                  className="h-full bg-muted-foreground" 
                  style={{ width: `${totalClients ? (clients.filter(c => c.plan === 'Básico').length / totalClients) * 100 : 0}%` }} 
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Clients */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Últimos Clientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoadingClients ? (
                <p className="text-sm text-muted-foreground">Cargando...</p>
              ) : (
                clients.slice(-4).reverse().map(client => (
                  <div key={client.id} className="flex items-center justify-between border-b border-border last:border-0 pb-3 last:pb-0">
                    <div>
                      <p className="font-medium">{client.nombre}</p>
                      <p className="text-xs text-muted-foreground">{client.plan}</p>
                    </div>
                    <StatusBadge status={client.estado} />
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
