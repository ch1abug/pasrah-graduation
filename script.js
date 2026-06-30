// --------------------------
// ELEMENTS
// ---------------------------
const openingScreen = document.getElementById('opening');
const openBtn = document.getElementById('bukaUndangan');
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
const backTopBtn = document.getElementById('backTop');
const fadeSections = document.querySelectorAll('.fade-section');
const copyButtons = document.querySelectorAll('.btn-copy');
const countdownItems = document.querySelectorAll('.cd-item');

// --------------------------
// OPENING SCREEN
// ---------------------------
openBtn.addEventListener('click', () => {
    openingScreen.classList.add('hidden');
    // Play music
    bgMusic.play().catch(err => console.log('Auto-play blocked:', err));

    // Trigger confetti effect (optional celebration)
    triggerCelebration();
});

// --------------------------
// CELEBRATION EFFECT (confetti-like)
// ---------------------------
function triggerCelebration() {
    const colors = ['#f6c445', '#ff6b9d', '#7b3fbf', '#b28ae6', '#fada7a'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.cssText = `
                        position: fixed;
                        width: ${Math.random() * 10 + 4}px;
                        height: ${Math.random() * 10 + 4}px;
                        background: ${colors[Math.floor(Math.random() * colors.length)]};
                        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                        left: ${Math.random() * 100}vw;
                        top: -20px;
                        pointer-events: none;
                        z-index: 9998;
                        transition: all ${Math.random() * 2 + 1}s ease-out;
                        opacity: 1;
                        box-shadow: 0 0 6px rgba(255,255,255,0.3);
                    `;
            document.body.appendChild(particle);

            // Animate falling
            setTimeout(() => {
                particle.style.top = `${Math.random() * 80 + 20}vh`;
                particle.style.left = `${parseFloat(particle.style.left) + (Math.random() - 0.5) * 40}vw`;
                particle.style.opacity = '0';
                particle.style.transform = `rotate(${Math.random() * 720}deg) scale(${Math.random() * 0.5 + 0.5})`;
            }, 50);

            // Remove particle after animation
            setTimeout(() => {
                particle.remove();
            }, 3000);
        }, i * 30);
    }
}

// --------------------------
// MUSIC CONTROL
// ---------------------------
let isPlaying = true;
musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    } else {
        bgMusic.play();
        musicBtn.innerHTML = '<i class="fas fa-music"></i>';
    }
    isPlaying = !isPlaying;
});

// --------------------------
// DARK MODE DETECTION
// ---------------------------
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark-mode');
}
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (e.matches) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
});

// --------------------------
// FADE IN SECTIONS ON SCROLL
// ---------------------------
function fadeInSections() {
    const triggerPoint = window.innerHeight * 0.85;
    fadeSections.forEach((section, index) => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < triggerPoint) {
            setTimeout(() => {
                section.classList.add('active');
            }, index * 100);
        }
    });
}
window.addEventListener('scroll', fadeInSections);
window.addEventListener('load', fadeInSections);

// --------------------------
// BACK TO TOP
// ---------------------------
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backTopBtn.classList.add('show');
    } else {
        backTopBtn.classList.remove('show');
    }
});
backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --------------------------
// COUNTDOWN TIMER
// ---------------------------
const targetDate = new Date('2026-07-04T09:00:00+08:00'); // WITA = UTC+8

function updateCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

    // Add pulse animation when values change
    countdownItems.forEach(item => {
        const span = item.querySelector('span');
        span.style.transition = 'transform 0.15s ease';
        span.style.transform = 'scale(1.2)';
        setTimeout(() => {
            span.style.transform = 'scale(1)';
        }, 150);
    });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// --------------------------
// COPY REKENING
// ---------------------------
copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const rekening = btn.getAttribute('data-rekening');
        navigator.clipboard.writeText(rekening).then(() => {
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Tersalin!';
            btn.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
            btn.style.color = '#fff';
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.color = '';
            }, 2000);
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = rekening;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            textArea.remove();
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Tersalin!';
            setTimeout(() => {
                btn.innerHTML = originalText;
            }, 2000);
        });
    });
});

// --------------------------
// SMOOTH SCROLL FOR NAVIGATION
// ---------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// --------------------------
// PARALLAX EFFECT ON HERO
// ---------------------------
window.addEventListener('scroll', () => {
    const hero = document.querySelector('#hero');
    const scrolled = window.pageYOffset;
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.1 + 'px';
    }
});



// --------------------------
// TILT EFFECT ON GALLERY ITEMS (optional)
// ---------------------------
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        item.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'perspective(500px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
});

// --------------------------
// PREVENT ZOOM ON DOUBLE TAP (mobile)
// ---------------------------
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// --------------------------
// CONSOLE WELCOME
// ---------------------------
console.log('%c🎓 Selamat! 🎓', 'font-size: 24px; font-weight: bold; color: #7b3fbf;');
console.log('%cPasrah Tani Abdiyana Zai, S.Pt.', 'font-size: 16px; color: #f6c445;');
console.log('%cTerima kasih sudah membuka undangan ini!', 'font-size: 14px; color: #b28ae6;');