<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$pdo = require_db();
$user = require_auth($pdo);
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $date = valid_date_or_today($_GET['date'] ?? null);
    $stmt = $pdo->prepare(
        'SELECT id, entry_date, meal_slot, name, brand, barcode, grams,
                kcal, protein_g, carbs_g, sugar_g, fat_g, fiber_g, salt_g, created_at
         FROM food_entries
         WHERE user_id = ? AND entry_date = ?
         ORDER BY id ASC'
    );
    $stmt->execute([$user['id'], $date]);
    $entries = $stmt->fetchAll();

    $waterStmt = $pdo->prepare(
        'SELECT COALESCE(SUM(amount_ml), 0) AS total_ml
         FROM water_logs
         WHERE user_id = ? AND log_date = ?'
    );
    $waterStmt->execute([$user['id'], $date]);
    $waterMl = (int) $waterStmt->fetchColumn();

    json_response([
        'ok'       => true,
        'date'     => $date,
        'entries'  => $entries,
        'water_ml' => $waterMl,
    ]);
}

if ($method === 'POST') {
    $b = read_json_body();

    if (($b['action'] ?? '') === 'copy_day') {
        $from = valid_date_or_today($b['from_date'] ?? null);
        $to = valid_date_or_today($b['to_date'] ?? null);
        if ($from === $to) {
            json_error('Wybierz inną datę źródłową.', 422);
        }
        $stmt = $pdo->prepare(
            'INSERT INTO food_entries (user_id, entry_date, meal_slot, name, brand, barcode, grams, kcal, protein_g, carbs_g, sugar_g, fat_g, fiber_g, salt_g)
             SELECT user_id, ?, meal_slot, name, brand, barcode, grams, kcal, protein_g, carbs_g, sugar_g, fat_g, fiber_g, salt_g
             FROM food_entries WHERE user_id = ? AND entry_date = ?'
        );
        $stmt->execute([$to, $user['id'], $from]);
        json_response(['ok' => true, 'copied' => $stmt->rowCount()]);
    }

    $date = valid_date_or_today($b['entry_date'] ?? null);
    $slot = in_array($b['meal_slot'] ?? 'breakfast', ['breakfast', 'lunch', 'dinner', 'snack'], true)
        ? $b['meal_slot']
        : 'breakfast';
    $name = trim((string) ($b['name'] ?? ''));
    if ($name === '') {
        json_error('Nazwa produktu lub posiłku jest wymagana.', 422);
    }

    $stmt = $pdo->prepare(
        'INSERT INTO food_entries (
            user_id, entry_date, meal_slot, name, brand, barcode,
            grams, kcal, protein_g, carbs_g, sugar_g, fat_g, fiber_g, salt_g
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $user['id'],
        $date,
        $slot,
        mb_substr($name, 0, 180),
        isset($b['brand']) ? mb_substr(trim((string) $b['brand']), 0, 120) : null,
        isset($b['barcode']) ? mb_substr(trim((string) $b['barcode']), 0, 64) : null,
        max(1, (float) ($b['grams'] ?? 100)),
        max(0, (float) ($b['kcal'] ?? 0)),
        max(0, (float) ($b['protein_g'] ?? 0)),
        max(0, (float) ($b['carbs_g'] ?? 0)),
        max(0, (float) ($b['sugar_g'] ?? 0)),
        max(0, (float) ($b['fat_g'] ?? 0)),
        max(0, (float) ($b['fiber_g'] ?? 0)),
        max(0, (float) ($b['salt_g'] ?? 0)),
    ]);

    json_response(['ok' => true, 'id' => (int) $pdo->lastInsertId()], 201);
}

if ($method === 'PATCH') {
    $b = read_json_body();
    $id = (int) ($b['id'] ?? 0);
    $newGrams = max(1, (float) ($b['grams'] ?? 0));
    if ($id <= 0 || $newGrams <= 0) {
        json_error('Nieprawidłowe dane aktualizacji.', 422);
    }

    $stmt = $pdo->prepare('SELECT * FROM food_entries WHERE id = ? AND user_id = ? LIMIT 1');
    $stmt->execute([$id, $user['id']]);
    $entry = $stmt->fetch();
    if (!$entry) {
        json_error('Wpis nie istnieje.', 404);
    }

    $oldGrams = max(1.0, (float) $entry['grams']);
    $ratio = $newGrams / $oldGrams;
    $newSlot = in_array($b['meal_slot'] ?? '', ['breakfast', 'lunch', 'dinner', 'snack'], true)
        ? $b['meal_slot']
        : $entry['meal_slot'];

    $uStmt = $pdo->prepare(
        'UPDATE food_entries
         SET meal_slot = ?, grams = ?, kcal = ?, protein_g = ?, carbs_g = ?, sugar_g = ?, fat_g = ?, fiber_g = ?, salt_g = ?
         WHERE id = ? AND user_id = ?'
    );
    $uStmt->execute([
        $newSlot,
        round($newGrams, 1),
        round((float) $entry['kcal'] * $ratio, 1),
        round((float) $entry['protein_g'] * $ratio, 1),
        round((float) $entry['carbs_g'] * $ratio, 1),
        round((float) $entry['sugar_g'] * $ratio, 1),
        round((float) $entry['fat_g'] * $ratio, 1),
        round((float) $entry['fiber_g'] * $ratio, 1),
        round((float) $entry['salt_g'] * $ratio, 2),
        $id,
        $user['id'],
    ]);

    json_response(['ok' => true]);
}

if ($method === 'DELETE') {
    $id = (int) ($_GET['id'] ?? 0);
    if ($id <= 0) {
        $b = read_json_body();
        $id = (int) ($b['id'] ?? 0);
    }
    if ($id <= 0) {
        json_error('Brak ID wpisu.', 422);
    }

    $stmt = $pdo->prepare('DELETE FROM food_entries WHERE id = ? AND user_id = ?');
    $stmt->execute([$id, $user['id']]);
    json_response(['ok' => true, 'deleted' => $stmt->rowCount()]);
}

json_error('Metoda niedozwolona.', 405);
