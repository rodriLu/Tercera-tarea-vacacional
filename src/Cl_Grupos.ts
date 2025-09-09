export default class Cl_Grupos {
    private _codigo: string = "";
    private _dato1: number = 0;
    private _dato2: number = 0;
    private _dato3: number = 0;

        constructor(c: string, d1:number, d2: number, d3: number) {
            this.codigo = c;
            this.dato1 = d1;
            this.dato2 = d2;
            this.dato3 = d3;
        }

set codigo(c: string) {
    this._codigo = c;
}
get codigo(): string {
    return this._codigo;
}
set dato1(d1: number) {
    this._dato1 = d1;
}
get dato1(): number {
    return this._dato1;
}
set dato2(d2: number) {
    this._dato2 = d2;
}
get dato2(): number {
    return this._dato2;
}
set dato3(d3: number) {
    this._dato3 = d3;
}
get dato3(): number {
    return this._dato3= (this.dato1 + this.dato2) / 2;

}
}