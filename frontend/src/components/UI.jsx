import React from 'react';

export function Heading({ title, description, children }) {
  return <div className="page-heading"><div><h1>{title}</h1><p>{description}</p></div>{children}</div>;
}

export function Status({ value }) {
  const labels = { PENDING: 'Pending', QUEUED: 'Queued', SENT: 'Sent', FAILED: 'Failed', DLQ: 'DLQ', DUPLICATE: 'Duplicate', ACTIVE: 'Active', INACTIVE: 'Inactive' };
  return <span className={'status ' + (value || '').toLowerCase()}><span className="status-dot" />{labels[value] || value || 'Unknown'}</span>;
}

export function Channel({ value }) {
  const icons = { EMAIL: '✉', SMS: '▤', PUSH: '◉' };
  return <span className="channel"><span className={'channel-icon ' + value.toLowerCase()}>{icons[value]}</span>{value === 'EMAIL' ? 'Email' : value === 'PUSH' ? 'Push' : 'SMS'}</span>;
}

export function Notice({ error, loading }) {
  if (loading) return <div className="notice">Loading…</div>;
  if (error) return <div className="notice error" role="alert">{error}</div>;
  return null;
}

export function LogTable({ rows, empty = 'No notifications yet.' }) {
  return <div className="table-scroll"><table><thead><tr><th>Recipient</th><th>Channel</th><th>Template</th><th>Status</th><th>Created</th></tr></thead><tbody>
    {rows.length ? rows.map(row => <tr key={row.id}>
      <td><div className="recipient" title={row.recipient || row.id}>{row.recipient || '—'}</div><small>#{row.id.slice(0, 8)}</small></td>
      <td><Channel value={row.channel} /></td><td><span className="code-label">{row.template_code || '—'}</span></td><td><Status value={row.status} /></td>
      <td className="date">{row.created_at ? new Date(row.created_at + (row.created_at.endsWith('Z') || /[+-]\d\d:\d\d$/.test(row.created_at) ? '' : 'Z')).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : '—'}</td>
    </tr>) : <tr><td colSpan={5} className="empty">{empty}</td></tr>}
  </tbody></table></div>;
}
