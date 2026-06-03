import { useState, useEffect } from "react";

const API = "http://localhost:5000/api";

export default function App() {
  const [message, setMessage] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [msgRes, usersRes] = await Promise.all([
          fetch(`${API}/message`),
          fetch(`${API}/users`),
        ]);
        const msgData = await msgRes.json();
        const usersData = await usersRes.json();
        setMessage(msgData);
        setUsers(usersData);
      } catch (err) {
        setError("Failed to connect to backend. Is the server running?");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>React + Node.js</h1>

      <div style={{ ...styles.card, borderLeft: `4px solid ${error ? "#ef4444" : "#22c55e"}` }}>
        <p style={styles.label}>Backend Status</p>
        {loading ? (
          <p style={styles.muted}>Connecting...</p>
        ) : error ? (
          <p style={{ color: "#ef4444" }}>{error}</p>
        ) : (
          <>
            <p style={{ color: "#22c55e", fontWeight: 600 }}>✓ {message.status}</p>
            <p style={styles.muted}>{message.message}</p>
          </>
        )}
      </div>

      {!loading && !error && (
        <div style={styles.card}>
          <p style={styles.label}>Users from API</p>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td style={styles.td}>{u.id}</td>
                  <td style={styles.td}>{u.name}</td>
                  <td style={styles.td}>
                    <span style={styles.badge}>{u.role}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: 600, margin: "40px auto", padding: "0 20px", fontFamily: "Georgia, serif" },
  title: { fontSize: 28, marginBottom: 24, color: "#1e293b" },
  card: { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: 20, marginBottom: 16 },
  label: { fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "#94a3b8", marginBottom: 8 },
  muted: { color: "#64748b", margin: "4px 0" },
  table: { width: "100%", borderCollapse: "collapse", marginTop: 8 },
  th: { textAlign: "left", padding: "8px 12px", background: "#e2e8f0", fontSize: 13, color: "#475569" },
  td: { padding: "10px 12px", borderBottom: "1px solid #e2e8f0", fontSize: 14, color: "#334155" },
  badge: { background: "#dbeafe", color: "#1d4ed8", padding: "2px 8px", borderRadius: 12, fontSize: 12 },
};
