-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 23, 2026 at 11:33 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `redditus`
--

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `inventory_units`
--

CREATE TABLE `inventory_units` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `variant_id` bigint(20) UNSIGNED NOT NULL,
  `serial_number` varchar(255) NOT NULL,
  `brand` varchar(255) DEFAULT NULL,
  `model_number` varchar(255) DEFAULT NULL,
  `condition` enum('new','good','needs_service','damaged') NOT NULL DEFAULT 'good',
  `status` enum('available','reserved','rented','maintenance','retired') NOT NULL DEFAULT 'available',
  `purchase_date` date DEFAULT NULL,
  `purchase_cost` decimal(10,2) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `inventory_units`
--

INSERT INTO `inventory_units` (`id`, `variant_id`, `serial_number`, `brand`, `model_number`, `condition`, `status`, `purchase_date`, `purchase_cost`, `created_at`, `updated_at`) VALUES
(1, 1, 'SN242', 'Voltas', NULL, 'good', 'reserved', NULL, 99993.00, '2026-02-18 04:09:58', '2026-02-20 07:04:03'),
(2, 1, 'SN907', 'LG', NULL, 'good', 'reserved', NULL, 235234.00, '2026-02-18 04:09:58', '2026-02-20 07:04:03'),
(3, 2, 'PL9342', 'LG', NULL, 'good', 'rented', NULL, 80003.00, '2026-02-18 04:29:17', '2026-02-21 00:14:09'),
(4, 2, 'LO982345', 'Samsung', NULL, 'good', 'available', NULL, 2344123.00, '2026-02-18 04:29:17', '2026-02-20 06:38:25'),
(5, 4, 'SN241', 'LG', NULL, 'good', 'available', NULL, 100000.00, '2026-02-18 05:47:05', '2026-02-20 06:43:33');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `kyc_documents`
--

CREATE TABLE `kyc_documents` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_kyc_id` bigint(20) UNSIGNED NOT NULL,
  `document_type` enum('aadhaar_front','aadhaar_back','pan_card','passport_photo','address_proof') NOT NULL,
  `file_path` varchar(255) NOT NULL,
  `file_name` varchar(255) DEFAULT NULL,
  `mime_type` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `kyc_documents`
--

INSERT INTO `kyc_documents` (`id`, `user_kyc_id`, `document_type`, `file_path`, `file_name`, `mime_type`, `created_at`, `updated_at`) VALUES
(11, 1, 'aadhaar_front', 'kyc/2/sagar_aadhaar_front_1771588895.png', 'sagar_aadhaar_front_1771506508.png', NULL, '2026-02-20 06:31:35', '2026-02-20 06:31:35'),
(12, 1, 'aadhaar_back', 'kyc/2/sagar_aadhaar_back_1771588895.png', 'Screenshot 2026-02-18 082958.png', NULL, '2026-02-20 06:31:35', '2026-02-20 06:31:35'),
(13, 1, 'pan_card', 'kyc/2/sagar_pan_card_1771588895.png', 'Screenshot 2026-02-18 082823asdsa.png', NULL, '2026-02-20 06:31:35', '2026-02-20 06:31:35'),
(14, 1, 'passport_photo', 'kyc/2/sagar_passport_photo_1771588895.png', 'Screenshot 2026-02-18 082927.png', NULL, '2026-02-20 06:31:35', '2026-02-20 06:31:35'),
(15, 1, 'address_proof', 'kyc/2/sagar_address_proof_1771588895.png', 'Screenshot 2026-02-18 082823.png', NULL, '2026-02-20 06:31:35', '2026-02-20 06:31:35');

-- --------------------------------------------------------

--
-- Table structure for table `maintenance_tickets`
--

CREATE TABLE `maintenance_tickets` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `rental_order_id` bigint(20) UNSIGNED NOT NULL,
  `inventory_unit_id` bigint(20) UNSIGNED NOT NULL,
  `ticket_no` varchar(255) NOT NULL,
  `problem_description` text NOT NULL,
  `status` enum('pending','approved','rejected','in_progress','resolved') NOT NULL DEFAULT 'pending',
  `admin_note` text DEFAULT NULL,
  `handled_by` bigint(20) UNSIGNED DEFAULT NULL,
  `resolved_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `maintenance_tickets`
