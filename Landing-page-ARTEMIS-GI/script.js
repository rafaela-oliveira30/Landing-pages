// 1. Dark Mode Toggle
const toggleSwitch = document.querySelector('#checkbox');
const currentTheme = localStorage.getItem('theme');

// Verifica se já existe uma preferência salva
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

toggleSwitch.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
});

// 2. FAQ Accordion Logic
const accordionBtns = document.querySelectorAll(".accordion-btn");

accordionBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        
        // Fecha outros itens (opcional, para visual limpo)
        accordionBtns.forEach(otherBtn => {
            otherBtn.setAttribute('aria-expanded', 'false');
            otherBtn.querySelector('.icon').innerText = '+';
        });

        if (!isExpanded) {
            btn.setAttribute('aria-expanded', 'true');
            btn.querySelector('.icon').innerText = '-';
        }
    });
});

// 3. ScrollReveal Animations
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 1000,
    delay: 200,
    reset: false // Define como true se quiser que anime toda vez que rolar
});

sr.reveal('.hero-content');
sr.reveal('.hero-image', { delay: 400, origin: 'right' });
sr.reveal('.card', { interval: 200 });
sr.reveal('.section-header');
sr.reveal('.faq-container');