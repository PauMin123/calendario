<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/db.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    send_json(['ok' => false, 'error' => 'Método no permitido. Usa POST.'], 405);
}

try {
    $body = read_json_body();
    $cfg = get_db_config();

    $sala = sanitize_room(isset($body['sala']) ? (string)$body['sala'] : null, $cfg['default_room']);
    $autor = mb_substr(trim((string)($body['autor'] ?? '')), 0, 80);
    $pieFoto = mb_substr(trim((string)($body['pie_foto'] ?? '')), 0, 180);
    $nota = isset($body['nota']) ? trim((string)$body['nota']) : null;
    $fotoData = isset($body['foto_data']) ? trim((string)$body['foto_data']) : null;
    $posicionSlot = isset($body['posicion_slot']) ? mb_substr(trim((string)$body['posicion_slot']), 0, 40) : null;
    $esMedianoche = !empty($body['es_medianoche']) ? 1 : 0;

    if ($autor === '') {
        send_json(['ok' => false, 'error' => 'El campo autor es obligatorio.'], 400);
    }

    if ($pieFoto === '' && ($nota === null || $nota === '') && ($fotoData === null || $fotoData === '')) {
        send_json(['ok' => false, 'error' => 'Debes enviar al menos una foto, pie de foto o nota.'], 400);
    }

    if ($nota === '') {
        $nota = null;
    }
    if ($fotoData === '') {
        $fotoData = null;
    }
    if ($posicionSlot === '') {
        $posicionSlot = null;
    }

    $pdo = get_pdo();
    $stmt = $pdo->prepare(
        'INSERT INTO pinguiarbol_adornos
            (sala, autor, pie_foto, nota, foto_data, posicion_slot, es_medianoche)
         VALUES
            (:sala, :autor, :pie_foto, :nota, :foto_data, :posicion_slot, :es_medianoche)'
    );
    $stmt->execute([
        ':sala'          => $sala,
        ':autor'         => $autor,
        ':pie_foto'      => $pieFoto,
        ':nota'          => $nota,
        ':foto_data'     => $fotoData,
        ':posicion_slot' => $posicionSlot,
        ':es_medianoche' => $esMedianoche,
    ]);

    $newId = (int)$pdo->lastInsertId();

    $fetch = $pdo->prepare(
        'SELECT id, sala, autor, pie_foto, nota, foto_data, posicion_slot, es_medianoche, creado_en, actualizado_en
         FROM pinguiarbol_adornos
         WHERE id = :id'
    );
    $fetch->execute([':id' => $newId]);
    $adorno = $fetch->fetch();

    if ($adorno) {
        $adorno['id'] = (int)$adorno['id'];
        $adorno['es_medianoche'] = (int)$adorno['es_medianoche'];
        $adorno['reacciones'] = [];
    }

    send_json([
        'ok'     => true,
        'adorno' => $adorno,
    ], 201);
} catch (Throwable $e) {
    send_json([
        'ok'     => false,
        'error'  => 'Error al guardar adorno en MySQL: ' . $e->getMessage(),
        'detail' => $e->getMessage(),
    ], 500);
}
