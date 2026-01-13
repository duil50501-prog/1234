document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Checkbox interaction for homework
    const homeworkItems = document.querySelectorAll('#homework li');
    homeworkItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            const icon = item.querySelector('i');
            if (icon.classList.contains('fa-check-circle')) {
                if (icon.style.color === 'rgb(204, 204, 204)' || icon.style.color === 'ccc') {
                    icon.style.color = '#7ed321';
                    item.style.textDecoration = 'line-through';
                    item.style.opacity = '0.6';
                } else {
                    icon.style.color = '#ccc';
                    item.style.textDecoration = 'none';
                    item.style.opacity = '1';
                }
            }
        });
    });

    // Add scroll animation (fade in)
    const cards = document.querySelectorAll('.card');
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});
