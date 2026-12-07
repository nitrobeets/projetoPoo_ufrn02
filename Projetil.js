class Projetil extends Nave {
  #tipo;
  #delay;
  #paso;

  constructor(pv, da, dc, vm, tan, tipo, delay) {
      super(pv, da, dc, vm, tan);
      this.#tipo = tipo;
      this.#delay = delay;
      this.#paso = 0;
  }

  getDelay() {
      return this.#delay;
  }

  getTipo() {
      return this.#tipo;
  }

  static criarTiro(entidade) {
      if (!entidade) return null;

      const tipoTiro = typeof entidade.getTiro === 'function' ? entidade.getTiro() : 'BasicEnemy';
      const dano = typeof entidade.getDc === 'function'
          ? entidade.getDc()
          : (typeof entidade.getDa === 'function' ? entidade.getDa() : 7);
      const tam = typeof entidade.getTan === 'function' ? entidade.getTan() : 32;
      const baseY = entidade.posiY + tam / 3;

      // --- TIROS DO JOGADOR ---
      if (tipoTiro == 'Basic') {
          let bala = new Projetil(1, 0, dano, 9, 10, 'Basic', 25);
          bala.posiX = entidade.posiX + tam - 4;
          bala.posiY = baseY;
          return bala;
      }

      if (tipoTiro == 'RapidPlayer') {
          let bala = new Projetil(1, 0, Math.max(4, Math.round(dano * 0.60)), 14, 7, 'RapidPlayer', 14);
          bala.posiX = entidade.posiX + tam - 4;
          bala.posiY = baseY;
          return bala;
      }

      if (tipoTiro == 'HeavyPlayer') {
          let bala = new Projetil(2, 0, dano, 7, 16, 'HeavyPlayer', 42);
          bala.posiX = entidade.posiX + tam - 2;
          bala.posiY = entidade.posiY + tam / 4;
          return bala;
      }

      if (tipoTiro == 'SniperPlayer') {
        let bala = new Projetil(2, 0, dano*2, 20, 6, 'SniperPlayer', 42);
        bala.posiX = entidade.posiX + tam - 2;
        bala.posiY = entidade.posiY + tam / 4;
        return bala;
      }

      // --- TIROS DOS INIMIGOS ---
      if (tipoTiro == 'FastEnemy') {
          let bala = new Projetil(1, 0, dano, 14, 8, 'FastEnemy', 25);
          bala.posiX = entidade.posiX;
          bala.posiY = baseY;
          return bala;
      }

      if (tipoTiro == 'TankEnemy') {
          let bala = new Projetil(2, 0, dano, 5, 15, 'TankEnemy', 35);
          bala.posiX = entidade.posiX;
          bala.posiY = entidade.posiY + tam / 4;
          return bala;
      }

      if (tipoTiro == 'SniperEnemy') {
          let bala = new Projetil(1, 0, dano, 18, 6, 'SniperEnemy', 40);
          bala.posiX = entidade.posiX;
          bala.posiY = entidade.posiY + tam / 2 - 3;
          return bala;
      }

      if (tipoTiro == 'BomberEnemy') {
          let bala = new Projetil(1, 0, dano, 5.5, 18, 'BomberEnemy', 35);
          bala.posiX = entidade.posiX;
          bala.posiY = entidade.posiY + tam / 4;
          return bala;
      }
      
      if (tipoTiro == 'BossEnemy') {
          let bala = new Projetil(2, 0, dano, 9.5, 16, 'BossEnemy', 22);
          bala.posiX = entidade.posiX;
          bala.posiY = baseY;
          return bala;
      }

      // Fallback padrão de inimigo
      let bala = new Projetil(1, 0, dano, 6, 10, 'BasicEnemy', 30);
      bala.posiX = entidade.posiX;
      bala.posiY = baseY;
      return bala;
  }

  static criarDisparoMultiplo(entidade, projeteis, quantidade = 5, dispersao = 3) {
    if (!entidade) return [];

    const danoBase = typeof entidade.getDc === 'function'
        ? entidade.getDc()
        : (typeof entidade.getDa === 'function' ? entidade.getDa() : 7);
    const danoPorBala = Math.max(3, Math.round(danoBase * 0.55));
    const tam = typeof entidade.getTan === 'function' ? entidade.getTan() : 32;
    const centroY = entidade.posiY + tam / 2 - 4;
    const meio = (quantidade - 1) / 2;

    for (let i = 0; i < quantidade; i++) {
        const offsetRelativo = i - meio;
        const bala = new Projetil(1, 0, danoPorBala, 11, 8, 'ShotgunPlayer', 36);

        bala.posiX = entidade.posiX + tam - 2 - Math.abs(offsetRelativo) * 3;
        bala.posiY = centroY + offsetRelativo * 14;
        bala.vy = offsetRelativo * dispersao;
        bala.vx = 11 - Math.abs(offsetRelativo) * 0.7;

        projeteis.push(bala);
    }

  }

  static criarCura(entidade){

    let cura = new Projetil(1, 0, 50, 2, 32, 'Cura', 36)
    cura.posiX = entidade.posiX;
    cura.posiY = entidade.posiY;
    return cura;
  }

  locomove() {
      const vel = this.getVm();

      if (this.#tipo == 'Basic' || this.#tipo == 'RapidPlayer' || this.#tipo == 'HeavyPlayer' || this.#tipo == 'SniperPlayer' || this.#tipo == 'ShotgunPlayer') {
          this.posiX += vel;
          return;
      }

      if (this.#tipo == 'BomberEnemy') {
          this.posiX -= vel;
          this.posiY += Math.sin(this.#paso * 0.14) * 1.4;
          this.#paso += 1;
          return;
      }

      // BasicEnemy, FastEnemy, TankEnemy, SniperEnemy, BossEnemy
      this.posiX -= vel;
  }

  desenhar() {
      push();
      noStroke();

      if (this.#tipo == 'Basic') {
          fill('#fde047');
          rect(this.posiX, this.posiY, 18, this.getTan());
      } else if (this.#tipo == 'RapidPlayer') {
          fill('#38bdf8');
          rect(this.posiX, this.posiY, 22, this.getTan());
      } else if (this.#tipo == 'HeavyPlayer') {
          fill('#a3e635');
          rect(this.posiX, this.posiY, 24, this.getTan());
      } else if (this.#tipo == 'FastEnemy') {
          fill('#7dd3fc');
          rect(this.posiX, this.posiY, 20, this.getTan());
      } else if (this.#tipo == 'TankEnemy') {
          fill('#f87171');
          rect(this.posiX, this.posiY, 16, this.getTan());
      } else if (this.#tipo == 'SniperEnemy') {
          fill('#c084fc');
          rect(this.posiX, this.posiY, 28, this.getTan());
      } else if (this.#tipo == 'BomberEnemy') {
          fill('#fb923c');
          rect(this.posiX, this.posiY, 18, this.getTan());
      } else if (this.#tipo == 'BossEnemy') {
          fill('#ef4444');
          rect(this.posiX, this.posiY, 22, this.getTan());
      } else if (this.#tipo == 'Cura') {
        fill('green');
        rect(this.posiX, this.posiY, 32, 32);
        fill('black');
        text('+', 32, 32);
      } else {
          fill('yellow');
          rect(this.posiX, this.posiY, 18, this.getTan());
      }

      pop();
  }
}