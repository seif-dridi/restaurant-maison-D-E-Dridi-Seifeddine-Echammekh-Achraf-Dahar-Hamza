-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : mer. 20 mai 2026 à 22:40
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.3.31

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `restaurant`
--

-- --------------------------------------------------------

--
-- Structure de la table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `failed_jobs`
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
-- Structure de la table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` smallint(5) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `job_batches`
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
-- Structure de la table `menu`
--

CREATE TABLE `menu` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(8,2) DEFAULT NULL,
  `category` enum('breakfast','lunch','dinner') NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `menu`
--

INSERT INTO `menu` (`id`, `name`, `description`, `price`, `category`, `image`, `created_at`, `updated_at`) VALUES
(14, 'Breakfast Burger', '<p>Special breakfast menu with a gourmet burger.</p>', 25.00, 'breakfast', '177894285714.png', '2026-05-16 13:47:37', '2026-05-16 13:47:37'),
(15, 'Pancake Delight', '<p>Fluffy pancakes with maple syrup.</p>', 20.00, 'breakfast', '177894289615.png', '2026-05-16 13:48:16', '2026-05-16 13:48:16'),
(16, 'Omelette Cheese', '<p>Creamy omelette with melted cheese.</p>', 15.00, 'breakfast', '177894293616.png', '2026-05-16 13:48:56', '2026-05-16 13:48:56'),
(17, 'Avocado Toast', '<p>Toasted bread with fresh avocado and spices.</p>', 35.00, 'breakfast', '177894297117.png', '2026-05-16 13:49:31', '2026-05-16 13:49:31'),
(18, 'Healthy Bowl', '<p>Healthy bowl with fruits, granola, and yogurt.</p>', 45.00, 'breakfast', '177894300418.png', '2026-05-16 13:50:04', '2026-05-16 13:50:04'),
(19, 'Coffee & Croissant', '<p>Hot coffee served with a fresh croissant.</p>', 6.00, 'breakfast', '177894304419.png', '2026-05-16 13:50:44', '2026-05-16 13:50:44'),
(20, 'Grilled Chicken Salad', '<p>Fresh salad with grilled chicken and crunchy &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; vegetables.</p>', 82.00, 'lunch', '177894310020.png', '2026-05-16 13:51:39', '2026-05-16 13:51:40'),
(21, 'Beef Sandwich', '<p>Tender beef sandwich with homemade sauce.</p>', 90.00, 'lunch', '177894314221.png', '2026-05-16 13:52:21', '2026-05-16 13:52:22'),
(22, 'Alfredo Pasta', '<p>Creamy pasta with parmesan cheese sauce.</p>', 95.00, 'lunch', '177894318022.png', '2026-05-16 13:53:00', '2026-05-16 13:53:00'),
(23, 'Chicken Wrap', '<p>Chicken wrap with fresh vegetables.</p>', 75.00, 'lunch', '177894321723.png', '2026-05-16 13:53:37', '2026-05-16 13:53:37'),
(24, 'Veggie Bowl', '<p>Healthy bowl with mixed vegetables.</p>', 70.00, 'lunch', '177894325224.png', '2026-05-16 13:54:12', '2026-05-16 13:54:12'),
(25, 'Fish Fillet', '<p>Grilled fish fillet with lemon.</p>', 100.00, 'lunch', '177894329325.png', '2026-05-16 13:54:53', '2026-05-16 13:54:53'),
(26, 'Steak House Special', '<p>Grilled steak served with vegetables.</p>', 147.00, 'dinner', '177894333126.png', '2026-05-16 13:55:31', '2026-05-16 13:55:31'),
(27, 'Seafood Platter', '<p>Fresh mixed seafood platter.</p>', 180.00, 'dinner', '177894337627.png', '2026-05-16 13:56:16', '2026-05-16 13:56:16'),
(28, 'Roasted Chicken', '<p>Roasted chicken with herbs and spices.</p>', 118.00, 'dinner', '177894341228.png', '2026-05-16 13:56:52', '2026-05-16 13:56:52'),
(29, 'Lamb Chops', '<p>Grilled lamb chops with seasoning.</p>', 160.00, 'dinner', '177894344929.png', '2026-05-16 13:57:29', '2026-05-16 13:57:29'),
(30, 'Italian Pasta', '<p>Classic Italian pasta with tomato sauce.</p>', 110.00, 'dinner', '177894348630.png', '2026-05-16 13:58:06', '2026-05-16 13:58:06'),
(31, 'Grilled Salmon', '<p>Grilled salmon served with fresh vegetables.</p>', 138.00, 'dinner', '177894352231.png', '2026-05-16 13:58:42', '2026-05-16 13:58:42'),
(34, 'Tunisian Brik', '<p>Crispy pastry filled with egg, tuna, and parsley.</p>', 8.00, 'breakfast', '177895002834.png', '2026-05-16 15:47:07', '2026-05-16 15:47:08'),
(35, 'Tunisian Couscous', '<p>Traditional couscous served with vegetables and lamb meat.</p>', 25.00, 'lunch', '177895010135.png', '2026-05-16 15:48:21', '2026-05-16 15:48:21'),
(36, 'Tunisian Grilled Mix', '<p>Mixed grilled meats seasoned with traditional Tunisian spices.</p>', 48.00, 'lunch', '177895013936.png', '2026-05-16 15:48:59', '2026-05-20 21:05:46');

-- --------------------------------------------------------

--
-- Structure de la table `messages`
--

CREATE TABLE `messages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `status` enum('unread','read','replied') NOT NULL DEFAULT 'unread',
  `response` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_05_06_122336_create_personal_access_tokens_table', 1),
