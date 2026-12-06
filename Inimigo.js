class Inimigo extends Nave{
    #type;
    #paso;
    #tiro;
    #sentido;
    #delayTiro;
    constructor(pv, da, dc, vm, tan, type, tiro){
        super(pv, da, dc, vm, tan);
        this.#type = type;
        this.#paso = 0;
        this.#delayTiro = Math.floor(Math.random() * (200 - 0 + 1)) + 0;
        this.#sentido = 0;
        this.#tiro = tiro;
    }

    getType(){
        return this.#type; 
    }

    getTiro(){
        return this.#tiro;
    }

    static criarInimigo(type){
        if(type == 'Simple'){
            let inimigo = new Inimigo(25, 5, 7, 1.5, 32, type, 'BasicEnemy');
            return inimigo;
        }
    }

    autoMove(){
        if(this.#type == 'Simple'){
            if(this.#sentido == 0){
                this.posiY -= this.getVm();
                this.#paso += 1;
                if(this.#paso == 20){
                    this.#paso = 0;
                    this.#sentido = 1;
                }
            } else if(this.#sentido == 1){
                this.posiY += this.getVm();
                this.#paso += 1;
                if(this.#paso == 20){
                    this.#paso = 0;
                    this.#sentido = 0;
                }
            }
        }
    }

    autoShot(projeteis){
        if(this.#type == 'Simple'){
            if(this.#delayTiro == 0){
                let bala = Projetil.criarTiro(this);
                projeteis.push(bala);
                this.#delayTiro = 300;
            }
            this.#delayTiro -= 1;
        }
    }

    desenho(){
        fill('green');
        square(this.posiX, this.posiY, this.getTan());
    }
}