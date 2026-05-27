// ── Carrusel ──────────────────────────────────────────
const slides = document.querySelectorAll('.slide');
const dotsWrap = document.getElementById('dots');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const navContainer = document.querySelector('.nav-container');
const footer = document.querySelector('.footer');
const whatsappBtn = document.querySelector('.whatsapp-float');
const modal = document.getElementById("privacyModal");
const openBtn = document.getElementById("openModal");
const acceptBtn = document.getElementById("acceptPrivacy");
const declineBtn = document.getElementById("declinePrivacy");
let current = 0;
let autoPlay;

// Crear dots
slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.setAttribute('aria-label', 'Ir al slide ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function update() {
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
}

function goTo(index) {
    current = (index + slides.length) % slides.length;
    update();
    clearInterval(autoPlay);
    autoPlay = setInterval(() => goTo(current + 1), 5500);
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));

update();
autoPlay = setInterval(() => goTo(current + 1), 5500);

// ── Menú móvil ────────────────────────────────────────
if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (navContainer) {
            navContainer.classList.toggle('menu-open', isOpen);
        }
    });

    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            if (navContainer) {
                navContainer.classList.remove('menu-open');
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
            mainNav.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            if (navContainer) {
                navContainer.classList.remove('menu-open');
            }
        }
    });
}

// ── WhatsApp flotante con stop en footer ─────────────
function updateWhatsAppPosition() {
    if (!footer || !whatsappBtn) return;

    const footerRect = footer.getBoundingClientRect();
    const stopLine = window.innerHeight - (whatsappBtn.offsetHeight + 20);
    const mustStop = footerRect.top <= stopLine;

    whatsappBtn.classList.toggle('whatsapp-stop', mustStop);
}

window.addEventListener('scroll', updateWhatsAppPosition);
window.addEventListener('resize', updateWhatsAppPosition);
window.addEventListener('load', updateWhatsAppPosition);

// ── Acordeón de servicios ─────────────────────────────
document.querySelectorAll(".service-trigger").forEach(trigger => {

    trigger.addEventListener("click", () => {

        const panelId = trigger.dataset.target
        const panel = document.getElementById(panelId)

        panel.classList.toggle("open")
        trigger.classList.toggle("active")

    })

})

// ── Select Área de interés (desde service-card spans) ─
const areaInteresSelect = document.getElementById('areaInteres');
if (areaInteresSelect) {
    const services = Array.from(document.querySelectorAll('.service-card span'))
        .map(span => span.textContent.trim())
        .filter(Boolean);

    const uniqueServices = [...new Set(services)];

    uniqueServices.forEach(service => {
        const option = document.createElement('option');
        option.value = service;
        option.textContent = service;
        areaInteresSelect.appendChild(option);
    });
}

// Boton registro
openBtn.onclick = () => {
    modal.classList.add("show");
}

declineBtn.onclick = () => {
    modal.classList.remove("show");
}

acceptBtn.onclick = () => {

    modal.classList.remove("show");

    document.querySelector(".contact-form").submit();

}