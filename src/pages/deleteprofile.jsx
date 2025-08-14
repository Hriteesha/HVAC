import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios"; 

export default function DeleteProfile() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete your profile?")) return;
    setLoading(true);
    try {
      await api.delete(`/profile/delete/${userId}`);
      localStorage.clear();
      navigate("/signup");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Delete Profile</h2>
        <p style={styles.warning}>
          This action is <strong>permanent</strong>. All your data will be lost.
        </p>
        {error && <p style={styles.error}>{error}</p>}
        <button style={styles.button} onClick={handleDelete} disabled={loading}>
          {loading ? "Deleting..." : "Delete My Profile"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #f8d7da, #f5c6cb)",
  },
  card: {
    background: "#fff",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "350px",
  },
  title: {
    marginBottom: "1rem",
    color: "#721c24",
  },
  warning: {
    color: "#721c24",
    marginBottom: "1rem",
  },
  error: {
    color: "red",
    fontSize: "0.9rem",
  },
  button: {
    background: "#dc3545",
    color: "#fff",
    padding: "0.7rem 1.5rem",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1rem",
  },
};
