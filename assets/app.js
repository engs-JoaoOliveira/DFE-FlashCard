function criarCartao(categoria, pergunta, resposta){
    let container = document.getElementById('container');
    let cartao = document.createElement('article');
    cartao.className = 'cartao'

    cartao.innerHTML = `
        <div class="conteudo">
            <h3> ${categoria} </h3>
            <div class="pergunta">
                ${pergunta}
            </div>
            <div class="resposta">
                ${resposta}
            </div>
        </div>
    `
    container.appendChild(cartao);
}
const criar = document.getElementById("criar");
criar.addEventListener("click", function(){
    
    let cat = prompt('Digite a categoria: ');
    let per = prompt('Digite a pergunta: ');
    let res = prompt('Digite a resposta: ');

    criarCartao(
        `${cat}`,
        `${per}`,
        `${res}`
    )
});