--

INSERT INTO `maintenance_tickets` (`id`, `user_id`, `rental_order_id`, `inventory_unit_id`, `ticket_no`, `problem_description`, `status`, `admin_note`, `handled_by`, `resolved_at`, `created_at`, `updated_at`) VALUES
(1, 2, 12, 3, '', 'water leackage occured .', 'pending', NULL, NULL, NULL, '2026-02-21 00:20:09', '2026-02-21 00:20:09'),
(2, 2, 12, 3, '', 'water leackage occured', 'pending', NULL, NULL, NULL, '2026-02-21 00:20:41', '2026-02-21 00:20:41'),
(3, 2, 12, 3, 'TKT2026022106023998', 'leackage in ac', 'resolved', 'sorry for your inconvience , we will quickly fix this', 3, '2026-02-21 00:46:29', '2026-02-21 00:32:39', '2026-02-21 00:46:29');

-- --------------------------------------------------------

--
-- Table structure for table `maintenance_ticket_media`
--

CREATE TABLE `maintenance_ticket_media` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `maintenance_ticket_id` bigint(20) UNSIGNED NOT NULL,
  `file_path` varchar(255) NOT NULL,
  `mime_type` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `maintenance_ticket_media`
--

INSERT INTO `maintenance_ticket_media` (`id`, `maintenance_ticket_id`, `file_path`, `mime_type`, `created_at`, `updated_at`) VALUES
(1, 1, 'maintenance_tickets/1/9VJ3SJXcHRuUVE4CbOdtFd9W4n74wPhZCDpKMuQT.png', 'image/png', '2026-02-21 00:20:09', '2026-02-21 00:20:09'),
(2, 2, 'maintenance_tickets/2/Um8Kouks6wKqdDI0FxDIvBk5tauUKtt8320d1VIb.png', 'image/png', '2026-02-21 00:20:41', '2026-02-21 00:20:41'),
(3, 3, 'maintenance_tickets/3/q1Cs3rDva81JnAS0YEuOsp7ORG6xIXPAZ1JsspbY.png', 'image/png', '2026-02-21 00:32:39', '2026-02-21 00:32:39');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_02_17_100721_update_users_table', 2),
(5, '2026_02_17_110228_create_user_address_table', 3),
(6, '2026_02_18_055055_create_rental_products_table', 4),
(7, '2026_02_18_055143_create_rental_product_variants_table', 5),
(8, '2026_02_18_061932_create_rental_packages_table', 6),
(9, '2026_02_18_055212_create_inventory_units_table', 7),
(10, '2026_02_18_055236_create_rental_orders_table', 8),
(11, '2026_02_18_055256_create_rental_unit_assignments_table', 9),
(12, '2026_02_18_115146_create_add_address_id_table', 10),
(13, '2026_02_19_124438_create_user_kycs_table', 11),
(14, '2026_02_19_124720_create_kyc_documents_table', 12),
(15, '2026_02_21_045602_create_maintenance_tickets_table', 13),
(16, '2026_02_21_045848_create_maintenance_ticket_media_table', 14);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `password_reset_tokens`
--

INSERT INTO `password_reset_tokens` (`email`, `token`, `created_at`) VALUES
('sagarmandal4000@gmail.com', '$2y$12$IWykE.OLsNPYVSFEAndSlOhTYdvbJ8cFsCFgsvaMI8J8procWj0KW', '2026-02-17 04:04:22');

-- --------------------------------------------------------

--
-- Table structure for table `rental_orders`
--

