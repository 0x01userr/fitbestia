<?php

return [
    'db' => [
        'host'    => getenv('DB_HOST') ?: '127.0.0.1',
        'port'    => getenv('DB_PORT') ?: '3306',
        'name'    => getenv('DB_NAME') ?: 'fitbestia',
        'user'    => getenv('DB_USER') ?: 'root',
        'pass'    => getenv('DB_PASS') !== false ? getenv('DB_PASS') : '',
        'charset' => 'utf8mb4',
    ],
    'app' => [
        'name' => 'FitBestia',
        'token_ttl_days' => 60,
        'openfoodfacts_ua' => 'FitBestia/1.0 (https://fitbestia.local)',
    ],
];
