# WheelWizz Taxi Booking

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set MySQL connection environment variables if needed:
   - `DB_HOST` (default: `localhost`)
   - `DB_USER` (default: `root`)
   - `DB_PASS` (default: empty)
   - `DB_NAME` (default: `wheelwizz`)

3. Initialize the database:
   ```bash
   npm run init-db
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. Open in browser:
   - Passenger: `http://localhost:3000/`
   - Login page: `http://localhost:3000/login.html`
   - Driver portal: `http://localhost:3000/driver.html`

## Test accounts

- Passenger: `user@wheelwizz.com` / `password123`
- Driver: `driver@wheelwizz.com` / `password123`

## How it works

- Passenger selects date/time and is redirected to login if not authenticated.
- Booking is saved to MySQL and visible to drivers.
- Drivers can quote or reject the request.
- Passenger can accept/reject the quote.
- Contact details are shown after mutual acceptance.
