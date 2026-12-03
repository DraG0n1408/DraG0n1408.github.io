<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

function out($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

try {
    $pdo = new PDO('mysql:host=MySQL-8.4;dbname=college;charset=utf8mb4', 'root', '', [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);
} catch (Throwable $e) {
    out(['error' => 'Ошибка подключения к БД'], 500);
}

function input() {
    return json_decode(file_get_contents('php://input'), true) ?: [];
}

function current_user($pdo) {
    if (empty($_SESSION['uid'])) return null;
    $s = $pdo->prepare('SELECT id, fio, email, grp, login, role FROM users WHERE id = ?');
    $s->execute([$_SESSION['uid']]);
    return $s->fetch() ?: null;
}

function need_login($pdo) {
    $u = current_user($pdo);
    if (!$u) out(['error' => 'Нужно войти в систему'], 401);
    return $u;
}

function need_admin($pdo) {
    $u = need_login($pdo);
    if ($u['role'] !== 'admin') out(['error' => 'Нет доступа'], 403);
    return $u;
}
