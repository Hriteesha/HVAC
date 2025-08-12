// Dashboard.jsx
import React from "react";
import { useParams } from "react-router-dom";
import HomeDashboard from "./HomeDashboard.jsx";

export default function Dashboard() {
  const { userId } = useParams();

  if (!userId) return <div className="text-red-600 p-4">User ID is required to load dashboard data</div>;

  return <HomeDashboard userId={userId} />;
}
