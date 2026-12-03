<?php
require 'db.php';
$u = need_login($pdo);
if ($u['role'] === 'student') out(['error' => 'Нет доступа'], 403);
$d = input();
$allowed = ['Новая', 'В обработке', 'Готова', 'Выдана', 'Отклонена', 'Отменена'];
if (!in_array($d['status'] ?? '', $allowed)) out(['error' => 'Неверный статус']);
$pdo->prepare('UPDATE orders SET status = ? WHERE id = ?')->execute([$d['status'], (int)($d['id'] ?? 0)]);
out(['ok' => true]);
