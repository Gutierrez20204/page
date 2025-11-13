# 📹 Cómo Agregar el Video de Instagram para Reproducción Directa

## 🎯 Objetivo

Tener el video del Reel de Instagram reproduciéndose **directamente en la página** sin necesidad de ir a Instagram.

---

## 📥 Paso 1: Descargar el Video del Reel

### Opción A: Usar una herramienta web (GRATIS)

1. **Ve a**: https://snapinsta.app/ o https://igram.io/
2. **Pega** el enlace del Reel: `https://www.instagram.com/reel/Cup779zqdhl/`
3. **Haz clic** en "Download"
4. **Descarga** el video en formato MP4

### Opción B: Usar extensión del navegador

1. **Instala**: "Video Downloader for Instagram" (Chrome/Firefox)
2. **Abre** el Reel en Instagram
3. **Haz clic** en el botón de descarga que aparece
4. **Guarda** el archivo MP4

---

## 📁 Paso 2: Subir el Video a tu Proyecto

1. **Guarda** el archivo descargado en esta carpeta:
   ```
   views/landing/assets/videos/
   ```

2. **Renombra** el archivo a:
   ```
   sr-pez-reel.mp4
   ```

---

## 🔧 Paso 3: Actualizar el Código HTML

Abre el archivo `views/landing/index.html` y busca la sección "Conoce SR PEZ" (alrededor de la línea 394).

**Reemplaza** el código del placeholder por este:

```html
<div class="video-wrapper">
    <!-- Video de SR PEZ reproduciéndose directamente -->
    <video 
        controls 
        poster="assets/images/video-poster.jpg"
        preload="metadata"
        style="width: 100%; height: 100%; border-radius: 12px;">
        <source src="assets/videos/sr-pez-reel.mp4" type="video/mp4">
        Tu navegador no soporta la reproducción de video.
    </video>
</div>
```

---

## 🎨 (Opcional) Paso 4: Crear una Imagen de Portada

Para que el video se vea profesional antes de reproducirse:

1. **Toma** una captura de pantalla del primer frame del video
2. **Guárdala** como: `views/landing/assets/images/video-poster.jpg`
3. El atributo `poster` del `<video>` la mostrará automáticamente

---

## ✅ Resultado Final

Una vez completados estos pasos, el video:

- ✅ Se mostrará directamente en la página
- ✅ Tendrá controles de play/pause/volumen
- ✅ No requerirá ir a Instagram
- ✅ Funcionará en todos los navegadores
- ✅ Será responsive (móvil, tablet, desktop)
- ✅ Se verá profesional con la imagen de portada

---

## 🔗 Enlaces Útiles para Descargar Videos de Instagram

- https://snapinsta.app/
- https://igram.io/
- https://downloadgram.org/
- https://insta-downloader.net/

---

## ⚠️ Nota Legal

Asegúrate de tener permiso para usar el video. En este caso, como es tu propio Reel de @srpez.co, no hay problema.

---

## 💡 Alternativa: Usar URL Directa (si está disponible)

Si tienes el video alojado en otro servidor (como un CDN), puedes usar directamente la URL:

```html
<source src="https://tu-servidor.com/videos/sr-pez-reel.mp4" type="video/mp4">
```

---

**¿Necesitas ayuda?** Sigue estos pasos y el video se reproducirá perfectamente en la página.

