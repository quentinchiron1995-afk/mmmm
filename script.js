// -----------------------------
// ELEMENTS
// -----------------------------
const pages = {
    sound: document.getElementById('page-sound'),
    home: document.getElementById('page-home'),
    rules: document.getElementById('page-rules'),
    menu: document.getElementById('page-menu'),
    game: document.getElementById('page-game')
};

const btnActivateSound = document.getElementById('btn-activate-sound');
const btnPlay = document.getElementById('btn-play');
const diffs = document.querySelectorAll('.diff');
const btnEndGame = document.getElementById('btn-end-game');
const btnBacks = document.querySelectorAll('.btn-back');
const chronoEl = document.getElementById('chrono');

// AUDIO
const bgMusic = document.getElementById("music");
bgMusic.volume = 1;

// -----------------------------
// SYSTEME DE PAGES
// -----------------------------
function showPage(page){
    Object.values(pages).forEach(p => p.classList.remove('active'));
    page.classList.add('active');
}

// -----------------------------
// CHRONOMETRE
// -----------------------------
let timerInterval = null;
let timeLeft = 0;

function startTimer(duration){
    clearInterval(timerInterval);
    timeLeft = duration;
    updateChrono();
    btnEndGame.style.display = 'none';

    timerInterval = setInterval(() => {
        timeLeft--;
        updateChrono();

        if(timeLeft <= 0){
            clearInterval(timerInterval);
            chronoEl.textContent = '00:00';
            btnEndGame.style.display = 'block';

            // Jouer le son coups (nouvelle instance pour PC et mobile)
            const coupsAudio = new Audio("coups.mp3");
            coupsAudio.volume = 1;
            coupsAudio.play().catch(err => console.log("Erreur lecture coups :", err));
        }
    }, 1000);
}

function updateChrono(){
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    chronoEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

// -----------------------------
// EVENEMENTS
// -----------------------------

// 1️⃣ Activer la musique et débloquer les sons sur mobile
btnActivateSound.addEventListener('click', () => {
    // Lancer musique (ne pas await)
    bgMusic.play().catch(e => console.log("Erreur lecture musique :", e));

    // Débloquer le canal audio pour SFX sur mobile
    const testAudio = new Audio("coups.mp3");
    testAudio.volume = 0;
    testAudio.play().then(() => {
        setTimeout(() => {
            testAudio.pause();
            testAudio.currentTime = 0;
        }, 50);
    }).catch(e => {});

    // Passer à la page accueil immédiatement
    showPage(pages.home);
});

// 2️⃣ Jouer → menu difficulté
btnPlay.addEventListener('click', () => showPage(pages.menu));

// 3️⃣ Choix difficulté → lancer chrono
diffs.forEach(d => {
    d.addEventListener('click', () => {
        const sec = parseInt(d.dataset.sec);
        startTimer(sec);
        showPage(pages.game);
    });
});

// 4️⃣ Fin du chrono → retour au menu
btnEndGame.addEventListener('click', () => {
    showPage(pages.menu);
    btnEndGame.style.display = 'none';
});

// 5️⃣ Boutons retour → accueil
btnBacks.forEach(b => b.addEventListener('click', () => {
    clearInterval(timerInterval);
    btnEndGame.style.display = 'none';
    showPage(pages.home);
}));
