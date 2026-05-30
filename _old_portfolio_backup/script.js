// ==================== GLOBAL VARIABLES ====================
let currentSlide = 0;
let currentCertSlide = 0;

// ==================== CHOICE PAGE (index.html) ====================
// Code Canvas Animation
function initCodeCanvas() {
    const canvas = document.getElementById('codeCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const chars = '01</>{}[]();=+-*&|!@#$%^';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function drawCode() {
        ctx.fillStyle = 'rgba(111, 86, 67, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#f5f1ed';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    setInterval(drawCode, 50);
}

// Navigation function
function navigateTo(page) {
    window.location.href = page;
}

// ==================== NAVBAR ====================
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const burger = document.querySelector('.burger');
    navLinks.classList.toggle('active');
    burger.classList.toggle('active');
}

// Close menu when clicking on a link
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const nav = document.querySelector('.nav-links');
            const burger = document.querySelector('.burger');
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                burger.classList.remove('active');
            }
        });
    });
});

// ==================== SCROLL REVEAL ANIMATION ====================
function revealOnScroll() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
}

// ==================== POETRY CAROUSEL ====================
function moveCarousel(direction) {
    const poems = document.querySelectorAll('.poem-card');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    
    if (!poems.length) return;

    poems[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide += direction;

    if (currentSlide >= poems.length) {
        currentSlide = 0;
    }
    if (currentSlide < 0) {
        currentSlide = poems.length - 1;
    }

    poems[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function jumpToSlide(index) {
    const poems = document.querySelectorAll('.poem-card');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    
    if (!poems.length) return;

    poems[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide = index;

    poems[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// ==================== CERTIFICATIONS CAROUSEL ====================
function moveCertCarousel(direction) {
    const certs = document.querySelectorAll('.cert-card');
    const dots = document.querySelectorAll('#certDots .dot');
    
    if (!certs.length) return;

    certs[currentCertSlide].classList.remove('active');
    dots[currentCertSlide].classList.remove('active');

    currentCertSlide += direction;

    if (currentCertSlide >= certs.length) {
        currentCertSlide = 0;
    }
    if (currentCertSlide < 0) {
        currentCertSlide = certs.length - 1;
    }

    certs[currentCertSlide].classList.add('active');
    dots[currentCertSlide].classList.add('active');
}

function jumpToCert(index) {
    const certs = document.querySelectorAll('.cert-card');
    const dots = document.querySelectorAll('#certDots .dot');
    
    if (!certs.length) return;

    certs[currentCertSlide].classList.remove('active');
    dots[currentCertSlide].classList.remove('active');

    currentCertSlide = index;

    certs[currentCertSlide].classList.add('active');
    dots[currentCertSlide].classList.add('active');
}

// ==================== TYPING EFFECT ====================
function typeText() {
    const textElement = document.querySelector('.typing-text');
    if (!textElement) return;

    const texts = [
        'npm install awesome-portfolio',
        'git commit -m "Building dreams"',
        'const skills = ["JavaScript", "React", "Node.js"]',
        'console.log("Hello, World!")'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            textElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

// ==================== SKILL BARS ANIMATION ====================
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.progress');
    
    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        if (bar.getBoundingClientRect().top < window.innerHeight) {
            bar.style.width = progress + '%';
        }
    });
}

// ==================== STATS COUNTER ANIMATION ====================
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;

        if (stat.getBoundingClientRect().top < window.innerHeight && !stat.classList.contains('counted')) {
            stat.classList.add('counted');
            
            const updateCounter = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target.toLocaleString();
                    clearInterval(updateCounter);
                } else {
                    stat.textContent = Math.floor(current).toLocaleString();
                }
            }, 20);
        }
    });
}

// ==================== SMOOTH SCROLL ====================
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ==================== PARALLAX EFFECT ====================
function parallaxEffect() {
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        const scrolled = window.pageYOffset;
        heroVideo.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
}

// ==================== AUTO CAROUSEL ====================
let autoCarouselInterval;

function startAutoCarousel() {
    autoCarouselInterval = setInterval(() => {
        if (document.querySelector('.poem-card')) {
            moveCarousel(1);
        }
        if (document.querySelector('.cert-card')) {
            moveCertCarousel(1);
        }
    }, 5000);
}

function stopAutoCarousel() {
    clearInterval(autoCarouselInterval);
}

// ==================== EVENT LISTENERS ====================
window.addEventListener('scroll', function() {
    revealOnScroll();
    animateSkillBars();
    animateStats();
    parallaxEffect();
});

// ==================== INITIALIZE ON PAGE LOAD ====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize code canvas for choice page
    initCodeCanvas();
    
    // Initialize typing effect for professional page
    typeText();
    
    // Reveal elements already in view
    revealOnScroll();
    
    // Start auto carousel
    startAutoCarousel();
    
    // Stop auto carousel on user interaction
    const carouselBtns = document.querySelectorAll('.carousel-btn');
    carouselBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            stopAutoCarousel();
            setTimeout(startAutoCarousel, 10000);
        });
    });
    
    // Add hover effect to panels on choice page
    const panels = document.querySelectorAll('.panel');
    panels.forEach(panel => {
        panel.addEventListener('click', function() {
            const link = this.getAttribute('data-link');
            if (link) {
                window.location.href = link;
            }
        });
    });

    // Add tilt effect to video cards
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // Add glow effect to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', x + 'px');
            card.style.setProperty('--mouse-y', y + 'px');
        });
    });
});

// ==================== RESIZE HANDLER ====================
window.addEventListener('resize', function() {
    const canvas = document.getElementById('codeCanvas');
    if (canvas) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
});