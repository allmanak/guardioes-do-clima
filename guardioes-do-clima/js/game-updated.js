// Elementos do DOM
const characterSelection = document.getElementById('character-selection');
const gamePlay = document.getElementById('game-play');
const gameResult = document.getElementById('game-result');
const scenarioContainer = document.getElementById('scenario-container');
const reflectionContainer = document.getElementById('reflection-container');
const characterAvatar = document.getElementById('character-avatar');
const characterName = document.getElementById('character-name');
const phaseInfo = document.getElementById('phase-info');
const progressFill = document.getElementById('progress-fill');
const scoreValue = document.getElementById('score-value');
const finalScore = document.getElementById('final-score');
const finalMessage = document.getElementById('final-message');
const playAgainBtn = document.getElementById('play-again');

// Variáveis do jogo
let currentCharacter = null;
let currentPhase = 0;
let score = 0;
let selectedOption = null;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    // Adicionar event listeners aos botões de personagens
    const characterBtns = document.querySelectorAll('.character-btn');
    characterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const character = btn.getAttribute('data-character');
            startGame(character);
        });
    });

    // Event listener para o botão de jogar novamente
    playAgainBtn.addEventListener('click', resetGame);
});

// Função para iniciar o jogo
function startGame(character) {
    currentCharacter = gameData[character];
    currentPhase = 0;
    score = 0;
    
    // Atualizar informações do personagem
    characterAvatar.src = currentCharacter.avatar;
    characterName.textContent = currentCharacter.name;
    scoreValue.textContent = score;
    
    // Esconder seleção de personagens e mostrar o jogo
    characterSelection.classList.remove('active');
    characterSelection.classList.add('hidden');
    gamePlay.classList.remove('hidden');
    gamePlay.classList.add('active');
    
    // Carregar a primeira fase
    loadPhase();
}

// Função para carregar uma fase
function loadPhase() {
    const phase = currentCharacter.phases[currentPhase];
    const totalPhases = currentCharacter.phases.length;
    
    // Atualizar informações da fase
    phaseInfo.textContent = `Fase ${phase.id} de ${totalPhases}`;
    progressFill.style.width = `${(currentPhase / totalPhases) * 100}%`;
    
    // Limpar o container de reflexão e escondê-lo
    reflectionContainer.innerHTML = '';
    reflectionContainer.classList.add('hidden');
    
    // Criar o HTML da fase
    const phaseHTML = `
        <img src="${phase.image}" alt="${phase.title}" class="scenario-image">
        <h3 class="scenario-title">${phase.title}</h3>
        <p class="scenario-description">${phase.description}</p>
        <p class="question">${phase.question}</p>
        <div class="options">
            ${shuffleOptions(phase.options).map(option => `
                <button class="option-btn" data-option="${option.id}" data-number="${option.number}">
                    <span class="option-letter">${option.id}</span>
                    ${option.text}
                </button>
            `).join('')}
        </div>
    `;
    
    scenarioContainer.innerHTML = phaseHTML;
    
    // Adicionar event listeners às opções
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const optionId = btn.getAttribute('data-option');
            selectOption(optionId);
        });
    });
}

// Função para embaralhar as opções
function shuffleOptions(options) {
    const shuffled = [...options];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Função para selecionar uma opção
function selectOption(optionId) {
    const phase = currentCharacter.phases[currentPhase];
    const option = phase.options.find(opt => opt.id === optionId);
    
    // Desabilitar todas as opções
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => {
        btn.disabled = true;
        
        // Marcar a opção correta e a selecionada
        const btnOptionId = btn.getAttribute('data-option');
        const btnOption = phase.options.find(opt => opt.id === btnOptionId);
        
        if (btnOptionId === optionId) {
            btn.classList.add(option.isCorrect ? 'correct' : 'wrong');
        } else if (btnOption.isCorrect) {
            btn.classList.add('correct');
        }
    });
    
    // Atualizar pontuação se a resposta estiver correta
    if (option.isCorrect) {
        score++;
        scoreValue.textContent = score;
    }
    
    // Aguardar 0.5 segundo e mostrar a reflexão (tempo reduzido conforme solicitado)
    setTimeout(() => {
        showReflection(option);
    }, 500);
}

// Função para mostrar a reflexão
function showReflection(option) {
    const phase = currentCharacter.phases[currentPhase];
    
    // Criar o HTML da reflexão
    const reflectionHTML = `
        <h3 class="reflection-title">Resultado da Escolha - Impacto:</h3>
        <p class="reflection-text">${option.result.impact}</p>
        <h4 class="learning-title">Aprendizado:</h4>
        <p class="learning-text">${option.result.learning}</p>
        <button class="btn-primary" id="continue-btn">Continuar</button>
    `;
    
    reflectionContainer.innerHTML = reflectionHTML;
    reflectionContainer.classList.remove('hidden');
    
    // Rolar para a reflexão
    reflectionContainer.scrollIntoView({ behavior: 'smooth' });
    
    // Adicionar event listener ao botão de continuar
    document.getElementById('continue-btn').addEventListener('click', () => {
        nextPhase();
    });
}

// Função para avançar para a próxima fase
function nextPhase() {
    currentPhase++;
    
    // Verificar se o jogo acabou
    if (currentPhase >= currentCharacter.phases.length) {
        endGame();
    } else {
        loadPhase();
        // Rolar para o topo
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Função para finalizar o jogo
function endGame() {
    // Esconder o jogo e mostrar o resultado
    gamePlay.classList.remove('active');
    gamePlay.classList.add('hidden');
    gameResult.classList.remove('hidden');
    gameResult.classList.add('active');
    
    // Atualizar pontuação final
    finalScore.textContent = `Você acertou ${score} de ${currentCharacter.phases.length} questões!`;
    
    // Mostrar mensagem personalizada
    finalMessage.textContent = finalMessages[score] || finalMessages[0];
}

// Função para reiniciar o jogo
function resetGame() {
    // Esconder o resultado e mostrar a seleção de personagens
    gameResult.classList.remove('active');
    gameResult.classList.add('hidden');
    characterSelection.classList.remove('hidden');
    characterSelection.classList.add('active');
    
    // Resetar variáveis
    currentCharacter = null;
    currentPhase = 0;
    score = 0;
    
    // Rolar para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

