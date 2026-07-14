// Navigation Menu Toggle for Mobile
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinksContainer = document.getElementById('nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        // Simple toggle style if active
        if (navLinksContainer.classList.contains('active')) {
            navLinksContainer.style.display = 'flex';
            navLinksContainer.style.flexDirection = 'column';
            navLinksContainer.style.position = 'absolute';
            navLinksContainer.style.top = '100%';
            navLinksContainer.style.left = '0';
            navLinksContainer.style.width = '100%';
            navLinksContainer.style.background = 'rgba(10, 10, 15, 0.95)';
            navLinksContainer.style.padding = '20px';
            navLinksContainer.style.borderBottom = '1px solid var(--border-glass)';
        } else {
            navLinksContainer.removeAttribute('style');
        }
    });
}

// Active Nav Item on Scroll
const sections = document.querySelectorAll('section, header');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// Quotes Slider
const slides = document.querySelectorAll('.quote-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    let next = (currentSlide + 1) % slides.length;
    showSlide(next);
}

function startSlideShow() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetSlideShow() {
    clearInterval(slideInterval);
    startSlideShow();
}

dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        const targetIndex = parseInt(e.target.getAttribute('data-index'));
        showSlide(targetIndex);
        resetSlideShow();
    });
});

// Initialize Slideshow
startSlideShow();

// Counter Animation for Neymar Stats
const stats = document.querySelectorAll('.stat-num');
let startedCounter = false;

function startCounter() {
    stats.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        const count = +stat.innerText;
        const speed = 100; // lower is faster
        const increment = target / speed;

        const updateCount = () => {
            const currentCount = +stat.innerText;
            if (currentCount < target) {
                stat.innerText = Math.ceil(currentCount + increment);
                setTimeout(updateCount, 15);
            } else {
                stat.innerText = target + (stat.getAttribute('data-target') === '100' ? '%' : '+');
            }
        };
        updateCount();
    });
}

// Trigger stats counter when Neymar section is in viewport
const neymarSection = document.getElementById('neymar');
window.addEventListener('scroll', () => {
    if (!neymarSection) return;
    const sectionPos = neymarSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;

    if (sectionPos < screenPos && !startedCounter) {
        startCounter();
        startedCounter = true;
    }
});

// Soccer Particles Background
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 25;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class SoccerParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height + canvas.height;
        this.radius = Math.random() * 8 + 4;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = -(Math.random() * 1.5 + 0.5);
        this.alpha = Math.random() * 0.4 + 0.1;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.y < -50) {
            this.y = canvas.height + 50;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.strokeStyle = `rgba(57, 255, 20, ${this.alpha})`;
        ctx.lineWidth = 1.5;

        // Draw outer ring (ball representation)
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Draw internal lines representing soccer panels (simple hexagon/star)
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i * 2 * Math.PI) / 5;
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * this.radius, Math.sin(angle) * this.radius);
        }
        ctx.stroke();
        ctx.restore();
    }
}

function initParticles() {
    for (let i = 0; i < particleCount; i++) {
        particles.push(new SoccerParticle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Add hover particle burst effect to soccer button
const soccerBtn = document.querySelector('.btn-primary');
if (soccerBtn) {
    soccerBtn.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.8) {
            const rect = soccerBtn.getBoundingClientRect();
            const px = e.clientX;
            const py = e.clientY;
            
            const burst = new SoccerParticle();
            burst.x = px;
            burst.y = py;
            burst.speedY = -(Math.random() * 2 + 1);
            burst.speedX = (Math.random() - 0.5) * 3;
            burst.radius = Math.random() * 5 + 2;
            burst.alpha = 0.6;
            particles.push(burst);
            
            // Limit array size
            if (particles.length > 50) {
                particles.shift();
            }
        }
    });
}
