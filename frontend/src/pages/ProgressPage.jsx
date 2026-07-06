import Card from "../components/common/Card.jsx";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const sample = [
	{ date: "Jan", bmi: 26.1 },
	{ date: "Feb", bmi: 25.8 },
	{ date: "Mar", bmi: 25.4 },
	{ date: "Apr", bmi: 24.9 },
];

export default function ProgressPage() {
	return (
		<div className="space-y-4">
			<Card title="BMI Over Time">
				<div className="h-72">
					<ResponsiveContainer width="100%" height="100%">
						<LineChart data={sample} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
							<XAxis dataKey="date" />
							<YAxis domain={[20, 30]} />
							<Tooltip />
							<Line type="monotone" dataKey="bmi" stroke="#4f46e5" strokeWidth={2} dot={false} />
						</LineChart>
					</ResponsiveContainer>
				</div>
			</Card>
		</div>
	);
}


