<?php
header('Content-Type: text/plain');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $userMessage = trim($_POST['message'] ?? '');

    if (empty($userMessage)) {
        echo "Please say something.";
        exit;
    }

    $apiKey = 'your_cohere_api_key_here'; // Replace with your actual Cohere API key
    $data = [
        'model' => 'command',
        'prompt' => $userMessage,
        'max_tokens' => 100,
        'temperature' => 0.7
    ];

    $ch = curl_init('https://api.cohere.ai/v1/generate');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
        'Cohere-Version: 2022-12-06'
    ]);

    $response = curl_exec($ch);
    curl_close($ch);

    $resData = json_decode($response, true);

    if (!empty($resData['generations'][0]['text'])) {
        echo trim($resData['generations'][0]['text']);
    } else {
        echo "Hmm, I didn't get that. Try again?";
    }
}
