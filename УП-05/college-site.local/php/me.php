<?php
require 'db.php';
out(['user' => current_user($pdo)]);
