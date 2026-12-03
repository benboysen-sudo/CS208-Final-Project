-- Creates the table that stores customer comments.
-- Run this once after the database is installed (see the README Setup section).

CREATE DATABASE IF NOT EXISTS cs208demo;

USE cs208demo;

CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    message VARCHAR(500) NOT NULL,
    -- Filled in by the database when the row is inserted, so the browser can
    -- never choose or fake the time a comment was posted.
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
