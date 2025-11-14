/**
 * Sistema de Traducciones - SR PEZ Landing
 * Soporte para Español e Inglés
 */

const translations = {
    es: {
        // Navegación
        nav: {
            inicio: 'Inicio',
            productos: 'Productos',
            servicios: 'Servicios',
            catalogo: 'Catálogo',
            blog: 'Blog',
            instagram: 'Instagram',
            testimonios: 'Testimonios',
            clientes: 'Clientes',
            faq: 'FAQ',
            contacto: 'Contacto',
            portal: 'Portal Empresarial'
        },
        
        // Hero
        hero: {
            badge: 'Desde 2009',
            title: 'Del Mar a tu Mesa',
            titleLine1: 'DEL MAR',
            titleLine2: 'A TU MESA',
            subtitle: 'La mejor selección de pescados frescos y mariscos premium para tu negocio. Distribución confiable y servicio excepcional en Medellín y alrededores.',
            subtitleShort: 'Del Mar a tu Mesa',
            cta1: 'Ver Productos',
            cta2: 'Contáctanos',
            feature1: 'Pescados Frescos',
            feature2: 'Mariscos Premium',
            feature3: 'Distribución 24/7'
        },
        
        // Estadísticas
        stats: {
            years: 'Años de Experiencia',
            clients: 'Clientes Satisfechos',
            kg: 'Kg Diarios',
            satisfaction: 'Satisfacción'
        },
        
        // Prueba Social
        socialProof: {
            title: '500+ empresas confían en SR PEZ',
            subtitle: 'Algunos de nuestros clientes destacados'
        },
        
        // Problema → Solución → Beneficios
        psb: {
            problem: 'Problema',
            problem1: 'Mermas por falta de frescura y cadena de frío',
            problem2: 'Entregas impredecibles y quiebre de stock',
            problem3: 'Procesos manuales sin estandarización',
            solution: 'Solución',
            solution1: 'Logística refrigerada 24/7 con trazabilidad',
            solution2: 'Portafolio IQF y porcionado gourmet',
            solution3: 'Asesoría 1:1 y pedidos planificados',
            benefits: 'Beneficios',
            benefits1: '−30% mermas y +15% margen',
            benefits2: '+22% satisfacción de clientes',
            benefits3: 'Operación estable y predecible'
        },
        
        // Casos de Uso
        usecases: {
            title: 'Casos de Uso por Industria',
            subtitle: 'Cómo impactamos métricas reales en cada vertical',
            restaurants: 'Restaurantes',
            restaurants1: '−30% mermas por frescura',
            restaurants2: '+18% rotación de platos',
            restaurants3: 'Entrega antes de apertura',
            hotels: 'Hoteles',
            hotels1: '+22% satisfacción huéspedes',
            hotels2: 'Planificación semanal estable',
            hotels3: 'Portafolio gourmet',
            retail: 'Retail/Distribuidores',
            retail1: '−25% quiebre de stock',
            retail2: '+15% margen por IQF',
            retail3: 'Etiquetado y porcionado',
            implement: 'Implementar'
        },
        
        // Por qué elegirnos
        whyUs: {
            title: '¿Por Qué Elegir SR PEZ?',
            subtitle: 'Somos más que un proveedor, somos tu aliado estratégico en productos del mar.',
            quality: 'Calidad Insuperable',
            qualityDesc: 'Seleccionamos solo los mejores productos, garantizando frescura y sabor en cada entrega con certificaciones HACCP e ISO 9001.',
            logistics: 'Logística Eficiente',
            logisticsDesc: 'Nuestra flota de transporte refrigerado garantiza entregas puntuales y en perfectas condiciones, manteniendo la cadena de frío.',
            service: 'Atención Personalizada',
            serviceDesc: 'Un equipo de expertos a tu disposición para asesorarte en cada paso de tu compra y resolver todas tus necesidades.',
            availability: 'Disponibilidad 24/7',
            availabilityDesc: 'Servicio de entregas las 24 horas del día, los 7 días de la semana para satisfacer las necesidades de tu negocio.'
        },
        
        // Productos
        products: {
            title: 'Nuestros Productos Estrella',
            subtitle: 'Una selección completa de productos frescos y de calidad para tu negocio.',
            requestInfo: 'Solicitar Info',
            freshFish: 'Pescados Frescos',
            freshFishDesc: 'Pescados enteros en mostrador refrigerado. Salmón, robalo, corvina, pargo. Frescura garantizada.',
            premiumShrimp: 'Langostinos Premium',
            premiumShrimpDesc: 'Langostinos empacados en bandejas. Jumbo, grandes y medianos. Listos para distribución.',
            fillets: 'Filetes y Porcionados',
            filletsDesc: 'Filetes empacados al vacío. Sin espinas, porciones individuales. Máxima frescura y duración.',
            frozenSeafood: 'Mariscos Congelados',
            frozenSeafoodDesc: 'Mariscos en cajas congeladas. Pulpo, calamar, mejillones. Congelación IQF industrial.'
        },
        
        // Catálogo
        catalog: {
            title: 'Catálogo Interactivo 2025',
            subtitle: 'Descubre la gama más amplia de productos del mar para negocios y gourmet',
            download: 'Descargar Catálogo PDF',
            downloadFull: 'Descargar Catálogo Completo',
            size: 'Tamaño: 5MB',
            updated: 'Actualizado: Enero 2025',
            quote: 'Cotizar'
        },
        
        // Ubicaciones
        locations: {
            title: 'Nuestras Sedes',
            headquarters: 'Sede Centro',
            north: 'Sede Norte'
        },
        
        // Video
        video: {
            title: 'Conoce SR PEZ',
            subtitle: 'Del mar a tu mesa con la mejor calidad',
            description: 'Descubre cómo trabajamos día a día para traerte los productos más frescos del mar. Nuestro proceso garantiza calidad, frescura y el mejor servicio para tu negocio.',
            feature1: 'Proceso de selección riguroso',
            feature2: 'Cadena de frío controlada',
            feature3: 'Entregas rápidas y seguras',
            feature4: 'Equipo profesional certificado',
            note: 'Reemplaza el enlace del video con el tuyo en production'
        },
        
        // Instagram
        instagram: {
            title: 'Síguenos en Instagram',
            subtitle: 'Descubre nuestros productos frescos del día y las novedades de SR PEZ',
            followText: 'Síguenos para ver productos frescos diarios, ofertas especiales y más'
        },
        
        // Testimonios
        testimonials: {
            title: 'La Voz de Nuestros Clientes',
            subtitle: 'Descubre por qué los mejores chefs y restaurantes nos prefieren.',
            testimonial1: {
                text: 'SR PEZ ha sido nuestro proveedor de confianza durante 5 años. La calidad de sus productos y la puntualidad en las entregas son excepcionales. Nuestros clientes siempre elogian la frescura del pescado.',
                author: 'Carlos Ramírez',
                position: 'Chef Ejecutivo - Restaurante Mar Azul'
            },
            testimonial2: {
                text: 'La variedad y calidad de los mariscos que ofrece SR PEZ nos permite crear platos únicos. Su asesoría en la selección de productos ha sido invaluable para nuestro menú.',
                author: 'Ana Martínez',
                position: 'Propietaria - Marisquería La Perla'
            },
            testimonial3: {
                text: 'Como distribuidores, necesitamos un proveedor confiable. SR PEZ siempre cumple con los estándares más altos de calidad y sus precios son competitivos. Excelente servicio.',
                author: 'Luis Hernández',
                position: 'Gerente de Compras - Cadena de Supermercados'
            },
            testimonial4: {
                text: 'La frescura del pescado es fundamental para nuestro sushi. SR PEZ nos suministra productos de primera calidad que garantizan la satisfacción de nuestros comensales.',
                author: 'María González',
                position: 'Chef - Restaurante Sushi Garden'
            },
            testimonial5: {
                text: 'Trabajar con SR PEZ ha elevado la calidad de nuestros platos. Su compromiso con la sostenibilidad y la cadena de frío es admirable. Altamente recomendados.',
                author: 'Roberto Silva',
                position: 'Director Gastronómico - Hotel Internacional'
            }
        },
        
        // Certificaciones
        certifications: {
            title: 'Certificaciones y Calidad Garantizada',
            haccp: 'HACCP',
            iso: 'ISO 9001',
            invima: 'INVIMA',
            bpm: 'BPM',
            sustainable: 'Pesca Sostenible',
            coldChain: 'Cadena de Frío'
        },
        
        // Ubicaciones
        locations: {
            title: 'Nuestras Sedes',
            headquarters: 'Sede Centro',
            north: 'Sede Norte',
            viewMap: 'Ver en Mapa'
        },
        
        // FAQ
        faq: {
            title: 'Preguntas Frecuentes',
            subtitle: 'Resolvemos tus dudas más comunes',
            searchPlaceholder: 'Buscar en preguntas frecuentes...',
            all: 'Todas',
            prices: 'Precios',
            delivery: 'Entregas',
            quality: 'Calidad',
            products: 'Productos',
            q1: '¿Cómo garantizan la frescura de los productos?',
            a1: 'Mantenemos una estricta cadena de frío desde la captura hasta la entrega. Nuestros productos se almacenan a temperaturas controladas y son transportados en vehículos refrigerados. Realizamos controles de calidad diarios y trabajamos directamente con pescadores certificados.',
            q2: '¿Cuál es el tiempo de entrega?',
            a2: 'Para Medellín y el área metropolitana, realizamos entregas el mismo día si el pedido se hace antes de las 10:00 AM. Para otras ciudades de Antioquia, el tiempo de entrega es de 24-48 horas. Contamos con servicio express disponible.',
            q3: '¿Ofrecen productos congelados?',
            a3: 'Sí, contamos con una amplia variedad de productos congelados IQF (Individual Quick Frozen) que mantienen todas sus propiedades nutricionales y su sabor. Ideal para restaurantes que necesitan optimizar inventario y reducir desperdicios.',
            q4: '¿Cuál es el pedido mínimo?',
            a4: 'El pedido mínimo varía según la zona de entrega. Para Medellín es de $50.000 COP. Para zonas más alejadas puede ser mayor. Contáctanos para conocer las condiciones específicas de tu ubicación.',
            q5: '¿Tienen certificaciones de calidad?',
            a5: 'Sí, contamos con certificaciones HACCP, ISO 9001, registro INVIMA y cumplimos con todas las normas BPM (Buenas Prácticas de Manufactura). También estamos comprometidos con la pesca sostenible y rastreable.',
            q6: '¿Puedo hacer pedidos especiales o personalizados?',
            a6: 'Por supuesto. Trabajamos con restaurantes y empresas para satisfacer necesidades específicas: cortes especiales, empaques personalizados, productos de temporada. Nuestro equipo de ventas está disponible para asesorarte.',
            q7: '¿Hacen entregas el mismo día?',
            a7: 'Sí, en el Valle de Aburrá ofrecemos entregas el mismo día según disponibilidad y ventana logística. Para pedidos antes de las 2 PM, garantizamos entrega el mismo día.',
            q8: '¿Qué certificaciones de calidad manejan?',
            a8: 'Nuestros procesos siguen lineamientos HACCP e ISO 9001. Los proveedores cuentan con registros INVIMA y trazabilidad completa desde el origen hasta tu mesa.',
            q9: '¿Puedo solicitar muestras?',
            a9: 'Claro. Para clientes B2B calificables entregamos muestras sin costo en presentaciones seleccionadas. Contáctanos para coordinar la entrega de muestras.',
            q10: '¿Cuál es el tiempo de entrega promedio?',
            a10: 'El tiempo de entrega promedio es de 4-6 horas para el Valle de Aburrá. Para pedidos urgentes, ofrecemos servicio express en 2-3 horas con costo adicional.',
            q11: '¿Ofrecen descuentos por volumen?',
            a11: 'Sí, ofrecemos descuentos progresivos: 5% para pedidos mayores a 100kg, 10% para más de 500kg, y 15% para pedidos superiores a 1000kg mensuales.',
            q12: '¿Tienen productos congelados IQF?',
            a12: 'Sí, contamos con una amplia gama de productos IQF (Individual Quick Frozen) que mantienen la calidad y textura del producto fresco. Ideal para almacenamiento prolongado.',
            noResults: 'No se encontraron resultados para tu búsqueda.',
            clearSearch: 'Limpiar búsqueda'
        },
        
        
        // Newsletter
        newsletter: {
            title: 'Suscríbete a Nuestro Newsletter',
            subtitle: 'Recibe ofertas exclusivas, novedades de productos y tips de conservación directamente en tu correo.',
            placeholder: 'Tu correo electrónico',
            button: 'Suscribirse',
            privacy: 'No compartimos tu información. Puedes cancelar en cualquier momento.'
        },
        
        // Contacto
        contact: {
            title: '¿Listo para Trabajar con Nosotros?',
            subtitle: 'Contáctanos hoy mismo y descubre por qué somos la opción preferida de los mejores restaurantes y distribuidores de Medellín.',
            namePlaceholder: 'Nombre completo',
            phonePlaceholder: 'Teléfono',
            emailPlaceholder: 'Correo electrónico',
            typePlaceholder: 'Selecciona el tipo de consulta',
            messagePlaceholder: 'Cuéntanos sobre tus requerimientos...',
            button: 'Enviar Mensaje'
        },
        
        // Footer
        footer: {
            description: 'Del Mar a tu Mesa desde 2009. Tu aliado confiable en productos del mar frescos y de calidad premium.',
            quickLinks: 'Enlaces Rápidos',
            contactInfo: 'Información de Contacto',
            copyright: 'Todos los derechos reservados.',
            developer: 'Desarrollado por Samuel Gutiérrez con',
            for: 'para la industria alimentaria'
        },
        
        // Comparativo
        comparison: {
            title: '¿Por Qué SR PEZ es Mejor?',
            subtitle: 'Compara y elige la mejor opción para tu restaurante o negocio',
            advantage: 'Ventaja',
            competition: 'Competencia',
            row1: 'Frescura Garantizada',
            row2: 'Entrega 24/7',
            row3: 'Portafolio Premium (22+ productos)',
            row4: 'Certificados HACCP/ISO, INVIMA',
            row5: 'Atención Personalizada 1 a 1',
            row6: 'Precios Mayoristas',
            row7: 'Bandejas y Porcionado Gourmet',
            row8: 'Testimonios Reales Chefs',
            cta: '¡Solicita una muestra profesional gratis!'
        },
        
        // CTA
        cta: {
            requestQuote: 'Solicitar cotización',
            contact: 'Contactar'
        },
        
        // Blog
        blog: {
            title: 'Blog y Recetas',
            subtitle: 'Descubre recetas deliciosas, tips de cocina y consejos para aprovechar al máximo nuestros productos',
            recipe: 'Receta',
            tips: 'Tips',
            news: 'Noticias',
            readMore: 'Leer más',
            cevicheTitle: 'Ceviche de Salmón Premium',
            cevicheDesc: 'Receta paso a paso para preparar un ceviche exquisito con nuestro salmón fresco. Perfecto para eventos y restaurantes.',
            conservationTitle: 'Conservación de Mariscos',
            conservationDesc: 'Guía completa para mantener la frescura y calidad de los mariscos. Tips profesionales para restaurantes.',
            langostinosTitle: 'Langostinos a la Plancha',
            langostinosDesc: 'Receta gourmet para preparar langostinos jumbo a la plancha. Técnicas profesionales de cocción.',
            trendsTitle: 'Tendencias del Sector Pesquero 2025',
            trendsDesc: 'Análisis de las tendencias del mercado pesquero y cómo impactan en la industria restaurantera.'
        },
        
        // Sostenibilidad
        sustainability: {
            title: 'Compromiso con la Sostenibilidad',
            subtitle: 'Trabajamos por un futuro más sostenible para los océanos y las comunidades pesqueras',
            sustainableFishing: 'Pesca Sostenible',
            sustainableFishingDesc: 'Trabajamos exclusivamente con proveedores que cumplen estándares de pesca sostenible y respetan las temporadas de veda.',
            environmental: 'Impacto Ambiental',
            environmentalDesc: 'Nuestros procesos minimizan el desperdicio y optimizan el uso de recursos. Empaques reciclables y logística eficiente.',
            social: 'Responsabilidad Social',
            socialDesc: 'Apoyamos a comunidades pesqueras locales y promovemos prácticas laborales justas en toda nuestra cadena de suministro.',
            certifications: 'Certificaciones',
            certificationsDesc: 'Contamos con certificaciones MSC (Marine Stewardship Council) y ASC (Aquaculture Stewardship Council) en productos seleccionados.',
            cta: 'Conoce más sobre nuestro compromiso'
        },
        
        // Garantías
        guarantees: {
            freshness: 'Frescura Garantizada',
            freshnessDesc: 'Cadenas de frío certificadas. Revisión por lote y trazabilidad.',
            replacement: 'Reemplazo en 24h',
            replacementDesc: 'Incidencias cubiertas con reposición prioritaria sin costo.',
            coverage: 'Cobertura 24/7',
            coverageDesc: 'Rutas nocturnas y entregas programadas para operación estable.'
        },
        
        // Instagram
        instagram: {
            title: 'Síguenos en Instagram',
            subtitle: 'Vibra con fotos reales de nuestra comunidad y clientes',
            follow: 'Seguir en Instagram',
            viewAll: 'Ver todo en Instagram',
            videos: 'Videos',
            photos: 'Fotos',
            profile: 'Del mar a tu mesa • Perfil oficial'
        },
        
        // Contacto - Formulario
        contact: {
            title: '¿Listo para Trabajar con Nosotros?',
            subtitle: 'Contáctanos hoy mismo y descubre por qué somos la opción preferida de los mejores restaurantes y distribuidores de Medellín.',
            namePlaceholder: 'Nombre completo',
            phonePlaceholder: 'Teléfono',
            emailPlaceholder: 'Correo electrónico',
            typePlaceholder: 'Selecciona el tipo de consulta',
            messagePlaceholder: 'Cuéntanos sobre tus requerimientos...',
            button: 'Enviar Mensaje',
            phone: 'Teléfono',
            email: 'Email',
            selectService: 'Selecciona un servicio',
            serviceProducts: 'Información de productos',
            servicePrices: 'Cotización de precios',
            serviceDelivery: 'Información de entregas',
            serviceOther: 'Otro',
            trustCopy: 'No compartimos tu información. Tiempo de respuesta estimado: 24 horas.',
            share: 'Compartir:',
            followUs: 'Síguenos',
            ourOffice: 'Nuestra Sede',
            viewLocation: 'Ver ubicación'
        },
        
        // Footer
        footer: {
            description: 'Del Mar a tu Mesa',
            descriptionText: 'Distribuidora líder de pescados frescos y mariscos premium en Medellín. Más de 15 años garantizando calidad y frescura en cada entrega.',
            quickLinks: 'Mapa del sitio',
            followUs: 'Síguenos',
            developedBy: 'Desarrollado por',
            copyright: 'Todos los derechos reservados.',
            privacy: 'Privacidad',
            terms: 'Términos',
            developedWith: 'Desarrollado con',
            by: 'por',
            addressTitle: 'Dirección General',
            coverage: 'SR PEZ brinda atención y entregas en el Valle de Aburrá y zonas aledañas.',
            viewMap: 'Ver en Google Maps',
            scheduleTitle: 'Horario de Atención',
            weekdays: 'Lunes a Viernes:',
            saturday: 'Sábados:',
            delivery24: 'Entregas 24/7:',
            delivery24Desc: 'Disponible para pedidos programados',
            contactTitle: 'Líneas de Atención',
            phoneLabel: 'Teléfono:',
            whatsappLabel: 'WhatsApp:',
            emailLabel: 'Email:',
            certificationsTitle: 'Certificaciones y Calidad'
        },
        
        // Mensajes
        messages: {
            successContact: '¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.',
            errorContact: 'Error al enviar el mensaje. Por favor intenta de nuevo.',
            successNewsletter: '¡Suscripción exitosa! Revisa tu email para confirmar.',
            errorNewsletter: 'Error al suscribirse. Por favor intenta de nuevo.',
            whatsappConfirm: '¿Deseas continuar la conversación por WhatsApp?'
        }
    },
    
    en: {
        // Navigation
        nav: {
            inicio: 'Home',
            productos: 'Products',
            servicios: 'Services',
            catalogo: 'Catalog',
            blog: 'Blog',
            instagram: 'Instagram',
            testimonios: 'Testimonials',
            clientes: 'Clients',
            faq: 'FAQ',
            contacto: 'Contact',
            portal: 'Business Portal'
        },
        
        // Hero
        hero: {
            badge: 'Since 2009',
            title: 'From Sea to Your Table',
            titleLine1: 'FROM SEA',
            titleLine2: 'TO YOUR TABLE',
            subtitle: 'The best selection of fresh fish and premium seafood for your business. Reliable distribution and exceptional service in Medellín and surroundings.',
            subtitleShort: 'From Sea to Your Table',
            cta1: 'View Products',
            cta2: 'Contact Us',
            feature1: 'Fresh Fish',
            feature2: 'Premium Seafood',
            feature3: '24/7 Distribution'
        },
        
        // Statistics
        stats: {
            years: 'Years of Experience',
            clients: 'Satisfied Customers',
            kg: 'Daily Kg',
            satisfaction: 'Satisfaction'
        },
        
        // Social Proof
        socialProof: {
            title: '500+ companies trust SR PEZ',
            subtitle: 'Some of our featured clients'
        },
        
        // Problem → Solution → Benefits
        psb: {
            problem: 'Problem',
            problem1: 'Waste due to lack of freshness and cold chain',
            problem2: 'Unpredictable deliveries and stockouts',
            problem3: 'Manual processes without standardization',
            solution: 'Solution',
            solution1: '24/7 refrigerated logistics with traceability',
            solution2: 'IQF portfolio and gourmet portioning',
            solution3: '1:1 advisory and planned orders',
            benefits: 'Benefits',
            benefits1: '−30% waste and +15% margin',
            benefits2: '+22% customer satisfaction',
            benefits3: 'Stable and predictable operation'
        },
        
        // Use Cases
        usecases: {
            title: 'Use Cases by Industry',
            subtitle: 'How we impact real metrics in each vertical',
            restaurants: 'Restaurants',
            restaurants1: '−30% waste reduction due to freshness',
            restaurants2: '+18% dish rotation',
            restaurants3: 'Delivery before opening',
            hotels: 'Hotels',
            hotels1: '+22% guest satisfaction',
            hotels2: 'Stable weekly planning',
            hotels3: 'Gourmet portfolio',
            retail: 'Retail/Distributors',
            retail1: '−25% stockout reduction',
            retail2: '+15% margin from IQF',
            retail3: 'Labeling and portioning',
            implement: 'Implement'
        },
        
        // Why choose us
        whyUs: {
            title: 'Why Choose SR PEZ?',
            subtitle: 'We are more than a supplier, we are your strategic ally in seafood products.',
            quality: 'Unbeatable Quality',
            qualityDesc: 'We select only the best products, guaranteeing freshness and flavor in every delivery with HACCP and ISO 9001 certifications.',
            logistics: 'Efficient Logistics',
            logisticsDesc: 'Our refrigerated transport fleet guarantees timely deliveries in perfect condition, maintaining the cold chain.',
            service: 'Personalized Attention',
            serviceDesc: 'A team of experts at your disposal to advise you at every step of your purchase and resolve all your needs.',
            availability: '24/7 Availability',
            availabilityDesc: 'Delivery service 24 hours a day, 7 days a week to meet your business needs.'
        },
        
        // Products
        products: {
            title: 'Our Star Products',
            subtitle: 'A complete selection of fresh, quality products for your business.',
            requestInfo: 'Request Info',
            freshFish: 'Fresh Fish',
            freshFishDesc: 'Whole fish in refrigerated display. Salmon, snapper, corvina, red snapper. Guaranteed freshness.',
            premiumShrimp: 'Premium Shrimp',
            premiumShrimpDesc: 'Shrimp packed in trays. Jumbo, large and medium. Ready for distribution.',
            fillets: 'Fillets and Portions',
            filletsDesc: 'Vacuum-packed fillets. Boneless, individual portions. Maximum freshness and shelf life.',
            frozenSeafood: 'Frozen Seafood',
            frozenSeafoodDesc: 'Frozen seafood in boxes. Octopus, squid, mussels. Industrial IQF freezing.'
        },
        
        // Catalog
        catalog: {
            title: 'Interactive Catalog 2025',
            subtitle: 'Discover the widest range of seafood products for businesses and gourmet',
            download: 'Download PDF Catalog',
            downloadFull: 'Download Full Catalog',
            size: 'Size: 5MB',
            updated: 'Updated: January 2025',
            quote: 'Quote'
        },
        
        // Locations
        locations: {
            title: 'Our Locations',
            headquarters: 'Downtown Office',
            north: 'North Office'
        },
        
        // Video
        video: {
            title: 'Discover SR PEZ',
            subtitle: 'From the sea to your table with the best quality',
            description: 'Discover how we work every day to bring you the freshest products from the sea. Our process guarantees quality, freshness and the best service for your business.',
            feature1: 'Rigorous selection process',
            feature2: 'Controlled cold chain',
            feature3: 'Fast and safe deliveries',
            feature4: 'Certified professional team',
            note: 'Replace the video link with yours in production'
        },
        
        // Instagram
        instagram: {
            title: 'Follow Us on Instagram',
            subtitle: 'Discover our fresh products of the day and SR PEZ news',
            followText: 'Follow us to see daily fresh products, special offers and more'
        },
        
        // Testimonials
        testimonials: {
            title: 'The Voice of Our Customers',
            subtitle: 'Discover why the best chefs and restaurants prefer us.',
            testimonial1: {
                text: 'SR PEZ has been our trusted supplier for 5 years. The quality of their products and punctuality in deliveries are exceptional. Our customers always praise the freshness of the fish.',
                author: 'Carlos Ramírez',
                position: 'Executive Chef - Mar Azul Restaurant'
            },
            testimonial2: {
                text: 'The variety and quality of seafood offered by SR PEZ allows us to create unique dishes. Their advice in product selection has been invaluable for our menu.',
                author: 'Ana Martínez',
                position: 'Owner - La Perla Seafood Restaurant'
            },
            testimonial3: {
                text: 'As distributors, we need a reliable supplier. SR PEZ always meets the highest quality standards and their prices are competitive. Excellent service.',
                author: 'Luis Hernández',
                position: 'Purchasing Manager - Supermarket Chain'
            },
            testimonial4: {
                text: 'Fish freshness is fundamental for our sushi. SR PEZ supplies us with first-class products that guarantee our diners\' satisfaction.',
                author: 'María González',
                position: 'Chef - Sushi Garden Restaurant'
            },
            testimonial5: {
                text: 'Working with SR PEZ has elevated the quality of our dishes. Their commitment to sustainability and cold chain is admirable. Highly recommended.',
                author: 'Roberto Silva',
                position: 'Gastronomic Director - International Hotel'
            }
        },
        
        // Certifications
        certifications: {
            title: 'Certifications and Guaranteed Quality',
            haccp: 'HACCP',
            iso: 'ISO 9001',
            invima: 'INVIMA',
            bpm: 'GMP',
            sustainable: 'Sustainable Fishing',
            coldChain: 'Cold Chain'
        },
        
        // Locations
        locations: {
            title: 'Our Locations',
            headquarters: 'Downtown Office',
            north: 'North Office',
            viewMap: 'View on Map'
        },
        
        // FAQ
        faq: {
            title: 'Frequently Asked Questions',
            subtitle: 'We answer your most common questions',
            searchPlaceholder: 'Search in frequently asked questions...',
            all: 'All',
            prices: 'Prices',
            delivery: 'Delivery',
            quality: 'Quality',
            products: 'Products',
            q1: 'How do you guarantee product freshness?',
            a1: 'We maintain a strict cold chain from capture to delivery. Our products are stored at controlled temperatures and transported in refrigerated vehicles. We perform daily quality controls and work directly with certified fishermen.',
            q2: 'What is the delivery time?',
            a2: 'For Medellín and the metropolitan area, we deliver same day if the order is placed before 10:00 AM. For other cities in Antioquia, delivery time is 24-48 hours. Express service available.',
            q3: 'Do you offer frozen products?',
            a3: 'Yes, we have a wide variety of IQF (Individual Quick Frozen) frozen products that maintain all their nutritional properties and flavor. Ideal for restaurants that need to optimize inventory and reduce waste.',
            q4: 'What is the minimum order?',
            a4: 'The minimum order varies by delivery zone. For Medellín it is $50,000 COP. For more remote areas it may be higher. Contact us to know the specific conditions for your location.',
            q5: 'Do you have quality certifications?',
            a5: 'Yes, we have HACCP, ISO 9001 certifications, INVIMA registration and comply with all GMP (Good Manufacturing Practices) standards. We are also committed to sustainable and traceable fishing.',
            q6: 'Can I make special or customized orders?',
            a6: 'Of course. We work with restaurants and companies to meet specific needs: special cuts, custom packaging, seasonal products. Our sales team is available to advise you.',
            q7: 'Do you make same-day deliveries?',
            a7: 'Yes, in the Valle de Aburrá we offer same-day deliveries according to availability and logistics window. For orders before 2 PM, we guarantee same-day delivery.',
            q8: 'What quality certifications do you handle?',
            a8: 'Our processes follow HACCP and ISO 9001 guidelines. Suppliers have INVIMA registrations and complete traceability from origin to your table.',
            q9: 'Can I request samples?',
            a9: 'Of course. For qualified B2B clients we deliver samples at no cost in selected presentations. Contact us to coordinate sample delivery.',
            q10: 'What is the average delivery time?',
            a10: 'The average delivery time is 4-6 hours for the Valle de Aburrá. For urgent orders, we offer express service in 2-3 hours with additional cost.',
            q11: 'Do you offer volume discounts?',
            a11: 'Yes, we offer progressive discounts: 5% for orders over 100kg, 10% for over 500kg, and 15% for orders over 1000kg monthly.',
            q12: 'Do you have IQF frozen products?',
            a12: 'Yes, we have a wide range of IQF (Individual Quick Frozen) products that maintain the quality and texture of fresh product. Ideal for extended storage.',
            noResults: 'No results found for your search.',
            clearSearch: 'Clear search'
        },
        
        // Newsletter
        newsletter: {
            title: 'Subscribe to Our Newsletter',
            subtitle: 'Receive exclusive offers, product news and preservation tips directly in your email.',
            placeholder: 'Your email address',
            button: 'Subscribe',
            privacy: 'We don\'t share your information. You can cancel anytime.'
        },
        
        // Comparison
        comparison: {
            title: 'Why SR PEZ is Better?',
            subtitle: 'Compare and choose the best option for your restaurant or business',
            advantage: 'Advantage',
            competition: 'Competition',
            row1: 'Guaranteed Freshness',
            row2: '24/7 Delivery',
            row3: 'Premium Portfolio (22+ products)',
            row4: 'HACCP/ISO, INVIMA Certifications',
            row5: '1-on-1 Personalized Attention',
            row6: 'Wholesale Prices',
            row7: 'Gourmet Trays and Portioning',
            row8: 'Real Chef Testimonials',
            cta: 'Request a free professional sample!'
        },
        
        // CTA
        cta: {
            requestQuote: 'Request Quote',
            contact: 'Contact'
        },
        
        // Blog
        blog: {
            title: 'Blog and Recipes',
            subtitle: 'Discover delicious recipes, cooking tips and advice to make the most of our products',
            recipe: 'Recipe',
            tips: 'Tips',
            news: 'News',
            readMore: 'Read more',
            cevicheTitle: 'Premium Salmon Ceviche',
            cevicheDesc: 'Step-by-step recipe to prepare an exquisite ceviche with our fresh salmon. Perfect for events and restaurants.',
            conservationTitle: 'Seafood Conservation',
            conservationDesc: 'Complete guide to maintain the freshness and quality of seafood. Professional tips for restaurants.',
            langostinosTitle: 'Grilled Shrimp',
            langostinosDesc: 'Gourmet recipe to prepare jumbo shrimp on the grill. Professional cooking techniques.',
            trendsTitle: 'Fishery Sector Trends 2025',
            trendsDesc: 'Analysis of fishery market trends and how they impact the restaurant industry.'
        },
        
        // Sustainability
        sustainability: {
            title: 'Commitment to Sustainability',
            subtitle: 'We work for a more sustainable future for oceans and fishing communities',
            sustainableFishing: 'Sustainable Fishing',
            sustainableFishingDesc: 'We work exclusively with suppliers that meet sustainable fishing standards and respect closed seasons.',
            environmental: 'Environmental Impact',
            environmentalDesc: 'Our processes minimize waste and optimize resource use. Recyclable packaging and efficient logistics.',
            social: 'Social Responsibility',
            socialDesc: 'We support local fishing communities and promote fair labor practices throughout our supply chain.',
            certifications: 'Certifications',
            certificationsDesc: 'We have MSC (Marine Stewardship Council) and ASC (Aquaculture Stewardship Council) certifications on selected products.',
            cta: 'Learn more about our commitment'
        },
        
        // Guarantees
        guarantees: {
            freshness: 'Guaranteed Freshness',
            freshnessDesc: 'Certified cold chains. Batch review and traceability.',
            replacement: '24h Replacement',
            replacementDesc: 'Incidents covered with priority replacement at no cost.',
            coverage: '24/7 Coverage',
            coverageDesc: 'Night routes and scheduled deliveries for stable operation.'
        },
        
        // Instagram
        instagram: {
            title: 'Follow Us on Instagram',
            subtitle: 'Vibe with real photos from our community and customers',
            follow: 'Follow on Instagram',
            viewAll: 'View all on Instagram',
            videos: 'Videos',
            photos: 'Photos',
            profile: 'From sea to your table • Official profile'
        },
        
        // Contact - Form
        contact: {
            title: 'Ready to Work with Us?',
            subtitle: 'Contact us today and discover why we are the preferred choice of the best restaurants and distributors in Medellín.',
            namePlaceholder: 'Full name',
            phonePlaceholder: 'Phone',
            emailPlaceholder: 'Email address',
            typePlaceholder: 'Select query type',
            messagePlaceholder: 'Tell us about your requirements...',
            button: 'Send Message',
            phone: 'Phone',
            email: 'Email',
            selectService: 'Select a service',
            serviceProducts: 'Product information',
            servicePrices: 'Price quote',
            serviceDelivery: 'Delivery information',
            serviceOther: 'Other',
            trustCopy: 'We don\'t share your information. Estimated response time: 24 hours.',
            share: 'Share:',
            followUs: 'Follow Us',
            ourOffice: 'Our Office',
            viewLocation: 'View location'
        },
        
        // Footer
        footer: {
            description: 'From Sea to Your Table',
            descriptionText: 'Leading distributor of fresh fish and premium seafood in Medellín. Over 15 years guaranteeing quality and freshness in every delivery.',
            quickLinks: 'Site Map',
            followUs: 'Follow Us',
            developedBy: 'Developed by',
            copyright: 'All rights reserved.',
            privacy: 'Privacy',
            terms: 'Terms',
            developedWith: 'Developed with',
            by: 'by',
            addressTitle: 'General Address',
            coverage: 'SR PEZ provides service and deliveries in the Aburrá Valley and surrounding areas.',
            viewMap: 'View on Google Maps',
            scheduleTitle: 'Business Hours',
            weekdays: 'Monday to Friday:',
            saturday: 'Saturdays:',
            delivery24: '24/7 Deliveries:',
            delivery24Desc: 'Available for scheduled orders',
            contactTitle: 'Contact Lines',
            phoneLabel: 'Phone:',
            whatsappLabel: 'WhatsApp:',
            emailLabel: 'Email:',
            certificationsTitle: 'Certifications and Quality'
        },
        
        // Messages
        messages: {
            successContact: 'Message sent successfully! We will contact you soon.',
            errorContact: 'Error sending message. Please try again.',
            successNewsletter: 'Subscription successful! Check your email to confirm.',
            errorNewsletter: 'Error subscribing. Please try again.',
            whatsappConfirm: 'Do you want to continue the conversation on WhatsApp?'
        }
    }
};

