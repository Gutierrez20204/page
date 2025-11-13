/**
 * Generador Alternativo de Videos de Testimonios con IA
 * Usa servicios web gratuitos o APIs alternativas
 * 
 * OPCIONES:
 * 1. HeyGen API (https://www.heygen.com/)
 * 2. Synthesia API (https://www.synthesia.io/)
 * 3. Luma AI (https://lumalabs.ai/)
 * 4. Runway ML (https://runwayml.com/)
 * 
 * Este script usa una combinación de servicios para generar videos
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

// Configuración
const testimonials = [
    {
        id: 1,
        name: 'Carlos Ramírez',
        position: 'Chef Ejecutivo - Restaurante Mar Azul',
        text: 'SR PEZ ha sido nuestro proveedor de confianza durante 5 años. La calidad de sus productos y la puntualidad en las entregas son excepcionales.',
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        voice: 'es-ES-AlvaroNeural',
        outputFile: 'testimonial-1.mp4'
    },
    {
        id: 2,
        name: 'Ana Martínez',
        position: 'Propietaria - Marisquería La Perla',
        text: 'La variedad y calidad de los mariscos que ofrece SR PEZ nos permite crear platos únicos. Su asesoría ha sido invaluable para nuestro menú.',
        imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        voice: 'es-ES-ElviraNeural',
        outputFile: 'testimonial-2.mp4'
    },
    {
        id: 3,
        name: 'Luis Hernández',
        position: 'Gerente de Compras - Cadena de Supermercados',
        text: 'Como distribuidores, necesitamos un proveedor confiable. SR PEZ siempre cumple con los estándares más altos de calidad y sus precios son competitivos.',
        imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        voice: 'es-ES-AlvaroNeural',
        outputFile: 'testimonial-3.mp4'
    }
];

const outputDir = path.join(__dirname, '../assets/videos/');

// Crear directorio si no existe
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

/**
 * Método 1: Usar Azure Cognitive Services para Text-to-Speech
 * Luego combinar con imagen usando FFmpeg
 */
async function generateVideoWithAzure(text, imageUrl, voice, outputPath) {
    console.log('🎬 Generando video con Azure TTS + FFmpeg...');
    
    // Nota: Esto requiere:
    // 1. Azure Cognitive Services API Key
    // 2. FFmpeg instalado
    // 3. Node.js packages: @azure/cognitiveservices-speech
    
    console.log('⚠️  Este método requiere configuración adicional');
    console.log('📚 Ver documentación en: https://docs.microsoft.com/azure/cognitive-services/speech-service/');
    
    return false;
}

/**
 * Método 2: Usar servicio web gratuito (alternativa simple)
 * Genera un video placeholder con texto animado
 */
async function generatePlaceholderVideo(testimonial) {
    console.log(`📹 Generando video placeholder para: ${testimonial.name}`);
    
    // Crear un HTML temporal que luego se convierte a video
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            margin: 0;
            padding: 0;
            width: 1280px;
            height: 720px;
            background: linear-gradient(135deg, #0b1b26 0%, #0f2431 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Arial', sans-serif;
            color: #eaf4ff;
        }
        .container {
            text-align: center;
            padding: 40px;
        }
        .avatar {
            width: 200px;
            height: 200px;
            border-radius: 50%;
            margin: 0 auto 30px;
            border: 4px solid #39a0ff;
            box-shadow: 0 8px 32px rgba(57, 160, 255, 0.3);
        }
        .name {
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 10px;
            color: #39a0ff;
        }
        .position {
            font-size: 18px;
            color: #9eb8cc;
            margin-bottom: 30px;
        }
        .quote {
            font-size: 24px;
            line-height: 1.6;
            max-width: 900px;
            margin: 0 auto;
            font-style: italic;
        }
        .logo {
            position: absolute;
            top: 30px;
            right: 30px;
            width: 100px;
            height: 100px;
            opacity: 0.3;
        }
    </style>
</head>
<body>
    <div class="container">
        <img src="${testimonial.imageUrl}" alt="${testimonial.name}" class="avatar">
        <div class="name">${testimonial.name}</div>
        <div class="position">${testimonial.position}</div>
        <div class="quote">"${testimonial.text}"</div>
    </div>
</body>
</html>`;
    
    const htmlPath = path.join(outputDir, `testimonial-${testimonial.id}-temp.html`);
    fs.writeFileSync(htmlPath, htmlContent);
    
    console.log(`✅ HTML generado: ${htmlPath}`);
    console.log('⚠️  Para convertir a video, usa:');
    console.log(`   npx puppeteer-cli screenshot ${htmlPath} --output ${outputDir}${testimonial.outputFile.replace('.mp4', '.png')}`);
    console.log(`   ffmpeg -framerate 1 -i ${outputDir}testimonial-${testimonial.id}-temp.png -c:v libx264 -pix_fmt yuv420p ${outputDir}${testimonial.outputFile}`);
    
    return htmlPath;
}

/**
 * Método 3: Usar API de ElevenLabs para voz + imagen estática
 */
async function generateWithElevenLabs(testimonial) {
    console.log('🎤 Generando audio con ElevenLabs...');
    
    // Nota: Requiere API Key de ElevenLabs
    // https://elevenlabs.io/
    
    console.log('⚠️  Este método requiere ElevenLabs API Key');
    console.log('📚 Ver: https://elevenlabs.io/docs/api-reference/text-to-speech');
    
    return false;
}

// Función principal
async function main() {
    console.log('🚀 Generador Alternativo de Videos de Testimonios\n');
    console.log('📋 Opciones disponibles:');
    console.log('1. Azure TTS + FFmpeg (requiere configuración)');
    console.log('2. Placeholder HTML (simple, requiere conversión manual)');
    console.log('3. ElevenLabs API (requiere API Key)\n');
    
    for (const testimonial of testimonials) {
        console.log(`\n${'='.repeat(60)}`);
        console.log(`📹 Testimonio ${testimonial.id}: ${testimonial.name}`);
        console.log('='.repeat(60));
        
        // Generar placeholder por defecto
        await generatePlaceholderVideo(testimonial);
    }
    
    console.log('\n✨ Proceso completado');
    console.log('\n💡 RECOMENDACIÓN:');
    console.log('   Para videos profesionales, usa D-ID API (script PHP)');
    console.log('   O configura uno de los servicios mencionados arriba');
}

// Ejecutar
main().catch(console.error);

