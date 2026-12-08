<?php
declare(strict_types=1);

ini_set('display_errors', '0');
ini_set('html_errors', '0');
error_reporting(E_ALL);
if (ob_get_level() === 0) {
    ob_start();
}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function send_json(array $payload, int $statusCode = 200): void
{
    while (ob_get_level() > 0) {
        ob_end_clean();
    }
    if (!headers_sent()) {
        header('Content-Type: application/json; charset=utf-8');
    }
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function read_json_body(): array
{
    $raw = file_get_contents('php://input');
    if (is_string($raw) && trim($raw) !== '') {
        $decoded = json_decode($raw, true);
        if (is_array($decoded)) {
            return $decoded;
        }
    }
    return is_array($_POST) ? $_POST : [];
}

function sanitize_room(?string $sala, string $fallback = 'pinguinavidad-9dic'): string
{
    $clean = trim((string)$sala);
    if ($clean === '') {
        return $fallback;
    }
    return mb_substr($clean, 0, 100);
}

function resolve_ssl_ca_path(?string $configuredPath = null): string
{
    $candidates = [];
    if (is_string($configuredPath) && trim($configuredPath) !== '') {
        $candidates[] = trim($configuredPath);
    }

    // 1. Ruta local principal junto a db.php
    $candidates[] = __DIR__ . '/ca.pem';

    // 2. Ruta configurada por variable de entorno (Render / Docker)
    foreach (['AIVEN_MYSQL_SSL_CA', 'PINGUIARBOL_SSL_CA'] as $envKey) {
        $val = getenv($envKey);
        if (is_string($val) && trim($val) !== '') {
            $candidates[] = trim($val);
        }
    }

    // 3. Ruta estándar de Secret Files en Render
    $candidates[] = '/etc/secrets/ca.pem';

    foreach ($candidates as $path) {
        if (is_file($path) && is_readable($path) && filesize($path) > 0) {
            return $path;
        }
    }

    // 4. Contenido PEM directo desde variable de entorno (Render)
    foreach (['AIVEN_MYSQL_CA_PEM', 'PINGUIARBOL_SSL_CA_PEM'] as $pemEnvKey) {
        $pemRaw = getenv($pemEnvKey);
        if (is_string($pemRaw) && trim($pemRaw) !== '') {
            $pemText = str_replace(['\\r\\n', '\\n'], "\n", trim($pemRaw));
            if (strpos($pemText, 'BEGIN CERTIFICATE') !== false) {
                $tmpPath = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'pinguiarbol-aiven-ca.pem';
                if (!is_file($tmpPath) || @file_get_contents($tmpPath) !== $pemText) {
                    @file_put_contents($tmpPath, $pemText . "\n");
                    @chmod($tmpPath, 0600);
                }
                if (is_file($tmpPath) && is_readable($tmpPath)) {
                    return $tmpPath;
                }
            }
        }
    }

    return __DIR__ . '/ca.pem';
}

function get_db_config(): array
{
    $localConfig = [];
    foreach ([__DIR__ . '/config.php', '/etc/secrets/config.php'] as $configPath) {
        if (is_file($configPath) && is_readable($configPath)) {
            $loaded = require $configPath;
            if (is_array($loaded)) {
                $localConfig = $loaded;
                break;
            }
        }
    }

    $envPass = getenv('AIVEN_MYSQL_PASSWORD');
    if ($envPass === false || $envPass === '') {
        $envPass = getenv('PINGUIARBOL_DB_PASS');
    }

    $sslCa = resolve_ssl_ca_path(isset($localConfig['ssl_ca']) ? (string)$localConfig['ssl_ca'] : null);

    return [
        'host'         => (string)($localConfig['host'] ?? (getenv('AIVEN_MYSQL_HOST') ?: 'mysql-1dbb543e-paulominera47-fa63.f.aivencloud.com')),
        'port'         => (int)($localConfig['port'] ?? (getenv('AIVEN_MYSQL_PORT') ?: 19894)),
        'dbname'       => (string)($localConfig['dbname'] ?? (getenv('AIVEN_MYSQL_DB') ?: 'defaultdb')),
        'user'         => (string)($localConfig['user'] ?? (getenv('AIVEN_MYSQL_USER') ?: 'avnadmin')),
        'password'     => (string)($localConfig['password'] ?? ($envPass !== false ? $envPass : '')),
        'ssl_ca'       => $sslCa,
        'default_room' => (string)($localConfig['default_room'] ?? 'pinguinavidad-9dic'),
    ];
}

function ensure_pinguiarbol_tables(PDO $pdo): void
{
    static $checked = false;
    if ($checked) {
        return;
    }

    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS pinguiarbol_adornos (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            sala VARCHAR(100) NOT NULL DEFAULT 'pinguinavidad-9dic',
            autor VARCHAR(80) NOT NULL,
            pie_foto VARCHAR(180) NOT NULL DEFAULT '',
            nota TEXT NULL,
            foto_data MEDIUMTEXT NULL,
            posicion_slot VARCHAR(40) NULL,
            es_medianoche TINYINT(1) NOT NULL DEFAULT 0,
            creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_pinguiarbol_sala (sala)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );

    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS pinguiarbol_reacciones (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            adorno_id INT UNSIGNED NOT NULL,
            autor VARCHAR(80) NOT NULL,
            reaccion VARCHAR(40) NOT NULL DEFAULT '💛',
            comentario VARCHAR(255) NULL,
            creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_pinguiarbol_reacciones_adorno (adorno_id),
            CONSTRAINT fk_pinguiarbol_reacciones_adorno
                FOREIGN KEY (adorno_id)
                REFERENCES pinguiarbol_adornos(id)
                ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );

    $checked = true;
}

function get_pdo(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $cfg = get_db_config();

    if ($cfg['password'] === '' || $cfg['password'] === 'REEMPLAZAR_CON_TU_PASSWORD_DE_AIVEN') {
        throw new RuntimeException('Falta configurar la contraseña de MySQL en api/pinguiarbol/config.php o AIVEN_MYSQL_PASSWORD.');
    }

    if (!is_file($cfg['ssl_ca']) || !is_readable($cfg['ssl_ca'])) {
        throw new RuntimeException('El certificado SSL ca.pem no existe o no es legible en api/pinguiarbol/ca.pem, /etc/secrets/ca.pem o AIVEN_MYSQL_CA_PEM.');
    }

    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
        $cfg['host'],
        $cfg['port'],
        $cfg['dbname']
    );

    $sslCaAttr = defined('Pdo\\Mysql::ATTR_SSL_CA')
        ? constant('Pdo\\Mysql::ATTR_SSL_CA')
        : PDO::MYSQL_ATTR_SSL_CA;

    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
        PDO::ATTR_TIMEOUT            => 10,
        $sslCaAttr                   => $cfg['ssl_ca'],
    ];

    if (defined('Pdo\\Mysql::ATTR_SSL_VERIFY_SERVER_CERT')) {
        $options[constant('Pdo\\Mysql::ATTR_SSL_VERIFY_SERVER_CERT')] = true;
    } elseif (defined('PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT')) {
        $options[PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT] = true;
    }

    try {
        $pdo = new PDO($dsn, $cfg['user'], $cfg['password'], $options);
        ensure_pinguiarbol_tables($pdo);
        return $pdo;
    } catch (Throwable $e) {
        throw new RuntimeException('Error conectando a MySQL Aiven con SSL: ' . $e->getMessage(), 0, $e);
    }
}
