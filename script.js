function openLetter() {
    const envelope = document.querySelector('.envelope');
    const letter = document.getElementById('letter');
    const flap = document.querySelector('.envelope-flap');
    
    // Animate envelope flap opening
    flap.style.transform = 'translateX(-50%) rotateX(180deg)';
    
    setTimeout(() => {
        envelope.style.transform = 'scale(0.8) rotateY(-10deg)';
        letter.classList.add('open');
    }, 500);
    
    // Add confetti effect
    createConfetti();
}

function createConfetti() {
    for(let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

// Add CSS for confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Auto-open on mobile for better UX
if(window.innerWidth <= 768) {
    setTimeout(openLetter, 1000);
}