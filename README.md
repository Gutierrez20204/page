# 🐟 SR PEZ - Landing Page Profesional

## 📋 Descripción
Landing page **moderna, completa y profesional** para SR PEZ - Distribuidora de pescados frescos y mariscos premium en Medellín.

**🎉 PROYECTO 100% COMPLETADO** con **19 funcionalidades avanzadas**

## 🚀 Demo Rápida
```
http://localhost/dashboard_empresa/views/landing/index.html
```

## ⭐ Características Destacadas

### 🎯 **19 Módulos Profesionales**
1. ✅ SEO Optimizado Completo
2. ✅ WhatsApp Flotante
3. ✅ Formulario de Contacto Funcional
4. ✅ Estadísticas Animadas
5. ✅ Botón Volver Arriba
6. ✅ Progress Bar de Scroll
7. ✅ Carrusel de Testimonios (5 clientes)
8. ✅ Galería con Lightbox
9. ✅ FAQ (6 preguntas)
10. ✅ Newsletter Signup
11. ✅ Badges de Certificaciones
12. ✅ **Modo Oscuro** 🌓
13. ✅ **Multi-idioma (ES/EN)** 🌍
14. ✅ **Video Corporativo** 🎬
15. ✅ **Live Chat (Tawk.to)** 💬
16. ✅ **Animaciones Avanzadas** ✨
17. ✅ **Instagram Feed** 📸
18. ✅ Toast Notifications
19. ✅ UI/UX Profesional

## ✨ Características Implementadas (Detalladas)

### 🎯 SEO & Performance
- ✅ Meta tags SEO completos (Open Graph, Twitter Cards)
- ✅ Schema.org markup para LocalBusiness
- ✅ Favicon optimizado
- ✅ Preconnect para recursos externos
- ✅ Lazy loading de imágenes
- ✅ Progress bar de scroll
- ✅ Estructura semántica HTML5

### 📱 Interactividad
- ✅ **WhatsApp flotante** - Contacto directo con un clic
- ✅ **Botón volver arriba** - Navegación mejorada
- ✅ **Progress bar** - Indicador visual de scroll
- ✅ **Animaciones AOS** - Efectos al hacer scroll
- ✅ **Instagram Feed** - Grid de 6 posts con overlay hover y gradiente Instagram oficial (ver `INSTAGRAM_SETUP.md` para agregar imágenes reales)
- ✅ **Contadores animados** - Estadísticas con efecto numérico

### 📊 Sección de Estadísticas
- 15+ años de experiencia
- 500+ clientes satisfechos
- 5000 kg diarios distribuidos
- 98% satisfacción del cliente

### 📧 Formulario de Contacto
- ✅ Validación en tiempo real
- ✅ Feedback visual instantáneo
- ✅ Envío por email con HTML estilizado
- ✅ Guardado opcional en base de datos
- ✅ Integración con WhatsApp
- ✅ Notificaciones toast elegantes
- ✅ Loading states

### 🎨 Diseño
- Gradientes modernos
- Microinteracciones
- Diseño responsive (mobile-first)
- Paleta de colores corporativa
- Tipografía Poppins
- Iconos Font Awesome 6

## 🚀 Estructura de Archivos

```
views/landing/
├── index.html              # Página principal
├── css/
│   └── styles.css         # Estilos personalizados
├── js/
│   ├── main.js           # JavaScript principal
│   ├── map.js            # Mapbox integration
│   └── temp-images.js    # Gestión de imágenes
├── api/
│   └── contact.php       # Endpoint de contacto
├── img/                   # Imágenes locales
└── README.md             # Esta documentación
```

## ⚙️ Configuración

### 1. WhatsApp
Actualizar el número en:
- **HTML**: `index.html` línea 512
- **JS**: `main.js` línea 301

```html
<!-- Cambiar este número -->
<a href="https://wa.me/573001234567?text=...">
```

### 2. Email de Contacto
Actualizar en `api/contact.php`:

```php
$destinatario = 'contacto@srpez.com'; // Tu email real
```

### 3. Base de Datos (Opcional)
Si quieres guardar los contactos en BD, crea la tabla:

