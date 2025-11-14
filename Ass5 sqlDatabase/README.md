# Ass5 (SQL) - Node.js + MySQL: Save Registration Data

This mini app stores Event Registration data (Name, Email, Mobile) into MySQL using Node.js (Express + mysql2).

## Files

- `server.js` — Express server, ensures DB and `registrations` table exist, exposes API
- `public/index.html` — Simple form that saves to DB
- `public/view.html` — View all saved registrations
- `package.json` — Scripts + dependencies
- `.env.example` — Copy to `.env` and fill your MySQL connection

## Requirements

- Node.js LTS + npm
- MySQL Server running locally or accessible remotely
  - On Windows, you can use XAMPP or MySQL Installer

## Setup (PowerShell)

1. Go to the folder

```powershell
cd "c:\Users\sgban\Desktop\LP_2\Ass5 sqlDatabase"
```

2. Install dependencies

```powershell
npm install
```

3. Create `.env` from example and edit values

```powershell
Copy-Item .env.example .env
```

Edit `.env` with your MySQL details. Defaults assume local MySQL root user.

4. Start the server (default port 3001)

```powershell
npm start
```

Then open:

- Form: http://localhost:3001/
- View data: http://localhost:3001/view.html
- Health: http://localhost:3001/api/health

## API

- POST `/api/register` — JSON body `{ name, email, mobile }`, returns `{ ok:true, id }`
- GET `/api/registrations` — returns `{ ok:true, registrations: [...] }`

## Notes

- On first run, the app will create the database (`ass5_sql_db`) and the `registrations` table if not present.
- Duplicate email inserts are blocked; you’ll get a validation error.
- Adjust port via `PORT` in `.env` if needed.
