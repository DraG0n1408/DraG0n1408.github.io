<?php
require 'db.php';
session_destroy();
out(['ok' => true]);
