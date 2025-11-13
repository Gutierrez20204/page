/**
 * 📸 Instagram Carousel Automático - SR PEZ
 * 
 * Carrusel estilo portafolio profesional para posts de Instagram
 * Rotación automática con controles manuales
 */

class InstagramCarousel {
    constructor() {
        this.currentIndex = 0;
        this.posts = [];
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 segundos por post
        this.isTransitioning = false;
        
        this.init();
    }
    
    init() {
        // Esperar a que el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    setup() {
        // Obtener todos los posts
        this.posts = document.querySelectorAll('.instagram-carousel-slide');
        
        if (this.posts.length === 0) {
            console.warn('⚠️ No se encontraron posts de Instagram para el carrusel');
            return;
        }
        
        console.log(`✅ Instagram Carousel: ${this.posts.length} posts encontrados`);
        
        // Crear indicadores
        this.createIndicators();
        
        // Mostrar el primer post
        this.showSlide(0);
        
        // Configurar controles
        this.setupControls();
        
        // Iniciar reproducción automática
        this.startAutoPlay();
        
        // Procesar embeds de Instagram
        this.processInstagramEmbeds();
        
        // Pausar autoplay al pasar el mouse
        this.setupHoverPause();
    }
    
    createIndicators() {
        const indicatorsContainer = document.getElementById('instagramIndicators');
        if (!indicatorsContainer) return;
        
        indicatorsContainer.innerHTML = '';
        
        this.posts.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.classList.add('indicator');
            indicator.setAttribute('aria-label', `Ver post ${index + 1}`);
            indicator.addEventListener('click', () => this.goToSlide(index));
            indicatorsContainer.appendChild(indicator);
        });
    }
    
    setupControls() {
        const prevBtn = document.getElementById('instagramPrev');
        const nextBtn = document.getElementById('instagramNext');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevSlide());
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        // Soporte para teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
    }
    
    setupHoverPause() {
        const carousel = document.querySelector('.instagram-carousel-wrapper');
        if (!carousel) return;
        
        carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        carousel.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    showSlide(index) {
        if (this.isTransitioning) return;
        
        // Normalizar índice
        if (index < 0) {
            this.currentIndex = this.posts.length - 1;
        } else if (index >= this.posts.length) {
            this.currentIndex = 0;
        } else {
            this.currentIndex = index;
        }
        
        // Ocultar todos los slides
        this.posts.forEach((post, i) => {
            post.classList.remove('active', 'prev', 'next');
            
            if (i === this.currentIndex) {
                post.classList.add('active');
            } else if (i === this.currentIndex - 1 || (this.currentIndex === 0 && i === this.posts.length - 1)) {
                post.classList.add('prev');
            } else if (i === this.currentIndex + 1 || (this.currentIndex === this.posts.length - 1 && i === 0)) {
                post.classList.add('next');
            }
        });
        
        // Actualizar indicadores
        const indicators = document.querySelectorAll('.instagram-carousel-indicators .indicator');
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === this.currentIndex);
        });
        
        // Marcar transición en progreso
        this.isTransitioning = true;
        setTimeout(() => {
            this.isTransitioning = false;
        }, 600);
    }
    
    nextSlide() {
        this.showSlide(this.currentIndex + 1);
        this.resetAutoPlay();
    }
    
    prevSlide() {
        this.showSlide(this.currentIndex - 1);
        this.resetAutoPlay();
    }
    
    goToSlide(index) {
        this.showSlide(index);
        this.resetAutoPlay();
    }
    
    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    
    resetAutoPlay() {
        this.startAutoPlay();
    }
    
    processInstagramEmbeds() {
        // Intentar procesar embeds de Instagram
        let attempts = 0;
        const maxAttempts = 10;
        
        const processEmbeds = () => {
            if (window.instgrm && window.instgrm.Embeds) {
                console.log('✅ Instagram Embeds procesados');
                window.instgrm.Embeds.process();
                return true;
            }
            
            attempts++;
            if (attempts < maxAttempts) {
                setTimeout(processEmbeds, 500);
            } else {
                console.warn('⚠️ Instagram embed.js no se cargó después de varios intentos');
            }
        };
        
        // Iniciar procesamiento
        setTimeout(processEmbeds, 1000);
    }
}

// Inicializar el carrusel cuando la página esté lista
new InstagramCarousel();

