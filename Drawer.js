let gameOn = false;
let gamePaused = false;
let init = false;
let jogador;
let projeteis = [];
let inimigos = [];
let projeteisIni = [];

class Desenho {

    static iniciar(player){
        gameOn = true;
        jogador = player;
    }

    static encerrar(player){
        gameOn = false;
        //chamar função de abrir tela de game over
    }

    //hit = collideRectRect(200, 200, 100, 150, mouseX, mouseY, 50, 75);
    static colisãoPlayerBala(posX, posY, tan, posBalaX, posBalaY, tan2){
        let hit = collideRectRect(posX, posY, tan, tan, posBalaX, posBalaY, tan2, tan2);
        return hit;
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

    for (let i = projeteisIni.length - 1; i >= 0; i--) {
        let p = projeteisIni[i];
        p.locomove();
        p.desenhar();

        if (p.posiX > width) {
          projeteisIni.splice(i, 1);
        }
    }
}

function draw(){
    if(!gameOn) return;
    
    if(!init){
        init = true;
        createCanvas(600, 400);
        jogador.posiX = 100;
        jogador.posiY = 168;
        let inimigo1 = Inimigo.criarInimigo('Simple');
        inimigos.push(inimigo1);
        inimigo1.posiX = 500;
        inimigo1.posiY = 168;
    }
    background(10, 12, 48);
    jogador.criar(jogador.posiX, jogador.posiY)
    jogador.controles(projeteis);
    balas(projeteis);
    for(let i = 0; i < inimigos.length; i++){
        inimigos[i].desenho();
        inimigos[i].autoMove();
        inimigos[i].autoShot(projeteisIni);
    }
    for(let i = projeteisIni.length - 1; i >= 0; i--){
        let hit = Desenho.colisãoPlayerBala(jogador.posiX, 
            jogador.posiY, jogador.getTan(), projeteisIni[i].posiX, 
            projeteisIni[i].posiY, projeteisIni[i].getTan())
        if(hit){
            jogador.setPv(jogador.getPv() - projeteisIni[i].getDc());
            projeteisIni.splice(i, 1);
            if(jogador.getPv() <= 0){
                Desenho.encerrar(jogador);
                remove();
            }
        }
    }
}
