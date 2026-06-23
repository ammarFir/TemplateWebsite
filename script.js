// ============================================
// 1. FULL PAGE SCROLL - EFEK TIKTOK (FIXED)
// ============================================
const sections = document.querySelectorAll('.section');
let currentIndex = 0;
let isScrolling = false;

// Buat scroll ke section tertentu
function scrollToSection(index) {
    if (index < 0 || index >= sections.length) return;
    if (isScrolling) return;
    
    isScrolling = true;
    sections[index].scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
    
    currentIndex = index;
    
    setTimeout(() => {
        isScrolling = false;
    }, 800);
}

// ===== MOUSE WHEEL =====
let wheelTimeout = false;

window.addEventListener('wheel', (e) => {
    if (isScrolling || wheelTimeout) return;
    
    e.preventDefault();
    
    const direction = e.deltaY > 0 ? 1 : -1;
    const newIndex = currentIndex + direction;
    
    if (newIndex >= 0 && newIndex < sections.length) {
        scrollToSection(newIndex);
    }
    
    wheelTimeout = true;
    setTimeout(() => {
        wheelTimeout = false;
    }, 800);
    
}, { passive: false });

// ===== TOUCH / HP =====
let touchStartY = 0;
let touchTimeout = false;

window.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

window.addEventListener('touchend', (e) => {
    if (isScrolling || touchTimeout) return;
    
    const touchEndY = e.changedTouches[0].screenY;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > 40) {
        const direction = diff > 0 ? 1 : -1;
        const newIndex = currentIndex + direction;
        
        if (newIndex >= 0 && newIndex < sections.length) {
            scrollToSection(newIndex);
        }
        
        touchTimeout = true;
        setTimeout(() => {
            touchTimeout = false;
        }, 800);
    }
}, { passive: true });

// ===== KEYBOARD =====
window.addEventListener('keydown', (e) => {
    if (isScrolling) return;
    
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const newIndex = currentIndex + 1;
        if (newIndex < sections.length) scrollToSection(newIndex);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const newIndex = currentIndex - 1;
        if (newIndex >= 0) scrollToSection(newIndex);
    }
});

// ============================================
// 2. BACK TO TOP BUTTON
// ============================================
const backBtn = document.getElementById('backTop');

// Munculin tombol kalo udah di bawah hero
window.addEventListener('scroll', () => {
    if (window.scrollY > window.innerHeight * 0.8) {
        backBtn.classList.add('visible');
    } else {
        backBtn.classList.remove('visible');
    }
});

// Kalo diklik, balik ke hero
backBtn.addEventListener('click', () => {
    if (isScrolling) return;
    scrollToSection(0);
});

// ============================================
// 3. TYPING EFFECT
// ============================================
const typingElement = document.getElementById('typingText');
const strings = [
    'Android & Web Programmer',
    'Junior Developer',
    'from Banjarmasin',
    'let\'s build something'
];

let stringIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentString = strings[stringIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentString.substring(0, charIndex - 1);
        charIndex--;
        
        if (charIndex === 0) {
            isDeleting = false;
            stringIndex = (stringIndex + 1) % strings.length;
            setTimeout(typeEffect, 300);
            return;
        }
        setTimeout(typeEffect, 40);
    } else {
        typingElement.textContent = currentString.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentString.length) {
            setTimeout(() => {
                isDeleting = true;
                setTimeout(typeEffect, 100);
            }, 2500);
            return;
        }
        setTimeout(typeEffect, 80);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeEffect, 500);
});

// ============================================
// 4. CUSTOM CURSOR
// ============================================
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');

if (dot && ring) {
    document.addEventListener('mousemove', (e) => {
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
        ring.style.left = e.clientX + 'px';
        ring.style.top = e.clientY + 'px';
    });
    
    const hoverElements = document.querySelectorAll('a, button, .skill-card, .project-item, .contact-item');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
}

// ============================================
// 5. SCROLL HINT HILANG
// ============================================
const hint = document.querySelector('.scroll-hint');
if (hint) {
    let hintHidden = false;
    window.addEventListener('scroll', () => {
        if (!hintHidden && window.scrollY > 100) {
            hint.style.opacity = '0';
            hint.style.transition = 'opacity 0.8s ease';
            hintHidden = true;
        }
    });
}

console.log('🚀 Ammar\'s website loaded!');