<?php
require 'db.php';
$u = need_login($pdo);
if ($u['role'] !== 'student') out(['error' => 'Заказывать справки могут только студенты'], 403);
$d = input();
$type = (int)($d['type_id'] ?? 0); $copies = (int)($d['copies'] ?? 0);
$purpose = trim($d['purpose'] ?? ''); $method = $d['method'] ?? '';
if ($copies < 1 || $copies > 10) out(['error' => 'Количество должно быть от 1 до 10']);
if (!$purpose) out(['error' => 'Укажите цель получения']);
if (!in_array($method, ['В учебной части', 'В электронном виде'])) out(['error' => 'Выберите способ получения']);
$s = $pdo->prepare('SELECT id FROM certificate_types WHERE id = ?');
$s->execute([$type]);
if (!$s->fetch()) out(['error' => 'Неизвестный вид справки']);
$s = $pdo->prepare('INSERT INTO orders (user_id, type_id, copies, purpose, method) VALUES (?, ?, ?, ?, ?)');
$s->execute([$u['id'], $type, $copies, $purpose, $method]);
out(['ok' => true, 'id' => $pdo->lastInsertId()]);
