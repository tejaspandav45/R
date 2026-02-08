// Initialize Aura Background Bubbles
document.addEventListener('DOMContentLoaded', () => {
    const aura = document.getElementById('sunset-aura');
    for(let i=0; i<8; i++) {
        const g = document.createElement('div');
        g.className = 'pulse-glow';
        const size = Math.random() * 300 + 200;
        g.style.width = size + 'px'; 
        g.style.height = size + 'px';
        g.style.left = Math.random() * 100 + 'vw';
        g.style.top = Math.random() * 100 + 'vh';
        aura.appendChild(g);
    }
});

// Transition from Welcome to Content
function unlock() {
    gsap.to("#view1", { 
        opacity: 0, 
        scale: 0.9, 
        y: -20, 
        duration: 1.5, 
        ease: "power2.inOut", 
        onComplete: () => {
            document.getElementById('view1').style.display = 'none';
            const v2 = document.getElementById('view2');
            v2.style.display = 'block';
            setTimeout(() => v2.classList.add('card-active'), 50);
        }
    });
}

// Sunflower & Rose Bloom Effect
function triggerBloom() {
    const overlay = document.getElementById('bloom-overlay');
    overlay.style.display = 'block';
    document.getElementById('bloom-btn').style.display = 'none';
    
    // Create 150 floating elements
    for(let i=0; i<150; i++) {
        setTimeout(() => {
            const p = document.createElement('div');
            p.className = 'petal';
            p.innerText = Math.random() > 0.45 ? '🌻' : '🌹';
            p.style.left = Math.random() * 95 + 'vw';
            p.style.top = '-60px';
            overlay.appendChild(p);

            gsap.to(p, {
                y: Math.random() * 85 + 5 + 'vh',
                x: "+=" + (Math.random() - 0.5) * 180,
                rotation: Math.random() * 720,
                duration: 6 + Math.random() * 4,
                ease: "power1.out",
                onComplete: () => p.remove() // Clean up DOM
            });
        }, i * 25);
    }

    // Reveal the Invitation and Buttons
    gsap.to("#invite", { opacity: 1, y: 0, duration: 2, delay: 1 });
    
    setTimeout(() => {
        const res = document.getElementById('responses');
        res.style.display = 'flex';
        gsap.from(res, { opacity: 0, y: 10, duration: 1.5 });
    }, 3000);
}

// Mailto Response Logic
function confirmResponse(answer) {
    const sub = encodeURIComponent(`Lunch Response: ${answer} 🌻`);
    const body = encodeURIComponent(
        `Tejas, Vaishnavi has read your message and responded: "${answer}".\n\n` +
        `Forever Promise: I'll choose you until all these sunflowers die.`
    );
    window.location.href = `mailto:tpandav93@gmail.com?subject=${sub}&body=${body}`;
}

// Subtle Mouse Parallax Effect
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 12;
    const y = (e.clientY / window.innerHeight - 0.5) * 12;
    gsap.to(".heart-card", { x: x, y: y, duration: 3, ease: "power2.out" });
});