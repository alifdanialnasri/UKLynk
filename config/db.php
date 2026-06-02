<?php
// config/db.php
// Database Configuration

$host = 'localhost';
$db_name = 'campus_marketplace';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db_name;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);
} catch (PDOException $e) {
    // In production, log error and show friendly message
    die("Connection failed: " . $e->getMessage());
}

// Session start for authentication
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Helper function to escape output
function e($text) {
    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}

// Helper function to check if logged in
function isLoggedIn() {
    return isset($_SESSION['user_id']);
}

// Helper function to check if admin
function isAdmin() {
    return isset($_SESSION['admin_id']);
}
?>
