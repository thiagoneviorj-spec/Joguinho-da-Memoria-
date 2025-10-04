document.addEventListener('DOMContentLoaded', () => {

    // Seletores para as telas
    const mainMenu = document.getElementById('main-menu');
    const gameContainer = document.getElementById('game-container');
    const surpriseScreen = document.getElementById('surprise-screen');

    // Seletores dos botões de navegação
    const startButton = document.getElementById('start-button');
    const surpriseButton = document.getElementById('surprise-button');
    const backButton = document.getElementById('back-button');
    const backToMenuButton = document.getElementById('back-to-menu-button');
    const playAgainButton = document.getElementById('play-again-button');

    // Seletores dos elementos do jogo
    const memoryGame = document.querySelector('.memory-game');
    const restartButton = document.getElementById('restartButton');

    // Seletores dos Modais
    const modalOverlay = document.getElementById('modal-overlay');
    const phraseModal = document.getElementById('phrase-modal');
    const modalText = document.getElementById('modal-text');
    const closeModalButton = document.getElementById('close-modal');
    const victoryModal = document.getElementById('victory-modal');

    // Seletores de Áudio
    const matchSound = document.getElementById('match-sound');
    const victorySound = document.getElementById('victory-sound');

    // --- LÓGICA DE NAVEGAÇÃO ENTRE TELAS ---
    const allScreens = [mainMenu, gameContainer, surpriseScreen];

    function showScreen(screenToShow) {
        allScreens.forEach(screen => screen.classList.add('hidden'));
        screenToShow.classList.remove('hidden');
    }

    startButton.addEventListener('click', () => {
        showScreen(gameContainer);
        createBoard();
    });

    surpriseButton.addEventListener('click', () => {
        showScreen(surpriseScreen);
    });

    backButton.addEventListener('click', () => {
        showScreen(mainMenu);
    });

    backToMenuButton.addEventListener('click', () => {
        showScreen(mainMenu);
    });

    playAgainButton.addEventListener('click', () => {
        victoryModal.classList.add('hidden');
        createBoard();
    });

    // --- LÓGICA DO JOGO DA MEMÓRIA ---
    const cardData = [
        { imageName: 'foto1', phrase: 'Você estava simplesmente radiante nesse dia!' },
        { imageName: 'foto2', phrase: 'Nossa primeira viagem... inesquecível! ❤' },
        { imageName: 'foto3', phrase: 'Lembro como se fosse hoje. Meu coração disparou.' },
        { imageName: 'foto4', phrase: 'Adoro essa sua risada. É a minha música favorita.' },
        { imageName: 'foto5', phrase: 'O melhor "sim" da minha vida.' },
        { imageName: 'foto6', phrase: 'Cada momento com você é um presente.' },
        { imageName: 'foto7', phrase: 'Obrigado por ser minha parceira de aventuras.' },
        { imageName: 'foto8', phrase: 'Te amo mais a cada dia que passa.' }
    ];

    let hasFlippedCard = false;
    let lockBoard = false;
    let firstCard, secondCard;
    let matchedPairs = 0;

    function createBoard() {
        memoryGame.innerHTML = '';
        matchedPairs = 0;
        victoryModal.classList.add('hidden');
        const gameCardsData = [...cardData, ...cardData];
        shuffle(gameCardsData);

        gameCardsData.forEach(data => {
            const card = document.createElement('div');
            card.classList.add('memory-card');
            card.dataset.framework = data.imageName;
            card.innerHTML = `
                <div class="front-face">
                    <img src="img/${data.imageName}.jpg" alt="Foto do Casal">
                </div>
                <div class="back-face">❤</div>
            `;
            card.addEventListener('click', flipCard);
            memoryGame.appendChild(card);
        });
        resetBoard();
    }

    function checkForMatch() {
        const isMatch = firstCard.dataset.framework === secondCard.dataset.framework;

        if (isMatch) {
            matchSound.currentTime = 0;
            matchSound.play();
            disableCards();
            matchedPairs++;

            const matchedImageName = firstCard.dataset.framework;
            const matchedDataObject = cardData.find(data => data.imageName === matchedImageName);

            setTimeout(() => {
                showPhraseModal(matchedDataObject.phrase);
            }, 600);

            // CONDIÇÃO DE VITÓRIA
            if (matchedPairs === cardData.length) {
                setTimeout(() => {
                    victorySound.currentTime = 0;
                    victorySound.play();
                    victoryModal.classList.remove('hidden');
                }, 1500); // Aumentei o tempo para dar tempo da última frase aparecer e fechar
            }
        } else {
            unflipCards();
        }
    }

    function shuffle(array) { for (let i = array.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]]; } }

    function flipCard() { if (lockBoard || this === firstCard) return;
        this.classList.add('flip'); if (!hasFlippedCard) { hasFlippedCard = true;
            firstCard = this; return; }
        secondCard = this;
        checkForMatch(); }

    function disableCards() { firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        resetBoard(); }

    function unflipCards() { lockBoard = true;
        setTimeout(() => { firstCard.classList.remove('flip');
            secondCard.classList.remove('flip');
            resetBoard(); }, 1200); }

    function resetBoard() {
        [hasFlippedCard, lockBoard] = [false, false];
        [firstCard, secondCard] = [null, null]; }

    restartButton.addEventListener('click', createBoard);

    // --- Funções do Modal de Frase ---
    function showPhraseModal(phrase) { modalText.textContent = phrase;
        modalOverlay.classList.remove('hidden');
        phraseModal.classList.remove('hidden'); }

    function hidePhraseModal() { modalOverlay.classList.add('hidden');
        phraseModal.classList.add('hidden'); }
    closeModalButton.addEventListener('click', hidePhraseModal);
    modalOverlay.addEventListener('click', hidePhraseModal);

    // Estado inicial: Exibe o menu principal
    showScreen(mainMenu);
});