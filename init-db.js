require('dotenv').config()

const mysql = require('mysql2/promise')
const bcrypt = require('bcryptjs')

const host = process.env.DB_HOST || 'localhost'
const user = process.env.DB_USER || 'root'
const password = process.env.DB_PASSWORD || ''
const database = process.env.DB_NAME || 'wheelwizz'
const port = Number(process.env.DB_PORT || 3306)

async function init() {
  const connection = await mysql.createConnection({
    host,
    user,
    password,
    port,
    multipleStatements: true
  })

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`)
  await connection.query(`USE \`${database}\`;`)

  await connection.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('passenger','driver') NOT NULL DEFAULT 'passenger',
      name VARCHAR(255)
    );
  `)

  await connection.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      passenger_id INT NOT NULL,
      driver_id INT NULL,
      trip_type VARCHAR(50),
      booking_date DATE,
      booking_time TIME,
      duration VARCHAR(50),
      passenger_name VARCHAR(255),
      passenger_email VARCHAR(255),
      passenger_phone VARCHAR(50),
      driver_quote DECIMAL(10,2) NULL,
      status ENUM('pending','quoted','rejected','accepted','cancelled') DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (passenger_id) REFERENCES users(id),
      FOREIGN KEY (driver_id) REFERENCES users(id)
    );
  `)

  const passwordHash = await bcrypt.hash('password123', 10)

  const [rows] = await connection.query(
    'SELECT email FROM users WHERE email IN (?, ?)',
    ['user@wheelwizz.com', 'driver@wheelwizz.com']
  )

  const existingEmails = new Set(rows.map(row => row.email))

  if (!existingEmails.has('user@wheelwizz.com')) {
    await connection.query(
      'INSERT INTO users (email, password_hash, role, name) VALUES (?, ?, ?, ?)',
      ['user@wheelwizz.com', passwordHash, 'passenger', 'WheelWizz Passenger']
    )
  }

  if (!existingEmails.has('driver@wheelwizz.com')) {
    await connection.query(
      'INSERT INTO users (email, password_hash, role, name) VALUES (?, ?, ?, ?)',
      ['driver@wheelwizz.com', passwordHash, 'driver', 'WheelWizz Driver']
    )
  }

  console.log('Database initialized:', database)
  console.log('Passenger login: user@wheelwizz.com / password123')
  console.log('Driver login: driver@wheelwizz.com / password123')

  await connection.end()
}

init().catch(err => {
  console.error(err)
  process.exit(1)
})