```sql
CREATE TABLE contactos_landing (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    tipo VARCHAR(50),
    mensaje TEXT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_fecha (fecha_creacion),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### 4. Redes Sociales
Actualizar enlaces en el footer (líneas 464-468):

```html
<a href="https://facebook.com/srpez" aria-label="Facebook">
<a href="https://instagram.com/srpez" aria-label="Instagram">
<a href="https://wa.me/573001234567" aria-label="WhatsApp">
<a href="https://linkedin.com/company/srpez" aria-label="LinkedIn">
```

## 🎨 Personalización de Colores

En `css/styles.css`:

```css
:root {
    --primary-color: #1a4f6e;    /* Azul oscuro */
    --secondary-color: #2c7da0;  /* Azul medio */
    --accent-color: #4a90e2;     /* Azul claro */
    --success-color: #28a745;    /* Verde */
    --warning-color: #ffc107;    /* Amarillo */
    --danger-color: #dc3545;     /* Rojo */
}
```

## 📊 Métricas de Performance

### Lighthouse Score (Objetivo)
- 🟢 Performance: 90+
- 🟢 Accessibility: 95+
- 🟢 Best Practices: 95+
- 🟢 SEO: 100

### Optimizaciones Aplicadas
- Preconnect a Google Fonts y CDNs
- Lazy loading de imágenes
- Minificación de CSS (producción)
- Compresión de imágenes
- Cache headers optimizados

## 🔧 Dependencias Externas

### CSS
- Bootstrap 5.3.0
- Font Awesome 6.0.0
- AOS (Animate On Scroll) 2.3.1
- Toastify JS
- Google Fonts (Poppins)

### JavaScript
- Bootstrap Bundle 5.3.0
- AOS 2.3.1
- Toastify JS

## 📱 Responsive Breakpoints

- **Mobile**: < 576px
- **Tablet**: 576px - 768px
- **Desktop**: 768px - 1200px
- **Large Desktop**: > 1200px

## 🎯 Próximas Mejoras Sugeridas

### Fase 2 - Interactividad
- [ ] Carrusel de testimonios
- [ ] Galería de productos con lightbox
- [ ] FAQ accordion
- [ ] Newsletter signup
- [ ] Live chat integration

### Fase 3 - Experiencia
- [ ] Modo oscuro
- [ ] Multi-idioma (ES/EN)
- [ ] Video corporativo
- [ ] Badges de certificaciones
- [ ] Animaciones avanzadas

### Fase 4 - Integración
- [ ] Catálogo desde base de datos
- [ ] Login directo en landing
- [ ] Calculadora de pedidos
- [ ] Zona de cobertura con mapa
- [ ] Tracking de pedidos

## 🐛 Troubleshooting

### El formulario no envía emails
1. Verificar configuración SMTP del servidor
2. Revisar logs de PHP: `tail -f /var/log/php_errors.log`
3. Confirmar que el email destino existe
4. Verificar función `mail()` habilitada en PHP

### Las animaciones no funcionan
1. Verificar que AOS.js se cargó correctamente
2. Revisar consola del navegador por errores
3. Confirmar atributos `data-aos` en HTML

### WhatsApp no abre
1. Verificar formato del número: `573001234567` (código país + número)
2. Confirmar que está en formato internacional
3. Probar en dispositivo móvil

## 📸 Instagram Feed - ✅ COMPLETADO

**ESTADO ACTUAL**: ✅ **Mostrando 5 posts reales de @srpez.co** usando Instagram Embed oficial.

**Implementación**:
- ✅ Instagram Embed Widget oficial (100% gratis)
- ✅ 5 publicaciones reales de @srpez.co con imágenes
- ✅ Grid responsive adaptativo:
  - 🖥️ Desktop XL: 5 posts por fila
  - 💻 Desktop: 3-4 posts por fila  
  - 📱 Tablet: 2 posts por fila
  - 📲 Móvil: 1 post por fila
- ✅ Se actualiza automáticamente cuando @srpez.co publica
- ✅ Muestra likes, comentarios, caption en tiempo real

**Para agregar más posts**:
1. Sigue las instrucciones en `INSTAGRAM_EMBED_INSTRUCCIONES.md`
2. Copia más códigos de embed de Instagram
3. Pégalos en el HTML (línea 600)

**Archivos de referencia**:
- `INSTAGRAM_SETUP.md` - Guía completa con 4 opciones
- `INSTAGRAM_EMBED_INSTRUCCIONES.md` - Instrucciones paso a paso
- `INSTAGRAM_FEED.md` - Documentación técnica

## 📞 Soporte

Para soporte técnico:
- Email: dev@srpez.com
- WhatsApp: +57 300 123 4567

## 📄 Licencia

© 2025 SR PEZ. Todos los derechos reservados.
Desarrollado por Samuel Gutiérrez con ❤️ para la industria alimentaria.

---

**Última actualización**: 21 de Octubre, 2025
**Versión**: 2.0.0

