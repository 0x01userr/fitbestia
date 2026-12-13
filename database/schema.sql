CREATE DATABASE IF NOT EXISTS `fitbestia`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `fitbestia`;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(80) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `auth_tokens` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `token_hash` CHAR(64) NOT NULL,
  `device_label` VARCHAR(120) DEFAULT NULL,
  `expires_at` DATETIME NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_token_hash` (`token_hash`),
  KEY `idx_auth_user` (`user_id`),
  CONSTRAINT `fk_auth_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `user_profiles` (
  `user_id` INT UNSIGNED NOT NULL,
  `gender` ENUM('male', 'female') NOT NULL DEFAULT 'male',
  `age` TINYINT UNSIGNED NOT NULL DEFAULT 25,
  `height_cm` DECIMAL(5,1) NOT NULL DEFAULT 178.0,
  `weight_kg` DECIMAL(5,2) NOT NULL DEFAULT 78.00,
  `target_weight_kg` DECIMAL(5,2) NOT NULL DEFAULT 74.00,
  `activity_level` DECIMAL(3,2) NOT NULL DEFAULT 1.55,
  `goal_type` ENUM('cut', 'recomp', 'maintain', 'bulk') NOT NULL DEFAULT 'cut',
  `weekly_rate_kg` DECIMAL(3,2) NOT NULL DEFAULT 0.50,
  `bmr_kcal` INT UNSIGNED NOT NULL DEFAULT 1760,
  `tdee_kcal` INT UNSIGNED NOT NULL DEFAULT 2728,
  `target_kcal` INT UNSIGNED NOT NULL DEFAULT 2228,
  `target_protein_g` INT UNSIGNED NOT NULL DEFAULT 165,
  `target_carbs_g` INT UNSIGNED NOT NULL DEFAULT 225,
  `target_fat_g` INT UNSIGNED NOT NULL DEFAULT 72,
  `target_fiber_g` INT UNSIGNED NOT NULL DEFAULT 30,
  `target_water_ml` INT UNSIGNED NOT NULL DEFAULT 2700,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  CONSTRAINT `fk_profile_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `foods_cache` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `barcode` VARCHAR(64) DEFAULT NULL,
  `name` VARCHAR(180) NOT NULL,
  `brand` VARCHAR(120) DEFAULT NULL,
  `kcal_100g` DECIMAL(7,2) NOT NULL DEFAULT 0,
  `protein_100g` DECIMAL(6,2) NOT NULL DEFAULT 0,
  `carbs_100g` DECIMAL(6,2) NOT NULL DEFAULT 0,
  `sugar_100g` DECIMAL(6,2) NOT NULL DEFAULT 0,
  `fat_100g` DECIMAL(6,2) NOT NULL DEFAULT 0,
  `sat_fat_100g` DECIMAL(6,2) NOT NULL DEFAULT 0,
  `fiber_100g` DECIMAL(6,2) NOT NULL DEFAULT 0,
  `salt_100g` DECIMAL(6,3) NOT NULL DEFAULT 0,
  `serving_g` DECIMAL(6,1) NOT NULL DEFAULT 100.0,
  `source` ENUM('openfoodfacts', 'custom', 'builtin') NOT NULL DEFAULT 'custom',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_barcode` (`barcode`),
  KEY `idx_foods_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `food_entries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `entry_date` DATE NOT NULL,
  `meal_slot` ENUM('breakfast', 'lunch', 'dinner', 'snack') NOT NULL DEFAULT 'breakfast',
  `name` VARCHAR(180) NOT NULL,
  `brand` VARCHAR(120) DEFAULT NULL,
  `barcode` VARCHAR(64) DEFAULT NULL,
  `grams` DECIMAL(7,1) NOT NULL DEFAULT 100.0,
  `kcal` DECIMAL(7,1) NOT NULL DEFAULT 0,
  `protein_g` DECIMAL(6,1) NOT NULL DEFAULT 0,
  `carbs_g` DECIMAL(6,1) NOT NULL DEFAULT 0,
  `sugar_g` DECIMAL(6,1) NOT NULL DEFAULT 0,
  `fat_g` DECIMAL(6,1) NOT NULL DEFAULT 0,
  `fiber_g` DECIMAL(6,1) NOT NULL DEFAULT 0,
  `salt_g` DECIMAL(6,2) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_entries_user_date` (`user_id`, `entry_date`),
  CONSTRAINT `fk_entries_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `custom_meals` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `slug` VARCHAR(100) NOT NULL,
  `title` VARCHAR(160) NOT NULL,
  `category` ENUM('breakfast', 'lunch', 'dinner', 'snack', 'shake') NOT NULL DEFAULT 'lunch',
  `prep_minutes` SMALLINT UNSIGNED NOT NULL DEFAULT 15,
  `difficulty` ENUM('Łatwy', 'Średni', 'Zaawansowany') NOT NULL DEFAULT 'Łatwy',
  `servings` TINYINT UNSIGNED NOT NULL DEFAULT 1,
  `kcal_per_serving` DECIMAL(7,1) NOT NULL DEFAULT 0,
  `protein_per_serving` DECIMAL(6,1) NOT NULL DEFAULT 0,
  `carbs_per_serving` DECIMAL(6,1) NOT NULL DEFAULT 0,
  `fat_per_serving` DECIMAL(6,1) NOT NULL DEFAULT 0,
  `fiber_per_serving` DECIMAL(6,1) NOT NULL DEFAULT 0,
  `tags_json` JSON DEFAULT NULL,
  `ingredients_json` JSON NOT NULL,
  `steps_json` JSON NOT NULL,
  `tips` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_user_slug` (`user_id`, `slug`),
  CONSTRAINT `fk_meals_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `water_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `log_date` DATE NOT NULL,
  `amount_ml` INT NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_water_user_date` (`user_id`, `log_date`),
  CONSTRAINT `fk_water_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `weight_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `log_date` DATE NOT NULL,
  `weight_kg` DECIMAL(5,2) NOT NULL,
  `note` VARCHAR(200) DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_weight_user_date` (`user_id`, `log_date`),
  CONSTRAINT `fk_weight_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;