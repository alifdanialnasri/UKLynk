<?php
require_once 'config/db.php';

if (!isLoggedIn() || !isset($_GET['id'])) {
    header("Location: login.php");
    exit();
}

$id = (int)$_GET['id'];
$user_id = $_SESSION['user_id'];

// Verify ownership
$stmt = $pdo->prepare("SELECT image_path FROM products WHERE id = ? AND user_id = ?");
$stmt->execute([$id, $user_id]);
$product = $stmt->fetch();

if ($product) {
    // Delete image file
    if ($product['image_path'] && file_exists($product['image_path'])) {
        unlink($product['image_path']);
    }
    
    // Delete product record
    $stmt = $pdo->prepare("DELETE FROM products WHERE id = ?");
    $stmt->execute([$id]);
}

header("Location: dashboard.php?msg=deleted");
exit();
?>
