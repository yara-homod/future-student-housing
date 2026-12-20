<?php
session_start();
require_once 'db.php'; // استدعاء ملف الاتصال بقاعدة البيانات

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $fullname = trim($_POST['fullname']);
    $email    = trim($_POST['email']);
    $password = trim($_POST['password']);

    if (!empty($fullname) && !empty($email) && !empty($password)) {
        // التحقق مما إذا كان البريد الإلكتروني مسجلاً مسبقاً
        $checkStmt = $pdo->prepare("SELECT id FROM users WHERE email = :email");
        $checkStmt->execute(['email' => $email]);

        if ($checkStmt->rowCount() > 0) {
            echo "<script>alert('This email is already registered. Please use another email or sign in.'); window.location.href='register.php';</script>";
        } else {
            // تشفير كلمة المرور لحمايتها بشكل آمن
            $hashedPassword = password_hash($password, PASSWORD_BCRYPT);

            // إدخال البيانات الجديدة في جدول users في قاعدة البيانات
            $insertStmt = $pdo->prepare("INSERT INTO users (full_name, email, password) VALUES (:fullname, :email, :password)");
            
            if ($insertStmt->execute(['fullname' => $fullname, 'email' => $email, 'password' => $hashedPassword])) {
                // التوجيه الناجح لصفحة تسجيل الدخول بعد إنشاء الحساب
                echo "<script>alert('Account created successfully! Please sign in.'); window.location.href='login.php';</script>";
                exit();
            } else {
                echo "<script>alert('Error registering user. Please try again.'); window.location.href='register.php';</script>";
            }
        }
    } else {
        echo "<script>alert('Please fill in all required fields.'); window.location.href='register.php';</script>";
    }
}
?>