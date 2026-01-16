CREATE DATABASE sonic_mockup;

USE sonic_mockup;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    rol ENUM('admin', 'cliente')
);

INSERT INTO usuarios (nombre, email, password, rol) VALUES
('Administrador', 'admin@sonicburger.com', MD5('admin123'), 'admin'),
('Cliente Demo', 'cliente@correo.com', MD5('cliente123'), 'cliente');