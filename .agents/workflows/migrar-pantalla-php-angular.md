---
description: Pipeline y estándar para migrar pantallas o reportes de PHP a Angular usando stack de Lovable (PrimeNG, Signals).
---

# Workflow: Migración de Pantallas de PHP a Angular

Este documento sirve como **guía y plantilla** para el agente cuando deba migrar una pantalla o reporte existente en PHP hacia el nuevo stack de Angular. Está basado en las implementaciones de referencia como `ZLO0013P` y `ZLO0058P`.

## Fase 1: Análisis de Requerimientos y Definición de Datos
1. **Identificar la Fuente de Datos**:
   - Lee el archivo `[Pantalla]_Frontend_Specs.md` si existe (ej., en `zlo0058p`). Este define propiedades clave como mapeo de orden `order` para el backend (1=Estilo, 4=Precio, etc) y payload de búsqueda.
   - Si no existe el spec markdown, inspecciona el archivo PHP (ej. `[Pantalla].php`) para analizar qué tabla o query se ejecuta y deducir las columnas resultantes.
2. **Definir Modelos (`src/app/models/`)**:
   - Analiza el Payload de búsqueda (ej. paginación Server-Side, o filtros estilo `FilterPayload`).
   - Define o ubica intefaces o clases que modelen cada fila que devuelve el backend.

## Fase 2: Creación del Servicio de Angular
1. **Archivo `[pantalla].service.ts`**:
   - Ubica este archivo en la misma raíz de la vista (ej. `src/app/[CODIGO]/[pantalla]/[pantalla].service.ts`).
   - Implementa solicitudes HTTP `get()` o `post()` en base a la paginación a emplear (Server Side con DataTables wrap o fetch estándar de Angular).

## Fase 3: Construcción de Componentes UI
Todo modulo o reporte debe dividirse en carpetas como:
- `index/`: Contiene el listado principal (`.ts`, `.html`, `.css`).
- `filter/`: Para paneles de búsqueda avanzada si aplica.
- `modal-[nombre]/`: Componentes UI para información a detalle activada por eventos click.

### 3.1 Template `.ts` (`[pantalla].ts`)
**Estándares requeridos:**
- **Inyección de Dependencias:** Usar la función `inject()` para servicios y herramientas (no mediante constructor, ex.: `protected readonly mifuncionService = inject(MiFuncionService);`).
- **Estado (State):** Usar **Signals** obligatoriamente para manejo del estado reactivo, por ejemplo:
  ```typescript
  protected readonly dataSource = signal<any[]>([]);
  protected readonly modalData = signal<Modelo>({} as Modelo);
  protected readonly modalVisible = signal(false);
  protected readonly breadcrumbItems = signal<Breadcrumbs[]>([{ label: 'ZAI' }, { label: '...' }]);
  ```
- **Change Detection**: Configurar el decorador `@Component` con `changeDetection: ChangeDetectionStrategy.OnPush`.
- **Columnas**: Crear un array de tipo `Columns[]` para alimentar a `<p-table>` y permitir "Mostrar/Ocultar" mediante un multiselect.
- **Importaciones PrimeNG Standalone**: No olvidar incluir `TableModule`, `Button`, `BreadcrumbModule`, `Card`, etc en la metada de `@Component({ imports: [...] })`.

### 3.2 View HTML (`[pantalla].html`)
Debe apegarse al formato visual de módulos Lovable:
- Contenedor principal: `<p-card>`.
- Cabeceras: `<p-breadcrumb [model]="breadcrumbItems()">`.
- Tabla: Usar `<p-table>` de PrimeNG con `stripedRows` y `scrollable="true"`. Considerar `pFrozenColumn` para la primeras 2 o 3 columnas descriptivas (ej. `MARCA`, `ESTILO`).
- Filtros Globales en Caption (`<ng-template pTemplate="caption">`):
  - Incorporar selector de columnas (`p-multiselect`).
  - Incorporar el componente custom de exportar a Excel (`<app-export-excel [data]="dataExcel()">`).
  - Incorporar campos de búsqueda rápidos `<p-iconfield>`.
- Pipes de Formato: Para columnas numéricas o valores, envolverlos en pipelines preexistentes como `| formatNumberTable`.

## Fase 4: Interactividad y Modales
- Separar cada "modal" en su propio sub-componente genérico (ej. *modal-image*, *modal-ventas*).
- Emitir la visibilidad con Signals (`modalVisible.set(true)`).
- Limpiar los datos cuando se oculta para no reciclar datos de la iteración previa en modals.

## Fase 5: Rutas y Navegación
Una vez que el componente principal (Index) ha sido codificado, debe conectarse a la infraestructura de la aplicación:
1. **Archivo `src/app/app.routes.ts`**:
   - Registrar la nueva pantalla bajo el módulo y ruta correspondiente utilizando `loadComponent` (lazy loading) y en conjunto con un `caseInsensitiveMatcher`.
2. **Archivo `src/app/layout/layout.service.ts`**:
   - Localizar el array `codigosRouterLink` (cerca de la línea 46) y agregar el identificador del reporte (ej. `'ZLO0001P'`) a la lista. Esto permite que el menú lateral resuelva la pantalla en el enrutador local de Angular y prevenga recargas completas.

### Cuál será la Respuesta como Agente
Al recibir de mandato una solicitud "Migrar [pantalla_php] a angular utilizando el template", yo revisaré este documento y:
1. Buscaré y analizaré la fuente PHP y Specs MD.
2. Haré la estructura de carpetas (index, filter, modales).
3. Escribiré Servicios, Modelos y Controladores visuales.
4. Escribiré HTML y TS con control flows `@if `@for y uso estricto de `Signals()` y `ChangeDetectionStrategy.OnPush`.
5. Registraré el componente como una ruta nueva en `app.routes.ts` y lo habilitaré en el menú de `layout.service.ts`.
6. Presentaré los artefactos listos o confirmaré su completitud.