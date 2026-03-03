let contadorTarefas = 0;

function adicionarTarefa() {
  const input = document.getElementById("inputTarefa");
  const texto = input.value.trim();

  if (!texto) {
    alert("Digite uma tarefa antes de adicionar!");
    return;
  }

  const lista = document.getElementById("lista");
  const item = document.createElement("li");

  item.innerHTML = `
    <span class="textoTarefa">${texto}</span>
    <div>
      <button type="button" onclick="concluirTarefa(this)">✔ Concluir</button>
      <button type="button" onclick="removerTarefa(this)">✖ Remover</button>
    </div>
  `;

  lista.appendChild(item);

  input.value = "";
  input.focus();

  contadorTarefas += 1;
  atualizarContador();
}

function removerTarefa(botao) {
  const item = botao.parentElement.parentElement;
  item.remove();

  contadorTarefas -= 1;
  atualizarContador();
}

function concluirTarefa(botao) {
  const item = botao.parentElement.parentElement;
  const span = item.querySelector(".textoTarefa");
  span.classList.toggle("concluida");
}

function atualizarContador() {
  const el = document.getElementById("contadorTexto");

  if (contadorTarefas === 0) el.innerHTML = "Nenhuma tarefa adicionada.";
  else if (contadorTarefas === 1) el.innerHTML = "1 tarefa na lista.";
  else el.innerHTML = `${contadorTarefas} tarefas na lista.`;
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("inputTarefa");
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") adicionarTarefa();
  });
});
