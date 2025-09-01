## Installation

1. **Install the dependencies:**
    ```sh
    npm install
    ```

2. **Set up the MySQL database:**

    - Log in to your MySQL server and create a new database:
        ```sql
        CREATE DATABASE gradious;
        ```

    - Switch to the `gradious` database:
        ```sql
        USE gradious;
        ```

    - Create the `payments` table with the following structure:
        ```sql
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
        ```
    - Create the `users` table with the following structure:
     ```sql
    CREATE TABLE users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL
    );
     ```

    - create the `admin` table with the following structure:
    ```sql 
    CREATE TABLE admin (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL
    );
    ```
     - it is maditory to insert one admin in the admin table for handling.
          it is maditory to use @admin.com for the admin.
        ``` sql
        insert into admin (email , password) value ( 'mainadmin@admin.com' , 'admin');
        ```

4. **Configure the database connection:**

    - Update the `.env` with your MySQL credentials:

## Running the API

1. **Start the server:**
    ```sh
    node app.js
    ```

2. **The server will run on `http://localhost:3000`. You can test the API using Postman or thunderclient.**

