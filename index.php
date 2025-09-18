<?php
// حمل ملفات PHPMailer واستخدام الفئات (classes)
require 'vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP;

// تأكد من أن الطلب تم بطريقة POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = strip_tags(trim($_POST["name"]));
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $subject = strip_tags(trim($_POST["subject"]));
    $message = trim($_POST["message"]);

    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        http_response_code(400);
        echo "Please complete the form and try again.";
        exit;
    }

    $mail = new PHPMailer(true);

    try {
        // إعدادات السيرفر
        $mail->CharSet = 'UTF-8';                                   // إضافة هذا السطر لتمكين اللغة العربية
        $mail->isSMTP();                                            // استخدم بروتوكول SMTP
        $mail->Host       = 'smtp.gmail.com';                       // سيرفر SMTP الخاص بـ Gmail
        $mail->SMTPAuth   = true;                                   // تفعيل المصادقة
        $mail->Username   = 'learnix37@gmail.com';                // اسم المستخدم الخاص ببريد Gmail
        $mail->Password   = 'bqqp gncn amhv sict';                  // كلمة مرور التطبيق (App Password)
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;         // استخدم التشفير STARTTLS
        $mail->Port       = 587;                                    // البورت المستخدم

        // المستلمون
        $mail->setFrom($email, $name);
        $mail->addAddress('mennaala407@gmail.com');                 // أضف عنوان البريد المستلم

        // المحتوى
        $mail->isHTML(false);                                       // محتوى الرسالة نص عادي
        $mail->Subject = "New contact from $name: $subject";
        $mail->Body    = "Name: $name\nEmail: $email\n\nMessage:\n$message";

        $mail->send();
        http_response_code(200);
        echo "Thank You! Your message has been sent.";
    } catch (Exception $e) {
        http_response_code(500);
        echo "Oops! Something went wrong and we couldn't send your message. Mailer Error: {$mail->ErrorInfo}";
    }

} else {
    // لو حد حاول يوصل للملف ده مباشرةً
    http_response_code(403);
    echo "There was a problem with your submission, please try again.";
}
?>
