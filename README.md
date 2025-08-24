# Sulong Cockpit Actions Endpoint (Vercel-ready)

Minimal Next.js (App Router) project exposing **POST /api/export** which returns a CSV file of trades.

## Deploy (Vercel)
1. Create a new GitHub repo and push these files.
2. Import the repo in Vercel → Deploy.
3. Your endpoint will be: `https://<project>.vercel.app/api/export`

## Test locally
```bash
npm install
npm run dev
# POST to http://localhost:3000/api/export
```

## Example Request Body
```json
{
  "trades": [
    {"time":"2025-08-24 09:00","side":"BUY","price":100.5,"riskPct":1,"result":"WIN","pnl":1},
    {"time":"2025-08-24 09:10","side":"SELL","price":101.2,"riskPct":1,"result":"LOSS","pnl":-1}
  ]
}
```

## Response
- Content-Type: text/csv
- Attachment: trades.csv
