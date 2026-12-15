<?php
declare(strict_types=1);

$allowlist = [
    '14' => [
        'path' => __DIR__ . '/../img/puerta14-postal.jpg',
        'filename' => 'Puerta14_Nuestra_1ra_Navidad.jpg',
    ],
    '15' => [
        'path' => __DIR__ . '/../img/puerta15-patinaje.jpg',
        'filename' => 'Puerta15_P_y_S_Aurora.jpg',
    ],
];

$key = isset($_GET['file']) && is_string($_GET['file']) ? $_GET['file'] : '14';
$entry = $allowlist[$key] ?? $allowlist['14'];
$filePath = realpath($entry['path']);

if (isset($_GET['check'])) {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['ok' => ($filePath !== false && is_file($filePath))]);
    exit;
}

if ($filePath === false || !is_file($filePath) || !is_readable($filePath)) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Postal no encontrada.';
    exit;
}

if (ob_get_level() > 0) {
    ob_end_clean();
}

$filename = $entry['filename'];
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
