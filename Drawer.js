let gameOn = false;
let gamePaused = false;

class Desenho {

    static iniciar(){
        gameOn = true;
        alert(gameOn);
    }
}

function draw(){
    if(gameOn){
        let init = false
        if(!init){
            init = true;
            createCanvas(400, 600);
            background(200);
        }
    }
}