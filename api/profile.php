<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$pdo = require_db();
$user = require_auth($pdo);
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->prepare('SELECT * FROM user_profiles WHERE user_id = ? LIMIT 1');
    $stmt->execute([$user['id']]);
    $profile = $stmt->fetch();
    json_response(['ok' => true, 'profile' => $profile]);
}

if ($method === 'PUT' || $method === 'POST') {
    $b = read_json_body();
    $gender = in_array($b['gender'] ?? 'male', ['male', 'female'], true) ? $b['gender'] : 'male';
    $goal = in_array($b['goal_type'] ?? 'cut', ['cut', 'recomp', 'maintain', 'bulk'], true) ? $b['goal_type'] : 'cut';

    $stmt = $pdo->prepare(
        'INSERT INTO user_profiles (
            user_id, gender, age, height_cm, weight_kg, target_weight_kg,
            activity_level, goal_type, weekly_rate_kg,
            bmr_kcal, tdee_kcal, target_kcal,
            target_protein_g, target_carbs_g, target_fat_g, target_fiber_g, target_water_ml
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
            gender = VALUES(gender),
            age = VALUES(age),
            height_cm = VALUES(height_cm),
            weight_kg = VALUES(weight_kg),
            target_weight_kg = VALUES(target_weight_kg),
            activity_level = VALUES(activity_level),
            goal_type = VALUES(goal_type),
            weekly_rate_kg = VALUES(weekly_rate_kg),
            bmr_kcal = VALUES(bmr_kcal),
            tdee_kcal = VALUES(tdee_kcal),
            target_kcal = VALUES(target_kcal),
            target_protein_g = VALUES(target_protein_g),
            target_carbs_g = VALUES(target_carbs_g),
            target_fat_g = VALUES(target_fat_g),
            target_fiber_g = VALUES(target_fiber_g),
            target_water_ml = VALUES(target_water_ml)'
    );
    $stmt->execute([
        $user['id'],
        $gender,
        max(14, min(95, (int) ($b['age'] ?? 25))),
        max(120, min(230, (float) ($b['height_cm'] ?? 178))),
        max(35, min(260, (float) ($b['weight_kg'] ?? 78))),
        max(35, min(260, (float) ($b['target_weight_kg'] ?? 74))),
        max(1.2, min(2.2, (float) ($b['activity_level'] ?? 1.55))),
        $goal,
        max(0, min(1.5, (float) ($b['weekly_rate_kg'] ?? 0.5))),
        max(900, (int) ($b['bmr_kcal'] ?? 1760)),
        max(1100, (int) ($b['tdee_kcal'] ?? 2728)),
        max(1000, (int) ($b['target_kcal'] ?? 2228)),
        max(40, (int) ($b['target_protein_g'] ?? 165)),
        max(20, (int) ($b['target_carbs_g'] ?? 225)),
        max(20, (int) ($b['target_fat_g'] ?? 72)),
        max(10, (int) ($b['target_fiber_g'] ?? 30)),
        max(1000, (int) ($b['target_water_ml'] ?? 2700)),
    ]);

    json_response(['ok' => true]);
}

json_error('Metoda niedozwolona.', 405);
