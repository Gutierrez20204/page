# 🎬 Generación de Videos de Testimonios con IA

Este directorio contiene scripts para generar videos de testimonios usando inteligencia artificial.

## 🆓 OPCIONES GRATUITAS (Sin API Keys de Pago)

### 1. **Canva** (Más Fácil) ⭐⭐⭐ RECOMENDADO
**Costo:** $0 (con marca de agua) o $1 por video (sin marca)

**Pasos:**
1. Ve a https://www.canva.com/
2. Crea cuenta gratuita
3. Busca plantilla "Video Testimonial"
4. Personaliza con foto, nombre, texto
5. Exporta como MP4
6. Sube a `assets/videos/`

**Tiempo:** ~15 minutos por video

---

### 2. **Script PHP + FFmpeg** (100% Gratis) ⭐⭐
**Archivo:** `generate-testimonial-videos-free.php`

**Requisitos:**
- FFmpeg instalado
- PHP con curl

**Pasos:**
```bash
# Instala FFmpeg
# Windows: https://ffmpeg.org/download.html
# Linux: sudo apt install ffmpeg

# Ejecuta
php generate-testimonial-videos-free.php
```

---

### 3. **Generador HTML Online** ⭐
**Archivo:** `generate-simple-videos.html`

**Pasos:**
1. Abre `generate-simple-videos.html` en tu navegador
2. Completa el formulario
3. Genera preview
4. Descarga HTML
5. Convierte a MP4 online (gratis)

---

## 💰 OPCIONES DE PAGO (Si prefieres automatización)

### 1. **D-ID API** (Recomendado si tienes presupuesto) ⭐
**Archivo:** `generate-testimonial-videos.php`

**Características:**
- ✅ Avatares realistas que hablan
- ✅ Sincronización labial automática
- ✅ Voces naturales en español
- ✅ Alta calidad de video

**Pasos:**
1. Regístrate en [D-ID Studio](https://studio.d-id.com/)
2. Obtén tu API Key
3. Edita `generate-testimonial-videos.php` y reemplaza `YOUR_DID_API_KEY`
4. Ejecuta: `php generate-testimonial-videos.php`

**Costo:** ~$0.10 por minuto de video

---

### 2. **HeyGen API** (Alternativa Premium)
**Características:**
- ✅ Avatares profesionales
- ✅ Múltiples idiomas
- ✅ Plantillas personalizables

**Pasos:**
1. Regístrate en [HeyGen](https://www.heygen.com/)
2. Obtén tu API Key
3. Usa su SDK o API REST

**Costo:** Planes desde $24/mes

---

### 3. **Synthesia API** (Enterprise)
**Características:**
- ✅ Más de 140 avatares
- ✅ 120+ idiomas
- ✅ Integración empresarial

**Pasos:**
1. Contacta a [Synthesia](https://www.synthesia.io/)
2. Solicita acceso a API
3. Configura según su documentación

**Costo:** Contactar para precios

---

### 4. **Método Alternativo Gratuito** (Placeholder)
**Archivo:** `generate-testimonial-videos-alternative.js`

**Características:**
- ✅ Sin costo
- ✅ Genera HTML con diseño
- ⚠️ Requiere conversión manual a video

**Pasos:**
1. Instala Node.js
2. Ejecuta: `node generate-testimonial-videos-alternative.js`
3. Convierte HTML a video con FFmpeg o herramientas online

---

## 🎯 Recomendación para SR PEZ

**Opción Recomendada: D-ID API**

**Razones:**
- ✅ Precio accesible (~$0.30 por los 3 videos)
- ✅ Calidad profesional
- ✅ Fácil de implementar
- ✅ Soporte en español

**Pasos Rápidos:**

```bash
# 1. Obtén tu API Key
# Ve a: https://studio.d-id.com/ y crea una cuenta

# 2. Configura el script
nano generate-testimonial-videos.php
# Reemplaza YOUR_DID_API_KEY con tu clave

# 3. Ejecuta
php generate-testimonial-videos.php

# 4. Los videos se guardarán en:
# views/landing/assets/videos/testimonial-1.mp4
# views/landing/assets/videos/testimonial-2.mp4
# views/landing/assets/videos/testimonial-3.mp4
```

---

## 📝 Estructura de Testimonios

Los testimonios están configurados con:

- **Nombre y posición** del cliente
- **Texto del testimonio**
- **Imagen del avatar** (URL)
- **Voz en español** (masculina/femenina)
- **Archivo de salida**

Puedes modificar estos datos en los scripts según tus necesidades.

---

## 🔧 Troubleshooting

### Error: "API Key inválida"
- Verifica que copiaste correctamente la API Key
- Asegúrate de que tu cuenta D-ID esté activa

### Error: "Tiempo de espera agotado"
- El procesamiento puede tardar 2-5 minutos
- Verifica tu conexión a internet
- Revisa el estado de la API en el dashboard de D-ID

### Videos no se descargan
- Verifica permisos de escritura en `assets/videos/`
- Asegúrate de que el directorio existe

---

## 💡 Alternativas Sin API

Si prefieres no usar APIs de pago, puedes:

1. **Grabar videos reales** con los clientes
2. **Usar herramientas gratuitas** como:
   - [Loom](https://www.loom.com/) - Grabación de pantalla con cámara
   - [Canva Video](https://www.canva.com/videos/) - Videos animados
   - [Animoto](https://animoto.com/) - Videos con plantillas

3. **Crear videos animados** con:
   - [Powtoon](https://www.powtoon.com/)
   - [Vyond](https://www.vyond.com/)

---

## 📞 Soporte

Si necesitas ayuda con la generación de videos:
- Revisa la documentación de D-ID: https://docs.d-id.com/
- Contacta al desarrollador: Samuel Gutiérrez Bedoya

---

**Última actualización:** Enero 2025

