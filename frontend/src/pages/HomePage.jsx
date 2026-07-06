import { Link } from "react-router-dom";

export default function HomePage() {
	return (
		<div className="mx-auto max-w-5xl">
			<div className="relative overflow-hidden rounded-2xl border border-transparent bg-gradient-to-r from-violet-600 via-fuchsia-600 to-rose-500 p-[2px] shadow-xl">
				<div className="relative isolate grid grid-cols-1 items-stretch overflow-hidden rounded-[14px] bg-white md:grid-cols-2 dark:bg-gray-900">
					<div className="p-8">
						<h1 className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-3xl font-extrabold text-transparent dark:from-white dark:to-gray-300">
							Gym Workout Program DBMS
						</h1>
						<p className="mt-3 max-w-prose text-sm text-gray-600 dark:text-gray-300">
							Manage members, trainers, workouts, diets, attendance, and progress with role-based dashboards.
						</p>
						<div className="mt-6 flex flex-wrap gap-3">
							<Link to="/login" className="rounded-full bg-gradient-to-r from-violet-600 to-rose-500 px-5 py-2 text-sm font-semibold text-white shadow hover:opacity-90">Login</Link>
							<Link to="/register" className="rounded-full border border-violet-300 px-5 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50 dark:border-violet-900/40 dark:text-violet-300 dark:hover:bg-violet-950/40">Register</Link>
						</div>
					</div>
					<div className="relative hidden min-h-[300px] md:block">
						<img src="https://images.unsplash.com/photo-1571731956672-bfd9d3f88f5f?q=80&w=1200&auto=format&fit=crop" alt="gym-hero" className="absolute inset-0 h-full w-full object-cover" />
						<div className="absolute inset-0 bg-gradient-to-l from-white/0 to-white/70 dark:from-gray-900/0 dark:to-gray-900/70" />
					</div>
				</div>
			</div>
		</div>
	);
}


