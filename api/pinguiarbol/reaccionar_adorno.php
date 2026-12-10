<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/db.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    send_json(['ok' => false, 'error' => 'Método no permitido. Usa POST.'], 405);
}

try {
    $body = read_json_body();

    $adornoId = isset($body['adorno_id']) ? (int)$body['adorno_id'] : 0;
    $autor = mb_substr(trim((string)($body['autor'] ?? 'Puesto por ella 💛')), 0, 80);
    $reaccion = mb_substr(trim((string)($body['reaccion'] ?? '💛')), 0, 40);
    $comentario = isset($body['comentario']) ? mb_substr(trim((string)$body['comentario']), 0, 255) : null;

    if ($adornoId <= 0) {
        send_json(['ok' => false, 'error' => 'Se requiere un adorno_id válido.'], 400);
    }
    if ($autor === '') {
        $autor = 'Puesto por ella 💛';
    }
    if ($reaccion === '') {
        $reaccion = '💛';
    }
    if ($comentario === '') {
        $comentario = null;
    }

    $pdo = get_pdo();

    // Verificar que el adorno exista
    $check = $pdo->prepare('SELECT id FROM pinguiarbol_adornos WHERE id = :id');
    $check->execute([':id' => $adornoId]);
    if (!$check->fetch()) {
        send_json(['ok' => false, 'error' => 'El adorno indicado no existe.'], 404);
    }

    $stmt = $pdo->prepare(
        'INSERT INTO pinguiarbol_reacciones (adorno_id, autor, reaccion, comentario)
         VALUES (:adorno_id, :autor, :reaccion, :comentario)'
    );
    $stmt->execute([
        ':adorno_id'  => $adornoId,
        ':autor'      => $autor,
        ':reaccion'   => $reaccion,
        ':comentario' => $comentario,
    ]);

    $newId = (int)$pdo->lastInsertId();

    $fetch = $pdo->prepare(
        'SELECT id, adorno_id, autor, reaccion, comentario, creado_en
         FROM pinguiarbol_reacciones
         WHERE id = :id'
    );
    $fetch->execute([':id' => $newId]);
    $row = $fetch->fetch();

    if ($row) {
        $row['id'] = (int)$row['id'];
        $row['adorno_id'] = (int)$row['adorno_id'];
    }

    send_json([
        'ok'       => true,
        'reaccion' => $row,
    ], 201);
} catch (Throwable $e) {
    send_json([
        'ok'     => false,
        'error'  => 'Error al guardar reacción en MySQL: ' . $e->getMessage(),
        'detail' => $e->getMessage(),
    ], 500);
}
