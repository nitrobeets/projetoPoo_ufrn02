const jogoOn = false;
let player = new Jogador(20, 5, 10, 2, 20);
console.log(player.getPv());

function mostraTela(tela){
    Interface.mostraTela(tela);
}

function iniciar(){
    Interface.iniciarJogo();
}

