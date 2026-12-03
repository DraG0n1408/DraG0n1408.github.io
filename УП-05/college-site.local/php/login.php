<?php
require 'db.php';
$d = input();
$s = $pdo->prepare('SELECT id, password FROM users WHERE login = ?');
$s->execute([trim($d['login'] ?? '')]);
$u = $s->fetch();
if (!$u || !password_verify($d['pass'] ?? '', $u['password'])) out(['error' => 'Неверный логин или пароль']);
session_regenerate_id(true);
$_SESSION['uid'] = $u['id'];
out(['ok' => true]);
