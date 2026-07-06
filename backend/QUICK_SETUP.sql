-- Quick setup script - Run this if you haven't run the full SQL script yet
-- Replace 'your_root_password' with your actual MySQL root password

-- Option A: If you want to use root temporarily (just for testing)
-- Keep your .env as:
-- DB_USER=root
-- DB_PASSWORD=your_root_password

-- Option B: Create the user and database (recommended)
-- Run this as MySQL root user:

CREATE DATABASE IF NOT EXISTS gymdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create the user (if it doesn't exist)
CREATE USER IF NOT EXISTS 'gym_admin'@'localhost' IDENTIFIED BY 'StrongAdminPw';

-- Grant privileges
GRANT ALL PRIVILEGES ON gymdb.* TO 'gym_admin'@'localhost';
FLUSH PRIVILEGES;

-- Now run your full SQL script to create tables, procedures, etc.
USE gymdb;

