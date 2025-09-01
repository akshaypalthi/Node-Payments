CREATE DATABASE gradious;

USE gradious;

CREATE TABLE payments (
            ID INT PRIMARY KEY AUTO_INCREMENT,
            customer_id INT,
            amount INT,
            payment_date DATE,
            payment_method VARCHAR(30),
            status VARCHAR(30),
            invoice_number INT,
            transaction_id VARCHAR(30),
            card_type VARCHAR(30),
            card_number INT
);

INSERT INTO payments (customer_id, amount, payment_date, payment_method, status, invoice_number, transaction_id, card_type, card_number)
VALUES
(1, 100.00, '2024-01-15', 'Credit Card', 'Completed', 'INV1001', 'TXN1001', 'Visa', '41111'),
(2, 250.50, '2024-02-20', 'PayPal', 'Pending', 'INV1002', 'TXN1002',Null , Null); 

CREATE TABLE users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL
);

CREATE TABLE admin (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL
);

INSERT INTO admin (email , password) VALUE ( 'mainadmin@admin.com' , 'admin');