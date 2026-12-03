<?php
require 'db.php';
$u = need_admin($pdo);
$d = input();
$id = (int)($d['id'] ?? 0);
if (!in_array($d['role'] ?? '', ['student', 'staff', 'admin'])) out(['error' => 'Неверная роль']);
if ($id === (int)$u['id']) out(['error' => 'Нельзя изменить свою роль']);
$pdo->prepare('UPDATE users SET role = ? WHERE id = ?')->execute([$d['role'], $id]);
out(['ok' => true]);
