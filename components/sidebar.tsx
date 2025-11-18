/**
 * Sidebar Navigation Component
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, Dumbbell, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Clientes', href: '/clientes', icon: Users },
  { name: 'Rutinas', href: '/rutinas', icon: Dumbbell },
  { name: 'Contabilidad', href: '/contabilidad', icon: DollarSign },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border p-6 hidden lg:block"
      aria-label="Navegación principal"
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-balance">
          <span className="text-primary">Fit</span>Admin
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Sistema de gestión</p>
      </div>

      <nav aria-label="Menú principal">
        <ul className="space-y-2">
          {navigation.map(item => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-base',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon className="w-5 h-5" aria-hidden="true" />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