CREATE TABLE `rental_orders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `package_id` bigint(20) UNSIGNED NOT NULL,
  `units` int(11) NOT NULL,
  `monthly_price` decimal(10,2) NOT NULL,
  `order_no` varchar(255) NOT NULL,
  `security_deposit` decimal(10,2) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `payment_mode` enum('cod','online') DEFAULT NULL,
  `user_address_id` bigint(20) UNSIGNED NOT NULL,
  `status` enum('draft','payment_completed','approved','installed','active','completed','cancelled','rejected') NOT NULL DEFAULT 'draft',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rental_orders`
--

INSERT INTO `rental_orders` (`id`, `user_id`, `package_id`, `units`, `monthly_price`, `order_no`, `security_deposit`, `total_amount`, `payment_mode`, `user_address_id`, `status`, `created_at`, `updated_at`) VALUES
(1, 2, 3, 1, 1599.00, '', 5000.00, 6599.00, 'cod', 1, 'cancelled', '2026-02-18 06:34:03', '2026-02-20 06:04:28'),
(2, 2, 5, 1, 2888.00, '', 5000.00, 7888.00, 'cod', 1, 'cancelled', '2026-02-18 07:03:36', '2026-02-20 06:12:33'),
(3, 2, 5, 1, 2888.00, '', 5000.00, 7888.00, 'cod', 1, 'cancelled', '2026-02-18 23:26:36', '2026-02-20 06:12:38'),
(4, 2, 11, 1, 8999.00, 'RNT1771480145', 10000.00, 18999.00, 'cod', 1, 'cancelled', '2026-02-19 00:19:05', '2026-02-19 00:30:22'),
(5, 2, 3, 1, 1599.00, 'RNT1771484384', 5000.00, 6599.00, 'cod', 1, 'cancelled', '2026-02-19 01:29:44', '2026-02-20 06:19:08'),
(6, 2, 5, 1, 2888.00, 'RNT1771589114', 5000.00, 7888.00, 'cod', 1, 'cancelled', '2026-02-20 06:35:14', '2026-02-20 06:43:39'),
(7, 2, 3, 1, 1599.00, 'RNT1771589214', 5000.00, 6599.00, 'cod', 1, 'draft', '2026-02-20 06:36:54', '2026-02-20 06:36:54'),
(8, 2, 11, 1, 8999.00, 'RNT1771589228', 10000.00, 18999.00, 'cod', 1, 'cancelled', '2026-02-20 06:37:08', '2026-02-20 06:43:33'),
(9, 2, 3, 1, 1599.00, 'RNT1771589237', 5000.00, 6599.00, 'cod', 1, 'cancelled', '2026-02-20 06:37:17', '2026-02-20 06:38:31'),
(10, 2, 5, 1, 2888.00, 'RNT1771589255', 5000.00, 7888.00, 'cod', 1, 'cancelled', '2026-02-20 06:37:35', '2026-02-20 06:38:25'),
(11, 2, 3, 1, 1599.00, 'RNT1771589629', 5000.00, 6599.00, 'cod', 1, 'draft', '2026-02-20 06:43:49', '2026-02-20 06:43:49'),
(12, 2, 5, 1, 2888.00, 'RNT1771589636', 5000.00, 7888.00, 'cod', 1, 'active', '2026-02-20 06:43:56', '2026-02-21 00:14:09');

-- --------------------------------------------------------

--
-- Table structure for table `rental_packages`
--

CREATE TABLE `rental_packages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `variant_id` bigint(20) UNSIGNED NOT NULL,
  `duration_months` int(11) NOT NULL,
  `monthly_price` decimal(10,2) NOT NULL,
  `security_deposit` decimal(10,2) NOT NULL,
  `delivery_charge` varchar(255) DEFAULT NULL,
  `installation_charge` varchar(255) DEFAULT NULL,
  `maintenance_charge` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rental_packages`
--

