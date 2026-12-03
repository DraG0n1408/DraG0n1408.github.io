<?php
require 'db.php';
$d = input();
$fio = trim($d['fio'] ?? ''); $email = trim($d['email'] ?? ''); $grp = trim($d['grp'] ?? '');
$login = trim($d['login'] ?? ''); $pass = $d['pass'] ?? '';
if (!$fio || !$email || !$grp || !$login || !$pass) out(['error' => 'Заполните все поля']);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) out(['error' => 'Некорректный адрес почты']);
if (strlen($pass) < 6) out(['error' => 'Пароль должен быть не короче 6 символов']);
$s = $pdo->prepare('SELECT id FROM users WHERE login = ?');
$s->execute([$login]);
if ($s->fetch()) out(['error' => 'Такой логин уже занят']);
$s = $pdo->prepare('INSERT INTO users (fio, email, grp, login, password) VALUES (?, ?, ?, ?, ?)');
$s->execute([$fio, $email, $grp, $login, password_hash($pass, PASSWORD_DEFAULT)]);
out(['ok' => true]);
