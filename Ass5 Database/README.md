# Ass5 - Node.js + MongoDB: Save Registration Data

This mini app stores Event Registration data (Name, Email, Mobile) into MongoDB using Node.js, Express, and Mongoose.

## Folder

- `server.js` — Express server + MongoDB connection + API routes
- `models/Registration.js` — Mongoose schema (validates inputs)
- `public/index.html` — Simple registration form that POSTs to the API
- `package.json` — Scripts and dependencies
- `.env.example` — Example environment file (copy to `.env`)

## Requirements

- Node.js (LTS) and npm installed
- MongoDB running locally OR a MongoDB Atlas connection string

## Setup (Windows PowerShell)

1. Go to the project folder:

```powershell
cd "c:\Users\sgban\Desktop\LP_2\Ass5 Database"
```

2. Install dependencies:

```powershell
npm install
```

3. Create a `.env` file and set your MongoDB URI (choose ONE option):

- Local MongoDB:

```
MONGO_URI=mongodb://127.0.0.1:27017/ass5_db
```

- MongoDB Atlas:

```
MONGO_URI=mongodb+srv://<user>:<pass>@<cluster-url>/ass5_db?retryWrites=true&w=majority
```

4. Start the server:

```powershell
npm start
```

Then open this URL in your browser:

```
http://localhost:3000/
```

## API

- POST `/api/register` — Body JSON: `{ "name": "...", "email": "...", "mobile": "..." }`
  - Returns: `{ ok: true, id: "<mongodb-id>" }` on success
  - On validation error: `{ ok: false, errors: ["..."] }`

## Notes

- The model also validates inputs server-side (min name length, email format, 10-digit mobile).
- The form in `public/index.html` is just a demo frontend; you can replace it with your own.
- If MongoDB connection fails, check your `.env` MONGO_URI and that MongoDB is running.
