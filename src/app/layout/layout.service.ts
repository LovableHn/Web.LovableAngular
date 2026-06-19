import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { ApiModulo } from '../../models/layout/layout-models';
import { MenuItem } from 'primeng/api';
import { BaseService } from '../../core/services/base.service';

@Injectable({
  providedIn: 'root'
})
export class LayoutService extends BaseService {

  private readonly drawerOpened = signal(true);
  private readonly menuItems = signal<MenuItem[]>([]);

  // Mapa estático de códigos de opciones a sus rutas de Angular correspondientes.
  // Esto soluciona inconsistencias estructurales o de nomenclatura entre la base de datos y las rutas Angular creadas.
  private readonly routeMap: Record<string, string[]> = {
    // ZFA
    'ZLO0001P': ['/ZFA/CONSULTAS/consulta-de-ventas-resumida'],
    'ZLO0003P': ['/ZFA/CONSULTAS/comp-ventas-x-marca-rango-meses-pais-tienda'],
    'ZLO0006P': ['/ZFA/CONSULTAS/ventas-comparativos-marca-pais-puntos-de-venta'],
    'ZLO0007P': ['/ZFA/CONSULTAS/consulta-de-ventas-por-vendedor'],
    'ZLO0020P': ['/ZFA/CONSULTAS/consulta-de-ventas-resumida-paises'],
    'ZLO0036P': ['/ZFA/CONSULTAS/comp-ventas-x-rango-de-fechas'],
    'ZLO0039P': ['/ZFA/CONSULTAS/comp-ventas-x-tienda-en-unidades'],
    'ZLO0040P': ['/ZFA/CONSULTAS/comp-ventas-x-genero-en-unidades'],
    'ZLO0054P': ['/ZFA/CONSULTAS/ventas-fabrica'],
    'ZLO0024P': ['/ZFA/vta-por-clasificacion/paises'],
    'ZLO0025P': ['/ZFA/vta-por-clasificacion/fabrica'],
    'ZLO0026P': ['/ZFA/vta-por-clasificacion/tiendas'],

    // ZAI
    'ZLO0013P': ['/ZAI/CONSULTAS/planeacion-agregada'],
    'ZLO0058P': ['/ZAI/CONSULTAS/analisis-de-vista-precio-lempiras-vs-dolares'],
    'ZLO0063P': ['/ZAI/CONSULTAS/ventas-por-estilo'],

    // ZPT
    'ZLO0012P': ['/ZPT/analisis-movimiento-estilos/fabrica-tiendas'],
    'ZLO0002P': ['/ZPT/inventarios/fabrica-tiendas'],
    'ZLO0014P': ['/ZPT/analisis-rotacion-inventario/fabrica-tiendas'],
    'ZLO0009P': ['/ZPT/inventario-por-clasificacion/paises'],
    'ZLO0010P': ['/ZPT/inventario-por-clasificacion/fabricas'],
    'ZLO0023P': ['/ZPT/inventario-por-clasificacion/tiendas'],
    'ZLO0005P': ['/ZPT/meses-de-inventario/tiendas-6m'],
    'ZLO0008P': ['/ZPT/meses-de-inventario/por-linea-fabrica-tienda-6m'],
    'ZLO0028P': ['/ZPT/meses-de-inventario/tienda-historico'],
    'ZLO0029P': ['/ZPT/meses-de-inventario/por-linea-fabrica-tienda-historico'],
    'ZLO0067P': ['/ZPT/meses-de-inventario/historico-por-tiendas'],

    // ZDD
    'ZLO0015P': ['/ZDD/entregas/subir'],
    'ZLO0016P': ['/ZDD/entregas/consultar'],
    'ZLO0018P': ['/ZDD/entregas/revisiones'],
    'ZLO0032P': ['/ZDD/documentos/requisiciones'],
    'ZLO0033P': ['/ZDD/documentos/facturas'],

    // ZPL
    'ZLO0017P': ['/ZPL/estadistica/metrica-paises'],
    'ZLO0019P': ['/ZPL/estadistica/metrica-tiendas'],

    // ENC
    'ZLO0021P': ['/ENC/pedidos-web/pedidos-nuevos'],
    'ZLO0022P': ['/ENC/pedidos-web/reactivacion-o-inscripcion'],
    'ZLO0037P': ['/ENC/pedidos-web/confirmacion-de-pago'],
    'ZLO0030P': ['/ENC/cliente-web/registro'],
    'ZLO0031P': ['/ENC/cliente-web/cancelacion'],

    // TBL
    'ZLO0034P': ['/TBL/tareas/casos-asignados'],
    'ZLO0035P': ['/TBL/tareas/cronograma'],
    'ZLO0064P': ['/TBL/tareas/planeacion'],

    // CPC
    'ZLO0038P': ['/CPC/consultas/saldos-de-cuentas-por-cobrar'],

    // LVR
    'ZLO0041P': ['/LVR/radio/revision'],
    'ZLO0042P': ['/LVR/radio/informe'],
    'ZLO0043P': ['/LVR/radio/control'],
    'ZLO0044P': ['/LVR/radio/musica'],
    'ZLO0045P': ['/LVR/directorio-telefonico/lista'],
    'ZLO0046P': ['/LVR/directorio-telefonico/control'],
    'ZLO0057P': ['/LVR/reportes/descarga-excel-pedidos-web'],

    // MRP
    'ZLO0047P': ['/MRP/consultas/trazabilidad-de-ordenes'],
    'ZLO0048P': ['/MRP/consultas/explosion-de-materiales'],

    // MRC
    'ZLO0049P': ['/MRC/consumo/cierre-de-mes'],
    'ZLO0050P': ['/MRC/consumo/generacion-de-ordenes-de-produccion'],
    'ZLO0052P': ['/MRC/consumo/captura-de-consumo-de-impresiones'],
    'ZLO0053P': ['/MRC/consumo/reporte'],
    'ZLO0055P': ['/MRC/consumo/correo-de-notificaciones-de-orden'],
    'ZLO0056P': ['/MRC/consumo/consulta-de-ordenes'],
    'ZLO0059P': ['/MRC/consumo/portafolio-publicitario'],

    // SPF
    'ZLO0060P': ['/SPF/sincronizacion/productos'],
    'ZLO0061P': ['/SPF/sincronizacion/ordenes'],
    'ZLO0062P': ['/SPF/sincronizacion/clientes'],
    'ZLO0065P': ['/SPF/base-de-datos/clientes'],
    'ZLO0066P': ['/SPF/base-de-datos/ordenes']
  };

