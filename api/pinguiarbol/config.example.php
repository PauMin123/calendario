<?php
/**
 * Copia este archivo a `api/pinguiarbol/config.php` (ignorado en .gitignore)
 * y coloca tu contraseña de Aiven MySQL y el certificado `ca.pem` en esta carpeta.
 * También puedes usar variables de entorno (AIVEN_MYSQL_PASSWORD / PINGUIARBOL_DB_PASS).
 */
return [
    'host'         => 'mysql-1dbb543e-paulominera47-fa63.f.aivencloud.com',
    'port'         => 19894,
    'dbname'       => 'defaultdb',
    'user'         => 'avnadmin',
    'password'     => 'REEMPLAZAR_CON_TU_PASSWORD_DE_AIVEN',
    'ssl_ca'       => __DIR__ . '/ca.pem',
    'default_room' => 'pinguinavidad-9dic',
];
