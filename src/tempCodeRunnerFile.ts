import { Endereco } from "./Endereco";
import { Telefone } from "./Telefone";
import { Cliente } from "./Cliente";
import { Produto } from "./Produto";
import { Venda } from "./Venda";

const endereco = new Endereco("Rua X",456,"Guarapuava","PR");

const telefone1 = new Telefone("41",66778899,"celular");

const cliente = new Cliente("Jorge",12345678990,19990515,"Masculino",endereco,[telefone1]);

const produto1 = new Produto(11,"celular",1500);
const produto2 = new Produto(15,"carregador",59);

const venda = new Venda(11, Date.now(), cliente,[produto1,produto2]);

console.log("Total:",venda.calcularTotal());
