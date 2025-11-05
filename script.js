const form = document.getElementById("form-contato");
const msgSucesso = document.getElementById("mensagem-sucesso");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  msgSucesso.textContent = "Mensagem enviada com sucesso! Obrigado pelo contato.";
  form.reset();
});
