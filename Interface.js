class Interface {

    static CATALOGO_CLASSES = [
        {
            id: 'Tank',
            nome: 'Tank',
            preco: 400,
            descricao: 'Vida aumenta em 30%, Dano de contato aumenta em 40%, torna-se mais lento.',
            pvBonus: 50,
            daBonus: 4,
            vm: 2.6,
            tiro: 'HeavyPlayer'
        },
        {
            id: 'Sniper',
            nome: 'Sniper',
            preco: 500,
            descricao: 'Disparos mais rápidos, e dano aumenta em 100%, pórem a cadencia dos disparos cai pela metade.',
            pvBonus: 0,
            daBonus: 9,
            vm: 3.4,
            tiro: 'SniperPlayer'
        },
        {
            id: 'Rapid',
            nome: 'Rápido',
            preco: 400,
            descricao: 'Mais veloz e mais cadencia de disparo, pórem cada tiro causa 30% menos dano.',
            pvBonus: 10,
            daBonus: 2,
            vm: 5.5,
            tiro: 'RapidPlayer'
        },
        {
            id: 'Shotgunner',
            nome: 'Shotgunner',
            preco: 500,
            descricao: 'Dispara 4 projéteis em leque por tiro, porem cada bala menos dano que o normal.',
            pvBonus: 20,
            daBonus: 5,
            vm: 3.8,
            tiro: 'ShotgunPlayer'
        }
    ];

    static #eventosVinculados = false;
    static #jogadorAtivo = null;

    static mostraTela(screenId, jogador) {
        if (jogador) {
            Interface.#jogadorAtivo = jogador;
            Interface.#garantirEstadoJogador(jogador);
        }

        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.querySelectorAll('.menu-overlay').forEach(el => {
            el.classList.remove('is-open');
            el.setAttribute('aria-hidden', 'true');
        });

        const target = document.getElementById(screenId);
        if (target) {
            target.classList.add('active');
        }
    }

    static hideAll() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.querySelectorAll('.menu-overlay').forEach(el => {
            el.classList.remove('is-open');
            el.setAttribute('aria-hidden', 'true');
        });
    }

    static renderizarFases(jogador) {
        const faseMaxima = jogador && typeof jogador.getNivel === 'function' ? jogador.getNivel() : 1;
        const grid = document.getElementById('stages-grid');
        if (!grid) return;

        const limite = Math.max(1, Math.min(16, Number(faseMaxima) || 1));
        grid.innerHTML = '';

        for (let i = 1; i <= limite; i++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'stage-btn';

            const isBoss = (i === 16);

            if (isBoss) {
                btn.classList.add('boss-stage');
                btn.innerHTML = `
                    <span>FASE ${i} — CHEFE</span>
                    <span class="stage-tag">Batalha Final</span>
                `;
            } else {
                btn.innerHTML = `
                    <span>${i}</span>
                    <span class="stage-tag">Fase</span>
                `;
            }

            btn.onclick = () => Desenho.iniciar(jogador, i);
            grid.appendChild(btn);
        }
    }

    static encerraJogoDerrota(fase) {
        Interface.hideAll();

        const scoreEl = document.getElementById('gameover-score');
        if (scoreEl) {
            scoreEl.textContent = `Nível ${fase}`;
        }

        const target = document.getElementById('gameover-screen');
        if (target) {
            target.classList.add('active');
        }
    }

    static encerraJogoVitoria(player, fase) {
        if (typeof noLoop === 'function') noLoop();

        const canvasEl = document.querySelector('canvas');
        if (canvasEl) canvasEl.style.display = 'none';

        Interface.hideAll();

        const target = document.getElementById('victory-screen');
        if (target) target.classList.add('active');

        Interface.#garantirEstadoJogador(player);

        let pontosRecebidos = fase * 50;
        if (player && typeof player.getNivel === 'function' && typeof player.setNivel === 'function') {
            if (fase == player.getNivel()) {
                player.setNivel(player.getNivel() + 1);
            }
        }

        if (player && typeof player.getCred === 'function' && typeof player.setCred === 'function') {
            player.setCred(player.getCred() + pontosRecebidos);
        } else if (player) {
            player.creditos = (player.creditos || 0) + pontosRecebidos;
        }

        const totalCred = player && typeof player.getCred === 'function'
            ? player.getCred()
            : (player ? player.creditos : 0);

        const creditsEl = document.getElementById('victory-credits');
        const scoreEl = document.getElementById('victory-score');

        if (creditsEl) {
            creditsEl.textContent = `+${pontosRecebidos} CR (Total: ${totalCred} CR)`;
        }
        if (scoreEl) {
            scoreEl.textContent = `Nível ${fase}`;
        }

        document.querySelectorAll('.credits-display').forEach(el => {
            el.textContent = totalCred;
        });
    }

    static #garantirEstadoJogador(player) {
        if (!player) return;
        const credAtual = typeof player.getCred === 'function' ? player.getCred() : player.creditos;
        if (typeof credAtual !== 'number') {
            if (typeof player.setCred === 'function') player.setCred(150);
            player.creditos = 150;
        } else if (typeof player.creditos !== 'number') {
            player.creditos = credAtual;
        }

        if (!Array.isArray(player.classesDesbloqueadas)) {
            player.classesDesbloqueadas = ['Padrao'];
        }
        if (!player.classeAtual) {
            player.classeAtual = 'Padrao';
        }
        if (typeof player.custoVida !== 'number') player.custoVida = 40;
        if (typeof player.custoDano !== 'number') player.custoDano = 50;
    }

    static #vincularEventos() {
        if (Interface.#eventosVinculados) return;
        Interface.#eventosVinculados = true;

        document.getElementById('btn-up-vida')?.addEventListener('click', () => {
            if (Interface.#jogadorAtivo) {
                Interface.comprarUpgradeVida(Interface.#jogadorAtivo);
            }
        });

        document.getElementById('btn-up-dano')?.addEventListener('click', () => {
            if (Interface.#jogadorAtivo) {
                Interface.comprarUpgradeDano(Interface.#jogadorAtivo);
            }
        });

        document.getElementById('btn-ir-classes')?.addEventListener('click', () => {
            if (Interface.#jogadorAtivo) {
                Interface.abrirClasses(Interface.#jogadorAtivo);
            }
        });

        document.getElementById('btn-voltar-loja')?.addEventListener('click', () => {
            if (Interface.#jogadorAtivo) {
                Interface.abrirLoja(Interface.#jogadorAtivo);
            }
        });
    }

    static comprarUpgradeVida(player) {
        Interface.#garantirEstadoJogador(player);
        if (player.creditos < player.custoVida) return false;

        player.creditos -= player.custoVida;
        if (typeof player.setCred === 'function') player.setCred(player.creditos);

        const novoMax = (typeof player.getPvMax === 'function' ? player.getPvMax() : 100) + 25;
        if (typeof player.setPvMax === 'function') player.setPvMax(novoMax);
        if (typeof player.setPv === 'function') player.setPv(novoMax);

        player.custoVida = Math.round(player.custoVida * 1.35);
        Interface.abrirLoja(player);
        return true;
    }

    static comprarUpgradeDano(player) {
        Interface.#garantirEstadoJogador(player);
        if (player.creditos < player.custoDano) return false;

        player.creditos -= player.custoDano;
        if (typeof player.setCred === 'function') player.setCred(player.creditos);

        const danoAtual = typeof player.getDa === 'function' ? player.getDa() : 10;
        if (typeof player.setDa === 'function') player.setDa(danoAtual + 4);
        if (typeof player.setDc === 'function') {
            const dcAtual = typeof player.getDc === 'function' ? player.getDc() : danoAtual;
            player.setDc(dcAtual + 4);
        }

        player.custoDano = Math.round(player.custoDano * 1.35);
        Interface.abrirLoja(player);
        return true;
    }

    static aplicarClasseNoJogador(player, classeCfg) {
        player.classeAtual = classeCfg.id;

        if (typeof player.setVm === 'function') player.setVm(classeCfg.vm);
        if (typeof player.setTiro === 'function') player.setTiro(classeCfg.tiro);

        if (!player.bonusClasseAplicado) player.bonusClasseAplicado = {};

        if (!player.bonusClasseAplicado[classeCfg.id]) {
            if (classeCfg.pvBonus > 0 && typeof player.setPvMax === 'function') {
                const pvMax = (typeof player.getPvMax === 'function' ? player.getPvMax() : 100) + classeCfg.pvBonus;
                player.setPvMax(pvMax);
                if (typeof player.setPv === 'function') player.setPv(pvMax);
            }
            if (classeCfg.daBonus > 0 && typeof player.setDa === 'function') {
                const da = (typeof player.getDa === 'function' ? player.getDa() : 10) + classeCfg.daBonus;
                player.setDa(da);
            }
            player.bonusClasseAplicado[classeCfg.id] = true;
        }
    }

    static selecionarOuComprarClasse(player, classeId) {
        Interface.#garantirEstadoJogador(player);
        const cfg = Interface.CATALOGO_CLASSES.find((c) => c.id === classeId);
        if (!cfg) return false;

        const jaTem = player.getClassList().includes(cfg.id);
        if (!jaTem) {
            if (player.getCred() < cfg.preco) return false;
            player.setCred(player.getCred() - cfg.preco);
            player.setClassList(cfg.id);
        }

        Interface.aplicarClasseNoJogador(player, cfg);
        Interface.abrirClasses(player);
        return true;
    }

    static abrirLoja(player) {
        Interface.#vincularEventos();
        Interface.#garantirEstadoJogador(player);
        Interface.#jogadorAtivo = player;
        Interface.hideAll();

        const pvMax = player.getPvMax();
        const dano = player.getDa();

        const statusEl = document.getElementById('loja-status');
        const custoVidaEl = document.getElementById('custo-vida');
        const custoDanoEl = document.getElementById('custo-dano');
        const lojaEl = document.getElementById('loja-menu');

        if (statusEl) {
            statusEl.textContent = `Créditos: ${player.getCred()} | PV Máx: ${pvMax} | Dano: ${dano}`;
        }
        if (custoVidaEl) {
            custoVidaEl.textContent = `${player.custoVida} créditos`;
        }
        if (custoDanoEl) {
            custoDanoEl.textContent = `${player.custoDano} créditos`;
        }
        if (lojaEl) {
            lojaEl.classList.add('is-open');
            lojaEl.setAttribute('aria-hidden', 'false');
        }
    }

    static abrirClasses(player) {
        Interface.#vincularEventos();
        Interface.#garantirEstadoJogador(player);
        Interface.#jogadorAtivo = player;
        Interface.hideAll();

        const statusEl = document.getElementById('classes-status');
        const listaEl = document.getElementById('classes-lista');
        const classesEl = document.getElementById('classes-menu');

        if (statusEl) {
            statusEl.textContent = `Créditos: ${player.getCred()} | Classe atual: ${player.getClass()}`; //fazer getClass
        }

        if (listaEl) {
            listaEl.innerHTML = '';
            Interface.CATALOGO_CLASSES.forEach((cfg) => {
                const desbloqueada = player.getClassList().includes(cfg.id);
                const equipada = player.getClass() == cfg.id; // fazer getClass

                const card = document.createElement('div');
                card.className = 'classe-card';

                const titulo = document.createElement('h3');
                titulo.textContent = cfg.nome;

                const desc = document.createElement('p');
                desc.textContent = cfg.descricao;

                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'btn-classe';
                btn.disabled = equipada;
                btn.textContent = equipada
                    ? 'Equipada'
                    : (desbloqueada ? 'Equipar Classe' : `Comprar (${cfg.preco} cr)`);

                btn.addEventListener('click', () => {
                    Interface.selecionarOuComprarClasse(player, cfg.id);
                });

                card.append(titulo, desc, btn);
                listaEl.appendChild(card);
            });
        }

        if (classesEl) {
            classesEl.classList.add('is-open');
            classesEl.setAttribute('aria-hidden', 'false');
        }
    }

    static toggleStars(isEnabled) {
        const bg = document.getElementById('stars-bg');
        if (bg) {
            bg.style.display = isEnabled ? 'block' : 'none';
        }
    }

    static getSettings() {
        const volumeEl = document.getElementById('opt-volume');
        const difficultyEl = document.getElementById('opt-difficulty');
        const starsEl = document.getElementById('opt-stars');

        return {
            volume: volumeEl ? Number(volumeEl.value) : 80,
            difficulty: difficultyEl ? difficultyEl.value : 'normal',
            stars: starsEl ? starsEl.checked : true
        };
    }
}