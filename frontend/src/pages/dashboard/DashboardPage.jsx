import { useAuth } from "../../context/AuthContext.jsx";
import Card from "../../components/common/Card.jsx";
import HeroBanner from "../../components/common/HeroBanner.jsx";

export default function DashboardPage() {
	const { user } = useAuth();
	return (
		<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
			<div className="col-span-full">
				<HeroBanner
					title="Stronger every day. Manage your gym effortlessly."
					subtitle="Track members, assign workout and diet plans, monitor attendance and progress — all in one place."
					imageUrl="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop"
					cta={<button className="rounded-full bg-gradient-to-r from-violet-600 to-rose-500 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-90">Create plan</button>}
				/>
			</div>
			<Card title="Total Members">—</Card>
			<Card title="Total Trainers">—</Card>
			<Card title="Attendance Today">—</Card>
			<Card title="Avg BMI">—</Card>
			<div className="col-span-full">
				<Card title={`Welcome, ${user?.name || "User"}`}>
					<p className="text-sm text-gray-600 dark:text-gray-300">Role: {user?.role}</p>
				</Card>
			</div>
		</div>
	);
}