INSERT INTO `rental_packages` (`id`, `variant_id`, `duration_months`, `monthly_price`, `security_deposit`, `delivery_charge`, `installation_charge`, `maintenance_charge`, `is_active`, `created_at`, `updated_at`) VALUES
(3, 1, 3, 1599.00, 5000.00, '500', 'Free', 'Free', 1, '2026-02-18 04:27:34', '2026-02-20 07:04:03'),
(4, 1, 6, 1499.00, 4000.00, '500', 'Free', 'Free', 1, '2026-02-18 04:27:34', '2026-02-20 07:04:03'),
(5, 2, 3, 2888.00, 5000.00, NULL, NULL, NULL, 1, '2026-02-18 04:29:17', '2026-02-18 04:29:17'),
(6, 2, 6, 2444.00, 3000.00, NULL, NULL, NULL, 1, '2026-02-18 04:29:17', '2026-02-18 04:29:17'),
(11, 4, 3, 8999.00, 10000.00, NULL, NULL, NULL, 1, '2026-02-18 05:55:31', '2026-02-18 05:55:31'),
(12, 4, 6, 3000.00, 14999.00, NULL, NULL, NULL, 1, '2026-02-18 05:55:31', '2026-02-18 05:55:31'),
(13, 1, 12, 1300.00, 3999.00, 'Free', 'Free', 'Free', 1, '2026-02-20 07:04:03', '2026-02-20 07:04:03');

-- --------------------------------------------------------

--
-- Table structure for table `rental_products`
--

CREATE TABLE `rental_products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rental_products`
--

INSERT INTO `rental_products` (`id`, `name`, `slug`, `image`, `is_active`, `created_at`, `updated_at`) VALUES
(2, 'Split Ac', 'split-ac', 'rental_products/mWCP4jLN9qSkNMh0Hcax4b15aXCy6lCF5xr4CROw.png', 1, '2026-02-18 01:53:02', '2026-02-18 01:53:02');

-- --------------------------------------------------------

--
-- Table structure for table `rental_product_variants`
--

CREATE TABLE `rental_product_variants` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `rental_product_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rental_product_variants`
--

INSERT INTO `rental_product_variants` (`id`, `rental_product_id`, `name`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 2, '1 Ton', 1, '2026-02-18 04:09:58', '2026-02-18 04:09:58'),
(2, 2, '1.5 Ton', 1, '2026-02-18 04:29:17', '2026-02-18 04:29:17'),
(4, 2, '2 Ton', 1, '2026-02-18 05:47:05', '2026-02-18 05:47:05');

-- --------------------------------------------------------

--
-- Table structure for table `rental_unit_assignments`
--

CREATE TABLE `rental_unit_assignments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `rental_order_id` bigint(20) UNSIGNED NOT NULL,
  `inventory_unit_id` bigint(20) UNSIGNED NOT NULL,
  `assigned_at` date NOT NULL,
  `returned_at` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rental_unit_assignments`
--

