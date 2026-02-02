const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const qScreen = document.getElementById('question-screen');
const sScreen = document.getElementById('success-screen');

// No button runs away
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.position = 'absolute';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});

// Click Yes
yesBtn.addEventListener('click', () => {
    qScreen.classList.add('hidden');
    sScreen.classList.remove('hidden');
    // More hearts celebration!
    for(let i=0; i<50; i++) createHeart();
});

// Create Falling Hearts Effect
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    document.getElementById('bg-hearts').appendChild(heart);
    
    setTimeout(() => { heart.remove(); }, 5000);
}

setInterval(createHeart, 300);
