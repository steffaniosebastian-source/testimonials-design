// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe all testimonial cards
document.querySelectorAll('.testimonial-card').forEach(card => {
    observer.observe(card);
});

// Add interactive hover effect
document.querySelectorAll('.testimonial-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.filter = 'brightness(1.05)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.filter = 'brightness(1)';
    });
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const cards = document.querySelectorAll('.testimonial-card');
    
    cards.forEach((card, index) => {
        const yPos = scrolled * (0.5 + index * 0.05);
        const scale = card.classList.contains('large') ? 1.02 : 1;
        card.style.transform = `translateY(${yPos * 0.3}px) scale(${scale})`;
    });
});

// Stagger load animation for initial page load
window.addEventListener('load', () => {
    const cards = document.querySelectorAll('.testimonial-card');
    cards.forEach((card, index) => {
        card.style.animation = `scaleIn 0.6s ease-out forwards`;
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// Add click animation
document.querySelectorAll('.testimonial-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
    });
});