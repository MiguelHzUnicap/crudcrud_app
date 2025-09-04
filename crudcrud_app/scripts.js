const API_URL = "https://crudcrud.com/api/YOUR_CRUDCRUD_API/clientes";

const form = document.getElementById("client-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const clientList = document.getElementById("client-list");

// Função para carregar clientes
async function fetchClients() {
  clientList.innerHTML = "";
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    data.forEach(client => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${client.name}</strong> - ${client.email}
        <button onclick="deleteClient('${client._id}')">Excluir</button>
      `;
      clientList.appendChild(li);
    });
  } catch (error) {
    console.error("Erro ao buscar clientes:", error);
  }
}

// Função para cadastrar cliente
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newClient = {
    name: nameInput.value,
    email: emailInput.value
  };

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(newClient)
    });

    nameInput.value = "";
    emailInput.value = "";
    fetchClients();
  } catch (error) {
    console.error("Erro ao cadastrar cliente:", error);
  }
});

// Função para excluir cliente
async function deleteClient(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });
    fetchClients();
  } catch (error) {
    console.error("Erro ao excluir cliente:", error);
  }
}

// Carrega clientes ao iniciar
fetchClients();