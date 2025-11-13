<?php
// Devuelve un listado de imágenes para la galería de Instagram
// Carpeta estándar: views/landing/assets/images/instagram

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$dir = __DIR__ . '/../assets/images/instagram';
$publicBase = 'assets/images/instagram/'; // relativo a index_ultra.html
$allowedImages = ['jpg','jpeg','png','webp','avif'];
$allowedVideos = ['mp4','webm'];

$result = [];
if (is_dir($dir)) {
    $files = scandir($dir);
    $items = [];
    foreach ($files as $f) {
        if ($f === '.' || $f === '..') continue;
        $path = $dir . DIRECTORY_SEPARATOR . $f;
        if (!is_file($path)) continue;
        $ext = strtolower(pathinfo($f, PATHINFO_EXTENSION));
        if (!in_array($ext, $allowedImages, true)) continue;
        $items[] = [
            'type' => 'image',
            'name' => pathinfo($f, PATHINFO_FILENAME),
            'url' => $publicBase . $f,
            'mtime' => filemtime($path) ?: 0
        ];
    }
    // Carpeta de videos opcional
    $videosDir = $dir . DIRECTORY_SEPARATOR . 'videos';
    $videosDir2 = __DIR__ . '/../assets/videos';
    if (is_dir($videosDir)) {
        $vfiles = scandir($videosDir);
        foreach ($vfiles as $vf) {
            if ($vf === '.' || $vf === '..') continue;
            $vpath = $videosDir . DIRECTORY_SEPARATOR . $vf;
            if (!is_file($vpath)) continue;
            $ext = strtolower(pathinfo($vf, PATHINFO_EXTENSION));
            if (!in_array($ext, $allowedVideos, true)) continue;
            $name = pathinfo($vf, PATHINFO_FILENAME);
            // Poster opcional: buscar imagen con el mismo nombre en la carpeta principal
            $poster = null;
            foreach ($allowedImages as $iext) {
                $candidate = $dir . DIRECTORY_SEPARATOR . $name . '.' . $iext;
                if (is_file($candidate)) { $poster = $publicBase . $name . '.' . $iext; break; }
            }
            $items[] = [
                'type' => 'video',
                'name' => $name,
                'url' => $publicBase . 'videos/' . $vf,
                'poster' => $poster,
                'mtime' => filemtime($vpath) ?: 0
            ];
        }
    }
    // Carpeta adicional: views/landing/assets/videos (ej: "video titulo.mp4")
    if (is_dir($videosDir2)) {
        $vfiles = scandir($videosDir2);
        foreach ($vfiles as $vf) {
            if ($vf === '.' || $vf === '..') continue;
            $vpath = $videosDir2 . DIRECTORY_SEPARATOR . $vf;
            if (!is_file($vpath)) continue;
            $ext = strtolower(pathinfo($vf, PATHINFO_EXTENSION));
            if (!in_array($ext, $allowedVideos, true)) continue;
            $name = pathinfo($vf, PATHINFO_FILENAME);
            $poster = null;
            foreach ($allowedImages as $iext) {
                $candidate = $dir . DIRECTORY_SEPARATOR . $name . '.' . $iext;
                if (is_file($candidate)) { $poster = $publicBase . $name . '.' . $iext; break; }
            }
            $items[] = [
                'type' => 'video',
                'name' => $name,
                'url' => 'assets/videos/' . $vf,
                'poster' => $poster,
                'mtime' => filemtime($vpath) ?: 0
            ];
        }
    }
    // Ordenar por fecha de modificación descendente (más recientes primero)
    usort($items, function($a, $b){ return $b['mtime'] <=> $a['mtime']; });
    $result = array_map(function($i){
        return [
            'type' => $i['type'],
            'name' => $i['name'],
            'url' => $i['url'],
            'poster' => $i['poster'] ?? null
        ];
    }, $items);
}

echo json_encode($result);
exit;
?>


