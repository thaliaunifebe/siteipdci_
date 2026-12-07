

const usuariosPermitidos = {
  "user1ipdci@gmail.com": {
    senha: "123456",
    nome: "User 1",
    texto: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  "user2ipdci@gmail.com": {
    senha: "123456",
    nome: "User 2",
    texto: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  }
};

const form = document.getElementById("form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const senha = document.getElementById("senha").value;
    const usuario = usuariosPermitidos[email];

    if (usuario && usuario.senha === senha) {
      sessionStorage.setItem("logado", email);
      sessionStorage.setItem("nome", usuario.nome);
      sessionStorage.setItem("texto", usuario.texto);
      window.location.href = "paginauser.html";
    } else {
      document.getElementById("mensagem").textContent = "E-mail ou senha incorretos.";
    }
  });
}