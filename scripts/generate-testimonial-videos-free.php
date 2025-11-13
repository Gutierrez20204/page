<?php
/**
 * Generador GRATUITO de Videos de Testimonios con IA
 * Usa servicios gratuitos y herramientas open source
 * 
 * MÉTODOS DISPONIBLES:
 * 1. Google Text-to-Speech (Gratis hasta 4M caracteres/mes)
 * 2. Azure Cognitive Services (Gratis 5M caracteres/mes)
 * 3. FFmpeg + Imágenes estáticas (100% gratis)
 * 4. Herramientas web gratuitas
 */

// ===== CONFIGURACIÓN =====
$method = 'ffmpeg'; // 'gtts', 'azure', 'ffmpeg', 'web'

// Datos de los testimonios
$testimonials = [
    [
        'id' => 1,
        'name' => 'Carlos Ramírez',
        'position' => 'Chef Ejecutivo - Restaurante Mar Azul',
        'text' => 'SR PEZ ha sido nuestro proveedor de confianza durante 5 años. La calidad de sus productos y la puntualidad en las entregas son excepcionales.',
        'image_url' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'voice' => 'es-ES',
        'output_file' => 'testimonial-1.mp4'
    ],
    [
        'id' => 2,
        'name' => 'Ana Martínez',
        'position' => 'Propietaria - Marisquería La Perla',
        'text' => 'La variedad y calidad de los mariscos que ofrece SR PEZ nos permite crear platos únicos. Su asesoría ha sido invaluable para nuestro menú.',
        'image_url' => 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'voice' => 'es-ES',
        'output_file' => 'testimonial-2.mp4'
    ],
    [
        'id' => 3,
        'name' => 'Luis Hernández',
        'position' => 'Gerente de Compras - Cadena de Supermercados',
        'text' => 'Como distribuidores, necesitamos un proveedor confiable. SR PEZ siempre cumple con los estándares más altos de calidad y sus precios son competitivos.',
        'image_url' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'voice' => 'es-ES',
        'output_file' => 'testimonial-3.mp4'
    ]
];

$outputDir = __DIR__ . '/../assets/videos/';
if (!is_dir($outputDir)) {
    mkdir($outputDir, 0755, true);
}

// ===== MÉTODO 1: FFmpeg + Imagen Estática (100% GRATIS) =====
function generateVideoWithFFmpeg($testimonial, $outputDir) {
    echo "🎬 Generando video con FFmpeg (GRATIS)...\n";
    
    // Verificar si FFmpeg está instalado
    $ffmpegCheck = shell_exec('ffmpeg -version 2>&1');
    if (strpos($ffmpegCheck, 'ffmpeg version') === false) {
        echo "❌ FFmpeg no está instalado.\n";
        echo "📥 Instala FFmpeg:\n";
        echo "   Windows: https://ffmpeg.org/download.html\n";
        echo "   Linux: sudo apt install ffmpeg\n";
        echo "   Mac: brew install ffmpeg\n";
        return false;
    }
    
    // Descargar imagen
    $imagePath = $outputDir . 'temp_avatar_' . $testimonial['id'] . '.jpg';
    $imageData = @file_get_contents($testimonial['image_url']);
    
    if (!$imageData) {
        echo "❌ No se pudo descargar la imagen\n";
        return false;
    }
    
    file_put_contents($imagePath, $imageData);
    echo "✅ Imagen descargada\n";
    
    // Crear audio con gTTS (Google Text-to-Speech - GRATIS)
    $audioPath = $outputDir . 'temp_audio_' . $testimonial['id'] . '.mp3';
    
    // Usar gTTS Python (si está instalado) o API web
    $text = $testimonial['text'];
    $lang = 'es';
    
    // Opción 1: Usar gTTS Python
    $gttsCommand = "python -m gtts.cli -l $lang -o \"$audioPath\" \"$text\" 2>&1";
    $gttsResult = shell_exec($gttsCommand);
    
    if (!file_exists($audioPath)) {
        // Opción 2: Usar API web gratuita de TTS
        echo "📢 Generando audio con API web gratuita...\n";
        $audioPath = generateAudioWeb($testimonial, $outputDir);
        
        if (!$audioPath) {
            echo "❌ No se pudo generar el audio\n";
            unlink($imagePath);
            return false;
        }
    }
    
    echo "✅ Audio generado\n";
    
    // Obtener duración del audio
    $duration = shell_exec("ffprobe -i \"$audioPath\" -show_entries format=duration -v quiet -of csv=\"p=0\" 2>&1");
    $duration = floatval(trim($duration));
    
    if ($duration <= 0) {
        $duration = 10; // Duración por defecto
    }
    
    // Crear video con FFmpeg
    $outputPath = $outputDir . $testimonial['output_file'];
    
    // Comando FFmpeg: imagen estática + audio + texto sobrepuesto
    $ffmpegCommand = sprintf(
        'ffmpeg -loop 1 -i "%s" -i "%s" -c:v libx264 -tune stillimage -c:a aac -b:a 192k -pix_fmt yuv420p -shortest -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,drawtext=text=\'%s\':fontcolor=white:fontsize=24:x=(w-text_w)/2:y=h-th-40:box=1:boxcolor=black@0.5:boxborderw=10" "%s" -y 2>&1',
        escapeshellarg($imagePath),
        escapeshellarg($audioPath),
        escapeshellarg(addslashes($testimonial['name'])),
        escapeshellarg($outputPath)
    );
    
    echo "⏳ Creando video (esto puede tardar unos segundos)...\n";
    $result = shell_exec($ffmpegCommand);
    
    // Limpiar archivos temporales
    @unlink($imagePath);
    @unlink($audioPath);
    
    if (file_exists($outputPath)) {
        echo "✅ Video creado: $outputPath\n";
        return true;
    } else {
        echo "❌ Error al crear video\n";
        echo "Debug: $result\n";
        return false;
    }
}

