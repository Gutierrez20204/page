// Reemplazar imágenes temporalmente
document.addEventListener('DOMContentLoaded', function() {
    // URLs de imágenes temporales de alta calidad
    const tempImages = {
        'logo.png': 'https://placehold.co/200x80/1B4965/ffffff?text=SR+PEZ',
        'logo-white.png': 'https://placehold.co/200x80/ffffff/1B4965?text=SR+PEZ',
        'hero-bg.jpg': 'https://images.unsplash.com/photo-1498574932731-e711f7092bd4?auto=format&fit=crop&w=1920&h=1080',
        'pescado-fresco.jpg': 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=800&h=600',
        'langostinos.jpg': 'https://images.unsplash.com/photo-1565680018392-5d16f6b41c94?auto=format&fit=crop&w=800&h=600',
        'filetes.jpg': 'https://images.unsplash.com/photo-1611171711791-b34b41341de4?auto=format&fit=crop&w=800&h=600',
        'catalog-preview.jpg': 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&h=600',
        'chef1.jpg': 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=300&h=300',
        'chef2.jpg': 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=300&h=300',
        '../../assets/images/d1-logo.png': 'https://placehold.co/150x80/FF6B35/ffffff?text=D1',
        '../../assets/images/vitamar-logo.png': 'https://placehold.co/150x80/1B4965/ffffff?text=Vitamar',
        '../../assets/images/pesco-logo.png': 'https://placehold.co/150x80/62B6CB/ffffff?text=Pesco'
    };

    // Reemplazar todas las imágenes que no se encuentren
    document.querySelectorAll('img').forEach(img => {
        const src = img.getAttribute('src');
        if (src && (src.startsWith('img/') || src.startsWith('../../assets/images/'))) {
            const imgName = src.replace('img/', '').replace('../../assets/images/', '../../assets/images/');
            if (tempImages[imgName]) {
                img.src = tempImages[imgName];
            } else if (tempImages[src]) {
                img.src = tempImages[src];
            }
        }
    });

    // Establecer imagen de fondo para la sección hero
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${tempImages['hero-bg.jpg']}')`;
    }

    // Ajustar estilos de las imágenes
    document.querySelectorAll('.product-card img').forEach(img => {
        img.style.objectFit = 'cover';
        img.style.height = '250px';
    });

    document.querySelectorAll('.author img').forEach(img => {
        img.style.objectFit = 'cover';
        img.style.width = '60px';
        img.style.height = '60px';
        img.style.borderRadius = '50%';
    });
});