import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const stored = localStorage.getItem("auth:user");
		if (stored) {
			setUser(JSON.parse(stored));
		}
		setLoading(false);
	}, []);

	const login = async ({ email, password }) => {
		const { data } = await api.post("/auth/login", { email, password });
		const authed = { id: data.id, name: data.name, role: data.role, token: data.token };
		setUser(authed);
		localStorage.setItem("auth:user", JSON.stringify(authed));
		return authed;
	};

	const logout = () => {
		setUser(null);
		localStorage.removeItem("auth:user");
	};

	const value = useMemo(() => ({ user, loading, login, logout }), [user, loading]);
	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	return useContext(AuthContext);
}


