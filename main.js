const jogoOn = false;
let player = new Jogador(20, 5, 10, 2, 32, 'Basic');

function mostraTela(tela){
    Interface.mostraTela(tela);
}

function iniciar(){
    Interface.iniciarJogo(jogoOn);
    Desenho.iniciar(player);
}
/* 
function draw(){
    if(jogoOn){
        let init = false
        if(!init){
            init = true;
            createCanvas(400, 600);
            background(200);
        }
        fill('red');
        let cube = square(32, 200, 300);
    }
}*/