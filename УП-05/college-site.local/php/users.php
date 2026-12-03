<?php
require 'db.php';
need_admin($pdo);
out(['users' => $pdo->query('SELECT id, fio, login, grp, role FROM users ORDER BY id')->fetchAll()]);
