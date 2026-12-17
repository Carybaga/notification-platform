import React from "react";

export default function Logs() {
  const mockLogs = [
    { id: 1, channel: "EMAIL", status: "SENT" },
    { id: 2, channel: "SMS", status: "FAILED" },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h1>Notification Logs</h1>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Channel</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {mockLogs.map((log) => (
            <tr key={log.id}>
              <td>{log.id}</td>
              <td>{log.channel}</td>
              <td>{log.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
