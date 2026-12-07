let gameOn = false;
let gamePaused = false;
let init = false;
let jogador;
let projeteis = [];
let inimigos = [];
let projeteisIni = [];
let curas = [];
let fase = 0;
let ondasRestantes = 0;
let setupAtual = null;
let delayHit = 0;

class Desenho {

    static naves = [];

    static carregar() {
        Desenho.naves.Basic = loadImage('./Naves/Basic.jpeg');
        Desenho.naves.Simple = loadImage('./Naves/Simple.jpeg');
        Desenho.naves.Fast = loadImage('./Naves/Fast.jpeg');
        Desenho.naves.RapidPlayer = loadImage('./Naves/RapidPlayer.jpeg');
        Desenho.naves.Tank = loadImage('./Naves/Tank.jpeg');
        Desenho.naves.Sniper = loadImage('./Naves/Sniper.jpeg');
        Desenho.naves.Bomber = loadImage('./Naves/Bomber.jpeg');
        Desenho.naves.Boss = loadImage('./Naves/Boss.jpeg');
        Desenho.naves.PlayerSniper = loadImage('./Naves/SniperPlayer.jpeg');
        Desenho.naves.PlayerTank = loadImage('./Naves/TankPlayer.jpeg');
        Desenho.naves.Shotgunner = loadImage('./Naves/ShotgunnerPlayer.jpeg');
    }

    static carregarOnda(numeroFase, indiceOnda) {
        setupAtual = Setup.criarNivel(numeroFase);
        if (typeof setupAtual.setO === 'function') {
            setupAtual.setO(indiceOnda);
        }
        inimigos = setupAtual.getA() || [];
        projeteisIni = [];
    }

    static iniciar(player, numeroFase) {
        fase = numeroFase || 1;
        gameOn = true;
        gamePaused = false;
        jogador = player;
        let classe = jogador.getClass();
        jogador.setPv(jogador.getPvMax());
        jogador.posiX = 100;
        jogador.posiY = 168;

        projeteis = [];
        projeteisIni = [];
        inimigos = [];
        curas = [];

        if (!init) {
            init = true;
            createCanvas(1000, 500);
        }

        const canvasEl = document.querySelector('canvas');
        if (canvasEl) canvasEl.style.display = 'block';
        Interface.hideAll();
        loop();

        setupAtual = Setup.criarNivel(fase);
        const totalOndas = Math.max(1, Number(setupAtual.getO()) || 1);
        ondasRestantes = totalOndas - 1;
        inimigos = setupAtual.getA() || [];
    }

    static encerrarDerrota(player) {
        gameOn = false;
        noLoop();
        Interface.encerraJogoDerrota(fase);
    }

    static encerrarVitoria(player) {
        gameOn = false;
        noLoop();
        Interface.encerraJogoVitoria(jogador, fase);
    }

    static colisãoEntidadeBala(posX, posY, tan, posBalaX, posBalaY, tan2) {
        return collideRectRect(posX, posY, tan, tan, posBalaX, posBalaY, tan2, tan2);
    }

    static criarCura(inimigo){
        const giro = Math.floor(Math.random() * (10 - 0 + 1)) + 0;
        if(giro >= 7){
            let cura = Projetil.criarCura(inimigo);
            curas.push(cura);
        }
    }
}

function entrada(listaInimigos) {
    if (!Array.isArray(listaInimigos)) return;

    listaInimigos.forEach((ini, idx) => {
        if (!ini) return;

        const destinoX = ini.posiX;
        const destinoY = ini.posiY;

        ini.destinoX = destinoX;
        ini.destinoY = destinoY;
        ini.entrando = true;

        // Nasce fora da tela à direita, escalonado para não sobrepor
        ini.posiX = width + 40 + idx * 35;
        ini.posiY = destinoY;
    });
}

function balas(projeteis, cura) {
    for (let i = projeteis.length - 1; i >= 0; i--) {
        let p = projeteis[i];
        if (!p) {
            projeteis.splice(i, 1);
            continue;
        }
        p.locomove();
        p.desenhar();

        if (p.posiX > width || p.posiX < 0 || p.posiY < 0 || p.posiY > height) {
            projeteis.splice(i, 1);
        }
    }

    for (let i = projeteisIni.length - 1; i >= 0; i--) {
        let p = projeteisIni[i];
        if (!p) {
            projeteisIni.splice(i, 1);
            continue;
        }
        p.locomove();
        p.desenhar();

        if (p.posiX > width || p.posiX < 0 || p.posiY < 0 || p.posiY > height) {
            projeteisIni.splice(i, 1);
        }
    }

    for(let i = curas.length - 1; i >= 0; i--){
        const cura = curas[i];
        if (!cura) {
            curas.splice(i, 1);
            continue;
        }
        cura.desenhar();
        cura.locomove();
        let hitPlayer = Desenho.colisãoEntidadeBala(
            jogador.posiX,
            jogador.posiY,
            jogador.getTan(),
            cura.posiX,
            cura.posiY,
            cura.getTan()
        );
        
        if (hitPlayer) {
            jogador.setPv(jogador.getPv() + cura.getDc());
            curas.splice(i, 1);
        }
    }
}

