<?php
require 'db.php';
$u = need_login($pdo);
$d = input();
$fio = trim($d['fio'] ?? ''); $email = trim($d['email'] ?? ''); $newpass = $d['newpass'] ?? '';
$grp = $u['role'] === 'student' ? trim($d['grp'] ?? '') : $u['grp'];
if (!$fio || !filter_var($email, FILTER_VALIDATE_EMAIL)) out(['error' => 'Проверьте ФИО и почту']);
if ($newpass && strlen($newpass) < 6) out(['error' => 'Новый пароль слишком короткий']);
$pdo->prepare('UPDATE users SET fio = ?, email = ?, grp = ? WHERE id = ?')->execute([$fio, $email, $grp, $u['id']]);
if ($newpass) $pdo->prepare('UPDATE users SET password = ? WHERE id = ?')->execute([password_hash($newpass, PASSWORD_DEFAULT), $u['id']]);
out(['ok' => true]);
