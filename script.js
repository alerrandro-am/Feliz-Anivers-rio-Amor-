function avaliar(){

    let nota = Number(document.getElementById("nota").value);
    let resultado = document.getElementById("resultado");

    if(nota < 0 || nota > 10){
        resultado.innerHTML = "Digite um valor entre 0 e 10!";
    }
    else if(nota <= 3){
        resultado.innerHTML = "Só isso? 😢";
    }
    else if(nota <= 6){
        resultado.innerHTML = "Acho que dá para me amar mais 💙";
    }
    else if(nota <= 9){
        resultado.innerHTML = "Eu sabia que você me amava! 🥰";
    }
    else{
        resultado.innerHTML = "10/10! Você me ama infinitamente! ❤️💙";
    }
}
function atualizarContador(){

    const destino =
    new Date("June 8, 2026 00:00:00");

    const agora = new Date();

    const diferenca = destino - agora;

    const dias =
    Math.floor(diferenca / (1000 * 60 * 60 * 24));

    const horas =
    Math.floor((diferenca % (1000*60*60*24))
    / (1000*60*60));

    const minutos =
    Math.floor((diferenca % (1000*60*60))
    / (1000*60));

    const segundos =
    Math.floor((diferenca % (1000*60))
    / 1000);

    document.getElementById("contador")
    .innerHTML =
    `${dias}d ${horas}h ${minutos}m ${segundos}s`;
}

setInterval(atualizarContador,1000);

atualizarContador();