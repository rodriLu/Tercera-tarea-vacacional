export default class Cl_Grupos {
    _codigo = "";
    _dato1 = 0;
    _dato2 = 0;
    _dato3 = 0;

    constructor(c, d1, d2, d3) {
        this.codigo = c;
        this.dato1 = d1;
        this.dato2 = d2;
        this.dato3 = d3;
    }
    set codigo(c) {
        this._codigo = c;
    }
    get codigo() {
        return this._codigo;
    }

    set dato1(d1) {
        this._dato1 = +d1;
    }
    get dato1() {
        return this._dato1;
    }
    set dato2(d2) {
        this._dato2 = +d2;
    }
    get dato2() {
        return this._dato2;
    }
    set dato3(d3) {
        this._dato3 = +d3;
    }
    get dato3() {
        return this._dato3 = (this.dato1 + this.dato2) / 2;
    }
}
//# sourceMappingURL=Cl_Grupos.js.map