function preload(){
    Desenho.carregar();
}

function draw() {
    if (!gameOn) return;

    if (!init) {
        init = true;
        createCanvas(1000, 500);
        jogador.posiX = 100;
        jogador.posiY = 168;
        let inimigo1 = Inimigo.criarInimigo('Simple');
        if (inimigo1) {
            inimigo1.posiX = 700;
            inimigo1.posiY = 168;
            inimigos.push(inimigo1);
        }
    }

    background('black');
    jogador.criar(jogador.posiX, jogador.posiY);
    jogador.controles(projeteis);
    balas(projeteis);

    for (let i = 0; i < inimigos.length; i++) {
        const ini = inimigos[i];
        if (!ini) continue;
    
        if (ini.entrando) {
            const velEntrada = Math.max(4, (ini.getVm ? ini.getVm() * 3.5 : 4));
            ini.posiX -= velEntrada;
    
            if (ini.posiX <= ini.destinoX) {
                ini.posiX = ini.destinoX;
                if (typeof ini.destinoY === 'number') {
                    ini.posiY = ini.destinoY;
                }
                ini.entrando = false;
            }
    
            ini.desenho();
            continue;
        }
    
        ini.desenho();
        ini.autoMove();
        ini.autoShot(projeteisIni);
    }
    //colisão entre tiro inimigo e jogador
    for (let i = projeteisIni.length - 1; i >= 0; i--) {
        const tiroIni = projeteisIni[i];
        if (!tiroIni) {
            projeteisIni.splice(i, 1);
            continue;
        }

        let hitPlayer = Desenho.colisãoEntidadeBala(
            jogador.posiX,
            jogador.posiY,
            jogador.getTan(),
            tiroIni.posiX,
            tiroIni.posiY,
            tiroIni.getTan()
        );
        
        if (hitPlayer) {
            jogador.setPv(jogador.getPv() - tiroIni.getDc());
            projeteisIni.splice(i, 1);
            if (jogador.getPv() <= 0) {
                clear();
                Desenho.encerrarDerrota(jogador);
                return;
            }
        }
    }
    //colisão entre tiro do jogador e inimigo
    for (let i = projeteis.length - 1; i >= 0; i--) {
        const bala = projeteis[i];
        if (!bala) {
            projeteis.splice(i, 1);
            continue;
        }

        let acertou = false;

        for (let j = inimigos.length - 1; j >= 0; j--) {
            const ini = inimigos[j];
            if (!ini) {
                inimigos.splice(j, 1);
                continue;
            }

            const hitIni = Desenho.colisãoEntidadeBala(
                ini.posiX,
                ini.posiY,
                ini.getTan(),
                bala.posiX,
                bala.posiY,
                bala.getTan()
            );

            if (hitIni) {
                ini.setPv(ini.getPv() - bala.getDc());
                acertou = true;

                if (ini.getPv() <= 0) {
                    Desenho.criarCura(ini);
                    inimigos.splice(j, 1);
                    if (inimigos.length === 0) {
                        if (ondasRestantes > 0) {
                            ondasRestantes -= 1;
                            Desenho.carregarOnda(fase, ondasRestantes + 1);
                            entrada(inimigos);
                        } else {
                            Desenho.encerrarVitoria(jogador);
                            clear();
                            return;
                        }
                    }
                }
                break;
            }
        }

        if (acertou) {
            projeteis.splice(i, 1);
        }
    }
    //colisão entre jogador e inimigo
    for (let i = inimigos.length - 1; i >= 0; i--) {
        const ini = inimigos[i]
        let hit = Desenho.colisãoEntidadeBala(
            jogador.posiX,
            jogador.posiY,
            jogador.getTan(),
            ini.posiX,
            ini.posiY,
            ini.getTan());
        
        if(hit){
            if(delayHit == 0){
                jogador.setPv(jogador.getPv() - ini.getDc());
                if (jogador.getPv() <= 0) {
                    clear();
                    Desenho.encerrarDerrota(jogador);
                    return;
                }
                ini.setPv(ini.getPv() - jogador.getDc());
                if (ini.getPv() <= 0) {
                    inimigos.splice(i, 1);
                    Desenho.criarCura(ini);
                    if (inimigos.length === 0) {
                        if (ondasRestantes > 0) {
                            ondasRestantes -= 1;
                            Desenho.carregarOnda(fase, ondasRestantes + 1);
                            entrada(inimigos);
                        } else {
                            Desenho.encerrarVitoria(jogador);
                            clear();
                            return;
                        }
                    }
                delayHit = 15;
                }
            break;
            }
        delayHit -=1;
        }
    }
}