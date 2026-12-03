<?php
require 'db.php';
$u = need_login($pdo);
$sql = "SELECT o.id, o.copies, o.purpose, o.method, o.status, DATE_FORMAT(o.created_at, '%d.%m.%Y') AS date,
        t.name AS type, us.fio, us.grp
        FROM orders o JOIN users us ON us.id = o.user_id JOIN certificate_types t ON t.id = o.type_id";
if ($u['role'] === 'student') {
    $s = $pdo->prepare($sql . ' WHERE o.user_id = ? ORDER BY o.id DESC');
    $s->execute([$u['id']]);
} else {
    $s = $pdo->query($sql . ' ORDER BY o.id DESC');
}
out(['orders' => $s->fetchAll()]);
