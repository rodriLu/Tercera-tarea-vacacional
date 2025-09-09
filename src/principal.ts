import Cl_Grupos from "./Cl_Grupos.js";
import Cl_Datos from "./Cl_Datos.js";

let grupo1 = new Cl_Grupos ("A", 10, 5, 7.5);
let grupo2 = new Cl_Grupos ("B", 4, 8, 6);
let grupo3 = new Cl_Grupos ("C", 2, 6, 4);
let grupo4 = new Cl_Grupos ("D", 3, 9, 6);
let grupo5 = new Cl_Grupos ("E", 1, 5, 3);

let datos = new Cl_Datos ();

datos.procesarGrupos (grupo1);
datos.procesarGrupos (grupo2);
datos.procesarGrupos (grupo3);
datos.procesarGrupos (grupo4);
datos.procesarGrupos (grupo5);


alert ("El grupo " + grupo1.codigo + " tiene un promedio de " + grupo1.dato3 + 
    "\nEl grupo " + grupo2.codigo + " tiene un promedio de " + grupo2.dato3 +
    "\nEl grupo " + grupo3.codigo + " tiene un promedio de " + grupo3.dato3 +
    "\nEl grupo " + grupo4.codigo + " tiene un promedio de " + grupo4.dato3 +
    "\nEl grupo " + grupo5.codigo + " tiene un promedio de " + grupo5.dato3);

let salida : HTMLElement | null = document.getElementById("salida");
if (salida != null) {
  salida.innerHTML = "El grupo " + grupo1.codigo + " tiene un promedio de " + grupo1.dato3 +
        "<br>El grupo " + grupo2.codigo + " tiene un promedio de " + grupo2.dato3 +
        "<br>El grupo " + grupo3.codigo + " tiene un promedio de " + grupo3.dato3 +
        "<br>El grupo " + grupo4.codigo + " tiene un promedio de " + grupo4.dato3 +
        "<br>El grupo " + grupo5.codigo + " tiene un promedio de " + grupo5.dato3;
}
else {
    alert("Error en la salida");
}