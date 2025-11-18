# FitAdmin - Sistema de Gestión para Gimnasios

Sistema administrativo completo desarrollado con Next.js 14, TailwindCSS y shadcn/ui. Incluye gestión de clientes, contabilidad básica y generador de rutinas.

## Características Principales

- **Dashboard**: KPIs en tiempo real, gráficos de distribución de clientes y actividad reciente.
- **Gestión de Clientes**: CRUD completo, búsqueda y filtrado, estados de membresía.
- **Contabilidad**: Registro de pagos, control de vencimientos, exportación a CSV.
- **Rutinas**: Biblioteca de entrenamientos, filtrado por nivel/músculo, creador de rutinas personalizadas.
- **Diseño**: Interfaz moderna "Dark Mode" optimizada para gimnasios (Rojo/Naranja/Negro).

## Tecnologías

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: TailwindCSS + shadcn/ui
- **Estado**: SWR para data fetching y caching
- **Iconos**: Lucide React

## Instalación y Ejecución

1. **Clonar el repositorio**
   \`\`\`bash
   git clone <url-del-repo>
   cd fitadmin
   \`\`\`

2. **Instalar dependencias**
   \`\`\`bash
   npm install
   # o
   yarn install
   \`\`\`

3. **Ejecutar servidor de desarrollo**
   \`\`\`bash
   npm run dev
   # o
   yarn dev
   \`\`\`

4. **Abrir en el navegador**
   Visita [http://localhost:3000](http://localhost:3000)

## Estructura del Proyecto

\`\`\`
/app              # Rutas y páginas (Next.js App Router)
  /clientes       # Gestión de clientes
  /contabilidad   # Pagos y finanzas
  /rutinas        # Generador de rutinas
/components       # Componentes React
  /ui             # Componentes base (shadcn/ui)
/hooks            # Custom hooks (useClients, usePayments, etc.)
/lib              # Utilidades y tipos
/mocks            # Datos de prueba (JSON)
/services         # Lógica de negocio y llamadas a API (mockeadas)
\`\`\`

## Guía de Despliegue Local

Para simular un entorno de producción localmente:

1. Construir el proyecto:
   \`\`\`bash
   npm run build
   \`\`\`

2. Iniciar el servidor de producción:
   \`\`\`bash
   npm start
   \`\`\`

## Checklist de Pruebas Básicas

- [ ] **Dashboard**: Verificar que los KPIs cargan correctamente.
- [ ] **Clientes**: Crear un nuevo cliente y verificar que aparece en la lista.
- [ ] **Clientes**: Editar un cliente existente y guardar cambios.
- [ ] **Pagos**: Registrar un pago para un cliente y verificar actualización de estado.
- [ ] **Exportación**: Probar el botón "Exportar CSV" en Contabilidad.
- [ ] **Rutinas**: Filtrar rutinas por nivel y verificar resultados.
- [ ] **Rutinas**: Crear una nueva rutina con múltiples ejercicios.
- [ ] **Responsive**: Verificar visualización en móvil (menú inferior) y desktop (sidebar).

## Migración a Backend Real (Visero)

El proyecto está diseñado con una arquitectura de servicios (`/services`) que facilita la migración.
Consulta `services/README.md` para instrucciones detalladas sobre cómo conectar con la API de Visero.

## Accesibilidad y Performance

- **Contraste**: Colores verificados para legibilidad en modo oscuro.
- **Semántica**: Uso correcto de etiquetas HTML5 (main, aside, nav, section).
- **ARIA**: Etiquetas aria-label en botones de iconos y elementos interactivos.
- **Fuentes**: Uso de `next/font` para optimización de carga (Geist Sans).
- **Imágenes**: No se usan imágenes pesadas, todo es vectorial o CSS.
\`\`\`
