let lista = [];

function adicionaTarefa() {
    let tarefaInput = document.getElementById('tarefaInput');
    lista.push(tarefaInput.value);
    tarefaInput.value = '';
}

function listarTarefas() {
    let lista = [];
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

function main() {
    return (
        <div className="container mt-2 p-4 border rounded">
            <h1>Lista de Tarefas</h1>
            <input type="text" id="tarefaInput" placeholder="Digite a tarefa" className="form-control" />
                <button onclick="adicionarTarefa()" className="btn btn-primary m-2">Adicionar Tarefa</button>
                <ul id="listaTarefas" className="list-group"></ul>
                <button onclick="exibirTarefas()" className="btn btn-secondary m-2">Exibir Tarefas</button>
                <br></br>
                <button onclick="limparTarefas()" className="btn btn-danger m-2">Limpar Tarefas</button>
        </div>
    );  
}

function App(){
    return(
        <main />
    )
}
const root = ReactDOM.createRoot(document.getElementById('app'));
root.render(<App />);