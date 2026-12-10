<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? '';
if (!in_array($method, ['POST', 'PUT', 'PATCH'], true)) {
    send_json(['ok' => false, 'error' => 'Método no permitido. Usa POST, PUT o PATCH.'], 405);
}

try {
    $body = read_json_body();
    $cfg = get_db_config();

    $id = isset($body['id']) ? (int)$body['id'] : 0;
    $sala = sanitize_room(isset($body['sala']) ? (string)$body['sala'] : null, $cfg['default_room']);

    if ($id <= 0) {
        send_json(['ok' => false, 'error' => 'Se requiere un id válido para actualizar el adorno.'], 400);
    }

    $fields = [];
    $params = [
        ':id'   => $id,
        ':sala' => $sala,
    ];

    if (array_key_exists('autor', $body)) {
        $autor = mb_substr(trim((string)$body['autor']), 0, 80);
        if ($autor !== '') {
            $fields[] = 'autor = :autor';
            $params[':autor'] = $autor;
        }
    }

    if (array_key_exists('pie_foto', $body)) {
        $fields[] = 'pie_foto = :pie_foto';
        $params[':pie_foto'] = mb_substr(trim((string)$body['pie_foto']), 0, 180);
    }

    if (array_key_exists('nota', $body)) {
        $nota = trim((string)$body['nota']);
        $fields[] = 'nota = :nota';
        $params[':nota'] = $nota === '' ? null : $nota;
    }

    if (array_key_exists('foto_data', $body)) {
        $fotoData = trim((string)$body['foto_data']);
        $fields[] = 'foto_data = :foto_data';
        $params[':foto_data'] = $fotoData === '' ? null : $fotoData;
    }

    if (array_key_exists('posicion_slot', $body)) {
        $slot = mb_substr(trim((string)$body['posicion_slot']), 0, 40);
        $fields[] = 'posicion_slot = :posicion_slot';
        $params[':posicion_slot'] = $slot === '' ? null : $slot;
    }

    if (array_key_exists('es_medianoche', $body)) {
        $fields[] = 'es_medianoche = :es_medianoche';
        $params[':es_medianoche'] = !empty($body['es_medianoche']) ? 1 : 0;
    }

    if (count($fields) === 0) {
        send_json(['ok' => false, 'error' => 'No se enviaron campos para actualizar.'], 400);
    }

    $fields[] = 'actualizado_en = CURRENT_TIMESTAMP';

    $pdo = get_pdo();
    $sql = 'UPDATE pinguiarbol_adornos SET ' . implode(', ', $fields) . ' WHERE id = :id AND sala = :sala';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    $fetch = $pdo->prepare(
        'SELECT id, sala, autor, pie_foto, nota, foto_data, posicion_slot, es_medianoche, creado_en, actualizado_en
         FROM pinguiarbol_adornos
         WHERE id = :id AND sala = :sala'
    );
    $fetch->execute([':id' => $id, ':sala' => $sala]);
    $adorno = $fetch->fetch();

    if (!$adorno) {
        send_json(['ok' => false, 'error' => 'Adorno no encontrado en esta sala.'], 404);
    }

    $adorno['id'] = (int)$adorno['id'];
    $adorno['es_medianoche'] = (int)$adorno['es_medianoche'];

    $rStmt = $pdo->prepare(
        'SELECT id, adorno_id, autor, reaccion, comentario, creado_en
         FROM pinguiarbol_reacciones
         WHERE adorno_id = :adorno_id
         ORDER BY id ASC'
    );
    $rStmt->execute([':adorno_id' => $id]);
    $reacciones = $rStmt->fetchAll();
    foreach ($reacciones as &$rx) {
        $rx['id'] = (int)$rx['id'];
        $rx['adorno_id'] = (int)$rx['adorno_id'];
    }
    unset($rx);
    $adorno['reacciones'] = $reacciones;

    send_json([
        'ok'     => true,
        'adorno' => $adorno,
    ]);
} catch (Throwable $e) {
    send_json([
        'ok'     => false,
        'error'  => 'Error al actualizar adorno en MySQL: ' . $e->getMessage(),
        'detail' => $e->getMessage(),
    ], 500);
}
