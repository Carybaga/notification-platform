import React, { useState } from "react";

export default function Templates() {
  const [templates, setTemplates] = useState([
    { id: 1, channel: "EMAIL", code: "order_confirmed", version: 1, active: true },
    { id: 2, channel: "SMS", code: "otp_code", version: 1, active: true },
  ]);

  const [code, setCode] = useState("");
  const [channel, setChannel] = useState("EMAIL");

  const addTemplate = (e) => {
    e.preventDefault();
    if (!code) return;
    setTemplates([
      ...templates,
      { id: Date.now(), channel, code, version: 1, active: true },
    ]);
    setCode("");
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Templates</h1>

      <form onSubmit={addTemplate} style={{ marginBottom: 16 }}>
        <select value={channel} onChange={(e) => setChannel(e.target.value)}>
          <option>EMAIL</option>
          <option>SMS</option>
          <option>PUSH</option>
        </select>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="template code"
        />
        <button type="submit">Add</button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Channel</th>
            <th>Code</th>
            <th>Version</th>
            <th>Active</th>
          </tr>
        </thead>
        <tbody>
          {templates.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.channel}</td>
              <td>{t.code}</td>
              <td>{t.version}</td>
              <td>{t.active ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
