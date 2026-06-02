<?php
require_once '../config/db.php';

if (!isAdmin()) {
    header("Location: login.php");
    exit();
}

if (isset($_GET['id'])) {
    $id = (int)$_GET['id'];
    
    // First, delete all images associated with this user's products
    $stmt = $pdo->prepare("SELECT image_path FROM products WHERE user_id = ?");
    $stmt->execute([$id]);
    $products = $stmt->fetchAll();
    
    foreach ($products as $p) {
        if ($p['image_path'] && file_exists('../' . $p['image_path'])) {
            unlink('../' . $p['image_path']);
        }
    }
    
    // Delete user (cascade will handle products if foreign keys are set correctly)
    $stmt = $pdo->prepare("DELETE FROM users WHERE id = ?");
    $stmt->execute([$id]);
}

header("Location: users.php?msg=deleted");
exit();
?>
