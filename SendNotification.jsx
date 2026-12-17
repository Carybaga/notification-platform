import React, { useState } from "react";

export default function SendNotification() {
  const [channel, setChannel] = useState("EMAIL");
  const [recipient, setRecipient] = useState("");
  const [template, setTemplate] = useState("order_confirmed");
  const [payload, setPayload] = useState('{"name": "Ivan"}');
  const [result, setResult] = useState(null);

  const handleSend = (e) => {
    e.preventDefault();
    setResult({ status: "QUEUED", id: "mock-123" });
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Send Notification</h1>
      <form onSubmit={handleSend}>
        <div>
          <label>Channel: </label>
          <select value={channel} onChange={(e) => setChannel(e.target.value)}>
            <option>EMAIL</option>
            <option>SMS</option>
            <option>PUSH</option>
          </select>
        </div>
        <div>
          <label>Recipient: </label>
          <input
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="email or phone"
          />
        </div>
        <div>
          <label>Template: </label>
          <input value={template} onChange={(e) => setTemplate(e.target.value)} />
        </div>
        <div>
          <label>Payload (JSON): </label>
          <textarea
            value={payload}
            onChange={(e) => setPayload(e.target.value)}
            rows={3}
          />
        </div>
        <button type="submit">Send</button>
      </form>

      {result && (
        <div style={{ marginTop: 16 }}>
          <p>Status: {result.status}</p>
          <p>ID: {result.id}</p>
        </div>
      )}
    </div>
  );
}
