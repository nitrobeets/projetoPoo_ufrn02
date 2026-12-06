let jogoOn = false;
let player = new Jogador(20, 100, 10, 2, 32, 'Basic');

function mostraTela(tela, alvo = player) {
    if (typeof Interface !== 'undefined' && typeof Interface.mostraTela === 'function') {
        Interface.mostraTela(tela, alvo);
    }
}

function iniciar(numeroFase = 1) {
    jogoOn = true;
    if (typeof Interface !== 'undefined' && typeof Interface.iniciarJogo === 'function') {
        Interface.iniciarJogo();
    }
    if (typeof Desenho !== 'undefined' && typeof Desenho.iniciar === 'function') {
        Desenho.iniciar(player, numeroFase);
    }
}

function selecFase(tela) {
    if (typeof Interface !== 'undefined') {
        if (typeof Interface.renderizarFases === 'function') {
            Interface.renderizarFases(player);
        }
        if (typeof Interface.mostraTela === 'function') {
            Interface.mostraTela(tela, player);
        }
    }
}

function abrirLoja(alvo = player) {
    if (typeof Interface !== 'undefined' && typeof Interface.abrirLoja === 'function') {
        Interface.abrirLoja(alvo);
    }
}

function abrirClasses(alvo = player) {
    if (typeof Interface !== 'undefined' && typeof Interface.abrirClasses === 'function') {
        Interface.abrirClasses(alvo);
    }
}

function toggleEstrelas(isEnabled) {
    if (typeof Interface !== 'undefined' && typeof Interface.toggleStars === 'function') {
        Interface.toggleStars(isEnabled);
    }
}