import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import ProfileMenu from "./ProfileMenu.jsx";

export default function Navbar() {
	const { user } = useAuth();
	return (
		<header className="sticky top-0 z-40 w-full border-b border-transparent bg-white/80 backdrop-blur dark:bg-gray-900/70">
			<div className="h-[2px] w-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-rose-500" />
			<div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
				<Link to="/" className="flex items-center gap-2">
					<div className="h-6 w-6 rounded bg-gradient-to-br from-violet-600 to-rose-500" />
					<span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-sm font-extrabold text-transparent dark:from-white dark:to-gray-300">Gym DBMS</span>
				</Link>
				<nav className="hidden gap-6 md:flex">
					<Link to="/dashboard" className="text-sm text-gray-700 hover:text-violet-700 dark:text-gray-300 dark:hover:text-violet-300">Dashboard</Link>
					<Link to="/reports" className="text-sm text-gray-700 hover:text-violet-700 dark:text-gray-300 dark:hover:text-violet-300">Reports</Link>
				</nav>
				<div className="flex items-center gap-3">
					{user ? (
						<ProfileMenu />
					) : (
						<>
							<Link to="/login" className="text-sm text-gray-700 hover:text-violet-700 dark:text-gray-300 dark:hover:text-violet-300">Login</Link>
							<Link to="/register" className="rounded-full bg-gradient-to-r from-violet-600 to-rose-500 px-3 py-1 text-sm font-semibold text-white shadow hover:opacity-90">Register</Link>
						</>
					)}
				</div>
			</div>
		</header>
	);
}


