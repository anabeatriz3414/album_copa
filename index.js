let album = {
    Brasil: [],
    França: [],
    Espanha: []
};

let stickersData = {
    Brasil: [
        {
            id: 1,
            nome: "Alisson",
            posicao: "Goleiro",
            foto: "https://www.ogol.com.br/img/jogadores/new/56/14/95614_alisson_becker_20250815201322.png",
            raro: true
        },
        {
            id: 2,
            nome: "Marquinhos",
            posicao: "Zagueiro",
            foto: "jogador.png",
            raro: false
        },
        {
            id: 3,
            nome: "Casemiro",
            posicao: "Volante",
            foto: "https://www.ogol.com.br/img/jogadores/new/56/21/95621_casemiro_20250920212010.png",
            raro: false
        },
        {
            id: 4,
            nome: "Neymar",
            posicao: "Atacante",
            foto: "neymar.png",
            raro: true
        },
        {
            id: 5,
            nome: "Vinicius Jr",
            posicao: "Atacante",
            foto: "vini.png",
            raro: true
        }
    ],
    França: [
        {
            id: 1,
            nome: "Mbappé",
            posicao: "Atacante",
            foto: "mbappe.png",
            raro: true
        },
        {
            id: 2,
            nome: "Griezmann",
            posicao: "Atacante",
            foto: "Griezmann.png",
            raro: false
        },
        {
            id: 3,
            nome: "Kanté",
            posicao: "Volante",
            foto: "kante.png",
            raro: false
        },
        {
            id: 4,
            nome: "Varane",
            posicao: "Zagueiro",
            foto: "varane.png",
            raro: true
        },
        {
            id: 5,
            nome: "Lloris",
            posicao: "Goleiro",
            foto: "lloris.png",
            raro: false
        }
    ],
    Espanha: [
        {
            id: 1,
            nome: "Rodri",
            posicao: "Volante",
            foto: "rodri.png",
            raro: true
        },
        {
            id: 2,
            nome: "Pedri",
            posicao: "Meia",
            foto: "pedri.png",
            raro: false
        },
        {
            id: 3,
            nome: "Gavi",
            posicao: "Meia",
            foto: "gavi.png",
            raro: false
        },
        {
            id: 4,
            nome: "Morata",
            posicao: "Atacante",
            foto: "morata.png",
            raro: true
        },
        {
            id: 5,
            nome: "Unai Simón",
            posicao: "Goleiro",
            foto: "unai.png",
            raro: true
        }
    ]
};

let duplicates = 0;
let currentPage = 'Brasil';

// Variável global para gerenciar a instalação da PWA
let deferredPrompt;

// Escutador do evento de instalação (Captura o aviso do navegador)
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    const installBtn = document.getElementById('install-btn');
    if (installBtn) {
        installBtn.style.display = 'inline-block';
    }
});

function saveToLocalStorage() {
    localStorage.setItem('copa2026_album', JSON.stringify(album));
    localStorage.setItem('copa2026_duplicates', duplicates);
}

function loadFromLocalStorage() {
    const savedAlbum = localStorage.getItem('copa2026_album');
    const savedDuplicates = localStorage.getItem('copa2026_duplicates');

    if (savedAlbum) {
        album = JSON.parse(savedAlbum);
    } else {
        for (let pais in album) {
            album[pais] = new Array(stickersData[pais].length).fill(false);
        }
    }

    duplicates = savedDuplicates ? parseInt(savedDuplicates) : 0;
}

function updateUI() {
    updateProgress();
    const duplicateCountSpan = document.getElementById('duplicate-count');
    if (duplicateCountSpan) {
        duplicateCountSpan.innerText = duplicates;
    }
    renderAlbum();
}

function updateProgress() {
    let totalColadas = 0;
    let totalFigurinhas = 0;

    for (let pais in album) {
        totalFigurinhas += album[pais].length;
        totalColadas += album[pais].filter(colada => colada).length;
    }

    const percent = totalFigurinhas > 0 ? (totalColadas / totalFigurinhas) * 100 : 0;
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
        progressBar.style.width = `${percent}%`;
    }

    const progressText = document.getElementById('progress-text');
    if (progressText) {
        progressText.innerText = `${totalColadas}/${totalFigurinhas} figurinhas coladas`;
    }
}

function renderAlbum() {
    const grid = document.getElementById('album-grid');
    if (!grid) return;

    const pais = currentPage;
    const stickers = stickersData[pais];

    grid.innerHTML = stickers.map((sticker, index) => {
        const isColada = album[pais][index];
        const cardClass = `sticker-card ${sticker.raro ? 'rare' : ''}`;

        if (isColada) {
            return `
                <div class="${cardClass}" onclick="colarFigurinha('${pais}', ${index})">
                    <div class="sticker-slot">
                        <div class="filled-sticker">
                            <img src="${sticker.foto}" class="player-photo">
                            <h3>${sticker.nome}</h3>
                            <p>${sticker.posicao}</p>
                        </div>
                    </div>
                    <div class="sticker-info">
                        <span class="sticker-number">#${sticker.id}</span>
                    </div>
                </div>
            `;
        }

        return `
            <div class="${cardClass}" onclick="colarFigurinha('${pais}', ${index})">
                <div class="sticker-slot">
                    <div class="empty-slot">
                        <span>❓</span>
                        <p>Figurinha #${sticker.id}</p>
                        <p>${sticker.nome}</p>
                    </div>
                </div>
                <div class="sticker-info">
                    <span class="sticker-number">#${sticker.id}</span>
                </div>
            </div>
        `;
    }).join('');
}

