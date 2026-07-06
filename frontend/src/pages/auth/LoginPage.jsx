import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormInput from "../../components/common/FormInput.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("member");
    const navigate = useNavigate();
    const { login } = useAuth();

    const onSubmit = async (e) => {
        e.preventDefault();
        await login({ email, password });
        navigate("/dashboard", { replace: true });
    };

    return (
        <div className="mx-auto grid max-w-4xl grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            <div className="relative hidden overflow-hidden rounded-xl md:block">
                <img
                    src="https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1200&auto=format&fit=crop"
                    alt="gym"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/50 to-rose-500/40" />
            </div>
            <div>
                <h2 className="mb-2 bg-gradient-to-r from-violet-600 to-rose-500 bg-clip-text text-2xl font-extrabold text-transparent">Welcome back</h2>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">Sign in to manage your fitness journey.</p>
                <form onSubmit={onSubmit} className="grid gap-3">
                    <FormInput label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <FormInput label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    <label className="grid gap-1 text-sm">
                        <span className="text-gray-600 dark:text-gray-300">Role</span>
                        <select className="rounded-md border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900" value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="admin">Admin</option>
                            <option value="trainer">Trainer</option>
                            <option value="member">Member</option>
                        </select>
                    </label>
                    <button type="submit" className="rounded-md bg-gradient-to-r from-violet-600 to-rose-500 px-4 py-2 font-medium text-white shadow hover:opacity-90">Login</button>
                </form>
            </div>
        </div>
    );
}


