import { useState } from "react";
import Card from "../components/common/Card.jsx";
import FormInput from "../components/common/FormInput.jsx";

export default function FeedbackPage() {
	const [message, setMessage] = useState("");

	const onSubmit = (e) => {
		e.preventDefault();
		alert("Feedback submitted (mock)");
		setMessage("");
	};

	return (
		<div className="space-y-4">
			<Card title="Feedback">
				<form onSubmit={onSubmit} className="grid gap-3">
					<FormInput label="Subject" placeholder="Your subject" />
					<label className="grid gap-1 text-sm">
						<span className="text-gray-600 dark:text-gray-300">Message</span>
						<textarea className="min-h-28 rounded-md border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900" value={message} onChange={(e) => setMessage(e.target.value)} />
					</label>
					<button className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">Submit</button>
				</form>
			</Card>
		</div>
	);
}


