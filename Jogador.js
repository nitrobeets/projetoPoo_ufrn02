class Jogador extends Nave{
    #nivel;
    #cred;
    #tiro;
    #delayTiro;
    #classes = [];
    #upgradeVida;
    #upgradeDano;
    #classeAtual;


    constructor(pv, da, dc, vm, tan, tiro){
        super(pv, da, dc, vm, tan);
        this.#tiro = tiro;
        this.#nivel = 15;
        this.#cred = 6000;
        this.#delayTiro = 0;
        this.#classes = [1];
        this.#upgradeDano = 0;
        this.#upgradeVida = 0;
        this.#classeAtual = 'Default';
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

    setUpPv(up){
        this.#upgradeVida = up;
    }

    getUpPv(){
        return this.#upgradeVida;
    }

    setUpDano(up){
        this.#upgradeDano = up;
    }

    getUpDano(){
        return this.#upgradeDano;
    }

    setClass(classe){
        this.#classeAtual = classe;
    }

    getClass(){
        if(this.#classeAtual == null){
            return 'Default';
        }else{
            return this.#classeAtual;
        }
    }

    getClassList(){
        return this.#classes;
    }

    setClassList(classe){
        this.#classes.push(classe);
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
        //tiro
        if(keyIsDown(69) || keyIsDown(32)){
            if(this.#delayTiro == 0){
                if(this.#tiro == 'ShotgunPlayer'){
                    Projetil.criarDisparoMultiplo(this, projeteis);
                    this.#delayTiro = 48;
                }else{
                    let bala = Projetil.criarTiro(this);
                    projeteis.push(bala);
                    this.#delayTiro = bala.getDelay();
                }
            }
        }
        if(this.#delayTiro > 0){
            this.#delayTiro -= 1
        }
    }

    criar(posX, posY, pvMax = 100) {
        const tan = this.getTan();
        const barraAltura = 5;
        const espacoAbaixo = 4;
        const barraY = posY + tan + espacoAbaixo;
        const classe = this.#classeAtual;
        let img = null;
        const proporcaoVida = constrain(this.getPv() / this.getPvMax(), 0, 1);    
        push();

        if(classe == 'Default'){
            img = Desenho.naves.Basic;
        }else if(classe == 'Tank'){
            img = Desenho.naves.PlayerTank;
        }else if(classe == 'Sniper'){
            img = Desenho.naves.PlayerSniper;
        }else if(classe == 'Rapid'){
            img = Desenho.naves.RapidPlayer;
        }else if(classe == 'Shotgunner'){
            img = Desenho.naves.Shotgunner;
        }
    
        push();
        angleMode(DEGREES);
        translate(this.posiX + tan / 2, this.posiY + tan / 2);
        rotate(90);
        imageMode(CENTER);
        image(img, 0, 0, tan, tan);
        pop();
    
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