const formulario = document.querySelector("#formulario-inscricao");

const campoTelefone = document.querySelector("#telefone");
const erroTelefone = document.querySelector("#erro-telefone");

const campoEmail = document.querySelector("#email");
const erroEmail = document.querySelector("#erro-email");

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

let telefoneFoiTocado = false;
let emailFoiTocado = false;
let formularioFoiEnviado = false;

function validarTelefone(){
  const telefone = campoTelefone.value.trim();
  const digitos = telefone.replace(/\D/g, "");
  const ddd = digitos.slice(0, 2);
  const temLetras = /[A-Za-zÀ-ÿ]/.test(telefone);
  let mensagem = "";

  if(telefone === ""){
    mensagem = "Informe seu telefone com DDD.";
  }
  else if(temLetras){
    mensagem = "O telefone não pode conter letras.";
  }
  else if(![10, 11].includes(digitos.length)){
    mensagem = "Informe DDD e número com 10 ou 11 dígitos.";
  }
  else if(!dddsValidos.has(ddd)){
    mensagem = "Informe um DDD válido.";
  }

  erroTelefone.textContent = mensagem;
  erroTelefone.hidden = mensagem === "";
  campoTelefone.setAttribute("aria-invalid", String(mensagem !== ""));
  return mensagem === "";
}

function validarEmail(){
  const email = campoEmail.value.trim();
  const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  let mensagem = "";

  if(email === ""){
    mensagem = "Informe seu e-mail.";
  }
  else if(!formatoValido){
    mensagem = "Informe um e-mail válido, com @ e domínio.";
  }

  erroEmail.textContent = mensagem;
  erroEmail.hidden = mensagem === "";
  campoEmail.setAttribute("aria-invalid", String(mensagem !== ""));
  return mensagem === "";
}

campoTelefone.addEventListener("blur", () => {
  telefoneFoiTocado = true;
  validarTelefone();
});

campoTelefone.addEventListener("input", () => {
  if(telefoneFoiTocado || formularioFoiEnviado) validarTelefone();
});

campoEmail.addEventListener("blur", () => {
  emailFoiTocado = true;
  validarEmail();
});

campoEmail.addEventListener("input", () => {
  if(emailFoiTocado || formularioFoiEnviado) validarEmail();
});

formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  formularioFoiEnviado = true;
  telefoneFoiTocado = true;
  emailFoiTocado = true;
  validarTelefone();
  validarEmail();
});

formulario.addEventListener("reset", () => {
  telefoneFoiTocado = false;
  emailFoiTocado = false;
  formularioFoiEnviado = false;
  erroTelefone.textContent = "";
  erroTelefone.hidden = true;
  campoTelefone.removeAttribute("aria-invalid");
  erroEmail.textContent = "";
  erroEmail.hidden = true;
  campoEmail.removeAttribute("aria-invalid");
});