class Jogador extends Nave{
    #nivel;
    #cred;
    #tiro;
    #delayTiro;
    #classes = [];
    constructor(pv, da, dc, vm, tan, tiro){
        super(pv, da, dc, vm, tan);
        this.#tiro = tiro;
        this.#nivel = 14;
        this.#cred = 0;
        this.#delayTiro = 0;
        this.#classes = [1];
    }

    setTiro(tirO){
        this.#tiro = tirO;
    }

    getTiro(){
        return this.#tiro;
    }

    setNivel(fase){
        this.#nivel = fase;
    }

    getNivel(){
        return this.#nivel;
    }

    setCred(pontos){
        this.#cred = pontos;
    }

    getCred(){
        return this.#cred;
    }
    
    controles(projeteis){
        
        //cima
        if(keyIsDown(87)){
            this.posiY = this.posiY - this.getVm();
        }
        //baixo
        if(keyIsDown(83)){
            this.posiY = this.posiY + this.getVm();
        }
        //esqueda
        if(keyIsDown(65)){
            this.posiX = this.posiX - this.getVm();
        }
        //direita
        if(keyIsDown(68)){
            this.posiX = this.posiX + this.getVm();
        }
        //tiro primario
        if(keyIsDown(69)){
            if(this.#delayTiro == 0){
                let bala = Projetil.criarTiro(this);
                projeteis.push(bala);
                this.#delayTiro = bala.getDelay();
            }
        }
        //tiro secundario
        /*if(keyIsDown(81)){
            let bala = Projetil.criarTiro(this, projeteis);
            projeteis.push(bala);
        }*/
        if(this.#delayTiro > 0){
            this.#delayTiro -= 1
        }
    }

    criar(posX, posY, pvMax = 100) {
        const tan = this.getTan();
        const barraAltura = 5;
        const espacoAbaixo = 4;
        const barraY = posY + tan + espacoAbaixo;
        const proporcaoVida = constrain(this.getPv() / this.getPvMax(), 0, 1);    
        push();

        fill('red');
        square(posX, posY, tan);
    
        fill(40, 40, 40);
        rect(posX, barraY, tan, barraAltura);
    
        if (proporcaoVida > 0.5) {
            fill('limegreen');
        } else if (proporcaoVida > 0.25) {
            fill('gold');
        } else {
            fill('crimson');
        }
        rect(posX, barraY, tan * proporcaoVida, barraAltura);
    
        pop();
    }

}