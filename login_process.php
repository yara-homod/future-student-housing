<?php
session_start();
require_once 'db.php'; // استدعاء ملف الاتصال بقاعدة البيانات الذي أنشأتيه

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email    = trim($_POST['email']);
    $password = trim($_POST['password']);

    if (!empty($email) && !empty($password)) {
        // البحث عن المستخدم في جدول users عبر البريد الإلكتروني
        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        // التحقق من وجود المستخدم وصحة كلمة المرور المشفرة
        if ($user && password_verify($password, $user['password'])) {
            // حفظ بيانات المستخدم في الجلسة (Session)
            $_SESSION['user_id']   = $user['id'];
            $_SESSION['user_name'] = $user['full_name'];

            // التوجيه الناجح إلى لوحة التحكم
            header("Location: dashboard.html");
            exit();
        } else {
            echo "<script>alert('Invalid email or password. Please try again.'); window.location.href='login.php';</script>";
        }
    } else {
        echo "<script>alert('Please fill in all fields.'); window.location.href='login.php';</script>";
    }
}
?>