// ===== MÉTODO 2: Generar Audio con API Web Gratuita =====
function generateAudioWeb($testimonial, $outputDir) {
    // Usar API gratuita de Text-to-Speech
    // Opción 1: ResponsiveVoice (gratis con marca de agua)
    // Opción 2: Google Translate TTS (gratis, limitado)
    
    $text = urlencode($testimonial['text']);
    $lang = 'es';
    
    // Google Translate TTS (gratis, no requiere API key)
    $ttsUrl = "https://translate.google.com/translate_tts?ie=UTF-8&tl=$lang&client=tw-ob&q=$text";
    
    $audioPath = $outputDir . 'temp_audio_' . $testimonial['id'] . '.mp3';
    
    $ch = curl_init($ttsUrl);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0');
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    
    $audioData = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    if ($httpCode === 200 && strlen($audioData) > 1000) {
        file_put_contents($audioPath, $audioData);
        return $audioPath;
    }
    
    // Fallback: Usar otro servicio
    return false;
}

// ===== MÉTODO 3: Generar Video HTML5 (Alternativa Simple) =====
function generateHTMLVideo($testimonial, $outputDir) {
    echo "📄 Generando video HTML5 interactivo...\n";
    
    $htmlContent = <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{$testimonial['name']} - Testimonial</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            width: 1280px;
            height: 720px;
            background: linear-gradient(135deg, #0b1b26 0%, #0f2431 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Arial', sans-serif;
            overflow: hidden;
        }
        .container {
            text-align: center;
            padding: 60px;
            color: #eaf4ff;
            max-width: 1000px;
        }
        .avatar {
            width: 200px;
            height: 200px;
            border-radius: 50%;
            margin: 0 auto 30px;
            border: 4px solid #39a0ff;
            box-shadow: 0 8px 32px rgba(57, 160, 255, 0.3);
            object-fit: cover;
        }
        .name {
            font-size: 36px;
            font-weight: bold;
            margin-bottom: 10px;
            color: #39a0ff;
        }
        .position {
            font-size: 20px;
            color: #9eb8cc;
            margin-bottom: 40px;
        }
        .quote {
            font-size: 28px;
            line-height: 1.8;
            font-style: italic;
            animation: fadeIn 2s ease-in;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body>
    <div class="container">
        <img src="{$testimonial['image_url']}" alt="{$testimonial['name']}" class="avatar">
        <div class="name">{$testimonial['name']}</div>
        <div class="position">{$testimonial['position']}</div>
        <div class="quote">"{$testimonial['text']}"</div>
    </div>
</body>
</html>
HTML;
    
    $htmlPath = $outputDir . 'testimonial-' . $testimonial['id'] . '.html';
    file_put_contents($htmlPath, $htmlContent);
    
    echo "✅ HTML generado: $htmlPath\n";
    echo "💡 Para convertir a video, usa:\n";
    echo "   - Puppeteer: npx puppeteer-cli screenshot $htmlPath\n";
    echo "   - O herramientas online como: https://www.freeconvert.com/html-to-mp4\n";
    
    return $htmlPath;
}

// ===== EJECUTAR =====
echo "🚀 Generador GRATUITO de Videos de Testimonios\n";
echo "==============================================\n\n";

foreach ($testimonials as $testimonial) {
    echo "\n" . str_repeat("=", 60) . "\n";
    echo "📹 Testimonio {$testimonial['id']}: {$testimonial['name']}\n";
    echo str_repeat("=", 60) . "\n";
    
    $success = false;
    
    switch ($method) {
        case 'ffmpeg':
            $success = generateVideoWithFFmpeg($testimonial, $outputDir);
            break;
        case 'html':
            $success = generateHTMLVideo($testimonial, $outputDir);
            break;
        default:
            echo "❌ Método no válido\n";
    }
    
    if ($success) {
        echo "✅ Proceso completado\n";
    } else {
        echo "⚠️  Intenta con otro método o revisa los requisitos\n";
    }
}

echo "\n✨ Proceso finalizado\n";
echo "\n💡 TIPS:\n";
echo "   - Si FFmpeg no funciona, usa el método HTML y convierte después\n";
echo "   - Para mejor calidad, instala gTTS: pip install gtts\n";
echo "   - Alternativa: Usa herramientas online gratuitas\n";

