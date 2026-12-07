class Inimigo extends Nave {
    #type;
    #paso;
    #tiro;
    #sentido;
    #delayTiro;
    #angulo;
    #centroX;
    #centroY;
    #origemX;
    #origemY;

    constructor(pv, da, dc, vm, tan, type, tiro) {
        super(pv, da, dc, vm, tan);
        this.#type = type;
        this.#paso = 0;
        this.#delayTiro = Math.floor(Math.random() * (200 - 50 + 1)) + 50;
        this.#sentido = 0;
        this.#tiro = tiro;
        this.#angulo = 0;
        this.#centroX = null;
        this.#centroY = null;
        this.#origemX = null;
        this.#origemY = null;
    }

    getType() {
        return this.#type;
    }

    getTiro() {
        return this.#tiro;
    }

    static criarInimigo(type) {
        if (type == 'Simple') {
            return new Inimigo(25, 5, 7, 1, 32, type, 'BasicEnemy');
        }
        if (type == 'Fast') {
            return new Inimigo(15, 6, 8, 1.5, 34, type, 'FastEnemy');
        }
        if (type == 'Tank') {
            return new Inimigo(105, 8, 10, 0.6, 40, type, 'TankEnemy');
        }
        if (type == 'Sniper') {
            return new Inimigo(50, 12, 16, 0.8, 32, type, 'SniperEnemy');
        }
        if (type == 'Bomber') {
            return new Inimigo(60, 14, 18, 1.2, 36, type, 'BomberEnemy');
        }
        if (type == 'Boss') {
            return new Inimigo(260, 15, 15, 0.9, 68, type, 'BossEnemy');
        }
        return null;
    }

    autoMove() {
        const vel = this.getVm();

        if (this.#type == 'Simple') {
            if (this.#sentido == 0) {
                this.posiY -= vel;
                this.#paso += 1;
                if (this.#paso >= 30) {
                    this.#paso = 0;
                    this.#sentido = 1;
                }
            } else if (this.#sentido == 1) {
                this.posiY += vel;
                this.#paso += 1;
                if (this.#paso >= 30) {
                    this.#paso = 0;
                    this.#sentido = 0;
                }
            }
        } else if (this.#type == 'Fast') {
            if (this.#centroX === null || this.#centroY === null) {
                const raioInicial = 45;
                this.#centroX = this.posiX - raioInicial;
                this.#centroY = this.posiY;
            }

            const raio = 45;
            this.#angulo += vel * 0.03;
            this.posiX = this.#centroX + Math.cos(this.#angulo) * raio;
            this.posiY = this.#centroY + Math.sin(this.#angulo) * raio;
        } else if (this.#type == 'Tank') {
            const velLenta = vel * 0.6;
            const passosPorLado = 50;

            if (this.#sentido == 0) {
                this.posiX -= velLenta * 0.6;
                this.posiY -= velLenta * 0.8;
            } else if (this.#sentido == 1) {
                this.posiY += velLenta;
            } else if (this.#sentido == 2) {
                this.posiX += velLenta * 0.6;
                this.posiY -= velLenta * 0.2;
            }

            this.#paso += 1;
            if (this.#paso >= passosPorLado) {
                this.#paso = 0;
                this.#sentido = (this.#sentido + 1) % 3;
            }
        } else if (this.#type == 'Sniper') {
            // Deslocamento vertical suave para manter posição de tiro de longo alcance
            if (this.#sentido == 0) {
                this.posiY -= vel * 0.8;
                this.#paso += 1;
                if (this.#paso >= 45) {
                    this.#paso = 0;
                    this.#sentido = 1;
                }
            } else {
                this.posiY += vel * 0.8;
                this.#paso += 1;
                if (this.#paso >= 45) {
                    this.#paso = 0;
                    this.#sentido = 0;
                }
            }
        } else if (this.#type == 'Bomber') {
            if (this.#origemX === null || this.#origemY === null) {
                this.#origemX = this.posiX;
                this.#origemY = this.posiY;
                this.#sentido = 0;
                this.#paso = 0;
            }
        
            const velAvanco = vel * 3.2;
            const velRetorno = vel * 2.2;
            const distanciaAvanco = 260;
            const limiteEsquerdo = Math.max(240, this.#origemX - distanciaAvanco);
        
            if (this.#sentido == 0) {
                // Avança rapidamente a partir do ponto de origem
                this.posiX -= velAvanco;
                this.#paso += 1;
        
                if (this.posiX <= limiteEsquerdo || this.#paso >= 45) {
                    this.posiX = Math.max(limiteEsquerdo, this.posiX);
                    this.#paso = 0;
                    this.#sentido = 1;
                }
            } else if (this.#sentido == 1) {
                // Volta para o ponto de origem (X e Y)
                if (this.posiX < this.#origemX) {
                    this.posiX = Math.min(this.#origemX, this.posiX + velRetorno);
                }
                if (this.posiY > this.#origemY) {
                    this.posiY = Math.max(this.#origemY, this.posiY - velRetorno * 0.6);
                } else if (this.posiY < this.#origemY) {
                    this.posiY = Math.min(this.#origemY, this.posiY + velRetorno * 0.6);
                }
        
                const chegouX = Math.abs(this.posiX - this.#origemX) < 1;
                const chegouY = Math.abs(this.posiY - this.#origemY) < 1;
        
                if (chegouX && chegouY) {
                    this.posiX = this.#origemX;
                    this.posiY = this.#origemY;
                    this.#paso = 0;
                    this.#sentido = 0;
                }
            }
        } else if (this.#type == 'Boss') {
            if (this.#sentido == 0) {
                this.posiY -= vel;
                this.#paso += 1;
                if (this.#paso >= 60) {
                    this.#paso = 0;
                    this.#sentido = 1;
                }
            } else {
                this.posiY += vel;
                this.#paso += 1;
                if (this.#paso >= 60) {
                    this.#paso = 0;
                    this.#sentido = 0;
                }
            }
        }

        // Mantém dentro dos limites visíveis do canvas 1000x500
        if (typeof width === 'number' && typeof height === 'number') {
            this.posiX = Math.min(width - this.getTan() - 10, Math.max(220, this.posiX));
            this.posiY = Math.min(height - this.getTan() - 10, Math.max(10, this.posiY));
        }
    }

    autoShot(projeteis) {
        if (this.#delayTiro <= 0) {
            let bala = Projetil.criarTiro(this);
            if (bala) projeteis.push(bala);

            if (this.#type == 'Fast') {
                this.#delayTiro = 180;
            } else if (this.#type == 'Sniper') {
                this.#delayTiro = 500;
            } else if (this.#type == 'Bomber') {
                this.#delayTiro = 260;
            } else if (this.#type == 'Boss') {
                this.#delayTiro = 120;
            } else {
                this.#delayTiro = 300;
            }
            return;
        }

        this.#delayTiro -= 1;
    }

    desenho() {
        const img = Desenho.naves[this.#type];
        const tam = this.getTan();
    
        if (img) {
            push();
            angleMode(DEGREES);
            translate(this.posiX + tam / 2, this.posiY + tam / 2);
            rotate(-90);
            imageMode(CENTER);
            image(img, 0, 0, tam, tam);
            pop();
        } else {
            push();
            fill('green');
            square(this.posiX, this.posiY, tam);
            pop();
        }
    }
}