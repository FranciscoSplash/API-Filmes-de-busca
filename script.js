const campoBusca=document.getElementById('campo-busca')
const listarFilmes=document.getElementById('listas-filmes')

const key_api= ""
const url_base ="https://api.themoviedb.org/3"
const url_imagem ="https://image.tmdb.org/t/p/w500"


//mostrar todos os resultados buscados

function mostrarResulados(lista){
    listarFilmes.innerHTML="";



    lista.forEach(element => {
        if(!element.poster_path){
            return
        }

        const titulo = element.title|| element.name;
        const nota = element.vote_average || "N/A";

        const div = document.createElement("div")
        div.classList.add("filme");

            div.innerHTML=`
            <img src = "${url_imagem + element.poster_path}" alt="${titulo}">
            <div class = "info">
            <h3> ${titulo}</h3>}
            <span> ⭐ ${nota}</span>
            </div>`

        
      listarFilmes.appendChild(div)
    });
  
}

async function buscarTitulos(termoDigitado) {
    try{
        const resposta= await fetch(
            `${url_base}/search/multi?api_key=${key_api}&query=${termoDigitado}&language=pt-BR`
        );
        
    const dados =await resposta.json();
    mostrarResulados(dados.results)
    }
    catch(erro){
        console.error("Erro na busca: ", erro)
    }
    
}

async function buscarPopular() {
    try{
        const resposta = await fetch(
            `${url_base}/movie/popular?api_key=${key_api}&language=pt-BR`
        );
        const dados= await resposta.json();
        mostrarResulados(dados.results);
    }
    catch(erro){
        console.error('Erro ao carregar populares', erro)
    }
}


window.addEventListener('load', ()=>{
    buscarPopular()
})

campoBusca.addEventListener("input", ()=>{
    const termoDigitado=campoBusca.value.trim();

    if(termoDigitado.length > 2){
        buscarTitulos(termoDigitado)
    }
    else{
        buscarPopular()
    }
})