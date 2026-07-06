import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function ProfileMenu() {
	const { user, logout } = useAuth();
	const [open, setOpen] = useState(false);
	const ref = useRef(null);

	useEffect(() => {
		const onDoc = (e) => {
			if (!ref.current) return;
			if (!ref.current.contains(e.target)) setOpen(false);
		};
		document.addEventListener("mousedown", onDoc);
		return () => document.removeEventListener("mousedown", onDoc);
	}, []);

	const initials = user?.name?.[0]?.toUpperCase?.() || "U";

	return (
		<div className="relative" ref={ref}>
			<button onClick={() => setOpen((v) => !v)} className="flex items-center gap-2 rounded-full border border-violet-200 bg-white px-2 py-1 text-sm shadow-sm hover:bg-violet-50 dark:border-violet-900/40 dark:bg-gray-900 dark:hover:bg-gray-800">
				<span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-rose-500 text-xs font-bold text-white">
					{initials}
				</span>
				<span className="hidden text-gray-700 dark:text-gray-200 md:inline">{user?.name}</span>
			</button>
			{open ? (
				<div className="absolute right-0 mt-2 w-48 overflow-hidden rounded-lg border border-gray-100 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900">
					<div className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400">Signed in as {user?.role}</div>
					<Link to="/profile" className="block px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800">View profile</Link>
					<button onClick={logout} className="block w-full px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30">Log out</button>
				</div>
			) : null}
		</div>
	);
}


