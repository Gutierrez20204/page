<?php
/**
 * Generador de Videos de Testimonios con IA
 * Usa D-ID API para crear videos de avatares hablando
 * 
 * INSTRUCCIONES:
 * 1. Obtén tu API Key de D-ID en: https://studio.d-id.com/
 * 2. Configura las variables abajo
 * 3. Ejecuta este script desde la línea de comandos: php generate-testimonial-videos.php
 */

// ===== CONFIGURACIÓN =====
$DID_API_KEY = 'YOUR_DID_API_KEY'; // Reemplaza con tu API Key de D-ID
$DID_API_URL = 'https://api.d-id.com/talks';

// Datos de los testimonios
$testimonials = [
    [
        'id' => 1,
        'name' => 'Carlos Ramírez',
        'position' => 'Chef Ejecutivo - Restaurante Mar Azul',
        'text' => 'SR PEZ ha sido nuestro proveedor de confianza durante 5 años. La calidad de sus productos y la puntualidad en las entregas son excepcionales.',
        'image_url' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'voice' => 'es-ES-AlvaroNeural', // Voz masculina en español
        'output_file' => 'testimonial-1.mp4'
    ],
    [
        'id' => 2,
        'name' => 'Ana Martínez',
        'position' => 'Propietaria - Marisquería La Perla',
        'text' => 'La variedad y calidad de los mariscos que ofrece SR PEZ nos permite crear platos únicos. Su asesoría ha sido invaluable para nuestro menú.',
        'image_url' => 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'voice' => 'es-ES-ElviraNeural', // Voz femenina en español
        'output_file' => 'testimonial-2.mp4'
    ],
    [
        'id' => 3,
        'name' => 'Luis Hernández',
        'position' => 'Gerente de Compras - Cadena de Supermercados',
        'text' => 'Como distribuidores, necesitamos un proveedor confiable. SR PEZ siempre cumple con los estándares más altos de calidad y sus precios son competitivos.',
        'image_url' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'voice' => 'es-ES-AlvaroNeural',
        'output_file' => 'testimonial-3.mp4'
    ]
];

// Directorio de salida
$outputDir = __DIR__ . '/../assets/videos/';
if (!is_dir($outputDir)) {
    mkdir($outputDir, 0755, true);
}

// ===== FUNCIÓN PARA CREAR VIDEO CON D-ID =====
function createVideoWithDID($testimonial, $apiKey, $apiUrl) {
    echo "🎬 Generando video para: {$testimonial['name']}\n";
    
    // Paso 1: Subir la imagen del avatar
    $imageData = file_get_contents($testimonial['image_url']);
    $tempImage = sys_get_temp_dir() . '/avatar_' . $testimonial['id'] . '.jpg';
    file_put_contents($tempImage, $imageData);
    
    // Subir imagen a D-ID
    $ch = curl_init('https://api.d-id.com/images');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Basic ' . base64_encode($apiKey . ':'),
        'Content-Type: multipart/form-data'
    ]);
    
    $postFields = [
        'image' => new CURLFile($tempImage, 'image/jpeg', 'avatar.jpg')
    ];
    curl_setopt($ch, CURLOPT_POSTFIELDS, $postFields);
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    if ($httpCode !== 200) {
        echo "❌ Error al subir imagen: $response\n";
        unlink($tempImage);
        return false;
    }
    
    $imageData = json_decode($response, true);
    $imageId = $imageData['id'] ?? null;
    
    if (!$imageId) {
        echo "❌ No se pudo obtener el ID de la imagen\n";
        unlink($tempImage);
        return false;
    }
    
    echo "✅ Imagen subida. ID: $imageId\n";
    unlink($tempImage);
    
    // Paso 2: Crear el talk (video)
    $talkData = [
        'source_url' => $imageId,
        'script' => [
            'type' => 'text',
            'input' => $testimonial['text'],
            'provider' => [
                'type' => 'microsoft',
                'voice_id' => $testimonial['voice']
            ]
        ],
        'config' => [
            'result_format' => 'mp4',
            'fluent' => true,
            'stitch' => true
        ]
    ];
    
    $ch = curl_init($apiUrl);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Basic ' . base64_encode($apiKey . ':'),
        'Content-Type: application/json'
    ]);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($talkData));
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    if ($httpCode !== 201) {
        echo "❌ Error al crear video: $response\n";
        return false;
    }
    
    $talkData = json_decode($response, true);
    $talkId = $talkData['id'] ?? null;
    
    if (!$talkId) {
        echo "❌ No se pudo obtener el ID del video\n";
        return false;
    }
    
    echo "✅ Video creado. ID: $talkId\n";
    echo "⏳ Esperando procesamiento...\n";
    
    // Paso 3: Esperar a que el video esté listo
    $maxAttempts = 60; // 5 minutos máximo
    $attempt = 0;
    
    while ($attempt < $maxAttempts) {
        sleep(5);
        $attempt++;
        
        $ch = curl_init($apiUrl . '/' . $talkId);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Authorization: Basic ' . base64_encode($apiKey . ':')
        ]);
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        
        if ($httpCode === 200) {
            $statusData = json_decode($response, true);
            $status = $statusData['status'] ?? 'pending';
            
            if ($status === 'done') {
                $videoUrl = $statusData['result_url'] ?? null;
                if ($videoUrl) {
                    echo "✅ Video listo: $videoUrl\n";
                    
                    // Descargar el video
                    $videoData = file_get_contents($videoUrl);
                    global $outputDir;
                    $outputPath = $outputDir . $testimonial['output_file'];
                    file_put_contents($outputPath, $videoData);
                    
                    echo "✅ Video guardado en: $outputPath\n";
                    return true;
                }
            } elseif ($status === 'error') {
                echo "❌ Error al procesar el video\n";
                return false;
            }
        }
        
        echo "⏳ Intento $attempt/$maxAttempts...\n";
    }
    
    echo "❌ Tiempo de espera agotado\n";
    return false;
}

// ===== EJECUTAR GENERACIÓN =====
if ($DID_API_KEY === 'YOUR_DID_API_KEY') {
    echo "⚠️  CONFIGURACIÓN REQUERIDA:\n";
    echo "1. Obtén tu API Key en: https://studio.d-id.com/\n";
    echo "2. Edita este archivo y reemplaza YOUR_DID_API_KEY con tu clave\n";
    echo "3. Ejecuta nuevamente: php generate-testimonial-videos.php\n";
    exit(1);
}

echo "🚀 Iniciando generación de videos de testimonios...\n\n";

foreach ($testimonials as $testimonial) {
    echo "\n" . str_repeat("=", 60) . "\n";
    echo "📹 Testimonio {$testimonial['id']}: {$testimonial['name']}\n";
    echo str_repeat("=", 60) . "\n";
    
    $success = createVideoWithDID($testimonial, $DID_API_KEY, $DID_API_URL);
    
    if ($success) {
        echo "✅ Video generado exitosamente\n";
    } else {
        echo "❌ Error al generar el video\n";
    }
    
    echo "\n";
}

echo "✨ Proceso completado\n";

