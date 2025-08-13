DROP DATABASE IF EXISTS pd_diego_ariza_sierra;
CREATE DATABASE pd_diego_ariza_sierra;
USE pd_diego_ariza_sierra;

-- Clients table
DROP TABLE IF EXISTS clients;
CREATE TABLE clients (
    client_id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    identification VARCHAR(30) NOT NULL UNIQUE,
    address VARCHAR(255) DEFAULT NULL,
    phone VARCHAR(30) DEFAULT NULL,
    email VARCHAR(255) DEFAULT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Transactions table
DROP TABLE IF EXISTS transactions;
CREATE TABLE transactions (
    transaction_id VARCHAR(10) NOT NULL PRIMARY KEY,
    transaction_date_time DATETIME,
    transaction_amount DECIMAL(15 , 2 ),
    transaction_status VARCHAR(20) DEFAULT NULL,
    transaction_type VARCHAR(50),
    client_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id)
        REFERENCES clients (client_id)
        ON DELETE SET NULL ON UPDATE CASCADE
);

-- Invoices table
DROP TABLE IF EXISTS invoices;
CREATE TABLE invoices (
    invoice_id VARCHAR(10) NOT NULL PRIMARY KEY,
    platform VARCHAR(50),
    billing_period VARCHAR(10),
    invoiced_amount DECIMAL(15 , 2 ),
    paid_amount DECIMAL(15 , 2 ) DEFAULT NULL,
    transaction_id VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (transaction_id)
		REFERENCES transactions (transaction_id)
        ON DELETE SET NULL ON UPDATE CASCADE
);


SELECT * FROM clients;
SELECT * FROM transactions;
SELECT * FROM invoices;