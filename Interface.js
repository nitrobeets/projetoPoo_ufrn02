class Interface {
    static credits = 500;
    static onStartGameCallback = null;

    static init(options = {}) {
        // Permite passar uma função para ser executada quando o jogo realmente iniciar
        if (options.onStartGame) {
            this.onStartGameCallback = options.onStartGame;
        }
        if (options.initialCredits !== undefined) {
            this.credits = options.initialCredits;
        }

        this.bindEvents();
        this.updateCreditsDisplay();
    }

    static bindEvents() {
        // Atalho de teclado (Enter ou Espaço) na tela de abertura
        document.addEventListener('keydown', (e) => {
            const splash = document.getElementById('splash-screen');
            if (splash && splash.classList.contains('active') && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                this.showScreen('main-menu');
            }
        });
    }

    static showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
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
    }

    static startGame() {
        this.hideAll();
        
        // Se você conectou uma função do seu jogo principal, ela será chamada aqui
        if (typeof this.onStartGameCallback === 'function') {
            this.onStartGameCallback(this.getSettings());
        } else {
            // Caso contrário, abre a tela placeholder padrão
            this.showScreen('game-screen');
        }
    }

    static buyItem(btnElement, price) {
        if (btnElement.classList.contains('owned')) return;

        if (this.credits >= price) {
            this.credits -= price;
            this.updateCreditsDisplay();

            btnElement.textContent = 'Comprado';
            btnElement.classList.add('owned');
            btnElement.disabled = true;
        } else {
            const originalText = btnElement.textContent;
            btnElement.textContent = 'Sem créditos';
            btnElement.style.borderColor = '#ff4757';
            btnElement.style.color = '#ff4757';

            setTimeout(() => {
                btnElement.textContent = originalText;
                btnElement.style.borderColor = '';
                btnElement.style.color = '';
            }, 1000);
        }
    }

    static addCredits(amount) {
        this.credits += amount;
        this.updateCreditsDisplay();
    }

    static updateCreditsDisplay() {
        document.querySelectorAll('.credits-display').forEach(el => {
            el.textContent = this.credits;
        });
    }

    static toggleStars(isEnabled) {
        const bg = document.getElementById('stars-bg');
        if (bg) {
            bg.style.display = isEnabled ? 'block' : 'none';
        }
    }

    static updateVolume(value) {
        const volText = document.getElementById('vol-value');
        if (volText) {
            volText.textContent = `${value}%`;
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

// Se estiver usando ES Modules (import/export), descomente a linha abaixo:
// export default Interface;