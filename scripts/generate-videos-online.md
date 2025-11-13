# 🎬 Generación GRATUITA de Videos de Testimonios

## ✅ Métodos 100% Gratuitos (Sin API Keys)

### Método 1: Herramientas Online Gratuitas ⭐ RECOMENDADO

#### Opción A: Canva (Gratis)
1. Ve a: https://www.canva.com/
2. Crea una cuenta gratuita
3. Busca plantilla "Video Testimonial"
4. Personaliza con:
   - Foto del cliente
   - Nombre y posición
   - Texto del testimonio
5. Exporta como MP4 (gratis con marca de agua, o paga $1 para removerla)

#### Opción B: Animoto (Gratis con marca de agua)
1. Ve a: https://animoto.com/
2. Crea cuenta gratuita
3. Usa plantilla de testimonial
4. Agrega foto, texto y audio
5. Exporta video

#### Opción C: Loom (Grabación de pantalla)
1. Ve a: https://www.loom.com/
2. Descarga la extensión gratuita
3. Graba tu pantalla con cámara
4. Lee el testimonio mientras muestras la foto
5. Exporta el video

---

### Método 2: Script PHP con FFmpeg (Requiere instalación)

**Requisitos:**
- FFmpeg instalado
- PHP con extensiones: curl, gd

**Pasos:**
```bash
# 1. Instala FFmpeg
# Windows: Descarga de https://ffmpeg.org/download.html
# Linux: sudo apt install ffmpeg
# Mac: brew install ffmpeg

# 2. Instala gTTS (opcional, para mejor audio)
pip install gtts

# 3. Ejecuta el script
php generate-testimonial-videos-free.php
```

---

### Método 3: Python + MoviePy (100% Gratis)

**Script Python:**
```python
from moviepy.editor import ImageClip, AudioFileClip, TextClip, CompositeVideoClip
from gtts import gTTS
import os

# Configuración
testimonial = {
    'name': 'Carlos Ramírez',
    'text': 'SR PEZ ha sido nuestro proveedor...',
    'image': 'avatar.jpg'
}

# 1. Generar audio con gTTS (GRATIS)
tts = gTTS(text=testimonial['text'], lang='es', slow=False)
tts.save('audio.mp3')

# 2. Crear video
image = ImageClip(testimonial['image']).set_duration(AudioFileClip('audio.mp3').duration)
audio = AudioFileClip('audio.mp3')
video = CompositeVideoClip([image, audio])
video.write_videofile('testimonial.mp4', fps=24)
```

**Instalación:**
```bash
pip install moviepy gtts
python generate_video.py
```

---

### Método 4: Herramientas de Código Abierto

#### OpenShot (Editor de video gratuito)
1. Descarga: https://www.openshot.org/
2. Importa foto del cliente
3. Agrega texto animado
4. Exporta como MP4

#### Shotcut (Editor profesional gratuito)
1. Descarga: https://shotcut.org/
2. Crea proyecto
3. Agrega imagen + texto + audio
4. Exporta video

---

### Método 5: Servicios Web con Plan Gratuito

#### 1. **Kapwing** (Gratis con marca de agua)
- URL: https://www.kapwing.com/
- Crea videos con plantillas
- Exporta gratis (con marca de agua)

#### 2. **InVideo** (Plan gratuito limitado)
- URL: https://invideo.io/
- Plantillas de testimonios
- 60 videos/mes gratis

#### 3. **Renderforest** (Plan gratuito)
- URL: https://www.renderforest.com/
- Videos animados
- 500MB/mes gratis

---

## 🎯 Recomendación para SR PEZ

### Opción Más Rápida: Canva ⭐

**Pasos:**
1. Ve a https://www.canva.com/
2. Busca "Video Testimonial"
3. Crea 3 videos (uno por cada testimonio)
4. Exporta como MP4
5. Sube a `views/landing/assets/videos/`

**Tiempo:** ~15 minutos por video
**Costo:** $0 (con marca de agua) o $3 total (sin marca)

---

### Opción Más Profesional: Script PHP + FFmpeg

**Ventajas:**
- ✅ 100% automatizado
- ✅ Sin marcas de agua
- ✅ Control total
- ✅ Reutilizable

**Desventajas:**
- ⚠️ Requiere instalación de FFmpeg
- ⚠️ Requiere conocimientos técnicos

---

## 📝 Checklist de Generación

Para cada testimonio necesitas:

- [ ] Foto del cliente (800x800px recomendado)
- [ ] Nombre completo
- [ ] Posición/cargo
- [ ] Texto del testimonio
- [ ] Video final en MP4 (1280x720px)

---

## 🔧 Conversión de Formatos

Si generas HTML o imágenes, conviértelas a MP4:

### Online (Gratis):
- https://www.freeconvert.com/html-to-mp4
- https://convertio.co/es/html-mp4/
- https://cloudconvert.com/html-to-mp4

### Con FFmpeg:
```bash
# HTML a video (requiere navegador headless)
ffmpeg -i input.html -vf "scale=1280:720" output.mp4

# Imágenes + audio a video
ffmpeg -loop 1 -i image.jpg -i audio.mp3 -c:v libx264 -tune stillimage -c:a aac -pix_fmt yuv420p -shortest output.mp4
```

---

## 💡 Tips Finales

1. **Calidad de imagen:** Usa fotos de al menos 800x800px
2. **Duración:** Videos de 15-30 segundos son ideales
3. **Formato:** MP4, H.264, 1280x720px
4. **Audio:** 44.1kHz, mono o estéreo
5. **Tamaño:** Mantén videos bajo 10MB para web

---

## 🆘 ¿Necesitas Ayuda?

Si ninguna opción funciona, puedes:
1. Grabar videos reales con los clientes (más auténtico)
2. Usar servicios de freelancers en Fiverr ($5-10 por video)
3. Contactar al desarrollador para asistencia

---

**Última actualización:** Enero 2025