(5, '2026_05_08_152351_craete_reservations_table', 1),
(6, '2026_05_08_153501_craete_menu_table', 1),
(7, '2026_05_08_170222_craete_message_table', 1),
(8, '2026_05_09_192624_create_temp_images_table', 1),
(9, '2026_05_17_192730_remove_reponse_from_messages_table', 2),
(10, '2026_05_17_211336_add_response_to_messages_table', 3);

-- --------------------------------------------------------

--
-- Structure de la table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 2, 'token', '970ec3b9a4a6ab011cdd020b1cfcc57f326a764692e4c10363a0d6978f571e68', '[\"*\"]', NULL, NULL, '2026-05-13 14:54:29', '2026-05-13 14:54:29'),
(2, 'App\\Models\\User', 1, 'token', 'a417440cc7a7be4f9774be9f1a33890b2e47d3065342284e4ed9444466a374c2', '[\"*\"]', '2026-05-13 17:14:55', NULL, '2026-05-13 14:54:36', '2026-05-13 17:14:55'),
(3, 'App\\Models\\User', 2, 'token', '194a6afe2b036e64e02d8f18d475773f6cc5d801ac59a0ed13f48484fe0d3412', '[\"*\"]', NULL, NULL, '2026-05-13 14:57:47', '2026-05-13 14:57:47'),
(4, 'App\\Models\\User', 1, 'token', '144be56b3001b35accff55b89d230d8263b2b0bbc5e60b9762e4f6b6a985bd73', '[\"*\"]', '2026-05-13 16:32:44', NULL, '2026-05-13 14:58:23', '2026-05-13 16:32:44'),
(5, 'App\\Models\\User', 1, 'token', '42d960a726b2bd121c37e73797577637717cf8a35131e891ee7730555a2ef8b1', '[\"*\"]', '2026-05-13 18:14:06', NULL, '2026-05-13 16:33:09', '2026-05-13 18:14:06'),
(6, 'App\\Models\\User', 2, 'token', 'bb45a39a96187e9d6f12fe59e85f4843ba5173069f0f58b6e41424f6efb3880b', '[\"*\"]', NULL, NULL, '2026-05-13 18:14:48', '2026-05-13 18:14:48'),
(7, 'App\\Models\\User', 2, 'token', '7e72ce69331a7c59168b95b4d2bd884ff67602a4a02852159e26945156d3b846', '[\"*\"]', NULL, NULL, '2026-05-13 18:26:11', '2026-05-13 18:26:11'),
(8, 'App\\Models\\User', 2, 'token', '7fa73528dbc4102d26fac98363fbc0dbd5e1d9b7d597bb1a90a33cda16574aa1', '[\"*\"]', NULL, NULL, '2026-05-14 18:09:14', '2026-05-14 18:09:14'),
(9, 'App\\Models\\User', 2, 'token', 'a35e37db6b9b04f82fedc32d2b3e4a6dbdc462eeee8e919a1024caa13d92be9e', '[\"*\"]', NULL, NULL, '2026-05-14 18:32:33', '2026-05-14 18:32:33'),
(10, 'App\\Models\\User', 2, 'token', 'b669074e1d72d643da4eb94abfc1a9b120e9c5b7b810d3c234acdb5668b6b255', '[\"*\"]', '2026-05-14 19:36:48', NULL, '2026-05-14 18:41:22', '2026-05-14 19:36:48'),
(11, 'App\\Models\\User', 2, 'token', 'ccbcdcd52a92009e6bda0c76ef13fc6725d05d227d6a8f6db8ac342cbbcc110a', '[\"*\"]', '2026-05-14 19:28:24', NULL, '2026-05-14 18:46:01', '2026-05-14 19:28:24'),
(12, 'App\\Models\\User', 2, 'token', '68281571163f0e866018a68b1ed416a571c52077ad3e83a4f858ba2e2ae01b98', '[\"*\"]', '2026-05-14 19:49:58', NULL, '2026-05-14 19:49:53', '2026-05-14 19:49:58'),
(13, 'App\\Models\\User', 2, 'token', 'bb476f25c39cf94d44494e53b0cebed674d95acbf88bd8c497c29bff00775107', '[\"*\"]', '2026-05-14 19:50:35', NULL, '2026-05-14 19:49:56', '2026-05-14 19:50:35'),
(14, 'App\\Models\\User', 2, 'token', '9399fe21377376011de4a84bf78fdf447dfb18bcd698ec047fc73c7f0cd0fa32', '[\"*\"]', '2026-05-14 19:56:06', NULL, '2026-05-14 19:53:37', '2026-05-14 19:56:06'),
(15, 'App\\Models\\User', 1, 'token', '54807f6c91d8d0060b40db613b7a05356678f5cface1352201accbc2eb305f7f', '[\"*\"]', '2026-05-14 19:57:47', NULL, '2026-05-14 19:56:39', '2026-05-14 19:57:47'),
(16, 'App\\Models\\User', 1, 'token', '159ff4f23b3a586e736060e5be413dc99c00a4e8285f54cadeeae2ac861048c2', '[\"*\"]', NULL, NULL, '2026-05-14 19:58:08', '2026-05-14 19:58:08'),
(17, 'App\\Models\\User', 1, 'token', '74d37848845f36f1d6774b75dc4a5ce09d45edfa2e56d0c4b17c8a76816bf856', '[\"*\"]', '2026-05-14 20:02:02', NULL, '2026-05-14 19:58:10', '2026-05-14 20:02:02'),
(18, 'App\\Models\\User', 2, 'token', '79846194264a67efa34ad97f66fe22b812538db3b916d1bfb582cef779e54f78', '[\"*\"]', '2026-05-14 20:03:20', NULL, '2026-05-14 20:03:16', '2026-05-14 20:03:20'),
(19, 'App\\Models\\User', 2, 'token', '438dc212c2bf74f6363674906f47f7365088fe9fb7a573858c92ba90b543a720', '[\"*\"]', '2026-05-14 20:05:50', NULL, '2026-05-14 20:05:47', '2026-05-14 20:05:50'),
(20, 'App\\Models\\User', 2, 'token', '758703ff2c8ec873433f79eab88a9ffe7af929ed22fecc3449cd80be9032c22d', '[\"*\"]', '2026-05-14 20:07:43', NULL, '2026-05-14 20:07:40', '2026-05-14 20:07:43'),
(21, 'App\\Models\\User', 2, 'token', '83c7ccc955c81d496dee3a4f5e72e24735e94a44840ba3625d34682aa533ee59', '[\"*\"]', '2026-05-16 10:56:23', NULL, '2026-05-16 10:56:13', '2026-05-16 10:56:23'),
(22, 'App\\Models\\User', 2, 'token', '4f5358b29209d315799be91a1414eb0ae6a1d451a90a7f18e02c834f2bf3de4b', '[\"*\"]', NULL, NULL, '2026-05-16 10:56:19', '2026-05-16 10:56:19'),
(23, 'App\\Models\\User', 2, 'token', '25f61a8d4909f82ff02c00f1bedff9b01d3ef0bd26f3a1b5416a9f5236502942', '[\"*\"]', NULL, NULL, '2026-05-16 10:56:20', '2026-05-16 10:56:20'),
(24, 'App\\Models\\User', 2, 'token', 'e9a7bf02e7e50e67961437f1ca325b2f753aff2028a7e557c8ea8fab95165022', '[\"*\"]', '2026-05-16 11:06:27', NULL, '2026-05-16 11:06:04', '2026-05-16 11:06:27'),
(25, 'App\\Models\\User', 1, 'token', '8afa55a956b14eddc6d27f98a22a57eb8a89f60428434ea0f7bb909e89f2ba07', '[\"*\"]', '2026-05-16 17:53:14', NULL, '2026-05-16 11:06:58', '2026-05-16 17:53:14'),
(26, 'App\\Models\\User', 2, 'token', '3c1f154bc74c7bb312f91d9fa25e680d523e40e037dbbba7ccb5e173441f8016', '[\"*\"]', '2026-05-16 17:55:06', NULL, '2026-05-16 17:53:32', '2026-05-16 17:55:06'),
(27, 'App\\Models\\User', 2, 'token', 'bc15089fc2261252153197a238e7c1ef0b3194c986491b194ffdc26735e4b292', '[\"*\"]', '2026-05-16 17:57:41', NULL, '2026-05-16 17:56:00', '2026-05-16 17:57:41'),
(28, 'App\\Models\\User', 1, 'token', 'b9b75d95b2e5fc234008be1de2e60d20fd4251c9225ccbdcbc2451ff7ed2ac02', '[\"*\"]', '2026-05-16 18:02:23', NULL, '2026-05-16 18:01:32', '2026-05-16 18:02:23'),
(29, 'App\\Models\\User', 2, 'token', '8dd003c1ec955fd88b9c73f38381f5dedf878c5584ccd03b178c3729e45ff29a', '[\"*\"]', '2026-05-16 18:10:03', NULL, '2026-05-16 18:07:40', '2026-05-16 18:10:03'),
(30, 'App\\Models\\User', 1, 'token', '2908d233986705833023ecea5141af0736389ec0cb8338375e3986dcf37adbe9', '[\"*\"]', '2026-05-16 18:10:50', NULL, '2026-05-16 18:10:21', '2026-05-16 18:10:50'),
(31, 'App\\Models\\User', 2, 'token', 'ae660d870bfbeaceca5f3b058033b063ac619fd5e6319002ad1fbdcbf62f2628', '[\"*\"]', '2026-05-16 18:11:15', NULL, '2026-05-16 18:11:10', '2026-05-16 18:11:15'),
(32, 'App\\Models\\User', 2, 'token', '2c04695c197f0320c5681fea5c2f641b23584f941fa44a0a8e963b73c601593c', '[\"*\"]', '2026-05-16 18:55:00', NULL, '2026-05-16 18:11:13', '2026-05-16 18:55:00'),
(33, 'App\\Models\\User', 1, 'token', '123ebaf13b3ad6f26cfb7a94b9b492b03911315a9b8d44bb9425381f86fd4d57', '[\"*\"]', '2026-05-16 18:56:42', NULL, '2026-05-16 18:55:21', '2026-05-16 18:56:42'),
(34, 'App\\Models\\User', 2, 'token', '5e2b9f9b77ff513ff8fe5e8c0bddf9ae0e39659d49f1442a9e0db003759c0020', '[\"*\"]', '2026-05-16 19:01:23', NULL, '2026-05-16 18:57:01', '2026-05-16 19:01:23'),
(35, 'App\\Models\\User', 1, 'token', 'caa9ca79562c06c55f8060e1b0c33f1c03a8a05af97f1233f756abf39c5482d4', '[\"*\"]', '2026-05-16 19:29:58', NULL, '2026-05-16 19:01:37', '2026-05-16 19:29:58'),
(36, 'App\\Models\\User', 2, 'token', '3935630fa21f07373c5a0d952e860e2c5941f095c2e5dbf269a0ac46f8497b28', '[\"*\"]', '2026-05-17 22:40:29', NULL, '2026-05-17 22:40:07', '2026-05-17 22:40:29'),
(37, 'App\\Models\\User', 1, 'token', 'c42c95e4cc24c55a472f289eaf0c26228087cb403d51802ef0af8889599efd34', '[\"*\"]', '2026-05-17 23:00:05', NULL, '2026-05-17 22:40:56', '2026-05-17 23:00:05'),
(38, 'App\\Models\\User', 1, 'token', '35f9437cf428042def77b4d2c63cdb55d8edd2d7590ef321693c574438ae3e02', '[\"*\"]', '2026-05-18 10:42:51', NULL, '2026-05-18 10:42:04', '2026-05-18 10:42:51'),
(39, 'App\\Models\\User', 2, 'token', '460647a3ca23f941b9701e222153db5f69c44d63c2848fb7a9fe74d2ed72b202', '[\"*\"]', '2026-05-18 10:43:48', NULL, '2026-05-18 10:43:41', '2026-05-18 10:43:48'),
(40, 'App\\Models\\User', 2, 'token', '2a37752ad4f84171f34b039a5cf0f3ca2cc5d18f00d0a5c12c6fc8c7ff0a7dfd', '[\"*\"]', '2026-05-18 11:05:12', NULL, '2026-05-18 10:52:50', '2026-05-18 11:05:12'),
(41, 'App\\Models\\User', 1, 'token', 'a6fa2afdc8faa89bac07b5696fe71fd8582fa6cc25f70a43373565672ec8b1e6', '[\"*\"]', '2026-05-18 11:13:16', NULL, '2026-05-18 11:05:37', '2026-05-18 11:13:16'),
(42, 'App\\Models\\User', 2, 'token', '2b0d6e47a35d964ce2d3b9cb72473fcd65de5138d84d21ec77d8312dd09c1626', '[\"*\"]', '2026-05-18 11:18:17', NULL, '2026-05-18 11:17:03', '2026-05-18 11:18:17'),
(43, 'App\\Models\\User', 1, 'token', '7af688cda0d396ad3722e7a201ae0995639e167ed9e148d4bb0b34e927620990', '[\"*\"]', '2026-05-18 11:28:32', NULL, '2026-05-18 11:18:32', '2026-05-18 11:28:32'),
(44, 'App\\Models\\User', 2, 'token', 'd0a36dfbd29c744e611fc269100e445a63f24e46fdf02de18fa5b39d67574b44', '[\"*\"]', '2026-05-18 11:29:34', NULL, '2026-05-18 11:28:51', '2026-05-18 11:29:34'),
(45, 'App\\Models\\User', 1, 'token', 'b84c252995d420a6305d1f92fa5e598be93b0098ac2084fafb274065cdca0a3f', '[\"*\"]', '2026-05-18 11:30:12', NULL, '2026-05-18 11:29:51', '2026-05-18 11:30:12'),
(46, 'App\\Models\\User', 2, 'token', '573f73b357666b6ca4f1a07f685ab201e67ecdf413345a4e44e0a60dcf39b0e6', '[\"*\"]', '2026-05-18 12:00:01', NULL, '2026-05-18 11:30:57', '2026-05-18 12:00:01'),
(47, 'App\\Models\\User', 1, 'token', '98c7693c4199d8dc3df1cef341f5dcc062e760b153882f7b19ec057caa20fc27', '[\"*\"]', '2026-05-18 12:00:48', NULL, '2026-05-18 12:00:34', '2026-05-18 12:00:48'),
(48, 'App\\Models\\User', 2, 'token', '53c670457ad115910f24fdf00ccec7d8eafd9825ce4879f9cc783df70fe52518', '[\"*\"]', '2026-05-18 12:01:25', NULL, '2026-05-18 12:01:09', '2026-05-18 12:01:25'),
(49, 'App\\Models\\User', 1, 'token', '30f8a67ae1fad3e2aaf4a3b9052a03d4b1d46363596e64f6fc01d66b0d9b440b', '[\"*\"]', '2026-05-18 12:46:53', NULL, '2026-05-18 12:10:00', '2026-05-18 12:46:53'),
(50, 'App\\Models\\User', 2, 'token', 'e881248cf06f8c367a3569e6f6ed3211196dbdd81f55b7b25ca7886070aa842c', '[\"*\"]', '2026-05-18 12:48:53', NULL, '2026-05-18 12:47:03', '2026-05-18 12:48:53'),
(51, 'App\\Models\\User', 1, 'token', 'a69984e0b2e1b884363fd50691c0538e021765affaeec7c64323195ef1dd0198', '[\"*\"]', '2026-05-18 12:51:34', NULL, '2026-05-18 12:49:15', '2026-05-18 12:51:34'),
(52, 'App\\Models\\User', 3, 'token', '9d071bdc4923b9dfcb1df11a1d58cf17b89b1bb189469556d642f5afd960ef31', '[\"*\"]', '2026-05-18 12:54:36', NULL, '2026-05-18 12:52:20', '2026-05-18 12:54:36'),
(53, 'App\\Models\\User', 1, 'token', '0d592533a4f545f551d5fd34983f91b0879a22bfd21fac37f33b083c6864977c', '[\"*\"]', '2026-05-18 12:56:08', NULL, '2026-05-18 12:54:54', '2026-05-18 12:56:08'),
(54, 'App\\Models\\User', 3, 'token', '9f29247b756cafe2785c98b36896c2d07a9bb35c74a289eec25ccddcf85434c9', '[\"*\"]', '2026-05-18 15:37:18', NULL, '2026-05-18 13:02:44', '2026-05-18 15:37:18'),
(55, 'App\\Models\\User', 1, 'token', '9447714b49e7cf0a14e84843b8bc051c9e4bd99e1cbfd17875951306cf961d87', '[\"*\"]', '2026-05-19 11:39:22', NULL, '2026-05-19 11:28:07', '2026-05-19 11:39:22'),
(56, 'App\\Models\\User', 2, 'token', '51d3c1de8f3aa5f581ccb02eac9840ead47ebebbd7f8c3c7a5cbfa065c276d4a', '[\"*\"]', '2026-05-19 11:40:06', NULL, '2026-05-19 11:39:43', '2026-05-19 11:40:06'),
(57, 'App\\Models\\User', 2, 'token', 'b3fd471c7a6f60d3f34b85d651582c2d403b13863b41e5b1d6560cee8df71435', '[\"*\"]', NULL, NULL, '2026-05-20 10:45:18', '2026-05-20 10:45:18'),
(58, 'App\\Models\\User', 2, 'token', '5e8cd3be9d5854a4dca269bc9af07b926b4d38f454caadfbdd06aa328214259a', '[\"*\"]', '2026-05-20 11:50:21', NULL, '2026-05-20 10:45:37', '2026-05-20 11:50:21'),
(59, 'App\\Models\\User', 2, 'token', '3a9c4a27e9e49f5908e42fdeea3307c55b811fe5041126d52fba9eda61f805a1', '[\"*\"]', '2026-05-20 10:56:17', NULL, '2026-05-20 10:51:53', '2026-05-20 10:56:17'),
(60, 'App\\Models\\User', 2, 'token', '1b6d8cca903195c2a2c4b24cc9f1567bb33944909d69b0e1088fc43dbba0df4d', '[\"*\"]', NULL, NULL, '2026-05-20 10:56:44', '2026-05-20 10:56:44'),
(61, 'App\\Models\\User', 1, 'token', '169131639757c6a566b407ccaabe688c1250ab1999d19b30876a3665de4c9852', '[\"*\"]', '2026-05-20 11:53:14', NULL, '2026-05-20 11:50:50', '2026-05-20 11:53:14'),
(62, 'App\\Models\\User', 2, 'token', 'f2c28962f75a3f6c027bac02730b8fafff667b9766edc611a0ca9fad49f8a032', '[\"*\"]', '2026-05-20 17:33:30', NULL, '2026-05-20 12:40:46', '2026-05-20 17:33:30'),
(63, 'App\\Models\\User', 1, 'token', 'e193b9c026d57cf9257a0e49caaafe364433f9ffef261fb5862b404f8ce0f53b', '[\"*\"]', '2026-05-20 17:53:42', NULL, '2026-05-20 17:33:48', '2026-05-20 17:53:42'),
(64, 'App\\Models\\User', 2, 'token', '568cdb2afee075c03fb5baf494a35d599ee7f482672920073c813a7d71ecce2a', '[\"*\"]', '2026-05-20 17:54:59', NULL, '2026-05-20 17:54:05', '2026-05-20 17:54:59'),
(65, 'App\\Models\\User', 3, 'token', '767cb23512f9717b20a169f97b00ed5adcef4b13e78519cec693c16c7cd5b76f', '[\"*\"]', '2026-05-20 17:55:51', NULL, '2026-05-20 17:55:13', '2026-05-20 17:55:51'),
(66, 'App\\Models\\User', 4, 'token', '0bb500c6832bbace10239ec393c443a54679674fd147797544fcdd1c2390281e', '[\"*\"]', '2026-05-20 21:04:56', NULL, '2026-05-20 21:02:14', '2026-05-20 21:04:56'),
(67, 'App\\Models\\User', 1, 'token', '9d3176468a64c705ee951c47345a3d402c5fce55e434369455c1c9a58e5458b7', '[\"*\"]', '2026-05-20 21:08:10', NULL, '2026-05-20 21:05:17', '2026-05-20 21:08:10'),
(68, 'App\\Models\\User', 4, 'token', '14fa6083315e822eaaa591a9f5eb6b990568ffb4ea71d97dae358ecb9ed72889', '[\"*\"]', '2026-05-20 21:08:45', NULL, '2026-05-20 21:08:23', '2026-05-20 21:08:45');

