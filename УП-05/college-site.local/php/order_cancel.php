<?php
require 'db.php';
$u = need_login($pdo);
$d = input();
$s = $pdo->prepare("UPDATE orders SET status = 'Отменена' WHERE id = ? AND user_id = ? AND status = 'Новая'");
$s->execute([(int)($d['id'] ?? 0), $u['id']]);
out(['ok' => true]);
