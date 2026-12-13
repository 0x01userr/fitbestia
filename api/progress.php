<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$pdo = require_db();
$user = require_auth($pdo);
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $days = max(7, min(90, (int) ($_GET['days'] ?? 30)));
    $fromDate = date('Y-m-d', strtotime("-{$days} days"));

    $wStmt = $pdo->prepare(
        'SELECT log_date, weight_kg, note
         FROM weight_logs
         WHERE user_id = ? AND log_date >= ?
         ORDER BY log_date ASC'
    );
    $wStmt->execute([$user['id'], $fromDate]);
    $weights = $wStmt->fetchAll();

    $cStmt = $pdo->prepare(
        'SELECT entry_date,
                ROUND(SUM(kcal), 0) AS kcal,
                ROUND(SUM(protein_g), 1) AS protein_g,
                ROUND(SUM(carbs_g), 1) AS carbs_g,
                ROUND(SUM(fat_g), 1) AS fat_g
         FROM food_entries
         WHERE user_id = ? AND entry_date >= ?
         GROUP BY entry_date
         ORDER BY entry_date ASC'
    );
    $cStmt->execute([$user['id'], $fromDate]);
    $calories = $cStmt->fetchAll();

    $hStmt = $pdo->prepare(
        'SELECT log_date, SUM(amount_ml) AS total_ml
         FROM water_logs
         WHERE user_id = ? AND log_date >= ?
         GROUP BY log_date
         ORDER BY log_date ASC'
    );
    $hStmt->execute([$user['id'], $fromDate]);
    $water = $hStmt->fetchAll();

    json_response([
        'ok'       => true,
        'weights'  => $weights,
        'calories' => $calories,
        'water'    => $water,
    ]);
}

if ($method === 'POST') {
    $b = read_json_body();
    $type = $b['type'] ?? '';

    if ($type === 'water') {
        $date = valid_date_or_today($b['date'] ?? null);
        $amount = (int) ($b['amount_ml'] ?? 0);
        if ($amount === 0) {
            json_error('Podaj ilość wody w ml.', 422);
        }
        $stmt = $pdo->prepare('INSERT INTO water_logs (user_id, log_date, amount_ml) VALUES (?, ?, ?)');
        $stmt->execute([$user['id'], $date, $amount]);

        $sumStmt = $pdo->prepare('SELECT GREATEST(0, COALESCE(SUM(amount_ml), 0)) FROM water_logs WHERE user_id = ? AND log_date = ?');
        $sumStmt->execute([$user['id'], $date]);
        json_response(['ok' => true, 'water_ml' => (int) $sumStmt->fetchColumn()]);
    }

    if ($type === 'weight') {
        $date = valid_date_or_today($b['date'] ?? null);
        $weight = (float) ($b['weight_kg'] ?? 0);
        if ($weight < 25 || $weight > 300) {
            json_error('Podaj wagę z zakresu 25–300 kg.', 422);
        }
        $note = isset($b['note']) ? mb_substr(trim((string) $b['note']), 0, 200) : null;

        $stmt = $pdo->prepare(
            'INSERT INTO weight_logs (user_id, log_date, weight_kg, note)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE weight_kg = VALUES(weight_kg), note = VALUES(note)'
        );
        $stmt->execute([$user['id'], $date, round($weight, 2), $note]);

        if ($date === date('Y-m-d')) {
            $uStmt = $pdo->prepare('UPDATE user_profiles SET weight_kg = ? WHERE user_id = ?');
            $uStmt->execute([round($weight, 2), $user['id']]);
        }

        json_response(['ok' => true]);
    }

    json_error('Nieznany typ wpisu postępu.', 422);
}

json_error('Metoda niedozwolona.', 405);
