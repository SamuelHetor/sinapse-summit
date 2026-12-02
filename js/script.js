const form = document.getElementById("form");
const mensagem = document.getElementById("mensagem");

function mostrar(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();

  // 1. Campos preenchidos
  if (nome === "" || email === "") {
    mostrar("Preencha o nome e o e-mail.", "erro");
    return;
  }

  // 2. Formato do e-mail
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    mostrar("Digite um e-mail válido.", "erro");
    return;
  }

  // 3. E-mail repetido
  const inscritos = JSON.parse(localStorage.getItem("inscritos")) || [];
  if (inscritos.some(function (i) { return i.email === email; })) {
    mostrar("Este e-mail já está cadastrado.", "erro");
    return;
  }

  // 4. Salvar em JSON no localStorage
  inscritos.push({ nome: nome, email: email });
  localStorage.setItem("inscritos", JSON.stringify(inscritos));

  // 5. Confirmação
  mostrar("Cadastro realizado com sucesso!", "ok");
  form.reset();
});
