let idade = 16; 
let possuiConvite = false;
let acompanhadoPorResponsavel = true;
let idadeResponsavel = 30;

if (idade >= 18 || possuiConvite === true || (acompanhadoPorResponsavel === true && idadeResponsavel >= 18)) {
    console.log("A pessoa pode entrar na festa!");
} else {
    console.log("A pessoa NÃO pode entrar na festa.");
}
