// script.js – interações modernas e suaves

document.addEventListener('DOMContentLoaded', function() {
    // 1. MENU MOBILE HAMBURGUER
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const header = document.querySelector('.site-header');

    if (hamburger) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            const expanded = this.getAttribute('aria-expanded') === 'true' ? false : true;
            this.setAttribute('aria-expanded', expanded);
            this.classList.toggle('active');
            mobileMenu.classList.toggle('show');

            // animação do ícone (opcional)
            const bars = this.querySelectorAll('.bar');
            if (this.classList.contains('active')) {
                bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }

    // fechar menu ao clicar em link
    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('show');
            hamburger.setAttribute('aria-expanded', 'false');
            const bars = hamburger.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });

    // 2. CARROSSEL DE DEPOIMENTOS (simples, com dots)
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const dotsContainer = document.querySelector('.carousel-dots');

    if (!track || !slides.length) return;

    let currentIndex = 0;
    const slideCount = slides.length;

    // cria dots
    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => moveToSlide(i));
        dotsContainer.appendChild(dot);
    });
    const dots = Array.from(document.querySelectorAll('.dot'));

    function updateDots() {
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function moveToSlide(index) {
        if (index < 0) index = slideCount - 1;
        if (index >= slideCount) index = 0;
        track.style.transform = `translateX(-${index * 100}%)`;
        currentIndex = index;
        updateDots();
    }

    prevBtn.addEventListener('click', () => moveToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => moveToSlide(currentIndex + 1));

    // opcional: auto-play suave a cada 5s (pode ser comentado se preferir)
    let autoPlay = setInterval(() => moveToSlide(currentIndex + 1), 6000);
    const carousel = document.querySelector('.testimonial-carousel');
    carousel.addEventListener('mouseenter', () => clearInterval(autoPlay));
    carousel.addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => moveToSlide(currentIndex + 1), 6000);
    });

    // 3. TOGGLE DE PREÇOS (mensal / anual)
    const pricingSwitch = document.getElementById('pricingSwitch');
    const priceEssencial = document.getElementById('priceEssencial');
    const priceFlorescer = document.getElementById('priceFlorescer');
    const priceTotal = document.getElementById('priceTotal');
    const periodEssencial = document.getElementById('periodEssencial');
    const periodFlorescer = document.getElementById('periodFlorescer');
    const periodTotal = document.getElementById('periodTotal');

    if (pricingSwitch) {
        pricingSwitch.addEventListener('change', function(e) {
            const isYearly = e.target.checked; // true = anual
            // valores anuais com ~30% desconto (exemplo)
            if (isYearly) {
                priceEssencial.innerText = 'R$ 167,90';
                priceFlorescer.innerText = 'R$ 249,90';
                priceTotal.innerText = 'R$ 419,90';
                periodEssencial.innerText = '/ano';
                periodFlorescer.innerText = '/ano';
                periodTotal.innerText = '/ano';
                document.querySelector('.monthly-label').classList.remove('active');
                document.querySelector('.yearly-label').classList.add('active');
            } else {
                priceEssencial.innerText = 'R$ 19,90';
                priceFlorescer.innerText = 'R$ 29,90';
                priceTotal.innerText = 'R$ 49,90';
                periodEssencial.innerText = '/mês';
                periodFlorescer.innerText = '/mês';
                periodTotal.innerText = '/mês';
                document.querySelector('.monthly-label').classList.add('active');
                document.querySelector('.yearly-label').classList.remove('active');
            }
        });
    }

    // 4. NEWSLETTER SUBMIT (simulação com alerta elegante)
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput.value && emailInput.value.includes('@')) {
                alert('Obrigada por se inscrever ✨ em breve você receberá novidades.');
                emailInput.value = '';
            } else {
                alert('Por favor, insira um e-mail válido.');
            }
        });
    }

    // 5. HEADER SCROLL EFEITO (mudar opacidade)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 245, 245, 0.95)';
            header.style.backdropFilter = 'blur(15px)';
        } else {
            header.style.background = 'rgba(255, 250, 247, 0.8)';
            header.style.backdropFilter = 'blur(12px)';
        }
    });

    // 6. SUAVE SCROLL PARA LINKS ÂNCORA
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === "#" || href === "") return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});