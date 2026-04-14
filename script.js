let lista = [];

function adicionarTarefa() {
    let tarefaInput = document.getElementById('tarefaInput');
    lista.push(tarefaInput.value);
    tarefaInput.value = '';
}

function limparTarefas() {
    lista = [];
    document.getElementById('listaTarefas').innerHTML = '';
}

function exibirTarefas() {
    let listaTarefas = document.getElementById('listaTarefas');
    listaTarefas.innerHTML = '';
    for (let i = 0; i < lista.length; i++) {
        let li = document.createElement('li');
        li.textContent = lista[i];
        listaTarefas.appendChild(li);
    }
}