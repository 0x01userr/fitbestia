<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$action = $_GET['action'] ?? '';

if ($action === 'status') {
    $pdo = fitbestia_pdo();
    json_response([
        'ok'           => true,
        'db_connected' => $pdo !== null,
        'server_time'  => date('c'),
    ]);
}

$pdo = require_db();
$method = $_SERVER['REQUEST_METHOD'];

if ($action === 'register' && $method === 'POST') {
    $body = read_json_body();
    $name = trim((string) ($body['name'] ?? ''));
    $email = strtolower(trim((string) ($body['email'] ?? '')));
    $password = (string) ($body['password'] ?? '');
    $device = substr(trim((string) ($body['device'] ?? 'Mobile PWA')), 0, 120);

    if (mb_strlen($name) < 2) {
        json_error('Podaj imię lub pseudonim (min. 2 znaki).', 422);
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        json_error('Podaj prawidłowy adres e-mail.', 422);
    }
    if (strlen($password) < 6) {
        json_error('Hasło musi mieć co najmniej 6 znaków.', 422);
    }

    $exists = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    $exists->execute([$email]);
    if ($exists->fetch()) {
        json_error('Konto z tym adresem e-mail już istnieje.', 409);
    }

    $pdo->beginTransaction();
    try {
        $stmt = $pdo->prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
        $stmt->execute([$name, $email, password_hash($password, PASSWORD_DEFAULT)]);
        $userId = (int) $pdo->lastInsertId();

        $profile = is_array($body['profile'] ?? null) ? $body['profile'] : [];
        $pStmt = $pdo->prepare(
            'INSERT INTO user_profiles (
                user_id, gender, age, height_cm, weight_kg, target_weight_kg,
                activity_level, goal_type, weekly_rate_kg,
                bmr_kcal, tdee_kcal, target_kcal,
                target_protein_g, target_carbs_g, target_fat_g, target_fiber_g, target_water_ml
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $pStmt->execute([
            $userId,
            in_array($profile['gender'] ?? 'male', ['male', 'female'], true) ? $profile['gender'] : 'male',
            max(14, min(95, (int) ($profile['age'] ?? 25))),
            max(120, min(230, (float) ($profile['height_cm'] ?? 178))),
            max(35, min(260, (float) ($profile['weight_kg'] ?? 78))),
            max(35, min(260, (float) ($profile['target_weight_kg'] ?? 74))),
            max(1.2, min(2.2, (float) ($profile['activity_level'] ?? 1.55))),
            in_array($profile['goal_type'] ?? 'cut', ['cut', 'recomp', 'maintain', 'bulk'], true) ? $profile['goal_type'] : 'cut',
            max(0, min(1.5, (float) ($profile['weekly_rate_kg'] ?? 0.5))),
            max(900, (int) ($profile['bmr_kcal'] ?? 1760)),
            max(1100, (int) ($profile['tdee_kcal'] ?? 2728)),
            max(1000, (int) ($profile['target_kcal'] ?? 2228)),
            max(40, (int) ($profile['target_protein_g'] ?? 165)),
            max(20, (int) ($profile['target_carbs_g'] ?? 225)),
            max(20, (int) ($profile['target_fat_g'] ?? 72)),
            max(10, (int) ($profile['target_fiber_g'] ?? 30)),
            max(1000, (int) ($profile['target_water_ml'] ?? 2700)),
        ]);

        $token = bin2hex(random_bytes(32));
        $ttlDays = (int) fitbestia_config()['app']['token_ttl_days'];
        $tStmt = $pdo->prepare(
            'INSERT INTO auth_tokens (user_id, token_hash, device_label, expires_at)
             VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL ? DAY))'
        );
        $tStmt->execute([$userId, hash('sha256', $token), $device, $ttlDays]);

        $pdo->commit();
        json_response([
            'ok'    => true,
            'token' => $token,
            'user'  => ['id' => $userId, 'name' => $name, 'email' => $email],
        ], 201);
    } catch (Throwable $e) {
        $pdo->rollBack();
        json_error('Nie udało się utworzyć konta.', 500);
    }
}

if ($action === 'login' && $method === 'POST') {
    $body = read_json_body();
    $email = strtolower(trim((string) ($body['email'] ?? '')));
    $password = (string) ($body['password'] ?? '');
    $device = substr(trim((string) ($body['device'] ?? 'Mobile PWA')), 0, 120);

    $stmt = $pdo->prepare('SELECT id, name, email, password_hash FROM users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password_hash'])) {
        json_error('Nieprawidłowy e-mail lub hasło.', 401);
    }

    $token = bin2hex(random_bytes(32));
    $ttlDays = (int) fitbestia_config()['app']['token_ttl_days'];
    $tStmt = $pdo->prepare(
        'INSERT INTO auth_tokens (user_id, token_hash, device_label, expires_at)
         VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL ? DAY))'
    );
    $tStmt->execute([(int) $user['id'], hash('sha256', $token), $device, $ttlDays]);

    json_response([
        'ok'    => true,
        'token' => $token,
        'user'  => [
            'id'    => (int) $user['id'],
            'name'  => $user['name'],
            'email' => $user['email'],
        ],
    ]);
}

if ($action === 'logout' && $method === 'POST') {
    $token = extract_bearer_token();
    if ($token) {
        $stmt = $pdo->prepare('DELETE FROM auth_tokens WHERE token_hash = ?');
        $stmt->execute([hash('sha256', $token)]);
    }
    json_response(['ok' => true]);
}

if ($action === 'me' && $method === 'GET') {
    $user = require_auth($pdo);
    json_response(['ok' => true, 'user' => $user]);
}

json_error('Nieznana akcja autoryzacji.', 404);
