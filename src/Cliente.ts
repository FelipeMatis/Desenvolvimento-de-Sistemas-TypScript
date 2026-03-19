import { Endereco } from "./Endereco";
import { Telefone } from "./Telefone";

export class Cliente{
    constructor(
        public nome: string,
        public cpf: number,
        public data_nascimento: number,
        public sexo: string,
        public endereco: Endereco,
        public telefones: Telefone []
    ) {}
}