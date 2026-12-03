CREATE DATABASE IF NOT EXISTS college CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE college;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fio VARCHAR(150) NOT NULL,
  email VARCHAR(100) NOT NULL,
  grp VARCHAR(20) NOT NULL DEFAULT '',
  login VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','staff','admin') NOT NULL DEFAULT 'student',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS certificate_types (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  purpose VARCHAR(200) NOT NULL,
  days INT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  type_id INT NOT NULL,
  copies INT NOT NULL,
  purpose VARCHAR(255) NOT NULL,
  method ENUM('В учебной части','В электронном виде') NOT NULL,
  status ENUM('Новая','В обработке','Готова','Выдана','Отклонена','Отменена') NOT NULL DEFAULT 'Новая',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (type_id) REFERENCES certificate_types(id)
);

INSERT INTO certificate_types (name, purpose, days) VALUES
('Справка об обучении', 'Для предоставления по месту требования', 3),
('Справка-вызов', 'Для предоставления на работу по месту работы', 3),
('Справка для военкомата', 'Для постановки на учёт и отсрочки', 5);
