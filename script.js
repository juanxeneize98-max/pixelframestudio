// --- Generador automático de imágenes desde la carpeta "portafolio" ---
const galeria = document.querySelector('.galeria');

async function cargarImagenesAuto() {
    const galeria = document.querySelector('.galeria');
    try {
        const response = await fetch('/api/imagenes');
        const imagenes = await response.json();

        imagenes.forEach(src => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = 'Proyecto PixelFrame';
            img.classList.add('zoomable', 'zoom-fade');
            galeria.appendChild(img);
        });
    } catch (err) {
        console.error("Error cargando imágenes:", err);
    }
}


function agregarImagen(src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = src;
    img.classList.add('zoomable', 'zoom-fade');
    galeria.appendChild(img);
}

// --- Animación de scroll con cascada ---
function iniciarAnimaciones() {
    const images = document.querySelectorAll('.zoomable');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = Array.from(images).indexOf(entry.target);
                entry.target.style.transitionDelay = `${index * 0.15}s`; // ⚡ más rápido
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 }); // 📏 se activa antes (más visible)

    images.forEach(img => observer.observe(img));
}


// --- Lightbox funcional ---
function iniciarLightbox() {
    const images = document.querySelectorAll('.zoomable');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('close-lightbox');

    images.forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('show');
        document.body.style.overflow = '';
    });

    lightbox.addEventListener('click', e => {
        if (e.target === lightbox) {
            lightbox.classList.remove('show');
            document.body.style.overflow = '';
        }
    });
}

// --- Animación inicial del header e intro ---
window.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const intro = document.querySelector('.intro');

    header.style.opacity = 0;
    intro.style.opacity = 0;
    header.style.transition = 'opacity 1s ease';
    intro.style.transition = 'opacity 1.2s ease';

    setTimeout(() => header.style.opacity = 1, 200);
    setTimeout(() => intro.style.opacity = 1, 600);

    // Cargar imágenes locales sin fetch
    cargarImagenesAuto();

    // Esperar un poco para asegurar que estén cargadas antes de iniciar animaciones
    setTimeout(() => {
        iniciarAnimaciones();
        iniciarLightbox();
    }, 1000);
});
