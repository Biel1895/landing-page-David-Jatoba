// Navegação suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar com efeito de scroll
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.background = 'rgba(255, 255, 255, 0.9)';
    }
});

// Calculadora de IMC
document.getElementById('imcForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value) / 100; // converter cm para m

    if (peso && altura) {
        const imc = peso / (altura * altura);
        const imcRounded = imc.toFixed(1);

        let categoria = '';
        let cor = '';

        if (imc < 18.5) {
            categoria = 'Abaixo do peso';
            cor = 'text-info';
        } else if (imc < 25) {
            categoria = 'Peso normal';
            cor = 'text-success';
        } else if (imc < 30) {
            categoria = 'Sobrepeso';
            cor = 'text-warning';
        } else if (imc < 35) {
            categoria = 'Obesidade Grau I';
            cor = 'text-danger';
        } else if (imc < 40) {
            categoria = 'Obesidade Grau II';
            cor = 'text-danger';
        } else {
            categoria = 'Obesidade Grau III (Mórbida)';
            cor = 'text-danger';
        }

        document.getElementById('imcValue').textContent = imcRounded;
        document.getElementById('imcValue').className = cor;
        document.getElementById('imcCategory').textContent = `Categoria: ${categoria}`;
        document.getElementById('imcCategory').className = cor;
        document.getElementById('imcResult').style.display = 'block';

        // Scroll suave para o resultado
        document.getElementById('imcResult').scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }
});

// Quiz Interativo
document.getElementById('quizForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    const tempo_cirurgia = formData.get('tempo_cirurgia');
    const dificuldade = formData.get('dificuldade');

    let recomendacao = '';

    // Lógica do quiz baseada nas respostas
    if (tempo_cirurgia === 'menos_6_meses') {
        if (dificuldade === 'adaptacao_dieta') {
            recomendacao = 'Plano de Adaptação Inicial: Foco em estabelecer uma rotina alimentar segura e nutritiva para os primeiros meses pós-cirurgia. Acompanhamento semanal recomendado.';
        } else if (dificuldade === 'deficiencias_nutricionais') {
            recomendacao = 'Plano de Suplementação Intensiva: Protocolo específico para prevenção e tratamento de deficiências nutricionais comuns no pós-operatório imediato.';
        } else {
            recomendacao = 'Plano de Acompanhamento Inicial: Suporte completo para os primeiros desafios pós-cirúrgicos, com foco em educação nutricional e adaptação gradual.';
        }
    } else if (tempo_cirurgia === '6_12_meses') {
        if (dificuldade === 'manutencao_peso') {
            recomendacao = 'Plano de Estabilização: Estratégias para manter a perda de peso e evitar o reganho, com foco em hábitos alimentares sustentáveis a longo prazo.';
        } else if (dificuldade === 'compulsao_alimentar') {
            recomendacao = 'Plano de Reeducação Comportamental: Abordagem integrada para lidar com aspectos emocionais da alimentação e desenvolver uma relação saudável com a comida.';
        } else {
            recomendacao = 'Plano de Consolidação: Fortalecimento dos hábitos adquiridos e preparação para manutenção a longo prazo dos resultados obtidos.';
        }
    } else { // mais de 12 meses
        if (dificuldade === 'manutencao_peso') {
            recomendacao = 'Plano de Manutenção Avançada: Estratégias especializadas para manutenção do peso a longo prazo, incluindo ajustes metabólicos e prevenção do reganho.';
        } else if (dificuldade === 'compulsao_alimentar') {
            recomendacao = 'Plano de Reabilitação Nutricional: Abordagem intensiva para casos de compulsão alimentar pós-cirúrgica, com suporte psicológico e estratégias comportamentais.';
        } else {
            recomendacao = 'Plano de Otimização: Refinamento da dieta e estilo de vida para maximizar os benefícios da cirurgia e manter resultados excepcionais a longo prazo.';
        }
    }

    document.getElementById('quizRecommendation').textContent = recomendacao;
    document.getElementById('quizResult').style.display = 'block';

    // Scroll suave para o resultado
    document.getElementById('quizResult').scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });
});

// Contagem regressiva
function startCountdown() {
    const now = new Date().getTime();
    const tomorrow = new Date(now + 24 * 60 * 60 * 1000).getTime();

    const countdown = setInterval(function () {
        const now = new Date().getTime();
        const distance = tomorrow - now;

        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');

        if (distance < 0) {
            clearInterval(countdown);
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
        }
    }, 1000);
}

// Iniciar contagem regressiva quando a página carregar
document.addEventListener('DOMContentLoaded', function () {
    startCountdown();

    // Adicionar animações aos elementos quando entram na viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    document.querySelectorAll('.benefit-card, .service-card, .testimonial-card, .interactive-card').forEach(el => {
        observer.observe(el);
    });
});

// Validação de formulários
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function (e) {
        const inputs = this.querySelectorAll('input[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('is-invalid');

                // Remover classe de erro quando o usuário começar a digitar
                input.addEventListener('input', function () {
                    this.classList.remove('is-invalid');
                });
            }
        });

        if (!isValid) {
            e.preventDefault();

            // Scroll para o primeiro campo com erro
            const firstError = this.querySelector('.is-invalid');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });
});

// Smooth scroll aprimorado para mobile
let isScrolling = false;

function smoothScrollTo(target, duration = 800) {
    if (isScrolling) return;
    isScrolling = true;

    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - 100;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        } else {
            isScrolling = false;
        }
    }

    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

// Melhorar navegação móvel
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', function () {
        const navbar = document.querySelector('.navbar-collapse');
        if (navbar.classList.contains('show')) {
            bootstrap.Collapse.getInstance(navbar).hide();
        }
    });
});

// Adicionar efeitos de hover para dispositivos que suportam
if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll('.benefit-card, .service-card, .testimonial-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Lazy loading para imagens
document.addEventListener('DOMContentLoaded', function () {
    const images = document.querySelectorAll('img[src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('fade-in');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
});

// Melhorar experiência de carregamento
window.addEventListener('load', function () {
    document.body.classList.add('loaded');

    // Preload de imagens críticas
    const criticalImages = [
        'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg',
        'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg'
    ];

    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// Analytics de engajamento (simulado)
function trackEngagement(action, element) {
    console.log(`Engagement: ${action} on ${element}`);
    // Aqui você integraria com Google Analytics, Facebook Pixel, etc.
}

// Rastrear cliques em CTAs
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function () {
        trackEngagement('cta_click', this.textContent.trim());
    });
});

// Rastrear tempo na página
let timeOnPage = 0;
setInterval(() => {
    timeOnPage += 1;
    if (timeOnPage % 30 === 0) { // A cada 30 segundos
        trackEngagement('time_on_page', `${timeOnPage}s`);
    }
}, 1000);

// Detecção de saída de página
document.addEventListener('mouseleave', function () {
    // Aqui você poderia mostrar um popup de saída ou oferta especial
    trackEngagement('exit_intent', 'mouse_leave');
});

// Otimização para SEO - Structured Data
const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Dra. Marina Silva - Nutricionista",
    "description": "Especialista em nutrição pós-cirúrgica bariátrica",
    "url": window.location.href,
    "telephone": "+55-11-99999-9999",
    "address": {
        "@type": "PostalAddress",
        "addressLocality": "São Paulo",
        "addressRegion": "SP",
        "addressCountry": "BR"
    },
    "openingHours": "Mo-Fr 08:00-18:00",
    "priceRange": "$$"
};

// Injetar structured data
const script = document.createElement('script');
script.type = 'application/ld+json';
script.textContent = JSON.stringify(structuredData);
document.head.appendChild(script);