class Jogador extends Nave{
    #nivel;
    #cred;
    #tiro;
    #delayTiro;
    constructor(pv, da, dc, vm, tan, tiro){
        super(pv, da, dc, vm, tan);
        this.#tiro = tiro
        this.#nivel = 1;
        this.#cred = 0;
        this.#delayTiro = 0;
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

    criar(posX, posY){
        fill('red');
        square(posX, posY, this.getTan());
    }
    //mais um metodo exclusivo dessa classe

}