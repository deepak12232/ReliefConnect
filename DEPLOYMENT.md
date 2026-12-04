# ResQNet Deployment

## Frontend

- Root directory: `resqnet-client`
- Platform: Vercel
- Build command: `npm run build`
- Output directory: `dist`
- Required env var:
  - `VITE_API_URL` = Render backend URL

## Backend

- Root directory: `resqnet-api`
- Platform: Render
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/health`

## Required backend env vars

- `MONGO_URI`
- Optional fallback if `MONGO_URI` has special-character issues:
  - `MONGO_USERNAME`
  - `MONGO_PASSWORD`
  - `MONGO_CLUSTER`
  - `MONGO_DB_NAME`
- `JWT_SECRET`
- `FRONTEND_URL`
- `PORT`
- `NODEMAILER_USER`
- `NODEMAILER_PASS`
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`

## Notes

- Set `FRONTEND_URL` to your Vercel domain, for example `https://your-app.vercel.app`.
- Set `VITE_API_URL` to your Render backend URL, for example `https://your-api.onrender.com`.
- If MongoDB auth keeps failing, paste the Atlas host in `MONGO_CLUSTER` and the raw username/password in the optional vars instead of one combined URI.
- The frontend uses `VITE_API_URL` for API calls and Socket.IO connections.