// Función para cambiar idioma
function changeLanguage(lang) {
    // Verificar que el idioma existe
    if (!translations || !translations[lang]) {
        console.warn('Language not available:', lang);
        return;
    }
    
    // Guardar preferencia
    localStorage.setItem('language', lang);
    document.documentElement.setAttribute('lang', lang);
    
    // Aplicar traducciones a elementos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const keys = element.getAttribute('data-i18n').split('.');
        let translation = translations[lang];
        
        keys.forEach(key => {
            translation = translation && translation[key];
        });
        
        if (translation) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
    
    // Aplicar traducciones a elementos con data-translate
    document.querySelectorAll('[data-translate]').forEach(element => {
        const keys = element.getAttribute('data-translate').split('.');
        let translation = translations[lang];
        
        keys.forEach(key => {
            translation = translation && translation[key];
        });
        
        if (translation) {
            // Si es un input o textarea, actualizar placeholder
            if ((element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') && element.type !== 'submit' && element.type !== 'button') {
                element.placeholder = translation;
            }
            // Si es un option, actualizar textContent
            else if (element.tagName === 'OPTION') {
                element.textContent = translation;
            }
            // Para otros elementos, actualizar textContent
            else {
                element.textContent = translation;
            }
        }
    });
    
    // Actualizar selector si existe
    const languageSelector = document.getElementById('language-selector');
    if (languageSelector) {
        languageSelector.value = lang;
    }
    
    // Actualizar botón de toggle si existe
    const langText = document.getElementById('lang-text');
    if (langText) {
        langText.textContent = lang.toUpperCase();
    }
}

// Hacer translations disponible globalmente
if (typeof window !== 'undefined') {
    window.translations = translations;
}

// NO inicializar automáticamente aquí - dejar que ultra-main.js lo maneje
// Esto evita conflictos entre los dos sistemas de traducción

