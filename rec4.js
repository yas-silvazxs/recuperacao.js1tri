/* 4) (1,0 p) Crie uma função que mostre os 3 esportes no terminal. Use o laço de repetição que preferir. */

const esportes = ("volei, tenis de mesa, futsal ")

function MostrarEsportes(){
    let indice = 0
    while(indice<esportes.length){
        console.log(esportes[indice])
        indice++
    }
}
MostrarEsportes()
