<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? '';
if (!in_array($method, ['POST', 'DELETE'], true)) {
    send_json(['ok' => false, 'error' => 'Método no permitido. Usa POST o DELETE.'], 405);
}

try {
    $body = read_json_body();
    $cfg = get_db_config();

    $id = isset($body['id']) ? (int)$body['id'] : (isset($_GET['id']) ? (int)$_GET['id'] : 0);
    $sala = sanitize_room(
        isset($body['sala']) ? (string)$body['sala'] : ($_GET['sala'] ?? null),
        $cfg['default_room']
    );

    if ($id <= 0) {
        send_json(['ok' => false, 'error' => 'Se requiere un id válido para eliminar el adorno.'], 400);
    }

    $pdo = get_pdo();
    $stmt = $pdo->prepare('DELETE FROM pinguiarbol_adornos WHERE id = :id AND sala = :sala');
    $stmt->execute([
        ':id'   => $id,
        ':sala' => $sala,
    ]);

    send_json([
        'ok'         => true,
        'deleted_id' => $id,
        'deleted'    => $stmt->rowCount() > 0,
    ]);
} catch (Throwable $e) {
    send_json([
        'ok'     => false,
        'error'  => 'Error al eliminar adorno en MySQL: ' . $e->getMessage(),
        'detail' => $e->getMessage(),
    ], 500);
}
