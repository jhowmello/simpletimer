const relogio = document.querySelector('.relogio');
const iniciar = document.querySelector('.start'); 
const pausar = document.querySelector('.stop');
const zerar = document.querySelector('.reset');
let timer;
let segundos = 0;

function criaHoraDosSegundos(segundos) {
    const data = new Date(segundos * 1000);
    return data.toLocaleTimeString('pt-BR', {
        hour12: false,
        timeZone: 'UTC'
    });
}

function iniciarTimer() {
    timer = setInterval(function() {
        segundos++;
        relogio.innerHTML = criaHoraDosSegundos(segundos);
    }, 1000);
}

iniciar.addEventListener('click', function(event) { 
    relogio.classList.remove('pausado');
    clearInterval(timer);
    iniciarTimer();
});

pausar.addEventListener('click', function(event) {
    clearInterval(timer);
    relogio.classList.add('pausado');
});

zerar.addEventListener('click', function(event) {
    clearInterval(timer);
    relogio.innerHTML = '00:00:00';
    segundos = 0;
    relogio.classList.remove('pausado');
});