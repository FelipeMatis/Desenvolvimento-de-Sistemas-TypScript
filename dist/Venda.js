"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Venda = void 0;
class Venda {
    constructor(codigo, data, cliente, produtos) {
        this.codigo = codigo;
        this.data = data;
        this.cliente = cliente;
        this.produtos = produtos;
    }
    calcularTotal() {
        return this.produtos.reduce((total, produto) => total + produto.valor, 0);
    }
}
exports.Venda = Venda;
