const divMoeda = document.querySelector("#moeda");
const btCara = document.querySelector("#btCara")
const btCoroa = document.querySelector("#btCoroa")
const txPontos = document.querySelector("#txPontos")
const txAposta = document.querySelector("#txAposta")
const btAumentar = document.querySelector("#aumentar")
const btDiminuir = document.querySelector("#diminuir")
const mensagens = document.querySelector("#mensagens")

//função que retorna 0="Cara" ou 1="Coroa"
function tirarCaraOuCoroa() {
    moeda = [
        "Cara",
        "Coroa"
    ]
    ladoSorteado = Math.floor(Math.random() * 2)
    return moeda[ladoSorteado]
}

function jogarMoeda() {
    resultado = tirarCaraOuCoroa()
    divMoeda.innerText = resultado
}


divMoeda.addEventListener("click", jogarMoeda)


btAumentar.addEventListener("click", ()=> {
    txAposta.value = Number(txAposta.value) + 1
})

btDiminuir.addEventListener("click", ()=> {
    txAposta.value = Number(txAposta.value) - 1
})


btCara.addEventListener("click", ()=> {
    mensagens.innerText =""

    resultado = tirarCaraOuCoroa()
    divMoeda.innerText = resultado

    if(resultado == "Cara"){
        txPontos.value = "💰" + (Number(txPontos.value.slice(2)) + Number(txAposta.value))
        mensagens.innerText ="Você ganhou!"
    }else{
        txPontos.value = "💰" + ( Number(txPontos.value.slice(2)) - Number(txAposta.value))
        mensagens.innerText ="Você perdeu!"
    }

})


btCoroa.addEventListener("click", ()=> {
    mensagens.innerText =""


    resultado=tirarCaraOuCoroa()
    divMoeda.innerText = resultado

    if(resultado == "Coroa"){
        txPontos.value = "💰" + (Number(txPontos.value.slice(2)) + Number(txAposta.value))
        mensagens.innerText ="Você ganhou!"
    }else{
        txPontos.value = "💰" + (Number(txPontos.value.slice(2)) - Number(txAposta.value))
        mensagens.innerText ="Você perdeu!"
    }

})