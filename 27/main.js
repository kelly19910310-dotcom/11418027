document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations on Scroll
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        
        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;
            
            if (revealTop < triggerBottom) {
                reveal.classList.add('active');
            }
        });
    };

    // Header interaction
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        revealOnScroll();
    };

    window.addEventListener('scroll', handleScroll);
    
    // Initial check
    handleScroll();

    // Smooth Scroll for CTA
    const cta = document.querySelector('.cta-button');
    cta.addEventListener('click', (e) => {
        if (cta.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = cta.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
