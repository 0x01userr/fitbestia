<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$pdo = require_db();
$user = require_auth($pdo);
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->prepare('SELECT * FROM custom_meals WHERE user_id = ? ORDER BY created_at DESC');
    $stmt->execute([$user['id']]);
    $rows = $stmt->fetchAll();
    $meals = array_map(static function (array $r): array {
        return [
            'id'          => 'custom-' . $r['id'],
            'db_id'       => (int) $r['id'],
            'slug'        => $r['slug'],
            'title'       => $r['title'],
            'category'    => $r['category'],
            'prepMinutes' => (int) $r['prep_minutes'],
            'difficulty'  => $r['difficulty'],
            'servings'    => (int) $r['servings'],
            'kcal'        => (float) $r['kcal_per_serving'],
            'protein'     => (float) $r['protein_per_serving'],
            'carbs'       => (float) $r['carbs_per_serving'],
            'fat'         => (float) $r['fat_per_serving'],
            'fiber'       => (float) $r['fiber_per_serving'],
            'tags'        => json_decode($r['tags_json'] ?? '[]', true) ?: [],
            'ingredients' => json_decode($r['ingredients_json'] ?? '[]', true) ?: [],
            'steps'       => json_decode($r['steps_json'] ?? '[]', true) ?: [],
            'tips'        => $r['tips'] ?? '',
            'isCustom'    => true,
        ];
    }, $rows);
    json_response(['ok' => true, 'meals' => $meals]);
}

if ($method === 'POST') {
    $b = read_json_body();
    $title = trim((string) ($b['title'] ?? ''));
    if ($title === '') {
        json_error('Nazwa posiłku jest wymagana.', 422);
    }

    $slug = trim((string) ($b['slug'] ?? ''));
    if ($slug === '') {
        $slug = 'custom-' . time() . '-' . random_int(100, 999);
    }

    $category = in_array($b['category'] ?? 'lunch', ['breakfast', 'lunch', 'dinner', 'snack', 'shake'], true)
        ? $b['category']
        : 'lunch';
    $difficulty = in_array($b['difficulty'] ?? 'Łatwy', ['Łatwy', 'Średni', 'Zaawansowany'], true)
        ? $b['difficulty']
        : 'Łatwy';

    $stmt = $pdo->prepare(
        'INSERT INTO custom_meals (
            user_id, slug, title, category, prep_minutes, difficulty, servings,
            kcal_per_serving, protein_per_serving, carbs_per_serving, fat_per_serving, fiber_per_serving,
            tags_json, ingredients_json, steps_json, tips
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $user['id'],
        mb_substr($slug, 0, 100),
        mb_substr($title, 0, 160),
        $category,
        max(1, (int) ($b['prepMinutes'] ?? 15)),
        $difficulty,
        max(1, (int) ($b['servings'] ?? 1)),
        max(0, (float) ($b['kcal'] ?? 0)),
        max(0, (float) ($b['protein'] ?? 0)),
        max(0, (float) ($b['carbs'] ?? 0)),
        max(0, (float) ($b['fat'] ?? 0)),
        max(0, (float) ($b['fiber'] ?? 0)),
        json_encode($b['tags'] ?? [], JSON_UNESCAPED_UNICODE),
        json_encode($b['ingredients'] ?? [], JSON_UNESCAPED_UNICODE),
        json_encode($b['steps'] ?? [], JSON_UNESCAPED_UNICODE),
        trim((string) ($b['tips'] ?? '')),
    ]);

    json_response(['ok' => true, 'id' => (int) $pdo->lastInsertId(), 'slug' => $slug], 201);
}

if ($method === 'DELETE') {
    $id = (int) ($_GET['id'] ?? 0);
    $stmt = $pdo->prepare('DELETE FROM custom_meals WHERE id = ? AND user_id = ?');
    $stmt->execute([$id, $user['id']]);
    json_response(['ok' => true, 'deleted' => $stmt->rowCount()]);
}

json_error('Metoda niedozwolona.', 405);
