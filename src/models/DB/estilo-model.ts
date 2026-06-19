export interface ExtraField {
    data: any;
    nombre: string;
}

export class Estilo {
    estilo?: string;
    marca?: string;
    color?: string;
    talla?: string;
    extras?: ExtraField[];

    constructor(
        estilo?: string,
        marca?: string,
        color?: string,
        talla?: string,
        extras?: ExtraField[]
    ) {
        this.estilo = estilo;
        this.marca = marca;
        this.color = color;
        this.talla = talla;
        this.extras = extras;

        // Agregar los extras como propiedades dinámicas
        if (extras && extras.length > 0) {
            extras.forEach(extra => {
                if (extra.nombre && extra.data !== undefined) {
                    (this as any)[extra.nombre] = extra.data;
                }
            });
        }
    }
}