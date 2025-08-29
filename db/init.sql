CREATE DATABASE IF NOT EXISTS mydb;
CREATE TABLE IF NOT EXISTS mydb.counters (
  id INT PRIMARY KEY,
  count INT NOT NULL
);
INSERT INTO mydb.counters (id, count) VALUES (1, 0)
  ON DUPLICATE KEY UPDATE count = count;
