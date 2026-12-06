class Projetil extends Nave {
    #tipo;
    #delay;
    constructor(pv, da, dc, vm, tan, tipo, delay) {
      super(pv, da, dc, vm, tan);
      this.#tipo = tipo;
      this.#delay = delay;
    }

    getDelay(){
        return this.#delay;
    }
  
    static criarTiro(player) {
        if(player.getTiro() == 'Basic'){
          let bala = new Projetil(1, 0, player.getDa(), 4, 10, player.getTiro(), 30);
          bala.posiX = player.posiX + player.getTan() - 4;
          bala.posiY = player.posiY + (player.getTan()/3);
          return bala;
        }
        if(player.getTiro() == 'BasicEnemy'){
          let bala = new Projetil(1, 0, player.getDa(), 4, 10, player.getTiro(), 30);
          bala.posiX = player.posiX;
          bala.posiY = player.posiY + (player.getTan()/3);
          return bala;
        }
    }

    locomove() {
        if(this.#tipo == 'Basic'){
            this.posiX += this.getVm();                
        }
        if(this.#tipo == 'BasicEnemy'){
          this.posiX -= this.getVm();                
      }
    }

    desenhar() {
      push();
      fill('yellow');
      rect(this.posiX, this.posiY, 18, this.getTan());
      pop();
    }
  }