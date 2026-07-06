import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ allow = ["admin", "trainer", "member"] }) {
	const { user, loading } = useAuth();
	if (loading) return null;
	if (!user) return <Navigate to="/login" replace />;
	if (!allow.includes(user.role)) return <Navigate to="/dashboard" replace />;
	return <Outlet />;
}


