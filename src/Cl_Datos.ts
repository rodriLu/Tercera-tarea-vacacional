import Cl_Grupos  from "./Cl_Grupos.js";

export default class Cl_Datos {
    private acDatos: number = 0;
    private cntD: number = 0;
    private mayPromedio: number = 0;

constructor () {}
 
    procesarGrupos (g: Cl_Grupos) {
        g.dato3 = g.dato1 + g.dato2;
      this.acDatos = g.dato3;
       this.cntD = 2;
        if (g.dato3 > this.mayPromedio) {
        this.mayPromedio = g.dato3;
    }

 }
    promGrupDatos() {
             return  this.acDatos / this.cntD;
}
    calcularMayorPromedio() {
        return this.mayPromedio;
    }
}