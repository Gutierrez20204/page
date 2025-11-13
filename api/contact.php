<?php
/**
 * API para procesar formulario de contacto
 * SR PEZ - Landing Page
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Solo permitir POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Método no permitido'
    ]);
    exit;
}

try {
    // Obtener datos del formulario
    $input = json_decode(file_get_contents('php://input'), true);
    
    $nombre = filter_var($input['name'] ?? '', FILTER_SANITIZE_STRING);
    $telefono = filter_var($input['phone'] ?? '', FILTER_SANITIZE_STRING);
    $email = filter_var($input['email'] ?? '', FILTER_SANITIZE_EMAIL);
    $tipo = filter_var($input['type'] ?? '', FILTER_SANITIZE_STRING);
    $mensaje = filter_var($input['message'] ?? '', FILTER_SANITIZE_STRING);
    
    // Validar campos requeridos
    if (empty($nombre) || empty($email) || empty($mensaje)) {
        throw new Exception('Todos los campos son requeridos');
    }
    
    // Validar email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new Exception('Email inválido');
    }
    
    // Preparar email
    $destinatario = 'contacto@srpez.com'; // Cambiar por el email real
    $asunto = 'Nuevo mensaje de contacto - SR PEZ';
    
    $cuerpo = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1a4f6e, #2c7da0); color: white; padding: 20px; text-align: center; }
            .content { background: #f8f9fa; padding: 30px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #1a4f6e; }
            .value { margin-top: 5px; padding: 10px; background: white; border-left: 3px solid #4a90e2; }
            .footer { text-align: center; padding: 20px; color: #6c757d; font-size: 12px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>Nuevo Mensaje de Contacto</h2>
                <p>SR PEZ - Del Mar a tu Mesa</p>
            </div>
            <div class='content'>
                <div class='field'>
                    <div class='label'>Nombre:</div>
                    <div class='value'>{$nombre}</div>
                </div>
                <div class='field'>
                    <div class='label'>Email:</div>
                    <div class='value'>{$email}</div>
                </div>
                <div class='field'>
                    <div class='label'>Teléfono:</div>
                    <div class='value'>{$telefono}</div>
                </div>
                <div class='field'>
                    <div class='label'>Tipo de Consulta:</div>
                    <div class='value'>{$tipo}</div>
                </div>
                <div class='field'>
                    <div class='label'>Mensaje:</div>
                    <div class='value'>{$mensaje}</div>
                </div>
            </div>
            <div class='footer'>
                <p>Este mensaje fue enviado desde el formulario de contacto de srpez.com</p>
                <p>Fecha: " . date('d/m/Y H:i:s') . "</p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    // Headers del email
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=utf-8',
        'From: SR PEZ Website <noreply@srpez.com>',
        'Reply-To: ' . $email,
        'X-Mailer: PHP/' . phpversion()
    ];
    
    // Enviar email
    $emailEnviado = mail($destinatario, $asunto, $cuerpo, implode("\r\n", $headers));
    
    if (!$emailEnviado) {
        throw new Exception('Error al enviar el email');
    }
    
    // Guardar en base de datos (opcional)
    try {
        require_once __DIR__ . '/../../../config/database.php';
        
        $stmt = $pdo->prepare("
            INSERT INTO contactos_landing (nombre, email, telefono, tipo, mensaje, fecha_creacion)
            VALUES (?, ?, ?, ?, ?, NOW())
        ");
        
        $stmt->execute([$nombre, $email, $telefono, $tipo, $mensaje]);
    } catch (Exception $e) {
        // No es crítico si falla el guardado en BD
        error_log("Error guardando contacto en BD: " . $e->getMessage());
    }
    
    // Respuesta exitosa
    echo json_encode([
        'success' => true,
        'message' => '¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.'
    ]);
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}

