export default function Page() {
  return (
    <main>
      <h1>Sulong Cockpit Actions Endpoint</h1>
      <p>POST JSON to <code>/api/export</code> to receive a CSV file of trades.</p>
      <pre>{`POST /api/export
Content-Type: application/json
{
  "trades": [
    {"time":"2025-08-24 09:00","side":"BUY","price":100.5,"riskPct":1,"result":"WIN","pnl":1}
  ]
}`}</pre>
    </main>
  );
}
