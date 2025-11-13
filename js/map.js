document.addEventListener('DOMContentLoaded', function() {
    const token = 'pk.eyJ1Ijoic2FtdWVsZ2I0OCIsImEiOiJjbGY3azVxdjAwZGZmM3pvMHQybjBqY3VqIn0.4lFTHhxGcwXAoqKXgkHRrg';
    
    // Verificar si mapboxgl está disponible
    if (!mapboxgl) {
        console.error('Mapbox GL JS no está cargado');
        return;
    }

    // Configurar el token de acceso
    mapboxgl.accessToken = token;

// Coordenadas de las sedes
const locations = {
    "Sede Medellín Centro": [-75.5812, 6.2442],
    "Sede Bello": [-75.5652, 6.3015]
};

// Inicializar el mapa cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Crear el mapa
    const map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/mapbox/light-v11',
        center: [-75.5812, 6.2442], // Centro inicial en Medellín
        zoom: 11
    });

    // Añadir controles de navegación
    map.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Crear marcadores para cada sede
    Object.entries(locations).forEach(([name, coords]) => {
        // Crear un elemento personalizado para el marcador
        const el = document.createElement('div');
        el.className = 'custom-marker';
        
        // Crear el marcador
        new mapboxgl.Marker({
            element: el,
            color: '#2EA8C9'
        })
        .setLngLat(coords)
        .setPopup(new mapboxgl.Popup({ offset: 25 })
            .setHTML(`<h3>${name}</h3>`))
        .addTo(map);
    });

    // Manejar clics en las tarjetas de ubicación
    document.querySelectorAll('.location-card').forEach(card => {
        card.addEventListener('click', () => {
            const sede = card.querySelector('h3').textContent;
            const coords = locations[sede];
            
            if (coords) {
                // Actualizar estado activo de las tarjetas
                document.querySelectorAll('.location-card').forEach(c => 
                    c.classList.remove('active')
                );
                card.classList.add('active');

                // Animar el mapa a la nueva ubicación
                map.flyTo({
                    center: coords,
                    zoom: 15,
                    essential: true
                });
            }
        });
    });

    // Asegurarse de que el mapa se renderice correctamente
    map.on('load', () => {
        map.resize();
    });
});

// Añadir estilos CSS para el marcador personalizado
const style = document.createElement('style');
style.textContent = `
    .custom-marker {
        width: 25px;
        height: 25px;
        background-color: #2EA8C9;
        border: 2px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        cursor: pointer;
        animation: bounce 0.5s ease infinite alternate;
    }
    @keyframes bounce {
        from { transform: translateY(0); }
        to { transform: translateY(-5px); }
    }
`;
document.head.appendChild(style);
});