  constructor(http: HttpClient) {
    super(http, 'layout');
    this.loadMenu();
  }

  getMenuItems() {
    return this.menuItems.asReadonly();
  }

  loadMenu(): void {
    super.get<ApiModulo>().pipe(
      map(response => {
        if (!response.success || !response.data) {
          console.warn('API response indicates failure or missing data');
          return [];
        }
        return this.transformApiDataToMenuItems(response.data);
      }),
      catchError(error => {
        console.error('Error loading menu from API:', error);
        return of([]);
      })
    ).subscribe({
      next: (items) => this.menuItems.set(items)
    });
  }

  private normalizePath(str: string): string {
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+|\/+/g, '-')
      .toUpperCase();
  }

  private transformApiDataToMenuItems(apiData: ApiModulo[]): MenuItem[] {
    console.log('--- RUTAS PREESTABLECIDAS (routeMap) ---', this.routeMap);

    // Iconos disponibles para asignar automáticamente (usando PrimeIcons)
    const availableIcons = [
      'pi pi-chart-line',
      'pi pi-building',
      'pi pi-file',
      'pi pi-box',
      'pi pi-chart-bar',
      'pi pi-file-edit',
      'pi pi-folder',
      'pi pi-th-large',
      'pi pi-chart-pie',
      'pi pi-cog'
    ];

    const mappedData = apiData.map((modulo, index) => {
      const items: MenuItem[] = modulo.SUBMODULOS.map(submodulo => {
        if (submodulo.Opciones && submodulo.Opciones.length > 0) {
          const submoduloDescripcion = this.normalizePath(submodulo.Descripcion);
          return {
            label: submodulo.Descripcion,
            items: submodulo.Opciones.map(opcion => {
              const descripcion = this.normalizePath(opcion.Descripcion);

              // Intentar resolver desde el mapa de rutas estáticas, sino usar el fallback dinámico normalizado
              const link = this.routeMap[opcion.Codigo] || [`/${modulo.ABRMOD}/${submoduloDescripcion}/${descripcion}`];


              const menuItem: MenuItem = {
                label: opcion.Descripcion,
                routerLink: link
              };

              return menuItem;
            })
          };
        } else {
          return {
            label: submodulo.Descripcion
          };
        }
      });

      // Asignar icono automáticamente basado en el índice del módulo
      const iconIndex = index % availableIcons.length;

      return {
        label: modulo.DESCRP,
        icon: availableIcons[iconIndex],
        items: items.length > 0 ? items : undefined
      };
    });

    console.log('--- RUTAS FINALES GENERADAS PARA EL LAYOUT ---', mappedData);
    return mappedData;
  }

  getDrawerOpened() {
    return this.drawerOpened.asReadonly();
  }

  toggleDrawer(): void {
    this.drawerOpened.update(value => !value);
  }

  setDrawerOpened(opened: boolean): void {
    this.drawerOpened.set(opened);
  }
}
