/**
 * Mobile Navigation Component
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, Dumbbell, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Inicio', href: '/', icon: Home },
  { name: 'Clientes', href: '/clientes', icon: Users },
  { name: 'Rutinas', href: '/rutinas', icon: Dumbbell },
  { name: 'Pagos', href: '/contabilidad', icon: DollarSign },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-card border-t border-border lg:hidden z-50"
      aria-label="Navegación móvil"
    >
      <ul className="flex justify-around items-center h-16">
        {navigation.map(item => {
          const isActive = pathname === item.href;
          return (
            <li key={item.name} className="flex-1">
              <Link
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center h-full gap-1 transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                <item.icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs">{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
