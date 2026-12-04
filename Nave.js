class Nave {
    #pvMax; //pontos dc vida maximo.
    #pv; //pontos de vida que é salvo apos tomar algum dano.
    #da; //dano de ataque.
    #dc; //dano de contato.
    #vm; //velocidade de movimento.
    #tan; //tamanho.
    #aparencia;
    #tdt; //que tipo de tiro a nave tem. "None" significa que ela só tem dano de contato.

    constructor(pv, da, dc, vm, tan, aparencia){
        this.#pv = pv;
        this.#da = da;
        this.#dc = dc;
        this.#vm = vm;
        this.#tan = tan;
        this.#aparencia = aparencia;
    }

    getPvMax(){
        return this.#pvMax;
    }

    setPv(pV){
        this.#pv = pV
    }

    getPv(){
        return this.#pv;
    }

    setDa(dA){
        this.#da = dA
    }

    getDa(){
        return this.#da;
    }

    setDc(dC){
        this.#dc = dC
    }

    getDc(){
        return this.#dc;
    }
    
    setVm(vM){
        this.#vm = vM
    }

    getVm(){
        return this.#vm;
    }

    setTan(taN){
        this.#tan = taN
    }

    getTan(){
        return this.#tan;
    }

    setAp(ap){
        this.#aparencia = ap;
    }

    getAp(){
        return this.#aparencia
    }
    
    //metodos

    verificarColisao(){
        //implementar.
    }

    Destruir(){
        //implementar.
    }

    Atira(tipoDeTiro){
        //implementar.
    }
}