<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Instalador - SR PEZ Landing</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        body {
            background: linear-gradient(135deg, #1a4f6e, #2c7da0);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .installer-card {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            max-width: 800px;
            width: 100%;
        }
        .installer-header {
            background: linear-gradient(135deg, #1a4f6e, #2c7da0);
            color: white;
            padding: 30px;
            border-radius: 20px 20px 0 0;
            text-align: center;
        }
        .step {
            padding: 20px 30px;
            border-bottom: 1px solid #e9ecef;
        }
        .step:last-child {
            border-bottom: none;
        }
        .step-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            margin-right: 15px;
        }
        .step-icon.pending {
            background: #e9ecef;
            color: #6c757d;
        }
        .step-icon.success {
            background: #28a745;
            color: white;
        }
        .step-icon.error {
            background: #dc3545;
            color: white;
        }
        .btn-install {
            background: linear-gradient(135deg, #28a745, #20c997);
            border: none;
            color: white;
            padding: 15px 40px;
            border-radius: 10px;
            font-weight: 600;
            font-size: 18px;
        }
        .btn-install:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(40, 167, 69, 0.3);
        }
    </style>
</head>
<body>
    <div class="installer-card">
        <div class="installer-header">
            <h1><i class="fas fa-fish me-2"></i>SR PEZ Landing</h1>
            <p class="mb-0">Instalador y Configuración</p>
        </div>
        
        <div class="p-4">
            <?php
            $checks = [];
            $allOk = true;

            // Check 1: PHP Version
            $phpVersion = phpversion();
            $checks[] = [
                'name' => 'Versión de PHP',
                'status' => version_compare($phpVersion, '7.4', '>='),
                'message' => $phpVersion . (version_compare($phpVersion, '7.4', '>=') ? ' ✓' : ' (Requiere 7.4+)')
            ];

            // Check 2: Database connection
            try {
                require_once __DIR__ . '/../../config/database.php';
                $checks[] = [
                    'name' => 'Conexión a Base de Datos',
                    'status' => isset($pdo) && $pdo instanceof PDO,
                    'message' => isset($pdo) ? 'Conectado exitosamente' : 'Error de conexión'
                ];
            } catch (Exception $e) {
                $checks[] = [
                    'name' => 'Conexión a Base de Datos',
                    'status' => false,
                    'message' => 'Error: ' . $e->getMessage()
                ];
            }

            // Check 3: Mail function
            $checks[] = [
                'name' => 'Función mail() de PHP',
                'status' => function_exists('mail'),
                'message' => function_exists('mail') ? 'Disponible' : 'No disponible (configurar SMTP)'
            ];

            // Check 4: Writable directories
            $apiDir = __DIR__ . '/api';
            if (!file_exists($apiDir)) {
                mkdir($apiDir, 0755, true);
            }
            $checks[] = [
                'name' => 'Permisos de escritura',
                'status' => is_writable(__DIR__),
                'message' => is_writable(__DIR__) ? 'Correcto' : 'Sin permisos de escritura'
            ];

            // Check 5: Table exists
            $tableExists = false;
            try {
                if (isset($pdo)) {
                    $stmt = $pdo->query("SHOW TABLES LIKE 'contactos_landing'");
                    $tableExists = $stmt->rowCount() > 0;
                }
                $checks[] = [
                    'name' => 'Tabla contactos_landing',
                    'status' => $tableExists,
                    'message' => $tableExists ? 'Existe' : 'No creada (opcional)'
                ];
            } catch (Exception $e) {
                $checks[] = [
                    'name' => 'Tabla contactos_landing',
                    'status' => false,
                    'message' => 'Error al verificar'
                ];
            }

            // Display checks
            foreach ($checks as $check) {
                if (!$check['status']) $allOk = false;
                echo '<div class="step d-flex align-items-center">';
                echo '<span class="step-icon ' . ($check['status'] ? 'success' : 'error') . '">';
                echo '<i class="fas fa-' . ($check['status'] ? 'check' : 'times') . '"></i>';
                echo '</span>';
                echo '<div>';
                echo '<strong>' . $check['name'] . '</strong><br>';
                echo '<small class="text-muted">' . $check['message'] . '</small>';
                echo '</div>';
                echo '</div>';
            }
            ?>
        </div>

        <div class="p-4 bg-light" style="border-radius: 0 0 20px 20px;">
            <?php if ($allOk): ?>
                <div class="alert alert-success mb-3">
                    <i class="fas fa-check-circle me-2"></i>
                    <strong>¡Todo listo!</strong> El landing está correctamente configurado.
                </div>
                <a href="index.html" class="btn btn-install w-100">
                    <i class="fas fa-rocket me-2"></i>Ir al Landing
                </a>
            <?php else: ?>
                <div class="alert alert-warning mb-3">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    <strong>Configuración incompleta</strong><br>
                    Algunos elementos necesitan atención, pero el landing puede funcionar.
                </div>
                <div class="row">
                    <div class="col-md-6 mb-2">
                        <a href="index.html" class="btn btn-outline-primary w-100">
                            <i class="fas fa-eye me-2"></i>Ver Landing
                        </a>
                    </div>
                    <div class="col-md-6 mb-2">
                        <button onclick="location.reload()" class="btn btn-outline-secondary w-100">
                            <i class="fas fa-sync me-2"></i>Reintentar
                        </button>
                    </div>
                </div>
            <?php endif; ?>

            <hr class="my-4">

            <h5 class="mb-3"><i class="fas fa-cog me-2"></i>Configuración Pendiente</h5>
            
            <div class="card mb-3">
                <div class="card-body">
                    <h6 class="card-title">📱 WhatsApp</h6>
                    <p class="card-text small mb-2">Actualizar número en:</p>
                    <code class="d-block small">index.html (línea 512)</code>
                    <code class="d-block small">js/main.js (línea 301)</code>
                </div>
            </div>

            <div class="card mb-3">
                <div class="card-body">
                    <h6 class="card-title">📧 Email de Contacto</h6>
                    <p class="card-text small mb-2">Actualizar en:</p>
                    <code class="d-block small">api/contact.php (línea 30)</code>
                </div>
            </div>

            <div class="card mb-3">
                <div class="card-body">
                    <h6 class="card-title">🗄️ Base de Datos</h6>
                    <p class="card-text small mb-2">Ejecutar script SQL:</p>
                    <code class="d-block small">sql/create_contactos_landing.sql</code>
                    <?php if (!$tableExists && isset($pdo)): ?>
                        <form method="POST" class="mt-2">
                            <button type="submit" name="create_table" class="btn btn-sm btn-primary">
                                <i class="fas fa-database me-1"></i>Crear Tabla Ahora
                            </button>
                        </form>
                    <?php endif; ?>
                </div>
            </div>

            <?php
            if (isset($_POST['create_table']) && isset($pdo)) {
                try {
                    $sql = file_get_contents(__DIR__ . '/../../sql/create_contactos_landing.sql');
                    $pdo->exec($sql);
                    echo '<div class="alert alert-success"><i class="fas fa-check me-2"></i>Tabla creada exitosamente. <a href="">Recargar</a></div>';
                } catch (Exception $e) {
                    echo '<div class="alert alert-danger"><i class="fas fa-times me-2"></i>Error: ' . $e->getMessage() . '</div>';
                }
            }
            ?>

            <div class="text-center mt-4">
                <small class="text-muted">
                    <i class="fas fa-book me-1"></i>
                    Ver <a href="README.md" target="_blank">documentación completa</a>
                </small>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>

