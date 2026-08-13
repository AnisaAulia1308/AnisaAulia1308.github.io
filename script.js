const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const particles = [];
for (let i = 0; i < 40; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        ctx.beginPath();
        ctx.fillStyle = 'rgba(200, 169, 106, 0.15)';
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// SCROLL REVEAL
const reveals = document.querySelectorAll('.scroll-reveal');
function revealOnScroll() {
    reveals.forEach(reveal => {
        const top = reveal.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            reveal.classList.add('active');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// COUNTER
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    const update = () => {
        const target = +counter.dataset.target;
        const count = +counter.innerText;
        const inc = target / 150;
        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(update, 10);
        } else {
            counter.innerText = target + '+';
        }
    };
    update();
});

// FORM
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim.');
    this.reset();
});

// SMOOTH SCROLL
document.querySelectorAll('nav a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// CV MODAL
function openCV() {
    const modal = document.getElementById('cvModal');
    if (modal) {
        modal.classList.add('active');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}
function closeCV() {
    const modal = document.getElementById('cvModal');
    if (modal) {
        modal.classList.remove('active');
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}
document.getElementById('cvModal')?.addEventListener('click', function(e) {
    if (e.target === this) closeCV();
});
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeCV();
});
function downloadCV() { window.print(); }

// PROGRESS BAR
const progressBars = document.querySelectorAll('.progress');
function animateProgress() {
    progressBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => { bar.style.width = width; }, 200);
        }
    });
}
window.addEventListener('scroll', animateProgress);
animateProgress();

console.log('🚀 Portofolio Anisa Aulia siap!');