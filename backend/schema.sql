-- Paramarsh Database Schema
-- Database: paramarsh_db

CREATE DATABASE IF NOT EXISTS `paramarsh_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `paramarsh_db`;

-- 1. Users Table (Supports Patients, Doctors, Admins)
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('patient', 'doctor', 'admin') NOT NULL DEFAULT 'patient',
  `specialization` VARCHAR(255) NULL,
  `license_number` VARCHAR(255) NULL,
  `phone` VARCHAR(20) NULL,
  `avatar_url` VARCHAR(500) NULL,
  `is_verified` BOOLEAN DEFAULT FALSE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_email` (`email`),
  INDEX `idx_role` (`role`),
  INDEX `idx_specialization` (`specialization`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Doctor Profiles (Optional Extra Details for consultations)
CREATE TABLE IF NOT EXISTS `doctor_profiles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `experience_years` INT DEFAULT 0,
  `consultation_fee` DECIMAL(10, 2) DEFAULT 0.00,
  `hospital_affiliation` VARCHAR(255) NULL,
  `bio` TEXT NULL,
  `availability_status` ENUM('available', 'busy', 'offline') DEFAULT 'available',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
