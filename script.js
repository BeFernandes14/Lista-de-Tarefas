let tarefas = []

function adicionarTarefa() {
    const inputTarefa = document.getElementById("inputTarefa")
    let tarefa = inputTarefa.value.trim()

    const mensagem = document.getElementById("mensagem")

    if (tarefa == "") {
        let mensagemErro = "Digite uma tarefa para adicioná-la a sua lista!"
        mensagem.textContent = mensagemErro
        mensagem.style.color = "red"
    } else {
        let mensagemSucesso = "Tarefa adicionada com sucesso!"
        mensagem.textContent = mensagemSucesso
        mensagem.style.color = "green"
        tarefas.push(tarefa)
        renderizarTarefas()
    }

    inputTarefa.value = ""
}

function renderizarTarefas() {
    const listaTarefas = document.getElementById("listaTarefas")
    listaTarefas.innerHTML = ""

    
    for (let i = 0 ; i < tarefas.length; i++){
        let novaTarefa = document.createElement("li")
        novaTarefa.textContent = tarefas[i]
       
       let botaoRemover = document.createElement("button")
       botaoRemover.className = "remover"
       botaoRemover.textContent = "Remover"
       botaoRemover.style.marginLeft = "10px"
       botaoRemover.onclick = () => removerTarefa(i)

       let botaoEditar = document.createElement("button")
       botaoEditar.className = "editar"
       botaoEditar.textContent = "Editar"
       botaoEditar.style.marginLeft = "10px"
       botaoEditar.onclick = () => editarTarefa(i)
       
       novaTarefa.appendChild(botaoRemover)
       novaTarefa.appendChild(botaoEditar)
        listaTarefas.appendChild(novaTarefa)
    }
}
function removerTarefa(i){
    tarefas.splice(i,1)
    renderizarTarefas()
}
function editarTarefa(i){
    const novaTarefa = prompt("Edite a tarefa:", tarefas[i])    
    if (novaTarefa !== null) {
        tarefas[i] = novaTarefa
        renderizarTarefas()
    }
}
function limparLista() {
    tarefas = []
    renderizarTarefas()
    const mensagem = document.getElementById("mensagem")
    let mensagemLimpeza = "Todas as tarefas foram limpas!"
    mensagem.textContent = mensagemLimpeza
    mensagem.style.color = "black"
}