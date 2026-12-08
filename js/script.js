const formulario = document.querySelector("#formulario-inscricao");
const mensagemSucesso = document.querySelector("#mensagem-sucesso");

const campoNome = document.querySelector("#nome-completo");
const campoNascimento = document.querySelector("#data-nascimento");
const campoCpf = document.querySelector("#cpf");
const campoSexo = document.querySelector("#sexo");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoTermos = document.querySelector("#aceite-termos");

const dddsValidos = new Set([
  "11", "12", "13", "14", "15", "16", "17", "18", "19",
  "21", "22", "24", "27", "28",
  "31", "32", "33", "34", "35", "37", "38",
  "41", "42", "43", "44", "45", "46", "47", "48", "49",
  "51", "53", "54", "55",
  "61", "62", "63", "64", "65", "66", "67", "68", "69",
  "71", "73", "74", "75", "77", "79",
  "81", "82", "83", "84", "85", "86", "87", "88", "89",
  "91", "92", "93", "94", "95", "96", "97", "98", "99",
]);

const IDADE_MINIMA = 14;
const IDADE_MAXIMA = 120;

/* Máscaras */

function aplicarMascaraCpf(valor){
  const digitos = valor.replace(/\D/g, "").slice(0, 11);
  return digitos
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2");
}

function aplicarMascaraTelefone(valor){
  const digitos = valor.replace(/\D/g, "").slice(0, 11);
  if(digitos.length <= 2) return digitos.replace(/^(\d{1,2})/, "($1");
  if(digitos.length <= 6) return digitos.replace(/^(\d{2})(\d+)/, "($1) $2");
  if(digitos.length <= 10) return digitos.replace(/^(\d{2})(\d{4})(\d+)/, "($1) $2-$3");
  return digitos.replace(/^(\d{2})(\d{5})(\d+)/, "($1) $2-$3");
}

/* Regras de validação: cada uma devolve a mensagem de erro ou "" */

function validarNome(){
  const nome = campoNome.value.trim().replace(/\s+/g, " ");
  if(nome === "") return "Informe seu nome completo.";
  if(!/^[A-Za-zÀ-ÿ' -]+$/.test(nome)) return "O nome deve conter apenas letras.";
  const partes = nome.split(" ").filter((parte) => parte.length > 0);
  if(partes.length < 2 || partes.some((parte) => parte.length < 2)){
    return "Informe nome e sobrenome.";
  }
  return "";
}

function validarNascimento(){
  const valor = campoNascimento.value;
  if(valor === "") return "Informe sua data de nascimento.";

  const [ano, mes, dia] = valor.split("-").map(Number);
  const nascimento = new Date(ano, mes - 1, dia);
  const hoje = new Date();
  if(Number.isNaN(nascimento.getTime()) || nascimento > hoje){
    return "Informe uma data de nascimento válida.";
  }

  let idade = hoje.getFullYear() - ano;
  const aindaNaoFezAniversario =
    hoje.getMonth() < mes - 1 || (hoje.getMonth() === mes - 1 && hoje.getDate() < dia);
  if(aindaNaoFezAniversario) idade--;

  if(idade > IDADE_MAXIMA) return "Informe uma data de nascimento válida.";
  if(idade < IDADE_MINIMA) return `É preciso ter pelo menos ${IDADE_MINIMA} anos.`;
  return "";
}

function cpfEhValido(digitos){
  if(digitos.length !== 11 || /^(\d)\1{10}$/.test(digitos)) return false;

  const calcularDigito = (quantidade) => {
    let soma = 0;
    for(let i = 0; i < quantidade; i++){
      soma += Number(digitos[i]) * (quantidade + 1 - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  return calcularDigito(9) === Number(digitos[9]) && calcularDigito(10) === Number(digitos[10]);
}

function validarCpf(){
  const digitos = campoCpf.value.replace(/\D/g, "");
  if(digitos === "") return "Informe seu CPF.";
  if(digitos.length !== 11) return "O CPF deve ter 11 dígitos.";
  if(!cpfEhValido(digitos)) return "Informe um CPF válido.";
  return "";
}

function validarSexo(){
  return campoSexo.value === "" ? "Selecione uma opção." : "";
}

function validarEmail(){
  const email = campoEmail.value.trim();
  if(email === "") return "Informe seu e-mail.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "Insira um e-mail válido.";
  return "";
}

function validarTelefone(){
  const telefone = campoTelefone.value.trim();
  const digitos = telefone.replace(/\D/g, "");
  if(telefone === "") return "Informe seu telefone com DDD.";
  if(![10, 11].includes(digitos.length)) return "Insira um número de telefone válido.";
  if(!dddsValidos.has(digitos.slice(0, 2))) return "Informe um DDD válido.";
  if(digitos.length === 11 && digitos[2] !== "9") return "Celular deve começar com 9 após o DDD.";
  return "";
}

function validarTermos(){
  return campoTermos.checked ? "" : "Você precisa aceitar os termos para continuar.";
}

/* Ligação entre campos, regras e mensagens */

const campos = [
  { elemento: campoNome, validar: validarNome },
  { elemento: campoNascimento, validar: validarNascimento },
  { elemento: campoCpf, validar: validarCpf, mascara: aplicarMascaraCpf },
  { elemento: campoSexo, validar: validarSexo },
  { elemento: campoEmail, validar: validarEmail },
  { elemento: campoTelefone, validar: validarTelefone, mascara: aplicarMascaraTelefone },
  { elemento: campoTermos, validar: validarTermos },
];

let formularioFoiEnviado = false;

function mostrarErro(campo, mensagem){
  const erro = document.querySelector(`#${campo.elemento.getAttribute("aria-describedby")}`);
  erro.textContent = mensagem;
  erro.hidden = mensagem === "";
  campo.elemento.setAttribute("aria-invalid", String(mensagem !== ""));
}

function limparErro(campo){
  const erro = document.querySelector(`#${campo.elemento.getAttribute("aria-describedby")}`);
  erro.textContent = "";
  erro.hidden = true;
  campo.elemento.removeAttribute("aria-invalid");
}

function validarCampo(campo){
  const mensagem = campo.validar();
  mostrarErro(campo, mensagem);
  return mensagem === "";
}

campos.forEach((campo) => {
  campo.foiTocado = false;
  const ehEscolha = campo.elemento.matches("select, [type='checkbox']");

  campo.elemento.addEventListener(ehEscolha ? "change" : "blur", () => {
    campo.foiTocado = true;
    validarCampo(campo);
  });

  campo.elemento.addEventListener("input", () => {
    if(campo.mascara){
      campo.elemento.value = campo.mascara(campo.elemento.value);
    }
    if(campo.foiTocado || formularioFoiEnviado) validarCampo(campo);
  });
});

formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  formularioFoiEnviado = true;
  mensagemSucesso.hidden = true;

  const invalidos = campos.filter((campo) => {
    campo.foiTocado = true;
    return !validarCampo(campo);
  });

  if(invalidos.length > 0){
    invalidos[0].elemento.focus();
    return;
  }

  const primeiroNome = campoNome.value.trim().split(/\s+/)[0];
  formulario.reset();
  mensagemSucesso.textContent = `Inscrição realizada com sucesso, ${primeiroNome}! Em breve você receberá mais informações por e-mail.`;
  mensagemSucesso.hidden = false;
});

formulario.addEventListener("reset", () => {
  formularioFoiEnviado = false;
  campos.forEach((campo) => {
    campo.foiTocado = false;
    limparErro(campo);
  });
  mensagemSucesso.hidden = true;
});
