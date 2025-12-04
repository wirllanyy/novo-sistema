const prompt = require("prompt-sync")()

function Menu(){
    let acao = (prompt(" \n 1 • Registrar aulas \n 2 • Consultar agenda \n 3 • Consultar pagamentos \n 4 • Sair \n Qual ação você deseja? \n "))
    if(acao === 1){
    registrarAulas()
    } else if(acao===2 || acao===3 || acao===4 ){
       agenda()
    }

}

function registrarAulas(){
     let aluno = {}
  for(let i = 0; i >= 0 ; i++){
   aluno.nome = prompt("Nome do aluno(a): "),
   aluno.conteudo = prompt("Conteúdo ministrado: "),
   aluno.data = prompt("Data: "),
   aluno.preço = prompt("Valor cobrado: "),
   aluno.statusDePagamento = prompt("Status de pagamento: ")
    let sair = (prompt("Digite 'sair' para parar de registrar: "))
    if(sair === "sair"){
        break;
    }
 }
 console.log(aluno)
}




function consultarPagamentos(){
    let acao2 = (prompt(" 1 • Registrar recebimento \n 2 • registrar/consultar pendencia \n Que ação você deseja executar? "))
    let recebimento = {}
    for(let i = 0; i >= 0 ; i++){
        recebimento.aluno = prompt("Nome do aluno(a): "),
        recebimento.preço = prompt("Valor cobrado: "),
        recebimento.datadopagamento = prompt("Data do pagamento: "),
        recebimento.formadepagamento = prompt("Forma de pagamento: ")
    }
}


Menu()
registrarAulas()


/*let anotacoes = {}

 function anotar(){
    
           anotacoes.data = prompt("Data: "),
           anotacoes.nota = prompt("Nota: ")
        return anotacoes; 
}
 
function agenda(){
    let acoes = (prompt("1 - Anotar \n 2 - Ver anotações \n Digite qual opção você deseja? "))
    if(acoes==='1'){
        anotar()
    } else if(acoes==='2') {
    
    } else{
        console.log("Essa opção não existe.")
    }
    return acoes;
}

agenda()*/