window.mudarPagina = function(pais) {
    currentPage = pais;

    document.body.classList.remove('pagina-brasil', 'pagina-franca', 'pagina-espanha');

    if (pais === 'Brasil') document.body.classList.add('pagina-brasil');
    if (pais === 'França') document.body.classList.add('pagina-franca');
    if (pais === 'Espanha') document.body.classList.add('pagina-espanha');

    const botoes = document.querySelectorAll('.tab-btn');
    botoes.forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.includes(pais)) {
            btn.classList.add('active');
        }
    });

    renderAlbum();
};

window.colarFigurinha = function(pais, index) {
    if (!album[pais][index]) {
        if (duplicates > 0) {
            const usarRepetida = confirm(`Usar uma figurinha repetida para colar ${stickersData[pais][index].nome}?`);
            if (usarRepetida) {
                album[pais][index] = true;
                duplicates--;
                saveToLocalStorage();
                updateUI();
                alert(`✅ ${stickersData[pais][index].nome} colado!`);
            }
        } else {
            alert(`❌ Sem figurinhas repetidas! Abra pacotinhos.`);
        }
    } else {
        alert(`⚠️ ${stickersData[pais][index].nome} já está colado!`);
    }
};

function abrirPacotinho() {
    const paises = ['Brasil', 'França', 'Espanha'];
    const novasFigurinhas = [];

    for (let i = 0; i < 3; i++) {
        const paisSorteado = paises[Math.floor(Math.random() * paises.length)];
        const stickerIndex = Math.floor(Math.random() * stickersData[paisSorteado].length);
        const sticker = stickersData[paisSorteado][stickerIndex];

        if (!album[paisSorteado][stickerIndex]) {
            album[paisSorteado][stickerIndex] = true;
            novasFigurinhas.push(`${paisSorteado}: ${sticker.nome} (NOVO!)`);
        } else {
            duplicates++;
            novasFigurinhas.push(`${paisSorteado}: ${sticker.nome} (REPETIDA)`);
        }
    }

    saveToLocalStorage();
    updateUI();
    alert(`📦 Pacotinho aberto!\n\n${novasFigurinhas.join('\n')}\n\n🃏 Repetidas acumuladas: ${duplicates}`);
}

function resetarAlbum() {
    if (confirm('⚠️ Tem certeza? Isso vai apagar TODAS as figurinhas coladas!')) {
        for (let pais in album) {
            album[pais] = new Array(stickersData[pais].length).fill(false);
        }
        duplicates = 0;
        saveToLocalStorage();
        updateUI();
        alert('✅ Álbum resetado com sucesso!');
    }
}

function adicionarRepetida() {
    duplicates++;
    saveToLocalStorage();
    updateUI();
    alert(`🎲 +1 figurinha repetida! Total: ${duplicates}`);
}

// Inicializador e Configuração dos Eventos
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();

    const packBtn = document.getElementById('pack-btn');
    const resetBtn = document.getElementById('reset-btn');
    const addDuplicateBtn = document.getElementById('add-duplicate-btn');
    const installBtn = document.getElementById('install-btn');

    if (packBtn) packBtn.addEventListener('click', abrirPacotinho);
    if (resetBtn) resetBtn.addEventListener('click', resetarAlbum);
    if (addDuplicateBtn) addDuplicateBtn.addEventListener('click', adicionarRepetida);

    // Lógica do clique no Botão de Instalação
    if (installBtn) {
        if (deferredPrompt) {
            installBtn.style.display = 'inline-block';
        }

        installBtn.addEventListener('click', async () => {
            if (!deferredPrompt) return;
            
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            console.log(`Escolha do usuário: ${outcome}`);
            
            deferredPrompt = null;
            installBtn.style.display = 'none';
        });
    }

    document.body.classList.add('pagina-brasil');
    updateUI();
    renderAlbum();
});

// Remove o botão se o aplicativo for instalado com sucesso pelo usuário
window.addEventListener('appinstalled', () => {
    console.log('O app do Álbum da Copa 2026 foi instalado!');
    const installBtn = document.getElementById('install-btn');
    if (installBtn) {
        installBtn.style.display = 'none';
    }
});

// Registro do Service Worker para suporte Offline e PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(() => console.log('Service Worker registrado com sucesso!'))
            .catch((err) => console.log('Erro ao registrar o Service Worker:', err));
    });
}