-- --------------------------------------------------------

--
-- Structure de la table `reservations`
--

CREATE TABLE `reservations` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `date` date NOT NULL,
  `time` time NOT NULL,
  `number_of_people` int(11) NOT NULL,
  `request` text DEFAULT NULL,
  `status` enum('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `reservations`
--

INSERT INTO `reservations` (`id`, `user_id`, `date`, `time`, `number_of_people`, `request`, `status`, `created_at`, `updated_at`) VALUES
(1, 2, '2026-05-14', '22:00:00', 4, 'tawla hadhra', 'cancelled', '2026-05-14 19:28:24', '2026-05-16 18:01:50'),
(2, 2, '2026-05-14', '22:00:00', 4, 'nhebou  tawla w pizza', 'confirmed', '2026-05-14 19:36:48', '2026-05-16 17:11:14'),
(3, 2, '2026-05-16', '22:00:00', 8, 'nhrbou tawla', 'cancelled', '2026-05-16 17:54:29', '2026-05-16 18:54:05'),
(4, 2, '2026-05-16', '21:00:00', 5, 'hata chay', 'cancelled', '2026-05-16 18:09:39', '2026-05-16 18:10:37'),
(5, 2, '2026-05-16', '22:00:00', 5, 'ma9rouna plz', 'cancelled', '2026-05-16 18:50:03', '2026-05-16 18:53:20'),
(6, 2, '2026-05-16', '22:00:00', 8, 'nn', 'confirmed', '2026-05-16 18:54:42', '2026-05-16 18:56:02'),
(7, 2, '2026-05-18', '18:00:00', 7, 'nhebou tawla tnik', 'confirmed', '2026-05-18 12:47:50', '2026-05-18 12:49:52'),
(8, 3, '2026-05-18', '17:00:00', 3, 'blasa hdha chebek pls', 'confirmed', '2026-05-18 12:53:14', '2026-05-19 11:28:51'),
(9, 3, '2026-05-22', '20:00:00', 5, 'hata cahy', 'cancelled', '2026-05-18 13:03:13', '2026-05-20 17:55:31'),
(10, 2, '2026-05-20', '23:00:00', 3, 'nice table', 'confirmed', '2026-05-20 11:49:17', '2026-05-20 11:53:12'),
(11, 4, '2026-05-20', '23:30:00', 5, 'big table', 'confirmed', '2026-05-20 21:03:18', '2026-05-20 21:08:00');

-- --------------------------------------------------------

--
-- Structure de la table `sessions`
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
-- Déchargement des données de la table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('3sD1N5JPMz4hGRgtpUwZo3A6xziKFzpZDLkEZJov', NULL, '127.0.0.1', 'PostmanRuntime/7.54.0', 'eyJfdG9rZW4iOiJDRUVvRkJ5UnBYNFdibEJhOUd4S01oQ002YmpXR3hMYkR1djJMWmlXIiwiX3ByZXZpb3VzIjp7InVybCI6Imh0dHA6XC9cLzEyNy4wLjAuMTo4MDAwIiwicm91dGUiOm51bGx9LCJfZmxhc2giOnsib2xkIjpbXSwibmV3IjpbXX19', 1779277943),
('8MckeZeWhmYGT1HqkFCJF6iwKEz4BFWln84rttwt', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiJudnVIM2w2ZWthSE1FQjNNdzd3aHhTMlR2YXk2QlRlcDRGUVhlY29XIiwiX3ByZXZpb3VzIjp7InVybCI6Imh0dHA6XC9cL2xvY2FsaG9zdDo4MDAwXC9cL3VwbG9hZHNcL21lbnVcLzE3Nzg2OTY1NjUxMS5qcGciLCJyb3V0ZSI6bnVsbH0sIl9mbGFzaCI6eyJvbGQiOltdLCJuZXciOltdfX0=', 1778937571),
('qthmMlTGpD7e3PgGujFOGrJfuCSBTw616mhWpS97', NULL, '127.0.0.1', 'PostmanRuntime/7.54.0', 'eyJfdG9rZW4iOiJXWFR0cUlPS1JKQ2c3OTVONUx1NkhWREdCajdmSGlTTVZ6Z3QzbGNSIiwiX3ByZXZpb3VzIjp7InVybCI6Imh0dHA6XC9cLzEyNy4wLjAuMTo4MDAwIiwicm91dGUiOm51bGx9LCJfZmxhc2giOnsib2xkIjpbXSwibmV3IjpbXX19', 1779061452),
('VEvH955AreYrPZp0dBDCpJIAhWsz5MvhsaLikgfv', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Code/1.119.1 Chrome/142.0.7444.265 Electron/39.8.8 Safari/537.36', 'eyJfdG9rZW4iOiJxbUhxYkEwR29MOUtyODRSaWN1eWUxNnNJa0M5RVBqcEFtQzhNRHZ4IiwiX3ByZXZpb3VzIjp7InVybCI6Imh0dHA6XC9cLzEyNy4wLjAuMTo4MDAwIiwicm91dGUiOm51bGx9LCJfZmxhc2giOnsib2xkIjpbXSwibmV3IjpbXX19', 1778687115);

-- --------------------------------------------------------

--
-- Structure de la table `temp_images`
--

CREATE TABLE `temp_images` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `temp_images`
--

INSERT INTO `temp_images` (`id`, `name`, `created_at`, `updated_at`) VALUES
(1, '1778687943.png', '2026-05-13 14:59:03', '2026-05-13 14:59:03'),
(2, '1778688355.jpeg', '2026-05-13 15:05:55', '2026-05-13 15:05:55'),
(3, '1778688361.jpeg', '2026-05-13 15:06:01', '2026-05-13 15:06:01'),
(4, '1778688364.jpeg', '2026-05-13 15:06:04', '2026-05-13 15:06:04'),
(5, '1778688482.jpeg', '2026-05-13 15:08:02', '2026-05-13 15:08:02'),
(6, '1778688486.jpeg', '2026-05-13 15:08:06', '2026-05-13 15:08:06'),
(7, '1778688488.jpeg', '2026-05-13 15:08:08', '2026-05-13 15:08:08'),
(8, '1778688489.jpeg', '2026-05-13 15:08:09', '2026-05-13 15:08:09'),
(9, '1778688511.jpeg', '2026-05-13 15:08:31', '2026-05-13 15:08:31'),
(10, '1778688518.jpeg', '2026-05-13 15:08:38', '2026-05-13 15:08:38'),
(11, '1778688535.jpeg', '2026-05-13 15:08:55', '2026-05-13 15:08:55'),
(12, '1778688609.jpeg', '2026-05-13 15:10:09', '2026-05-13 15:10:09'),
(13, '1778688662.jpg', '2026-05-13 15:11:02', '2026-05-13 15:11:02'),
(14, '1778689815.png', '2026-05-13 15:30:15', '2026-05-13 15:30:15'),
(15, '1778690123.jpeg', '2026-05-13 15:35:23', '2026-05-13 15:35:23'),
(16, '1778690155.jpg', '2026-05-13 15:35:55', '2026-05-13 15:35:55'),
(17, '1778690171.jpg', '2026-05-13 15:36:11', '2026-05-13 15:36:11'),
(18, '1778690235.jpg', '2026-05-13 15:37:15', '2026-05-13 15:37:15'),
(19, '1778690324.jpg', '2026-05-13 15:38:44', '2026-05-13 15:38:44'),
(20, '1778690390.jpg', '2026-05-13 15:39:50', '2026-05-13 15:39:50'),
(21, '1778691151.jpeg', '2026-05-13 15:52:31', '2026-05-13 15:52:31'),
(22, '1778693871.jpeg', '2026-05-13 16:37:51', '2026-05-13 16:37:51'),
(23, '1778693929.png', '2026-05-13 16:38:49', '2026-05-13 16:38:49'),
(24, '1778696095.jpg', '2026-05-13 17:14:55', '2026-05-13 17:14:55'),
(25, '1778696170.jpg', '2026-05-13 17:16:10', '2026-05-13 17:16:10'),
(26, '1778696468.jpg', '2026-05-13 17:21:08', '2026-05-13 17:21:08'),
(27, '1778696562.jpg', '2026-05-13 17:22:42', '2026-05-13 17:22:42'),
(28, '1778696614.jpg', '2026-05-13 17:23:34', '2026-05-13 17:23:34'),
(29, '1778696788.jpg', '2026-05-13 17:26:28', '2026-05-13 17:26:28'),
(30, '1778937940.png', '2026-05-16 12:25:40', '2026-05-16 12:25:40'),
(31, '1778938062.png', '2026-05-16 12:27:42', '2026-05-16 12:27:42'),
(32, '1778942855.png', '2026-05-16 13:47:35', '2026-05-16 13:47:35'),
(33, '1778942895.png', '2026-05-16 13:48:15', '2026-05-16 13:48:15'),
(34, '1778942935.png', '2026-05-16 13:48:55', '2026-05-16 13:48:55'),
(35, '1778942970.png', '2026-05-16 13:49:30', '2026-05-16 13:49:30'),
(36, '1778943003.png', '2026-05-16 13:50:03', '2026-05-16 13:50:03'),
(37, '1778943043.png', '2026-05-16 13:50:43', '2026-05-16 13:50:43'),
(38, '1778943098.png', '2026-05-16 13:51:38', '2026-05-16 13:51:38'),
(39, '1778943141.png', '2026-05-16 13:52:21', '2026-05-16 13:52:21'),
(40, '1778943179.png', '2026-05-16 13:52:59', '2026-05-16 13:52:59'),
(41, '1778943216.png', '2026-05-16 13:53:36', '2026-05-16 13:53:36'),
(42, '1778943251.png', '2026-05-16 13:54:11', '2026-05-16 13:54:11'),
(43, '1778943292.png', '2026-05-16 13:54:52', '2026-05-16 13:54:52'),
(44, '1778943330.png', '2026-05-16 13:55:30', '2026-05-16 13:55:30'),
(45, '1778943375.png', '2026-05-16 13:56:15', '2026-05-16 13:56:15'),
(46, '1778943411.png', '2026-05-16 13:56:51', '2026-05-16 13:56:51'),
(47, '1778943448.png', '2026-05-16 13:57:28', '2026-05-16 13:57:28'),
(48, '1778943485.png', '2026-05-16 13:58:05', '2026-05-16 13:58:05'),
(49, '1778943521.png', '2026-05-16 13:58:41', '2026-05-16 13:58:41'),
(50, '1778946616.png', '2026-05-16 14:50:16', '2026-05-16 14:50:16'),
(51, '1778946897.png', '2026-05-16 14:54:57', '2026-05-16 14:54:57'),
(52, '1778950026.png', '2026-05-16 15:47:06', '2026-05-16 15:47:06'),
(53, '1778950099.png', '2026-05-16 15:48:19', '2026-05-16 15:48:19'),
(54, '1778950137.png', '2026-05-16 15:48:57', '2026-05-16 15:48:57'),
(55, '1779194248.png', '2026-05-19 11:37:28', '2026-05-19 11:37:28'),
(56, '1779194256.png', '2026-05-19 11:37:36', '2026-05-19 11:37:36'),
(57, '1779194257.png', '2026-05-19 11:37:37', '2026-05-19 11:37:37'),
(58, '1779281494.png', '2026-05-20 11:51:34', '2026-05-20 11:51:34'),
(59, '1779314772.png', '2026-05-20 21:06:12', '2026-05-20 21:06:12');

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `city` varchar(255) DEFAULT NULL,
  `state` varchar(255) DEFAULT NULL,
  `zipcode` varchar(255) DEFAULT NULL,
  `role` enum('client','admin') NOT NULL DEFAULT 'client',
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `phone`, `address`, `city`, `state`, `zipcode`, `role`, `email_verified_at`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'admin', 'admin@example.com', '$2y$12$dvXWVID/knuQrOZ9yaI16uPZhVAFi7oAhXiMcY4atTiw/YOoCGug6', NULL, NULL, NULL, NULL, NULL, 'admin', NULL, NULL, '2026-05-13 14:52:58', '2026-05-13 14:52:58'),
(2, 'seif dridi', 'seif@example.com', '$2y$12$7bZT9IIZGdbHwfltHTECPO/BEyUezLgc3id1hFuVAGwh/yCNxK4c.', '28000000', 'manzel bourguiba', 'bizerte', 'bizerte', '7000', 'client', NULL, NULL, '2026-05-13 14:54:23', '2026-05-20 11:48:24'),
(3, 'hamdi', 'hamdi@exemple.com', '$2y$12$OxcBv4vYNc6k2YdoSV9as.9Dz0QoDuOqMSey1OofM0oAIxvwAiIfO', NULL, NULL, NULL, NULL, NULL, 'client', NULL, NULL, '2026-05-18 12:52:08', '2026-05-18 12:52:08'),
(4, 'ahmed', 'ahmed@example.com', '$2y$12$MIw7KH.UuAVhATXcPHRm3eszLR5knwrXVg/r/MPJ5Ef99tsX5zOG6', '222222', 'el jadida', 'bizerte', 'bizerte', '7000', 'client', NULL, NULL, '2026-05-20 21:01:58', '2026-05-20 21:04:57');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Index pour la table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Index pour la table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Index pour la table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Index pour la table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `menu`
--
ALTER TABLE `menu`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `messages_user_id_foreign` (`user_id`);

--
-- Index pour la table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Index pour la table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Index pour la table `reservations`
--
ALTER TABLE `reservations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reservations_user_id_foreign` (`user_id`);

--
-- Index pour la table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Index pour la table `temp_images`
--
ALTER TABLE `temp_images`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `menu`
--
ALTER TABLE `menu`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- AUTO_INCREMENT pour la table `messages`
--
ALTER TABLE `messages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT pour la table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT pour la table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=69;

--
-- AUTO_INCREMENT pour la table `reservations`
--
ALTER TABLE `reservations`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT pour la table `temp_images`
--
ALTER TABLE `temp_images`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=60;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `messages`
--
ALTER TABLE `messages`
  ADD CONSTRAINT `messages_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `reservations`
--
ALTER TABLE `reservations`
  ADD CONSTRAINT `reservations_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
