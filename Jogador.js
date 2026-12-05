class Jogador extends Nave{
    #nivel;
    #cred;

    constructor(pv, da, dc, vm, tan){
        super(pv, da, dc, vm, tan);
        this.#nivel = 1;
        this.#cred = 0;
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
    
    anda(){

    }

    tiroSecundario(){
        
    }

    criar(posX, posY){
        fill('red');
        square(posX, posY, this.getTan());
    }
    //mais um metodo exclusivo dessa classe

}