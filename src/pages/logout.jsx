
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("userId");
    localStorage.removeItem("token");
    navigate("/login");
  }, [navigate]);

  return (
    <div style={styles.container}>
      <h2 style={styles.text}>Logging out...</h2>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
  },
  text: {
    fontSize: "1.5rem",
    color: "#333",
  },
};
