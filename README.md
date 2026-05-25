# Ankit Portfolio Project

A structured portfolio project with a separated frontend and backend.

## Folder Layout

- `frontend/` - the portfolio site
- `frontend/css/` - styles for the site
- `frontend/js/` - client-side scripts
- `backend/` - Express API and server files
- `backend/routes/` - API route modules

## Run It

1. Install Node.js dependencies from the project root:

   ```bash
   npm install
   ```

2. Create `backend/.env` from `backend/.env.example` if you want a custom port.

3. Start the backend server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

## Notes

- The frontend is split into `index.html`, `css/styles.css`, and `js/script.js`.
- The contact API currently returns a JSON acknowledgement; wire it to email or storage later if needed.
