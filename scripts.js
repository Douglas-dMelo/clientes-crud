// ================================
// URL da API (CrudCrud)
// ================================
const API_URL = "https://crudcrud.com/api/987a06719c8140b5a28ff3cf79d8bc7c/clientes";

// Seleciona a lista no HTML
const listaClientes = document.getElementById("listaClientes");

// ================================
// FUNÇÃO PARA CRIAR UM CLIENTE NA TELA
// ================================
function criarCliente(cliente) {
  const item = document.createElement("li");

  const botaoExcluir = document.createElement("button");
  botaoExcluir.textContent = "X";

  // Evento de excluir cliente (DELETE)
  botaoExcluir.addEventListener("click", () => {
    fetch(`${API_URL}/${cliente._id}`, {
      method: "DELETE"
    })
    .then(() => {
      item.remove();
    });
  });

  item.textContent = `${cliente.nome} - ${cliente.email} `;
  item.appendChild(botaoExcluir);

  listaClientes.appendChild(item);
}

// ================================
// LISTAR CLIENTES (GET)
// ================================
fetch(API_URL)
  .then(resposta => resposta.json())
  .then(clientes => {
    clientes.forEach(cliente => {
      criarCliente(cliente);
    });
  });

// ================================
// CADASTRAR CLIENTE (POST)
// ================================
document.getElementById("add").addEventListener("click", () => {

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  // Evita campos vazios
  if (nome.trim() === "" || email.trim() === "") {
    return;
  }

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      nome: nome,
      email: email
    })
  })
  .then(resposta => resposta.json())
  .then(cliente => {
    criarCliente(cliente);

    // Limpa os inputs
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
  });
});
