export default class Cl_Datos {
    acDatos = 0;
    cntD = 0;
    mayPromedio = 0;
    constructor() { }
    procesarGrupos(g) {
       g.dato3 = g.obtenerPromedio;
        if (g.dato3 > this.mayPromedio) { 
           this.mayPromedio = g.obtenerPromedio; 
    }
    }
    calcularMayorPromedio() {
        return this.mayPromedio;
    }
}
//# sourceMappingURL=Cl_Datos.js.map