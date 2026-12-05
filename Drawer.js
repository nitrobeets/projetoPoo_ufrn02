let gameOn = false;
let gamePaused = false;
let init = false;
let jogador;
let projeteis = [];

class Desenho {

    static iniciar(player){
        gameOn = true;
        jogador = player;
    }
}

function balas(projeteis){
    for (let i = projeteis.length - 1; i >= 0; i--) {
        let p = projeteis[i];
        p.locomove();
        p.desenhar();

        if (p.posiX > width) {
          projeteis.splice(i, 1);
        }
      }
}

function draw(){
    if(!gameOn) return;
    
    if(!init){
        init = true;
        createCanvas(600, 400);
        jogador.posiX = 100;
        jogador.posiY = 168
    }
    background(10, 12, 48);
    jogador.criar(jogador.posiX, jogador.posiY)
    jogador.controles(projeteis);
    balas(projeteis);
}
