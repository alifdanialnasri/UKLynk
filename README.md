# Campus Student Marketplace

A secure internal university student marketplace developed with PHP, MySQL, and Bootstrap 5.

## Features
- **Student Authentication**: Secure registration and login using university email.
- **Product Listings**: Students can post items with descriptions, prices, and images.
- **Search & Filter**: Browse products by categories or search keywords.
- **Student Dashboard**: Manage own listings (Edit, Delete, Mark as Sold).
- **Admin Panel**: Dedicated administration console for user management and listing moderation.
- **Security**: 
  - Password hashing with `password_hash()`.
  - SQL injection prevention using PDO Prepared Statements.
  - XSS protection via output escaping.
  - Session-based authentication and access control.

## Project Structure
- `/assets`: CSS and Image assets.
- `/config`: Database configuration.
- `/includes`: Reusable UI components (header, footer, navbar).
- `/uploads`: Directory for student-uploaded product images.
- `/admin`: Administration subsystem.
- `index.php`: Marketplace homepage.
- `register.php` / `login.php`: Student authentication.
- `dashboard.php`: Student management area.

## Installation Guide (Rocky Linux / CentOS / Apache)

### 1. Prerequisites
Ensure your server has the following installed:
- Apache HTTP Server
- PHP 8.0+
- MariaDB or MySQL Server
- PHP Extensions: `php-mysqlnd`, `php-pdo`, `php-mbstring`

### 2. Database Setup
1. Log into your MariaDB/MySQL console:
   ```bash
   mysql -u root -p
   ```
2. Create the database and user:
   ```sql
   CREATE DATABASE campus_marketplace;
   CREATE USER 'marketplace_user'@'localhost' IDENTIFIED BY 'secure_password_123';
   GRANT ALL PRIVILEGES ON campus_marketplace.* TO 'marketplace_user'@'localhost';
   FLUSH PRIVILEGES;
   ```
3. Import the schema:
   ```bash
   mysql -u marketplace_user -p campus_marketplace < database.sql
   ```

### 3. Application Deployment
1. Clone or copy the project files to your web root (e.g., `/var/www/html/marketplace`).
2. Configure permissions for the uploads directory:
   ```bash
   chown -R apache:apache /var/www/html/marketplace/uploads
   chmod -R 755 /var/www/html/marketplace/uploads
   ```
3. Update `config/db.php` with your database credentials.

### 4. Default Admin Credentials
- **Username**: `admin`
- **Password**: `admin123`
- *Note: Change this password immediately after the first login via the database or a registration script.*

## Deployment on AI Studio Preview
The current environment is Node.js-based. To view the UI in the preview, a mock Express server has been provided that serves the interface, but full PHP/MySQL functionality requires a dedicated PHP server with MariaDB.
