<?php
// public/api/add_book.php

header('Content-Type: application/json');
$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['title'])) {
    echo json_encode(['success' => false, 'error' => 'Ma\'lumot yetishmayapti']);
    exit;
}

// Kitoblarni saqlash (JSON fayl – oson)
$booksFile = '../src/data/books.json';
$books = file_exists($booksFile) ? json_decode(file_get_contents($booksFile), true) : [];

$data['id'] = count($books) + 1;
$data['downloads'] = 0;
$books[] = $data;

file_put_contents($booksFile, json_encode($books, JSON_PRETTY | JSON_UNESCAPED_UNICODE));

echo json_encode(['success' => true, 'message' => 'Kitob qo‘shildi!']);
?>
