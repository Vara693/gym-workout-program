import { NavLink } from "react-router-dom";

const links = [
	{ to: "/dashboard", label: "Dashboard" },
	{ to: "/trainers", label: "Trainers" },
	{ to: "/members", label: "Members" },
	{ to: "/workout-plans", label: "Workout Plans" },
	{ to: "/diet-plans", label: "Diet Plans" },
	{ to: "/attendance", label: "Attendance" },
	{ to: "/progress", label: "Progress" },
	{ to: "/feedback", label: "Feedback" },
	{ to: "/reports", label: "Reports" },
];

export default function Sidebar() {
	return (
		<aside className="hidden w-60 shrink-0 border-r border-gray-100 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 md:block">
			<div className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Menu</div>
			<nav className="flex flex-col gap-1">
				{links.map((l) => (
					<NavLink
						key={l.to}
						to={l.to}
						className={({ isActive }) =>
							`rounded px-3 py-2 text-sm ${
								isActive ? "bg-violet-50 text-violet-700 ring-1 ring-violet-200 dark:bg-violet-950/40 dark:text-violet-300 dark:ring-violet-900/40" : "text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800"
							}`
						}
					>
						{l.label}
					</NavLink>
				))}
			</nav>
		</aside>
	);
}


