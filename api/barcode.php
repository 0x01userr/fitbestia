<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$code = preg_replace('/[^A-Za-z0-9_-]/', '', (string) ($_GET['code'] ?? ''));
if ($code === '' || strlen($code) < 4) {
    json_error('Nieprawidłowy kod kreskowy.', 422);
}

$pdo = fitbestia_pdo();

if ($pdo) {
    $stmt = $pdo->prepare('SELECT * FROM foods_cache WHERE barcode = ? LIMIT 1');
    $stmt->execute([$code]);
    $cached = $stmt->fetch();
    if ($cached) {
        json_response([
            'ok'     => true,
            'cached' => true,
            'food'   => [
                'barcode'      => $cached['barcode'],
                'name'         => $cached['name'],
                'brand'        => $cached['brand'] ?? '',
                'kcal_100g'    => (float) $cached['kcal_100g'],
                'protein_100g' => (float) $cached['protein_100g'],
                'carbs_100g'   => (float) $cached['carbs_100g'],
                'sugar_100g'   => (float) $cached['sugar_100g'],
                'fat_100g'     => (float) $cached['fat_100g'],
                'sat_fat_100g' => (float) $cached['sat_fat_100g'],
                'fiber_100g'   => (float) $cached['fiber_100g'],
                'salt_100g'    => (float) $cached['salt_100g'],
                'serving_g'    => (float) $cached['serving_g'],
                'source'       => $cached['source'],
            ],
        ]);
    }
}

$url = 'https://world.openfoodfacts.org/api/v2/product/' . rawurlencode($code) . '.json';
$ua = fitbestia_config()['app']['openfoodfacts_ua'];
$raw = null;

if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 8,
        CURLOPT_USERAGENT      => $ua,
        CURLOPT_FOLLOWLOCATION => true,
    ]);
    $res = curl_exec($ch);
    $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($res !== false && $httpCode === 200) {
        $raw = $res;
    }
} else {
    $ctx = stream_context_create([
        'http' => [
            'timeout' => 8,
            'header'  => "User-Agent: {$ua}\r\n",
        ],
    ]);
    $res = @file_get_contents($url, false, $ctx);
    if ($res !== false) {
        $raw = $res;
    }
}

if (!$raw) {
    json_error('Nie udało się połączyć z bazą Open Food Facts.', 502);
}

$data = json_decode($raw, true);
if (!is_array($data) || (int) ($data['status'] ?? 0) !== 1 || empty($data['product'])) {
    json_error('Nie znaleziono produktu o tym kodzie w Open Food Facts.', 404);
}

$p = $data['product'];
$n = is_array($p['nutriments'] ?? null) ? $p['nutriments'] : [];

$kcal = (float) ($n['energy-kcal_100g'] ?? $n['energy-kcal'] ?? 0);
if ($kcal <= 0 && isset($n['energy_100g'])) {
    $kcal = round(((float) $n['energy_100g']) / 4.184, 1);
}

$name = trim((string) ($p['product_name_pl'] ?? $p['product_name'] ?? $p['generic_name_pl'] ?? $p['generic_name'] ?? 'Produkt bez nazwy'));
$brand = trim((string) ($p['brands'] ?? ''));

$servingQty = 100.0;
if (!empty($p['serving_quantity']) && is_numeric($p['serving_quantity'])) {
    $servingQty = max(1.0, (float) $p['serving_quantity']);
}

$food = [
    'barcode'      => $code,
    'name'         => $name !== '' ? $name : 'Produkt ' . $code,
    'brand'        => $brand,
    'kcal_100g'    => round($kcal, 1),
    'protein_100g' => round((float) ($n['proteins_100g'] ?? 0), 1),
    'carbs_100g'   => round((float) ($n['carbohydrates_100g'] ?? 0), 1),
    'sugar_100g'   => round((float) ($n['sugars_100g'] ?? 0), 1),
    'fat_100g'     => round((float) ($n['fat_100g'] ?? 0), 1),
    'sat_fat_100g' => round((float) ($n['saturated-fat_100g'] ?? 0), 1),
    'fiber_100g'   => round((float) ($n['fiber_100g'] ?? 0), 1),
    'salt_100g'    => round((float) ($n['salt_100g'] ?? 0), 2),
    'serving_g'    => round($servingQty, 1),
    'image_url'    => $p['image_front_small_url'] ?? ($p['image_url'] ?? ''),
    'source'       => 'openfoodfacts',
];

if ($pdo) {
    try {
        $ins = $pdo->prepare(
            'INSERT INTO foods_cache (
                barcode, name, brand, kcal_100g, protein_100g, carbs_100g,
                sugar_100g, fat_100g, sat_fat_100g, fiber_100g, salt_100g, serving_g, source
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, "openfoodfacts")
             ON DUPLICATE KEY UPDATE
                name = VALUES(name), brand = VALUES(brand), kcal_100g = VALUES(kcal_100g),
                protein_100g = VALUES(protein_100g), carbs_100g = VALUES(carbs_100g),
                sugar_100g = VALUES(sugar_100g), fat_100g = VALUES(fat_100g),
                sat_fat_100g = VALUES(sat_fat_100g), fiber_100g = VALUES(fiber_100g),
                salt_100g = VALUES(salt_100g), serving_g = VALUES(serving_g)'
        );
        $ins->execute([
            $food['barcode'],
            mb_substr($food['name'], 0, 180),
            mb_substr($food['brand'], 0, 120),
            $food['kcal_100g'],
            $food['protein_100g'],
            $food['carbs_100g'],
            $food['sugar_100g'],
            $food['fat_100g'],
            $food['sat_fat_100g'],
            $food['fiber_100g'],
            $food['salt_100g'],
            $food['serving_g'],
        ]);
    } catch (Throwable $e) {
    }
}

json_response([
    'ok'     => true,
    'cached' => false,
    'food'   => $food,
]);