INSERT INTO `rental_unit_assignments` (`id`, `rental_order_id`, `inventory_unit_id`, `assigned_at`, `returned_at`, `created_at`, `updated_at`) VALUES
(9, 7, 1, '2026-02-20', NULL, '2026-02-20 06:36:54', '2026-02-20 06:36:54'),
(13, 11, 2, '2026-02-20', NULL, '2026-02-20 06:43:49', '2026-02-20 06:43:49'),
(14, 12, 3, '2026-02-20', NULL, '2026-02-20 06:43:56', '2026-02-20 06:43:56');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('70xVyW1wKym3sI3eCwJHoXxQgQaFd5TerUuc1SUW', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoieWJjRlQ2dnFwcFpWZVVZVVNoVndrdzVjVTB1cWJQVUh4czc1QlJIUCI7czozOiJ1cmwiO2E6MTp7czo4OiJpbnRlbmRlZCI7czo0NToiaHR0cDovL2xvY2FsaG9zdDo4MDAwL3Byb2ZpbGUva3ljLWRvY3VtZW50LzExIjt9czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6Mjc6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9sb2dpbiI7czo1OiJyb3V0ZSI7czo1OiJsb2dpbiI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1771649128),
('7HQsVPvvMS3YI8DwrnJfLQc6LsxMFhzPhGksQES2', NULL, '192.168.100.103', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiS2JWYlhveUV2VlZjQ0hlN1d2TGNQdks2M3lkcE9GcGNhTExUTGZxcyI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6Mjc6Imh0dHA6Ly8xOTIuMTY4LjEwMC4xMDM6ODAwMCI7czo1OiJyb3V0ZSI7czo0OiJob21lIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1771654376),
('8K1iM6dtcJsQiFk8yOZg7LGDNR5pi3EXm6KC7JAC', 2, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiUzVJdEFESUxnTk1GVGJaNkFPMlVOZG1PWlhYZFRrREZBRTlPVVZSNSI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMCI7czo1OiJyb3V0ZSI7czo0OiJob21lIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6Mjt9', 1771654422),
('anu88EwQAvonA6alTArFxvKF492B57SS1diFWseI', 2, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiclJjYnZCOFdHWjBDa2JSa1FDbHU3dGFGWmdEZmZxSkpMRkU3TnAzMyI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6Mzk6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9jaGVja291dC9vcmRlci8xMiI7czo1OiJyb3V0ZSI7czoxMzoib3JkZXIucmVjZWlwdCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fXM6NTA6ImxvZ2luX3dlYl81OWJhMzZhZGRjMmIyZjk0MDE1ODBmMDE0YzdmNThlYTRlMzA5ODlkIjtpOjI7fQ==', 1771654716),
('BtYuWtnvoDdoWWNojStwa6rTxuCs0j6fp8IKVmP3', 3, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiajNUVEFHajh6TlJMMTQ0ODZPcEdHUE53WjNqRHhhSkFZbkVvV2RZNyI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6NDk6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9hZG1pbi9tYWludGVuYW5jZS10aWNrZXRzLzMiO3M6NToicm91dGUiO3M6MzA6ImFkbWluLm1haW50ZW5hbmNlX3RpY2tldHMuc2hvdyI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fXM6NTA6ImxvZ2luX3dlYl81OWJhMzZhZGRjMmIyZjk0MDE1ODBmMDE0YzdmNThlYTRlMzA5ODlkIjtpOjM7fQ==', 1771654893),
('cc0KSaoBx9qAFvsTMWtibAJ3S9CUMe2peAvK7Om2', NULL, '192.168.100.110', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Mobile Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiN2NVR1dlWmFiZWpsdVF6RUVXeG1tVEkyRWZIbktTVmtpM0oxZ0JXaiI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6Mjc6Imh0dHA6Ly8xOTIuMTY4LjEwMC4xMDM6ODAwMCI7czo1OiJyb3V0ZSI7czo0OiJob21lIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1771654358),
('MzoZEfIVnRvYk2iantPlOipwpXfdZJPa8FFk2huA', NULL, '192.168.100.110', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Mobile Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiY1V2Rm5mdXpQNUE2QkdMN2p4Y3NrM1VjTlUyVlVZb3R4WEQxMnpISyI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6Mjc6Imh0dHA6Ly8xOTIuMTY4LjEwMC4xMDM6ODAwMCI7czo1OiJyb3V0ZSI7czo0OiJob21lIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1771654343);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `phone` varchar(255) NOT NULL,
  `alternate_phone` varchar(255) DEFAULT NULL,
  `dob` date DEFAULT NULL,
  `role` enum('user','admin') NOT NULL DEFAULT 'user',
  `is_active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`, `phone`, `alternate_phone`, `dob`, `role`, `is_active`) VALUES
(2, 'sagar', 'sagarmandal4000@gmail.com', NULL, '$2y$12$cHefTVb1R2WSSokIyLTG2OMWbTGXOrffDeH9FyTeM0Ket/P6bmstq', NULL, '2026-02-17 04:05:40', '2026-02-17 05:20:49', '8249310256', NULL, '2004-06-04', 'user', 1),
(3, 'Admin', 'admin@gmail.com', NULL, '$2y$12$KA1Q91/u/icVB3oeiuOfge2Q.ilNKMzuknodaKjloFP/DYcDMFzEO', NULL, '2026-02-17 07:14:30', '2026-02-17 07:14:30', '1234567890', NULL, NULL, 'admin', 1);

-- --------------------------------------------------------

--
-- Table structure for table `user_addresses`
--

CREATE TABLE `user_addresses` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `label` varchar(255) DEFAULT NULL,
  `full_name` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address_line1` varchar(255) NOT NULL,
  `address_line2` varchar(255) DEFAULT NULL,
  `city` varchar(255) NOT NULL,
  `state` varchar(255) DEFAULT NULL,
  `postal_code` varchar(20) DEFAULT NULL,
  `country` varchar(255) NOT NULL,
  `is_default` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_addresses`
--

INSERT INTO `user_addresses` (`id`, `user_id`, `label`, `full_name`, `phone`, `address_line1`, `address_line2`, `city`, `state`, `postal_code`, `country`, `is_default`, `created_at`, `updated_at`) VALUES
(1, 2, 'Home', 'sagar', '8249310256', 'odisha,jajpur', NULL, 'jajpur', 'Odisha', '755005', 'India', 1, '2026-02-17 05:45:29', '2026-02-17 05:56:59');

-- --------------------------------------------------------

--
-- Table structure for table `user_kycs`
--

CREATE TABLE `user_kycs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `status` enum('pending','under_review','approved','rejected') NOT NULL DEFAULT 'pending',
  `is_locked` tinyint(1) NOT NULL DEFAULT 0,
  `rejection_reason` text DEFAULT NULL,
  `verified_by` bigint(20) UNSIGNED DEFAULT NULL,
  `verified_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_kycs`
--

INSERT INTO `user_kycs` (`id`, `user_id`, `status`, `is_locked`, `rejection_reason`, `verified_by`, `verified_at`, `created_at`, `updated_at`) VALUES
(1, 2, 'approved', 1, NULL, 3, '2026-02-20 06:31:54', '2026-02-19 07:38:28', '2026-02-20 06:31:54');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `inventory_units`
--
ALTER TABLE `inventory_units`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `inventory_units_serial_number_unique` (`serial_number`),
  ADD KEY `inventory_units_variant_id_foreign` (`variant_id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `kyc_documents`
--
ALTER TABLE `kyc_documents`
  ADD PRIMARY KEY (`id`),
  ADD KEY `kyc_documents_user_kyc_id_foreign` (`user_kyc_id`);

--
-- Indexes for table `maintenance_tickets`
--
ALTER TABLE `maintenance_tickets`
  ADD PRIMARY KEY (`id`),
  ADD KEY `maintenance_tickets_user_id_foreign` (`user_id`),
  ADD KEY `maintenance_tickets_rental_order_id_foreign` (`rental_order_id`),
  ADD KEY `maintenance_tickets_inventory_unit_id_foreign` (`inventory_unit_id`),
  ADD KEY `maintenance_tickets_handled_by_foreign` (`handled_by`);

--
-- Indexes for table `maintenance_ticket_media`
--
ALTER TABLE `maintenance_ticket_media`
  ADD PRIMARY KEY (`id`),
  ADD KEY `maintenance_ticket_media_maintenance_ticket_id_foreign` (`maintenance_ticket_id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `rental_orders`
--
ALTER TABLE `rental_orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `rental_orders_user_id_foreign` (`user_id`),
  ADD KEY `rental_orders_package_id_foreign` (`package_id`),
  ADD KEY `rental_orders_user_address_id_foreign` (`user_address_id`);

--
-- Indexes for table `rental_packages`
--
ALTER TABLE `rental_packages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `rental_packages_variant_id_foreign` (`variant_id`);

--
-- Indexes for table `rental_products`
--
ALTER TABLE `rental_products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `rental_products_slug_unique` (`slug`);

--
-- Indexes for table `rental_product_variants`
--
ALTER TABLE `rental_product_variants`
  ADD PRIMARY KEY (`id`),
  ADD KEY `rental_product_variants_rental_product_id_foreign` (`rental_product_id`);

--
-- Indexes for table `rental_unit_assignments`
--
ALTER TABLE `rental_unit_assignments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `rental_unit_assignments_rental_order_id_foreign` (`rental_order_id`),
  ADD KEY `rental_unit_assignments_inventory_unit_id_foreign` (`inventory_unit_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD UNIQUE KEY `users_phone_unique` (`phone`);

--
-- Indexes for table `user_addresses`
--
ALTER TABLE `user_addresses`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_address_user_id_foreign` (`user_id`);

--
-- Indexes for table `user_kycs`
--
ALTER TABLE `user_kycs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_kycs_user_id_foreign` (`user_id`),
  ADD KEY `user_kycs_verified_by_foreign` (`verified_by`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `inventory_units`
--
ALTER TABLE `inventory_units`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `kyc_documents`
--
ALTER TABLE `kyc_documents`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `maintenance_tickets`
--
ALTER TABLE `maintenance_tickets`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `maintenance_ticket_media`
--
ALTER TABLE `maintenance_ticket_media`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `rental_orders`
--
ALTER TABLE `rental_orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `rental_packages`
--
ALTER TABLE `rental_packages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `rental_products`
--
ALTER TABLE `rental_products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `rental_product_variants`
--
ALTER TABLE `rental_product_variants`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `rental_unit_assignments`
--
ALTER TABLE `rental_unit_assignments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `user_addresses`
--
ALTER TABLE `user_addresses`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `user_kycs`
--
ALTER TABLE `user_kycs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `inventory_units`
--
ALTER TABLE `inventory_units`
  ADD CONSTRAINT `inventory_units_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `rental_product_variants` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `kyc_documents`
--
ALTER TABLE `kyc_documents`
  ADD CONSTRAINT `kyc_documents_user_kyc_id_foreign` FOREIGN KEY (`user_kyc_id`) REFERENCES `user_kycs` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `maintenance_tickets`
--
ALTER TABLE `maintenance_tickets`
  ADD CONSTRAINT `maintenance_tickets_handled_by_foreign` FOREIGN KEY (`handled_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `maintenance_tickets_inventory_unit_id_foreign` FOREIGN KEY (`inventory_unit_id`) REFERENCES `inventory_units` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `maintenance_tickets_rental_order_id_foreign` FOREIGN KEY (`rental_order_id`) REFERENCES `rental_orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `maintenance_tickets_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `maintenance_ticket_media`
--
ALTER TABLE `maintenance_ticket_media`
  ADD CONSTRAINT `maintenance_ticket_media_maintenance_ticket_id_foreign` FOREIGN KEY (`maintenance_ticket_id`) REFERENCES `maintenance_tickets` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `rental_orders`
--
ALTER TABLE `rental_orders`
  ADD CONSTRAINT `rental_orders_package_id_foreign` FOREIGN KEY (`package_id`) REFERENCES `rental_packages` (`id`),
  ADD CONSTRAINT `rental_orders_user_address_id_foreign` FOREIGN KEY (`user_address_id`) REFERENCES `user_addresses` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `rental_orders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `rental_packages`
--
ALTER TABLE `rental_packages`
  ADD CONSTRAINT `rental_packages_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `rental_product_variants` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `rental_product_variants`
--
ALTER TABLE `rental_product_variants`
  ADD CONSTRAINT `rental_product_variants_rental_product_id_foreign` FOREIGN KEY (`rental_product_id`) REFERENCES `rental_products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `rental_unit_assignments`
--
ALTER TABLE `rental_unit_assignments`
  ADD CONSTRAINT `rental_unit_assignments_inventory_unit_id_foreign` FOREIGN KEY (`inventory_unit_id`) REFERENCES `inventory_units` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `rental_unit_assignments_rental_order_id_foreign` FOREIGN KEY (`rental_order_id`) REFERENCES `rental_orders` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_addresses`
--
ALTER TABLE `user_addresses`
  ADD CONSTRAINT `user_address_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_kycs`
--
ALTER TABLE `user_kycs`
  ADD CONSTRAINT `user_kycs_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_kycs_verified_by_foreign` FOREIGN KEY (`verified_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
