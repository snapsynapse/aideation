<?php
// Get the current domain dynamically
$domain = str_replace('www.', '', $_SERVER['SERVER_NAME']);
$fromAddress = 'snapsynapse@gmail.com';
$to = 'snapsynapse@gmail.com';
$subject = 'New Contact Message from ' . $domain;

// Honeypot bot check
if (!empty($_POST['address'])) {
    exit('Spam detected.');
}

// Timing honeypot (must take at least 5 seconds to submit)
if (isset($_POST['start_time'])) {
    $startTime = (int) $_POST['start_time'];
    $now = time();
    if (($now - $startTime) < 5) { // 5 seconds minimum
        exit('Spam detected (too fast).');
    }
} else {
    exit('Timing validation failed.');
}

// Validate fields
if (empty($_POST['name']) || empty($_POST['email']) || empty($_POST['message'])) {
    exit('Missing fields.');
}

// Sanitize inputs
$name = htmlspecialchars(strip_tags($_POST['name']));
$email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
$message = htmlspecialchars(strip_tags($_POST['message']));

// Build email body
$body = "You have received a new contact form submission from $domain.\n\n";
$body .= "Name: $name\n";
$body .= "Email: $email\n\n";
$body .= "Message:\n$message\n";

// Email headers
$headers = "From: $fromAddress\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Send mail
if (mail($to, $subject, $body, $headers)) {
    echo '<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Thank You!</title>
        <meta http-equiv="refresh" content="5;url=index.php">
        <style>
            body {
                margin: 0;
                padding: 0;
                height: 100vh;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                font-family: system-ui, sans-serif;
                background: #fefefe;
                color: #2a7a77;
                text-align: center;
            }
            h1 {
                font-size: 2.5em;
                margin-bottom: 0.5em;
            }
            p {
                font-size: 1.2em;
                color: #555;
            }
        </style>
    </head>
    <body>
        <h1>Thank you for reaching out!</h1>
        <p>Redirecting you back shortly...</p>
    </body>
    </html>';
} else {
    echo '<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Message Failed</title>
        <style>
            body {
                margin: 0;
                padding: 0;
                height: 100vh;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                font-family: system-ui, sans-serif;
                background: #fff4f4;
                color: #c0392b;
                text-align: center;
            }
            h1 {
                font-size: 2.5em;
                margin-bottom: 0.5em;
            }
            p {
                font-size: 1.2em;
                color: #888;
            }
        </style>
    </head>
    <body>
        <h1>Oops! Message not sent.</h1>
        <p>Please try again later or email us directly at '.$to.'</p>
    </body>
    </html>';
}
?>