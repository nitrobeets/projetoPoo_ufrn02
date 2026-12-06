class Setup {
    static CANVAS_LARGURA = 1000;
    static CANVAS_ALTURA = 500;

    #onda;
    #arrayInimigos = [];
    #ordemcoluna;

    constructor(onda, arrayInimigos, ordem) {
        this.#arrayInimigos = arrayInimigos;
        this.#onda = onda;
        this.#ordemcoluna = ordem;
    }

    setO(o) {
        this.#onda = o;
    }

    getO() {
        return this.#onda;
    }

    setA(a) {
        this.#arrayInimigos = a;
    }

    getA() {
        return this.#arrayInimigos;
    }

    setOr(o) {
        this.#ordemcoluna = o;
    }

    getOr() {
        return this.#ordemcoluna;
    }

    static #limitarNaTela(x, y) {
        const safeX = Number.isFinite(x) ? x : 720;
        const safeY = Number.isFinite(y) ? y : 220;
        return {
            x: Math.min(Setup.CANVAS_LARGURA - 70, Math.max(80, safeX)),
            y: Math.min(Setup.CANVAS_ALTURA - 70, Math.max(35, safeY))
        };
    }

    static #criarEntidadeInimigo(tipo) {
        if (typeof Inimigo === 'undefined' || typeof Inimigo.criarInimigo !== 'function') {
            return null;
        }

        const entidade = Inimigo.criarInimigo(tipo);
        if (entidade) return entidade;

        if (tipo !== 'Simple') {
            return Inimigo.criarInimigo('Simple') || null;
        }

        return null;
    }

    // Retorna todos os inimigos já introduzidos até a fase atual (a cada 4 fases entra um novo)
    static #poolInimigosPorFase(numeroFase) {
        const pool = ['Simple'];
        if (numeroFase >= 5) pool.push('Tank');
        if (numeroFase >= 9) pool.push('Sniper');
        if (numeroFase >= 13) pool.push('Bomber');
        return pool;
    }

    static #totalOndasPorFase(numeroFase) {
        // 1-5: 1 onda | 6-10: 2 ondas | 11-15: 3 ondas
        return Math.floor((numeroFase - 1) / 5) + 1;
    }

    static #gerarCoordenadasLayout(numeroFase, total) {
        const coords = [];
        const qtd = Math.max(1, Number(total) || 1);
        const padrao = ((numeroFase - 1) % 5) + 1;

        switch (padrao) {
            case 1: {
                for (let i = 0; i < qtd; i++) {
                    const col = i % 2;
                    coords.push({
                        x: 700 + col * 130,
                        y: 45 + i * (370 / Math.max(1, qtd - 1))
                    });
                }
                break;
            }
            case 2: {
                const meio = (qtd - 1) / 2;
                for (let i = 0; i < qtd; i++) {
                    const dist = Math.abs(i - meio);
                    coords.push({
                        x: 660 + dist * 65,
                        y: 45 + i * (370 / Math.max(1, qtd - 1))
                    });
                }
                break;
            }
            case 3: {
                const centroX = 800;
                const centroY = 235;
                const raioX = 125;
                const raioY = 175;

                for (let i = 0; i < qtd; i++) {
                    const t = qtd === 1 ? 0.5 : i / (qtd - 1);
                    const angulo = Math.PI * (0.65 + t * 0.7);
                    coords.push({
                        x: centroX + Math.cos(angulo) * raioX,
                        y: centroY + Math.sin(angulo) * raioY
                    });
                }
                break;
            }
            case 4: {
                for (let i = 0; i < qtd; i++) {
                    const ang = (i / Math.max(1, qtd - 1)) * Math.PI * 2;
                    coords.push({
                        x: 750 + Math.sin(ang) * 110,
                        y: 45 + i * (370 / Math.max(1, qtd - 1))
                    });
                }
                break;
            }
            case 5:
            default: {
                const meio = (qtd - 1) / 2;
                for (let i = 0; i < qtd; i++) {
                    const norm = meio === 0 ? 0 : Math.abs(i - meio) / meio;
                    coords.push({
                        x: 640 + norm * 185,
                        y: 45 + i * (370 / Math.max(1, qtd - 1))
                    });
                }
                break;
            }
        }

        const offsetFaixa = Math.floor((numeroFase - 1) / 4) * 15;
        return coords.map((pt, idx) => {
            const deltaX = idx % 2 === 0 ? offsetFaixa : -offsetFaixa * 0.5;
            return Setup.#limitarNaTela(pt.x + deltaX, pt.y);
        });
    }

    static #clonarColunaPrincipal(primeiraColuna, fase) {
        const clones = [];
        const offsetX = -115;
        const offsetY = 22 + ((fase - 3) % 3) * 12;

        for (const origem of primeiraColuna) {
            if (!origem) continue;

            const tipoOrigem = (typeof origem.getType === 'function' && origem.getType())
                ? origem.getType()
                : Setup.#poolInimigosPorFase(fase)[0];

            const clone = Setup.#criarEntidadeInimigo(tipoOrigem);
            if (!clone) continue;

            if (typeof clone.setPvMax === 'function' && typeof origem.getPvMax === 'function') {
                clone.setPvMax(origem.getPvMax());
            }
            if (typeof clone.setPv === 'function' && typeof origem.getPv === 'function') {
                clone.setPv(origem.getPv());
            }
            if (typeof clone.setDa === 'function' && typeof origem.getDa === 'function') {
                clone.setDa(origem.getDa());
            }
            if (typeof clone.setDc === 'function' && typeof origem.getDc === 'function') {
                clone.setDc(origem.getDc());
            }
            if (typeof clone.setVm === 'function' && typeof origem.getVm === 'function') {
                clone.setVm(origem.getVm());
            }
            if (typeof clone.setTan === 'function' && typeof origem.getTan === 'function') {
                clone.setTan(origem.getTan());
            }

            const pos = Setup.#limitarNaTela(
                (origem.posiX ?? 740) + offsetX,
                (origem.posiY ?? 180) + offsetY
            );
            clone.posiX = pos.x;
            clone.posiY = pos.y;

            clones.push(clone);
        }

        return clones;
    }

    static criarNivel(numeroNivel) {
        const fase = Math.max(1, Math.min(15, Number(numeroNivel) || 1));
        const totalOndas = Setup.#totalOndasPorFase(fase);
        const pool = Setup.#poolInimigosPorFase(fase);
        const arrayInimigos = [];

        if (fase === 15) {
            const chefe = (typeof Chefe !== 'undefined' && typeof Chefe.criarChefe === 'function')
                ? Chefe.criarChefe()
                : Setup.#criarEntidadeInimigo('Boss');

            if (chefe) {
                const posChefe = Setup.#limitarNaTela(800, 200);
                chefe.posiX = posChefe.x;
                chefe.posiY = posChefe.y;
                arrayInimigos.push(chefe);
            }

            const escoltas = Setup.#gerarCoordenadasLayout(15, 4);
            escoltas.forEach((pt, idx) => {
                const tipoEscolta = pool[idx % pool.length];
                const ini = Setup.#criarEntidadeInimigo(tipoEscolta);
                if (ini) {
                    const pos = Setup.#limitarNaTela(pt.x, pt.y);
                    ini.posiX = pos.x;
                    ini.posiY = pos.y;
                    arrayInimigos.push(ini);
                }
            });

            return new Setup(totalOndas, arrayInimigos, fase);
        }

        const quantidade = Math.min(12, 5 + Math.floor((fase - 1) / 2));
        const coords = Setup.#gerarCoordenadasLayout(fase, quantidade);
        const primeiraColuna = [];

        coords.forEach((pt, idx) => {
            // Alterna por todos os tipos já liberados até a fase atual, priorizando o recém-introduzido
            const tipo = (idx % 2 === 0 && pool.length > 1)
                ? pool[pool.length - 1]
                : pool[idx % pool.length];

            const ini = Setup.#criarEntidadeInimigo(tipo);
            if (ini) {
                const pos = Setup.#limitarNaTela(pt.x, pt.y);
                ini.posiX = pos.x;
                ini.posiY = pos.y;
                arrayInimigos.push(ini);

                if (idx % 2 === 0) {
                    primeiraColuna.push(ini);
                }
            }
        });

        if (fase >= 3) {
            const colunaClone = Setup.#clonarColunaPrincipal(primeiraColuna, fase);
            arrayInimigos.push(...colunaClone);
        }

        return new Setup(totalOndas, arrayInimigos, fase);
    }
}