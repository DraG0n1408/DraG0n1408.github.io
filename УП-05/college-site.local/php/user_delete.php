<?php
require 'db.php';
$u = need_admin($pdo);
$id = (int)(input()['id'] ?? 0);
if ($id === (int)$u['id']) out(['error' => 'Нельзя удалить себя']);
$pdo->prepare('DELETE FROM orders WHERE user_id = ?')->execute([$id]);
$pdo->prepare('DELETE FROM users WHERE id = ?')->execute([$id]);
out(['ok' => true]);
