import { Cliente } from "./Cliente";
import { Produto } from "./Produto";

export class Venda{
    constructor(
        public codigo: number,
        public data: number,
        public cliente: Cliente,
        public produtos: Produto []
    ) {}

    calcularTotal(): number{
        return this.produtos.reduce((total, produto)=> total + produto.valor, 0);
    }

}