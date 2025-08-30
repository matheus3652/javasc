console.log("hello, world!");
alert("bem vindo ao meu portifolio");
let form = document.getElementById(contact-form);
form.addEventListener("submit", enviarFormulario);
function enviarformulario(event){
    event.preventDefault();
    let nome = document.getElementById("input-nome").Value;
    console.log(nome);
    alert(nome+ "seu contato foi enviado com sucesso!")
}