import React, { useEffect, useState } from "react";
import API from "../services/api";

const Dashboard = () => {
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await API.get("/api/logs");
        setLogs(res.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load logs"
        );
      }
    };

    fetchLogs();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>User</th>
            <th>IP</th>
            <th>Risk Score</th>
            <th>Decision</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log._id}>
              <td>{log.userId}</td>
              <td>{log.ipAddress}</td>
              <td>{log.riskScore}</td>
              <td>{log.decision}</td>
              <td>{new Date(log.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;