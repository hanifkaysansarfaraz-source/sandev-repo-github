// Toggle menu mobile
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Animasi progress bar saat scroll
    const progressBars = document.querySelectorAll('.progress-animate');
    
    function animateProgressBars() {
        progressBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
            
            if (isVisible && !bar.classList.contains('animated')) {
                bar.style.width = bar.getAttribute('data-width') || bar.style.width;
                bar.classList.add('animated');
            }
        });
    }
    
    // Inisialisasi width untuk progress bars
    progressBars.forEach(bar => {
        const targetClass = bar.className.includes('html') ? 90 : 
                           bar.className.includes('css') ? 85 : 65;
        bar.setAttribute('data-width', targetClass + '%');
    });
    
    // Jalankan saat load dan scroll
    window.addEventListener('load', animateProgressBars);
    window.addEventListener('scroll', animateProgressBars);
    
    // Animasi teks saat scroll
    const animatedElements = document.querySelectorAll('.animate-text, .fade-in');
    
    function checkScroll() {
        animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight - 100;
            
            if (isVisible) {
                el.style.animationPlayState = 'running';
            }
        });
    }
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Jalankan sekali saat load
    
    // Hover effect untuk card
    const cards = document.querySelectorAll('.hero-card, .about-card, .contact-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Efek ketikan untuk teks hero (opsional)
    const heroTitle = document.querySelector('.hero-text h2');
    if (heroTitle && !sessionStorage.getItem('titleAnimated')) {
        const originalText = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                heroTitle.innerHTML += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                sessionStorage.setItem('titleAnimated', 'true');
            }
        }
        
        // Mulai efek ketikan setelah delay
        setTimeout(typeWriter, 500);
    }
});