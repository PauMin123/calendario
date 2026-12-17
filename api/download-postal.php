<?php
declare(strict_types=1);

if (isset($_GET['check'])) {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    $path = realpath(__DIR__ . '/../img/puerta14-postal.jpg');
    echo json_encode(['ok' => ($path !== false && is_file($path))]);
    exit;
}

$filePath = realpath(__DIR__ . '/../img/puerta14-postal.jpg');
if ($filePath === false || !is_file($filePath) || !is_readable($filePath)) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Postal no encontrada.';
    exit;
}

if (ob_get_level() > 0) {
    ob_end_clean();
}

$filename = 'Puerta14_Nuestra_1ra_Navidad.jpg';
header('Content-Description: File Transfer');
header('Content-Type: application/octet-stream');
header('Content-Disposition: attachment; filename="' . $filename . '"; filename*=UTF-8\'\'' . rawurlencode($filename));
header('Content-Transfer-Encoding: binary');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('Pragma: no-cache');
header('Content-Length: ' . (string) filesize($filePath));

readfile($filePath);
exit;
