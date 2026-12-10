<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/db.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    send_json(['ok' => false, 'error' => 'Método no permitido. Usa GET.'], 405);
}

try {
    $pdo = get_pdo();
    $cfg = get_db_config();
    $sala = sanitize_room($_GET['sala'] ?? null, $cfg['default_room']);
    $incluirReacciones = !isset($_GET['reacciones']) || $_GET['reacciones'] !== '0';

    $stmt = $pdo->prepare(
        'SELECT id, sala, autor, pie_foto, nota, foto_data, posicion_slot, es_medianoche, creado_en, actualizado_en
         FROM pinguiarbol_adornos
         WHERE sala = :sala
         ORDER BY id ASC'
    );
    $stmt->execute([':sala' => $sala]);
    $adornos = $stmt->fetchAll();

    foreach ($adornos as &$adorno) {
        $adorno['id'] = (int)$adorno['id'];
        $adorno['es_medianoche'] = (int)$adorno['es_medianoche'];
        $adorno['reacciones'] = [];
    }
    unset($adorno);

    if ($incluirReacciones && count($adornos) > 0) {
        $ids = array_column($adornos, 'id');
        $placeholders = implode(',', array_fill(0, count($ids), '?'));

        $rStmt = $pdo->prepare(
            "SELECT id, adorno_id, autor, reaccion, comentario, creado_en
             FROM pinguiarbol_reacciones
             WHERE adorno_id IN ($placeholders)
             ORDER BY id ASC"
        );
        $rStmt->execute($ids);
        $reacciones = $rStmt->fetchAll();

        $grouped = [];
        foreach ($reacciones as $rx) {
            $rx['id'] = (int)$rx['id'];
            $rx['adorno_id'] = (int)$rx['adorno_id'];
            $grouped[$rx['adorno_id']][] = $rx;
        }

        foreach ($adornos as &$adorno) {
            $adorno['reacciones'] = $grouped[$adorno['id']] ?? [];
        }
        unset($adorno);
    }

    send_json([
        'ok'      => true,
        'sala'    => $sala,
        'adornos' => $adornos,
    ]);
} catch (Throwable $e) {
    send_json([
        'ok'     => false,
        'error'  => 'Error al leer adornos de MySQL: ' . $e->getMessage(),
        'detail' => $e->getMessage(),
    ], 500);
}
