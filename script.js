// --- script.js ---

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. CURSOR MAGNÉTICO & SEGUIDOR
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    // Solo activamos en escritorio
    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("mousemove", (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // El punto sigue instantáneamente
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // El círculo externo tiene un pequeño retraso (efecto fluido)
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Efecto Hover en enlaces
        const links = document.querySelectorAll('a, button, .product-card');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorOutline.style.background = 'rgba(212, 175, 55, 0.1)';
                cursorOutline.style.borderColor = 'transparent';
            });
            link.addEventListener('mouseleave', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.background = 'transparent';
                cursorOutline.style.borderColor = 'rgba(255,255,255,0.2)';
            });
        });
    }

    // 2. ANIMACIÓN SCROLL REVEAL (CORTINA)
    const observerOptions = {
        threshold: 0.15, // Se activa al ver el 15% del elemento
        rootMargin: "0px"
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-img').forEach(el => scrollObserver.observe(el));

    // 3. NAVBAR SCROLL EFFECT
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});
