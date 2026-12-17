import React from "react";

export default function Dashboard() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Notification Dashboard</h1>
      <p>KPI cards will be here (mock data).</p>
      <div style={{ display: "flex", gap: 16 }}>
        <div>Sent: 1234</div>
        <div>Failed: 12</div>
        <div>DLQ: 3</div>
      </div>
    </div>
  );
}
