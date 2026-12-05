let gameOn = false;
let gamePaused = false;
let init = false;
let jogador;

class Desenho {

    static iniciar(player){
        gameOn = true;
        jogador = player;
    }


}

function gameControls(){
    //cima
    if(keyIsDown(UP_ARROW)){
        jogador.posiY = jogador.posiY - jogador.getVm();
    }
    //baixo
    if(keyIsDown(DOWN_ARROW)){
        jogador.posiY = jogador.posiY + jogador.getVm();
    }
    //esqueda
    if(keyIsDown(LEFT_ARROW)){
        jogador.posiX = jogador.posiX - jogador.getVm();
    }
    //direita
    if(keyIsDown(RIGHT_ARROW)){
        jogador.posiX = jogador.posiX + jogador.getVm();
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
    background(200);
    jogador.criar(jogador.posiX, jogador.posiY)
    gameControls();
}
