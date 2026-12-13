<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function json_response(array $data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function json_error(string $message, int $status = 400, array $extra = []): void
{
    json_response(array_merge(['ok' => false, 'error' => $message], $extra), $status);
}

function read_json_body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        json_error('Nieprawidłowy format JSON.', 400);
    }
    return $decoded;
}

function require_db(): PDO
{
    $pdo = fitbestia_pdo();
    if (!$pdo) {
        json_error(
            'Baza danych MySQL nie jest jeszcze połączona. Sprawdź config/config.php lub zaimportuj database/schema.sql.',
            503,
            ['db_unavailable' => true]
        );
    }
    return $pdo;
}

function extract_bearer_token(): ?string
{
    $header = $_SERVER['HTTP_AUTHORIZATION']
        ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
        ?? '';
    if (preg_match('/Bearer\s+([A-Za-z0-9._-]{20,128})/i', $header, $m)) {
        return $m[1];
    }
    if (!empty($_GET['token']) && is_string($_GET['token'])) {
        return $_GET['token'];
    }
    return null;
}

function require_auth(PDO $pdo): array
{
    $token = extract_bearer_token();
    if (!$token) {
        json_error('Brak tokenu autoryzacji.', 401);
    }

    $hash = hash('sha256', $token);
    $stmt = $pdo->prepare(
        'SELECT u.id, u.name, u.email, t.expires_at
         FROM auth_tokens t
         JOIN users u ON u.id = t.user_id
         WHERE t.token_hash = ? AND t.expires_at > NOW()
         LIMIT 1'
    );
    $stmt->execute([$hash]);
    $user = $stmt->fetch();

    if (!$user) {
        json_error('Sesja wygasła lub token jest nieprawidłowy.', 401);
    }

    return [
        'id'    => (int) $user['id'],
        'name'  => $user['name'],
        'email' => $user['email'],
    ];
}

function valid_date_or_today(?string $date): string
{
    if ($date && preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
        return $date;
    }
    return date('Y-m-d');
}
